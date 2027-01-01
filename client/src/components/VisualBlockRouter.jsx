import React, { useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import { Code2, Copy, Check, Image as ImageIcon, LineChart, Compass, CheckCircle2, AlertCircle } from 'lucide-react';
import SmartDiagramRenderer, { CircuitSchematicSvg } from './SmartDiagramRenderer';
import { getApiUrl } from '../utils/cloudSync';
import { verifyStructuredMathSpec, fmtNum } from '../utils/mathCircuitVerifier';
import { DOMPURIFY_NOTES_CONFIG, compileFlowchartGraphSpec } from '../utils/notesPromptEngine';
import { fixAllBrokenSvgs } from '../utils/svgCollisionFixer';
import { normalizeDiagramSpecStrings } from '../utils/diagramTextNormalizer';
import { InteractiveLabRouter } from './InteractiveLabs';
import InteractiveWidgetFrame from './InteractiveWidgetFrame';
import MermaidDiagramBlock from './MermaidDiagramBlock';

/**
 * Unified Visual Block Router for Markdown fences:
 * - ```chart             -> EngineeringChartBlock (Apache ECharts)
 * - ```schematic         -> SchematicBlock (deterministic geometry/netlist templates)
 * - ```step_diagrams     -> StepDiagramsBlock (interactive multi-slide step deck)
 * - ```interactive_lab   -> InteractiveLabRouter (parameterized React simulators + ECharts sliders)
 * - ```interactive_widget-> InteractiveWidgetFrame (hardened sandboxed iframe fallback)
 * - ```math_check        -> MathVerifyBlock (deterministic JS solver verification)
 * - ```illustration      -> AiIllustrationBlock (/api/generate-diagram-image + cache)
 */
export function VisualBlockRouter({ language, code, paperMode = false, activeStepIndex = null, onStepChange = null, compactInDeck = false }) {
  if (language === 'interactive_lab') {
    return <InteractiveLabRouter rawJson={code} paperMode={paperMode} />;
  }
  if (language === 'interactive_widget') {
    return <InteractiveWidgetFrame htmlCode={code} paperMode={paperMode} />;
  }
  if (language === 'chart') {
    return <EngineeringChartBlock rawJson={code} paperMode={paperMode} />;
  }
  if (language === 'schematic' || language === 'step_diagrams') {
    return (
      <SchematicBlock
        language={language}
        rawJson={code}
        paperMode={paperMode}
        activeStepIndex={activeStepIndex}
        onStepChange={onStepChange}
        compactInDeck={compactInDeck}
      />
    );
  }
  if (language === 'math_check') {
    return <MathVerifyBlock rawJson={code} paperMode={paperMode} />;
  }
  if (language === 'illustration') {
    return <AiIllustrationBlock rawJson={code} paperMode={paperMode} />;
  }
  return null;
}

function safeParseJsonSpec(rawJson = '') {
  try {
    let cleaned = String(rawJson || '').trim().replace(/^json\s*\n/i, '');
    if (!cleaned) return { ok: false, spec: null };
    try {
      const parsed = JSON.parse(cleaned);
      if (parsed && typeof parsed === 'object') return { ok: true, spec: parsed };
    } catch {
      cleaned = cleaned.replace(/,\s*([}\]])/g, '$1');
      const parsed = JSON.parse(cleaned);
      if (parsed && typeof parsed === 'object') return { ok: true, spec: parsed };
    }
    return { ok: false, spec: null };
  } catch {
    return { ok: false, spec: null };
  }
}

// Pure math point generator (Zero eval(), CSP-safe)
function buildChartSeries(spec, paperMode) {
  const palette = paperMode
    ? ['#2563eb', '#7c3aed', '#059669', '#d97706']
    : ['#38bdf8', '#a78bfa', '#34d399', '#f59e0b'];

  if (Array.isArray(spec.series) && spec.series.length > 0) {
    return spec.series.map((s, idx) => ({
      name: s.name || `Series ${idx + 1}`,
      type: s.type === 'bar' ? 'bar' : 'line',
      smooth: s.type !== 'bar',
      showSymbol: false,
      lineStyle: { width: 3, color: s.color || palette[idx % palette.length] },
      itemStyle: { color: s.color || palette[idx % palette.length] },
      data: Array.isArray(s.points) ? s.points : (Array.isArray(s.data) ? s.data : []),
      labelLayout: { moveOverlap: 'shiftY' }
    }));
  }

  const amp = Number(spec.amplitude) || 1;
  const cycles = Number(spec.cycles) || 1;
  const pts = [];
  const steps = 180;

  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * cycles;
    const rad = t * Math.PI * 2;
    let x = Number((t * 360).toFixed(1));
    let y = 0;

    switch (spec.preset || spec.wave) {
      case 'cosine':
        y = amp * Math.cos(rad);
        break;
      case 'damped_sine':
        y = amp * Math.exp(-1.8 * t) * Math.sin(rad * 2);
        break;
      case 'exponential_growth':
        x = Number((t * 5).toFixed(2));
        y = amp * Math.exp(0.5 * x);
        break;
      case 'exponential_decay':
        x = Number((t * 5).toFixed(2));
        y = amp * Math.exp(-0.7 * x);
        break;
      case 'step':
        x = Number((t * 10 - 2).toFixed(2));
        y = x < 0 ? 0 : amp;
        break;
      case 'sine':
      default:
        y = amp * Math.sin(rad);
        break;
    }
    pts.push([x, Number(y.toFixed(4))]);
  }

  return [
    {
      name: spec.yLabel || 'Value',
      type: 'line',
      smooth: true,
      showSymbol: false,
      lineStyle: { width: 3, color: palette[0] },
      itemStyle: { color: palette[0] },
      data: pts,
      labelLayout: { moveOverlap: 'shiftY' }
    }
  ];
}

function EngineeringChartBlock({ rawJson, paperMode }) {
  const chartRef = useRef(null);
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [chartError, setChartError] = useState(false);
  const [retryCount, setRetryCount] = useState(0);
  const compiledFlow = useMemo(() => compileFlowchartGraphSpec(rawJson), [rawJson]);
  if (compiledFlow) {
    return <MermaidDiagramBlock code={compiledFlow} paperMode={paperMode} />;
  }

  const parsed = useMemo(() => safeParseJsonSpec(rawJson), [rawJson]);
  const spec = parsed.spec;
  const hasChartData = Boolean(
    spec && (spec.preset || spec.wave || (Array.isArray(spec.series) && spec.series.length > 0))
  );

  useEffect(() => {
    if (!parsed.ok || !spec || !hasChartData || showSource || !chartRef.current) return undefined;

    let cancelled = false;
    let chart = null;
    let observer = null;
    setChartError(false);

    import('echarts')
      .then((echarts) => {
        if (cancelled || !chartRef.current) return;
        try {
          chart = echarts.init(chartRef.current);
      const seriesData = buildChartSeries(spec, paperMode);
      const bgColor = paperMode ? '#ffffff' : '#0b1220';
      const titleColor = paperMode ? '#0f172a' : '#f8fafc';
      const axisColor = paperMode ? '#475569' : '#94a3b8';
      const splitColor = paperMode ? '#e2e8f0' : '#1e293b';
      const labelBg = paperMode ? 'rgba(255, 255, 255, 0.9)' : 'rgba(15, 23, 42, 0.88)';

      const markLines = (Array.isArray(spec.markLines) ? spec.markLines : []).map((m) => ({
        yAxis: m.value,
        lineStyle: { color: m.color || '#10b981', type: 'dashed', width: 1.8 },
        label: {
          formatter: m.label || String(m.value),
          color: m.color || '#10b981',
          fontWeight: 'bold',
          position: 'insideEndTop',
          backgroundColor: labelBg,
          padding: [2, 6],
          borderRadius: 4
        }
      }));

      if (seriesData.length > 0 && markLines.length > 0) {
        seriesData[0].markLine = {
          silent: true,
          symbol: 'none',
          data: markLines
        };
      }

      const useCategoryX = Array.isArray(spec.categories) && spec.categories.length > 0;
      chart.setOption({
        backgroundColor: bgColor,
        title: {
          text: spec.title || '',
          left: 'center',
          top: 10,
          textStyle: { color: titleColor, fontSize: 14.5, fontWeight: 700 }
        },
        tooltip: { trigger: 'axis' },
        grid: { top: 56, right: 28, bottom: 48, left: 48, containLabel: true },
        xAxis: {
          type: useCategoryX ? 'category' : 'value',
          data: useCategoryX ? spec.categories : undefined,
          name: spec.xLabel || '',
          nameLocation: 'middle',
          nameGap: 28,
          nameTextStyle: { color: axisColor },
          axisLabel: { color: axisColor },
          splitLine: { lineStyle: { color: splitColor } }
        },
        yAxis: {
          type: 'value',
          name: spec.yLabel || '',
          nameTextStyle: { color: axisColor },
          axisLabel: { color: axisColor },
          splitLine: { lineStyle: { color: splitColor } }
        },
        series: seriesData
      });

          observer = new ResizeObserver(() => chart?.resize());
          observer.observe(chartRef.current);
        } catch {
          if (!cancelled) setChartError(true);
        }
      })
      .catch(() => {
        if (!cancelled) setChartError(true);
      });

    return () => {
      cancelled = true;
      observer?.disconnect();
      chart?.dispose();
    };
  }, [parsed.ok, spec, hasChartData, showSource, paperMode, retryCount]);

  if (!parsed.ok || !spec) {
    return (
      <pre className="ai-diagram-source">
        <code>{rawJson}</code>
      </pre>
    );
  }

  const handleCopy = () => {
    navigator.clipboard?.writeText(rawJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`ai-diagram-card ${paperMode ? 'paper' : ''}`}>
      <div className="ai-diagram-header">
        <span className="ai-diagram-badge">
          <LineChart size={13} /> Engineering Plot (ECharts)
        </span>
        <div className="ai-diagram-actions">
          <button type="button" onClick={() => setShowSource((s) => !s)}>
            <Code2 size={13} /> {showSource ? 'Chart' : 'Source'}
          </button>
          <button type="button" onClick={handleCopy}>
            {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {showSource ? (
        <pre className="ai-diagram-source"><code>{rawJson}</code></pre>
      ) : chartError || !hasChartData ? (
        <div style={{ padding: '14px 16px', fontSize: '0.85rem', color: paperMode ? '#334155' : '#cbd5e1', lineHeight: 1.55 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '10px', flexWrap: 'wrap', marginBottom: '6px' }}>
            <strong style={{ color: paperMode ? '#0f172a' : '#f8fafc' }}>
              {spec.title || 'Plot Summary'}
            </strong>
            <button
              type="button"
              onClick={() => {
                setChartError(false);
                setRetryCount((c) => c + 1);
              }}
              style={{
                padding: '4px 10px',
                borderRadius: '6px',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                background: 'rgba(56, 189, 248, 0.14)',
                color: paperMode ? '#0369a1' : '#38bdf8',
                fontSize: '0.75rem',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Retry Chart
            </button>
          </div>
          {(spec.xLabel || spec.yLabel) && (
            <div style={{ fontSize: '0.8rem', opacity: 0.85 }}>
              Axes: {spec.xLabel || 'x'} vs {spec.yLabel || 'y'}
            </div>
          )}
          {Array.isArray(spec.markLines) && spec.markLines.length > 0 && (
            <div style={{ fontSize: '0.8rem', marginTop: '4px' }}>
              Key Levels: {spec.markLines.map((m) => m.label || m.value).join(' | ')}
            </div>
          )}
          {spec.footer && <div style={{ fontSize: '0.8rem', marginTop: '4px', fontWeight: 600 }}>{spec.footer}</div>}
        </div>
      ) : (
        <div style={{ padding: '8px 10px' }}>
          <div ref={chartRef} style={{ width: '100%', height: '310px', borderRadius: '8px', overflow: 'hidden' }} />
          {spec.footer && (
            <p style={{
              textAlign: 'center',
              color: paperMode ? '#334155' : '#cbd5e1',
              fontSize: '0.84rem',
              fontWeight: 600,
              margin: '8px 0 2px'
            }}>
              {spec.footer}
            </p>
          )}
        </div>
      )}
    </div>
  );
}

function MathVerifyBlock({ rawJson, paperMode }) {
  const [showSource, setShowSource] = useState(false);
  const compiledFlow = useMemo(() => compileFlowchartGraphSpec(rawJson), [rawJson]);
  if (compiledFlow) {
    return <MermaidDiagramBlock code={compiledFlow} paperMode={paperMode} />;
  }

  const parsed = useMemo(() => safeParseJsonSpec(rawJson), [rawJson]);
  const verified = useMemo(() => (parsed.ok ? verifyStructuredMathSpec(parsed.spec) : null), [parsed]);

  if (!parsed.ok || !parsed.spec) return null;

  return (
    <div className={`ai-diagram-card ${paperMode ? 'paper' : ''}`} style={{ borderColor: verified?.ok ? 'rgba(16, 185, 129, 0.48)' : 'rgba(245, 158, 11, 0.45)' }}>
      <div className="ai-diagram-header">
        <span className="ai-diagram-badge" style={{ color: verified?.ok ? (paperMode ? '#047857' : '#34d399') : '#fbbf24' }}>
          {verified?.ok ? <CheckCircle2 size={13} /> : <AlertCircle size={13} />}
          {parsed.spec.title || 'Deterministic Solver Verification'}
        </span>
        <div className="ai-diagram-actions">
          <button type="button" onClick={() => setShowSource((s) => !s)}>
            <Code2 size={13} /> {showSource ? 'Result' : 'Spec'}
          </button>
        </div>
      </div>
      {showSource ? (
        <pre className="ai-diagram-source"><code>{rawJson}</code></pre>
      ) : (
        <div style={{ padding: '10px 14px', fontSize: '0.86rem', lineHeight: 1.55, color: paperMode ? '#0f172a' : '#e2e8f0' }}>
          {verified?.ok ? (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px 16px', alignItems: 'center' }}>
              {Array.isArray(verified.solution) && (
                <span>
                  <strong>Solved Vector:</strong>{' '}
                  [{verified.solution.map((v, i) => `x${i + 1} = ${fmtNum(v)}`).join(', ')}]
                </span>
              )}
              {verified.determinant !== undefined && (
                <span><strong>det(A):</strong> {fmtNum(verified.determinant)}</span>
              )}
              {verified.Z !== undefined && (
                <span>
                  <strong>Z:</strong> {fmtNum(verified.Z)} Ω ∠ {fmtNum(verified.phiDeg, 2)}° · <strong>I:</strong> {fmtNum(verified.currentRms)} A · <strong>pf:</strong> {fmtNum(verified.powerFactor, 3)} ({verified.pfNature})
                </span>
              )}
              {verified.nodeVoltages && (
                <span>
                  <strong>Node Voltages (ref {verified.refNode}):</strong>{' '}
                  {Object.entries(verified.nodeVoltages)
                    .filter(([k]) => k !== verified.refNode)
                    .map(([k, v]) => `V(${k}) = ${fmtNum(v)} V`)
                    .join(' | ')}
                </span>
              )}
            </div>
          ) : (
            <span>{verified?.error || 'Unable to verify specification.'}</span>
          )}
        </div>
      )}
    </div>
  );
}

function RawStepSvg({ rawSvg }) {
  const wrapRef = useRef(null);
  const safeSvg = useMemo(
    () =>
      DOMPurify.sanitize(String(rawSvg || ''), {
        ...DOMPURIFY_NOTES_CONFIG,
        USE_PROFILES: { svg: true, svgFilters: true }
      }),
    [rawSvg]
  );

  useEffect(() => {
    const rafId = requestAnimationFrame(() => fixAllBrokenSvgs(wrapRef.current, { skipDeckCheck: true }));
    return () => cancelAnimationFrame(rafId);
  }, [safeSvg]);

  return <div ref={wrapRef} className="visual-diagram-container" dangerouslySetInnerHTML={{ __html: safeSvg }} />;
}

function SchematicBlock({ language = 'schematic', rawJson, paperMode, activeStepIndex = null, onStepChange = null, compactInDeck = false }) {
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const compiledFlow = useMemo(() => compileFlowchartGraphSpec(rawJson), [rawJson]);
  const parsed = useMemo(() => safeParseJsonSpec(rawJson), [rawJson]);
  const spec = useMemo(
    () => (parsed.ok && parsed.spec ? normalizeDiagramSpecStrings(parsed.spec) : null),
    [parsed]
  );
  const normalizedJson = useMemo(() => (spec ? JSON.stringify(spec) : rawJson), [spec, rawJson]);

  if (compiledFlow) {
    return <MermaidDiagramBlock code={compiledFlow} paperMode={paperMode} />;
  }

  if (!parsed.ok || !spec) {
    return (
      <pre className="ai-diagram-source">
        <code>{rawJson}</code>
      </pre>
    );
  }

  if ((language === 'step_diagrams' || spec.type === 'step_diagrams' || Array.isArray(spec.steps)) && Array.isArray(spec.steps) && spec.steps.length > 0) {
    return (
      <StepDiagramsBlock
        spec={spec}
        rawJson={rawJson}
        paperMode={paperMode}
        activeStepIndex={activeStepIndex}
        onStepChange={onStepChange}
      />
    );
  }

  const interactiveLabTypes = new Set([
    'logic_gate_lab',
    'kmap_lab',
    'echarts_slider_lab',
    'algo_memory_lab',
    'thevenin_lab'
  ]);
  if (interactiveLabTypes.has(String(spec.type || '').toLowerCase())) {
    return <InteractiveLabRouter spec={spec} rawJson={rawJson} paperMode={paperMode} />;
  }

  if (spec.type !== 'right_triangle') {
    return <SmartDiagramRenderer rawJson={normalizedJson} paperMode={paperMode} compactInDeck={compactInDeck} />;
  }

  const A = { x: 95, y: 230 };
  const B = { x: 355, y: 230 };
  const C = { x: 355, y: 80 };
  const midX = (A.x + C.x) / 2;
  const midY = (A.y + C.y) / 2;
  const dx = C.x - A.x;
  const dy = C.y - A.y;
  const len = Math.hypot(dx, dy);
  const labelX = midX + (dy / len) * 28;
  const labelY = midY + (-dx / len) * 28;

  const palette = paperMode
    ? { bg: '#ffffff', title: '#0f172a', base: '#2563eb', height: '#ef4444', hyp: '#059669', angle: '#d97706', footer: '#334155', axis: '#64748b' }
    : { bg: '#0b1220', title: '#f8fafc', base: '#38bdf8', height: '#f87171', hyp: '#34d399', angle: '#fbbf24', footer: '#cbd5e1', axis: '#94a3b8' };

  const handleCopy = () => {
    navigator.clipboard?.writeText(rawJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`ai-diagram-card ${paperMode ? 'paper' : ''}`}>
      <div className="ai-diagram-header">
        <span className="ai-diagram-badge">
          <Compass size={13} /> Geometric Schematic
        </span>
        <div className="ai-diagram-actions">
          <button type="button" onClick={() => setShowSource((s) => !s)}>
            <Code2 size={13} /> {showSource ? 'Diagram' : 'Source'}
          </button>
          <button type="button" onClick={handleCopy}>
            {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {showSource ? (
        <pre className="ai-diagram-source"><code>{rawJson}</code></pre>
      ) : (
        <div className="ai-diagram-canvas">
          <svg viewBox="0 0 540 310" width="100%" data-smart-diagram="true" style={{ display: 'block', background: palette.bg, borderRadius: '8px' }}>
            <text x="270" y="34" textAnchor="middle" fill={palette.title} fontSize="16" fontWeight="700">
              {spec.title || 'Right-Angled Engineering Triangle'}
            </text>
            <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={palette.base} strokeWidth="3.5" strokeLinecap="round" />
            <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={palette.height} strokeWidth="3.5" strokeLinecap="round" />
            <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={palette.hyp} strokeWidth="3.5" strokeLinecap="round" />
            <polyline points={`${B.x - 16},${B.y} ${B.x - 16},${B.y - 16} ${B.x},${B.y - 16}`} fill="none" stroke={palette.axis} strokeWidth="1.8" />
            <path d={`M ${A.x + 42} ${A.y} A 42 42 0 0 0 ${A.x + 36} ${A.y - 21}`} fill="none" stroke={palette.angle} strokeWidth="2.2" />
            <text x={A.x + 56} y={A.y - 8} fill={palette.angle} fontSize="15" fontWeight="700">{spec.angleLabel || 'φ'}</text>
            <text x={(A.x + B.x) / 2} y={A.y + 26} textAnchor="middle" fill={palette.base} fontSize="14" fontWeight="600">{spec.baseLabel || 'Base'}</text>
            <text x={B.x + 16} y={(B.y + C.y) / 2 + 5} textAnchor="start" fill={palette.height} fontSize="14" fontWeight="600">{spec.heightLabel || 'Height'}</text>
            <text x={labelX} y={labelY} textAnchor="end" fill={palette.hyp} fontSize="14" fontWeight="700">{spec.hypotenuseLabel || 'Hypotenuse'}</text>
            {spec.footer && (
              <text x="270" y="292" textAnchor="middle" fill={palette.footer} fontSize="13.5" fontWeight="600">
                {spec.footer}
              </text>
            )}
          </svg>
        </div>
      )}
    </div>
  );
}

function simpleHash(str = '') {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  return Math.abs(h).toString(36);
}

function detectCircuitTemplateFromText(text = '') {
  const q = String(text || '').toLowerCase();
  if (/norton/.test(q)) return 'norton_equivalent';
  if (/thevenin|th[eé]venin/.test(q)) return 'thevenin_equivalent';
  if (/r-?l-?c|series.*resistor.*inductor.*capacitor/.test(q)) return 'series_rlc';
  return null;
}

function formatStepMetaHtml(str = '') {
  if (!str) return '';
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/\b([IVPR])(?:²|\^2)_?([a-zA-Z0-9]{1,3})\b/g, '$1<sub>$2</sub><sup>2</sup>')
    .replace(/\b([IVPR])_([a-zA-Z0-9]{1,3})\^([a-zA-Z0-9]+)\b/g, '$1<sub>$2</sub><sup>$3</sup>')
    .replace(/\b([IVPR])('{1,2}|″|′)_?([a-zA-Z0-9]{1,3})\b/g, '$1$2<sub>$3</sub>')
    .replace(/\b([A-Za-z])_([0-9a-zA-Z]{1,3})\b/g, '$1<sub>$2</sub>')
    .replace(/\b([A-Za-z0-9])\^([0-9a-zA-Z\-+]+)\b/g, '$1<sup>$2</sup>')
    .replace(/\b(V)(th|oc|rms|dc|max|min|in|out|cc|be|ce|gs|ds|s|L)\b/g, '$1<sub>$2</sub>')
    .replace(/\b(R)(th|eq|max|in|out|se|sh|p|s|L|N|0|1|2|3|4)\b/g, '$1<sub>$2</sub>')
    .replace(/\b(I)(sc|rms|dc|max|min|in|out|b|c|e|p|s|L|N|0|1|2|3|4)\b/g, '$1<sub>$2</sub>')
    .replace(/\b(P)(max|avg|rms|in|out|cu|core|L|1|2)\b/g, '$1<sub>$2</sub>');
}

function StepDiagramsBlock({ spec, rawJson, paperMode, activeStepIndex = null, onStepChange = null }) {
  const [localIdx, setLocalIdx] = useState(0);
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const steps = Array.isArray(spec?.steps) ? spec.steps : [];
  const controlled = typeof activeStepIndex === 'number' && activeStepIndex >= 0 && activeStepIndex < steps.length;
  const activeIdx = controlled ? activeStepIndex : Math.min(localIdx, Math.max(0, steps.length - 1));
  const current = steps[activeIdx] || steps[0] || {};

  const selectStep = (nextIdx) => {
    const clamped = ((nextIdx % steps.length) + steps.length) % steps.length;
    setLocalIdx(clamped);
    onStepChange?.(clamped);
  };

  const handleCopy = () => {
    navigator.clipboard?.writeText(rawJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`ai-diagram-card step-diagram-deck ${paperMode ? 'paper' : ''}`}>
      <div className="ai-diagram-header">
        <span className="ai-diagram-badge">
          <Compass size={13} /> {spec.title || 'Step-by-Step Circuit / Visual Flow'} ({activeIdx + 1}/{steps.length})
        </span>
        <div className="ai-diagram-actions">
          <button type="button" onClick={() => setShowSource((s) => !s)}>
            <Code2 size={13} /> {showSource ? 'Diagram' : 'Source'}
          </button>
          <button type="button" onClick={handleCopy}>
            {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>

      {showSource ? (
        <pre className="ai-diagram-source"><code>{rawJson}</code></pre>
      ) : (
        <div style={{ padding: '10px 12px' }}>
          <div className="step-pills-bar" style={{ marginBottom: '8px' }}>
            <button
              type="button"
              className="step-deck-nav-btn"
              onClick={() => selectStep(activeIdx - 1)}
              aria-label="Previous step"
            >
              ‹
            </button>
            <div className="step-pills-row">
              {steps.map((st, idx) => (
                <button
                  key={idx}
                  type="button"
                  className={`step-pill ${idx === activeIdx ? 'is-active' : ''}`}
                  onClick={() => selectStep(idx)}
                  dangerouslySetInnerHTML={{ __html: formatStepMetaHtml(st.label || `Step ${idx + 1}`) }}
                />
              ))}
            </div>
            <button
              type="button"
              className="step-deck-nav-btn"
              onClick={() => selectStep(activeIdx + 1)}
              aria-label="Next step"
            >
              ›
            </button>
          </div>
          {current.summary && (
            <div
              className="step-deck-summary"
              style={{ marginBottom: '8px' }}
              dangerouslySetInnerHTML={{ __html: formatStepMetaHtml(current.summary) }}
            />
          )}
          {current.schematic ? (
            <VisualBlockRouter language="schematic" code={JSON.stringify(current.schematic)} paperMode={paperMode} compactInDeck />
          ) : current.chart ? (
            <VisualBlockRouter language="chart" code={JSON.stringify(current.chart)} paperMode={paperMode} compactInDeck />
          ) : current.diagram ? (
            <SmartDiagramRenderer rawJson={JSON.stringify(current.diagram)} paperMode={paperMode} compactInDeck />
          ) : current.svg ? (
            <RawStepSvg rawSvg={current.svg} />
          ) : (
            <div style={{ color: paperMode ? '#334155' : '#cbd5e1', fontSize: '0.88rem', padding: '10px' }}>
              {current.caption || 'No diagram data for this step.'}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

function AiIllustrationBlock({ rawJson, paperMode }) {
  const [imgUrl, setImgUrl] = useState(null);
  const [status, setStatus] = useState('loading');
  const compiledFlow = useMemo(() => compileFlowchartGraphSpec(rawJson), [rawJson]);
  if (compiledFlow) {
    return <MermaidDiagramBlock code={compiledFlow} paperMode={paperMode} />;
  }

  const parsed = useMemo(() => safeParseJsonSpec(rawJson), [rawJson]);
  const spec = parsed.spec;
  const promptText = spec?.prompt || '';
  const detectedCircuit = useMemo(
    () => detectCircuitTemplateFromText(`${promptText} ${spec?.caption || ''}`),
    [promptText, spec?.caption]
  );

  useEffect(() => {
    if (detectedCircuit) {
      setStatus('template');
      return undefined;
    }
    if (!promptText) {
      setStatus('error');
      return undefined;
    }

    let cancelled = false;
    const cacheKey = `note_img_${simpleHash(promptText)}`;
    let cached = null;
    try {
      cached = localStorage.getItem(cacheKey);
    } catch {}

    if (cached) {
      setImgUrl(cached);
      setStatus('done');
      return undefined;
    }

    setStatus('loading');
    fetch(getApiUrl('/api/generate-diagram-image'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: promptText })
    })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (cancelled) return;
        if (data?.imageUrl) {
          try {
            localStorage.setItem(cacheKey, data.imageUrl);
          } catch {}
          setImgUrl(data.imageUrl);
          setStatus('done');
        } else {
          setStatus('error');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });

    return () => {
      cancelled = true;
    };
  }, [promptText, detectedCircuit]);

  if (!parsed.ok || !spec) {
    return null;
  }

  // Never show raw internal AI image prompt text cards when no image provider returns an image
  if (status === 'error') {
    return null;
  }

  return (
    <div className={`ai-diagram-card ${paperMode ? 'paper' : ''}`}>
      <div className="ai-diagram-header">
        <span className="ai-diagram-badge">
          <ImageIcon size={13} /> {detectedCircuit ? 'Circuit Schematic Diagram' : 'Engineering Illustration'}
        </span>
      </div>
      <div style={{ padding: '12px 14px', textAlign: 'center' }}>
        {status === 'loading' && (
          <div className="ai-diagram-loading">Generating visual diagram illustration...</div>
        )}
        {status === 'template' && detectedCircuit && (
          <div className="ai-diagram-canvas is-inline-svg" style={{ padding: 0 }}>
            <CircuitSchematicSvg
              type={detectedCircuit}
              spec={{ title: spec.caption || undefined }}
              paperMode={paperMode}
            />
          </div>
        )}
        {status === 'done' && imgUrl && (
          <img
            src={imgUrl}
            alt={spec.caption || 'Engineering Diagram'}
            style={{ width: '100%', maxHeight: '380px', objectFit: 'contain', borderRadius: '8px', display: 'block' }}
          />
        )}
        {status === 'done' && spec.caption && (
          <p style={{
            textAlign: 'center',
            color: paperMode ? '#334155' : '#cbd5e1',
            fontSize: '0.84rem',
            fontWeight: 600,
            margin: '10px 0 2px'
          }}>
            {spec.caption}
          </p>
        )}
      </div>
    </div>
  );
}
