import React, { useMemo, useRef, useState } from 'react';
import { Copy, Check, Download, Maximize2, X, Code2 } from 'lucide-react';

function getPalette(paperMode) {
  return paperMode
    ? {
        bg: '#ffffff',
        title: '#0f172a',
        axis: '#64748b',
        axisText: '#475569',
        base: '#2563eb',
        height: '#ef4444',
        hyp: '#059669',
        curve: '#2563eb',
        angle: '#d97706',
        footer: '#1e293b',
        markerDefault: '#10b981'
      }
    : {
        bg: '#0b1220',
        title: '#f8fafc',
        axis: '#64748b',
        axisText: '#94a3b8',
        base: '#38bdf8',
        height: '#f87171',
        hyp: '#34d399',
        curve: '#38bdf8',
        angle: '#fbbf24',
        footer: '#cbd5e1',
        markerDefault: '#34d399'
      };
}

function RightTriangleSvg({ spec, paperMode }) {
  const c = getPalette(paperMode);
  const A = { x: 90, y: 230 };
  const B = { x: 350, y: 230 };
  const C = { x: 350, y: 80 };

  const midX = (A.x + C.x) / 2;
  const midY = (A.y + C.y) / 2;
  const dx = C.x - A.x;
  const dy = C.y - A.y;
  const len = Math.hypot(dx, dy);
  const nx = dy / len;
  const ny = -dx / len;
  const labelX = midX + nx * 28;
  const labelY = midY + ny * 28;

  return (
    <svg
      viewBox="0 0 560 315"
      width="100%"
      data-smart-diagram="true"
      style={{ display: 'block', background: c.bg, borderRadius: '8px' }}
    >
      <text x="280" y="34" textAnchor="middle" fill={c.title} fontSize="16.5" fontWeight="700">
        {spec.title || 'Right-Angled Engineering Triangle'}
      </text>

      <line x1={A.x} y1={A.y} x2={B.x} y2={B.y} stroke={c.base} strokeWidth="3.5" strokeLinecap="round" />
      <line x1={B.x} y1={B.y} x2={C.x} y2={C.y} stroke={c.height} strokeWidth="3.5" strokeLinecap="round" />
      <line x1={A.x} y1={A.y} x2={C.x} y2={C.y} stroke={c.hyp} strokeWidth="3.5" strokeLinecap="round" />

      <polyline
        points={`${B.x - 16},${B.y} ${B.x - 16},${B.y - 16} ${B.x},${B.y - 16}`}
        fill="none"
        stroke={c.axis}
        strokeWidth="1.8"
      />

      <path
        d={`M ${A.x + 42} ${A.y} A 42 42 0 0 0 ${A.x + 36} ${A.y - 21}`}
        fill="none"
        stroke={c.angle}
        strokeWidth="2.2"
      />
      <text x={A.x + 56} y={A.y - 8} fill={c.angle} fontSize="15" fontWeight="700">
        {spec.angleLabel || 'φ'}
      </text>

      <text x={(A.x + B.x) / 2} y={A.y + 26} textAnchor="middle" fill={c.base} fontSize="14" fontWeight="600">
        {spec.baseLabel || 'Base'}
      </text>
      <text x={B.x + 16} y={(B.y + C.y) / 2 + 5} textAnchor="start" fill={c.height} fontSize="14" fontWeight="600">
        {spec.heightLabel || 'Height'}
      </text>
      <text x={labelX} y={labelY} textAnchor="end" fill={c.hyp} fontSize="14" fontWeight="700">
        {spec.hypotenuseLabel || 'Hypotenuse'}
      </text>

      {spec.footer && (
        <text x="280" y="295" textAnchor="middle" fill={c.footer} fontSize="13.5" fontWeight="600">
          {spec.footer}
        </text>
      )}
    </svg>
  );
}

function WaveformSvg({ spec, paperMode }) {
  const c = getPalette(paperMode);
  const x0 = 64;
  const xEnd = 415;
  const yMid = 165;
  const amp = 82;

  const points = [];
  for (let i = 0; i <= 120; i++) {
    const t = (i / 120) * Math.PI * 2;
    const val = spec.wave === 'cosine' ? Math.cos(t) : Math.sin(t);
    const x = x0 + (i / 120) * (xEnd - x0);
    const y = yMid - val * amp;
    points.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }

  const rawMarkers = Array.isArray(spec.markers) ? spec.markers : [];
  const markers = [...rawMarkers]
    .filter((m) => m && typeof m.ratio === 'number')
    .sort((a, b) => b.ratio - a.ratio)
    .map((m) => ({ ...m, rawY: yMid - m.ratio * amp }));

  const placedLabels = [];
  markers.forEach((m) => {
    let ly = m.rawY;
    if (placedLabels.length > 0) {
      const prevY = placedLabels[placedLabels.length - 1].labelY;
      if (ly - prevY < 24) ly = prevY + 24;
    }
    placedLabels.push({ ...m, labelY: ly });
  });

  return (
    <svg
      viewBox="0 0 640 315"
      width="100%"
      data-smart-diagram="true"
      style={{ display: 'block', background: c.bg, borderRadius: '8px' }}
    >
      <text x="320" y="32" textAnchor="middle" fill={c.title} fontSize="16.5" fontWeight="700">
        {spec.title || 'Engineering Waveform'}
      </text>

      <line x1={x0} y1="62" x2={x0} y2="262" stroke={c.axis} strokeWidth="2" />
      <line x1={x0 - 10} y1={yMid} x2={xEnd + 18} y2={yMid} stroke={c.axis} strokeWidth="2" />
      <text x={x0} y="52" textAnchor="middle" fill={c.axisText} fontSize="13" fontWeight="600">
        {spec.yLabel || 'v(t)'}
      </text>
      <text x={xEnd + 24} y={yMid + 4} textAnchor="start" fill={c.axisText} fontSize="13" fontWeight="600">
        {spec.xLabel || 'ωt'}
      </text>

      <polyline points={points.join(' ')} fill="none" stroke={c.curve} strokeWidth="3.2" />

      {placedLabels.map((m, idx) => {
        const strokeColor = m.color || c.markerDefault;
        return (
          <g key={idx}>
            <line
              x1={x0}
              y1={m.rawY}
              x2={xEnd + 6}
              y2={m.rawY}
              stroke={strokeColor}
              strokeWidth="1.6"
              strokeDasharray="5 4"
            />
            <line
              x1={xEnd + 6}
              y1={m.rawY}
              x2={xEnd + 26}
              y2={m.labelY}
              stroke={strokeColor}
              strokeWidth="1.4"
            />
            <text
              x={xEnd + 32}
              y={m.labelY + 4}
              textAnchor="start"
              fill={strokeColor}
              fontSize="13"
              fontWeight="700"
            >
              {m.label}
            </text>
          </g>
        );
      })}

      {spec.footer && (
        <text x="320" y="296" textAnchor="middle" fill={c.footer} fontSize="13.5" fontWeight="600">
          {spec.footer}
        </text>
      )}
    </svg>
  );
}

export function CircuitSchematicSvg({ type = 'norton_equivalent', spec = {}, paperMode = false }) {
  const c = paperMode
    ? {
        bg: '#ffffff',
        panelBg: '#f8fafc',
        panelBorder: '#cbd5e1',
        title: '#0f172a',
        wire: '#334155',
        source: '#2563eb',
        current: '#059669',
        resistor: '#d97706',
        load: '#dc2626',
        terminal: '#0284c7',
        sub: '#475569'
      }
    : {
        bg: '#0b1220',
        panelBg: '#0f172a',
        panelBorder: '#334155',
        title: '#f8fafc',
        wire: '#94a3b8',
        source: '#38bdf8',
        current: '#34d399',
        resistor: '#fbbf24',
        load: '#f87171',
        terminal: '#22d3ee',
        sub: '#cbd5e1'
      };

  const title =
    spec.title ||
    (type === 'thevenin_equivalent'
      ? 'Original Two-Port Network vs. Thevenin Equivalent'
      : type === 'series_rlc'
        ? 'Series R-L-C AC Circuit'
        : 'Original Two-Port Network vs. Norton Equivalent');

  if (type === 'series_rlc') {
    return (
      <svg viewBox="0 0 640 270" width="100%" data-smart-diagram="true" style={{ display: 'block', background: c.bg, borderRadius: '8px' }}>
        <text x="320" y="30" textAnchor="middle" fill={c.title} fontSize="16" fontWeight="700">{title}</text>
        {/* Top wire */}
        <line x1="90" y1="85" x2="175" y2="85" stroke={c.wire} strokeWidth="2.5" />
        {/* Resistor zigzag R */}
        <polyline points="175,85 185,73 197,97 209,73 221,97 233,73 245,97 255,85" fill="none" stroke={c.resistor} strokeWidth="2.8" />
        <text x="215" y="60" textAnchor="middle" fill={c.resistor} fontSize="13.5" fontWeight="700">{spec.rLabel || 'R (Resistor)'}</text>
        <line x1="255" y1="85" x2="310" y2="85" stroke={c.wire} strokeWidth="2.5" />
        {/* Inductor coils L */}
        <path d="M 310 85 Q 320 64 330 85 Q 340 64 350 85 Q 360 64 370 85 Q 380 64 390 85" fill="none" stroke={c.source} strokeWidth="2.8" />
        <text x="350" y="60" textAnchor="middle" fill={c.source} fontSize="13.5" fontWeight="700">{spec.lLabel || 'L (Inductor)'}</text>
        <line x1="390" y1="85" x2="455" y2="85" stroke={c.wire} strokeWidth="2.5" />
        {/* Capacitor plates C */}
        <line x1="455" y1="67" x2="455" y2="103" stroke={c.current} strokeWidth="3.2" />
        <line x1="471" y1="67" x2="471" y2="103" stroke={c.current} strokeWidth="3.2" />
        <text x="463" y="57" textAnchor="middle" fill={c.current} fontSize="13.5" fontWeight="700">{spec.cLabel || 'C (Capacitor)'}</text>
        {/* Right return & bottom wire */}
        <line x1="471" y1="85" x2="550" y2="85" stroke={c.wire} strokeWidth="2.5" />
        <line x1="550" y1="85" x2="550" y2="210" stroke={c.wire} strokeWidth="2.5" />
        <line x1="90" y1="210" x2="550" y2="210" stroke={c.wire} strokeWidth="2.5" />
        {/* Left AC voltage source */}
        <line x1="90" y1="85" x2="90" y2="122" stroke={c.wire} strokeWidth="2.5" />
        <circle cx="90" cy="148" r="25" fill={c.panelBg} stroke={c.source} strokeWidth="2.8" />
        <path d="M 78 148 Q 84 136 90 148 Q 96 160 102 148" fill="none" stroke={c.source} strokeWidth="2.4" />
        <line x1="90" y1="173" x2="90" y2="210" stroke={c.wire} strokeWidth="2.5" />
        <text x="52" y="152" textAnchor="end" fill={c.title} fontSize="13.5" fontWeight="700">{spec.sourceLabel || 'V(t)'}</text>
        {/* Loop current arrow */}
        <text x="320" y="155" textAnchor="middle" fill={c.sub} fontSize="13" fontWeight="600">Loop Current I = V / Z</text>
        {spec.footer && (
          <text x="320" y="248" textAnchor="middle" fill={c.sub} fontSize="13.5" fontWeight="600">{spec.footer}</text>
        )}
      </svg>
    );
  }

  const isThevenin = type === 'thevenin_equivalent';

  return (
    <svg viewBox="0 0 700 290" width="100%" data-smart-diagram="true" style={{ display: 'block', background: c.bg, borderRadius: '8px' }}>
      <text x="350" y="28" textAnchor="middle" fill={c.title} fontSize="15.5" fontWeight="700">{title}</text>

      {/* Left Panel: Original Linear Two-Port Network */}
      <text x="155" y="58" textAnchor="middle" fill={c.source} fontSize="13" fontWeight="700">1. Original Linear Network</text>
      <rect x="40" y="76" width="150" height="142" rx="10" fill={c.panelBg} stroke={c.source} strokeWidth="2.2" />
      <text x="115" y="138" textAnchor="middle" fill={c.title} fontSize="13" fontWeight="700">Linear Sources</text>
      <text x="115" y="158" textAnchor="middle" fill={c.sub} fontSize="12">&amp; Resistors</text>
      {/* Terminals a-b & Load RL on left circuit */}
      <line x1="190" y1="106" x2="255" y2="106" stroke={c.wire} strokeWidth="2.4" />
      <line x1="190" y1="188" x2="255" y2="188" stroke={c.wire} strokeWidth="2.4" />
      <circle cx="225" cy="106" r="4.5" fill={c.terminal} />
      <circle cx="225" cy="188" r="4.5" fill={c.terminal} />
      <text x="225" y="94" textAnchor="middle" fill={c.terminal} fontSize="12.5" fontWeight="700">a</text>
      <text x="225" y="206" textAnchor="middle" fill={c.terminal} fontSize="12.5" fontWeight="700">b</text>
      {/* Load RL */}
      <line x1="255" y1="106" x2="255" y2="122" stroke={c.wire} strokeWidth="2.2" />
      <polyline points="255,122 246,129 264,137 246,145 264,153 246,161 264,169 255,174" fill="none" stroke={c.load} strokeWidth="2.5" />
      <line x1="255" y1="174" x2="255" y2="188" stroke={c.wire} strokeWidth="2.2" />
      <text x="270" y="152" textAnchor="start" fill={c.load} fontSize="12.5" fontWeight="700">
        {spec.loadLabel && spec.loadLabel !== 'RL' ? spec.loadLabel : (<>R<tspan dy="3" fontSize="9">L</tspan></>)}
      </text>

      {/* Center Conversion Arrow */}
      <line x1="305" y1="147" x2="365" y2="147" stroke={c.terminal} strokeWidth="3" />
      <polygon points="365,140 378,147 365,154" fill={c.terminal} />

      {/* Right Panel: Norton OR Thevenin Equivalent */}
      <text x="530" y="58" textAnchor="middle" fill={c.current} fontSize="13" fontWeight="700">
        {isThevenin ? '2. Thevenin Equivalent' : '2. Norton Equivalent'}
      </text>

      {isThevenin ? (
        <g>
          {/* Vth Voltage source on left branch */}
          <line x1="415" y1="106" x2="415" y2="124" stroke={c.wire} strokeWidth="2.4" />
          <circle cx="415" cy="147" r="22" fill={c.panelBg} stroke={c.source} strokeWidth="2.5" />
          <text x="415" y="143" textAnchor="middle" fill={c.title} fontSize="13" fontWeight="700">+</text>
          <text x="415" y="159" textAnchor="middle" fill={c.title} fontSize="14" fontWeight="700">−</text>
          <line x1="415" y1="169" x2="415" y2="188" stroke={c.wire} strokeWidth="2.4" />
          <text x="386" y="151" textAnchor="end" fill={c.source} fontSize="13" fontWeight="700">
            {spec.sourceLabel && spec.sourceLabel !== 'Vth' ? spec.sourceLabel : (<>V<tspan dy="3" fontSize="9">th</tspan></>)}
          </text>
          {/* Rth series resistor */}
          <line x1="415" y1="106" x2="455" y2="106" stroke={c.wire} strokeWidth="2.4" />
          <polyline points="455,106 462,97 470,115 478,97 486,115 494,97 502,115 510,106" fill="none" stroke={c.resistor} strokeWidth="2.6" />
          <text x="482" y="88" textAnchor="middle" fill={c.resistor} fontSize="13" fontWeight="700">
            {spec.resistorLabel && spec.resistorLabel !== 'Rth' ? spec.resistorLabel : (<>R<tspan dy="3" fontSize="9">th</tspan></>)}
          </text>
          <line x1="510" y1="106" x2="615" y2="106" stroke={c.wire} strokeWidth="2.4" />
          <line x1="415" y1="188" x2="615" y2="188" stroke={c.wire} strokeWidth="2.4" />
        </g>
      ) : (
        <g>
          {/* IN Current source on left */}
          <line x1="425" y1="106" x2="425" y2="124" stroke={c.wire} strokeWidth="2.4" />
          <circle cx="425" cy="147" r="22" fill={c.panelBg} stroke={c.current} strokeWidth="2.5" />
          <line x1="425" y1="160" x2="425" y2="136" stroke={c.current} strokeWidth="2.5" />
          <polygon points="419,141 425,131 431,141" fill={c.current} />
          <line x1="425" y1="169" x2="425" y2="188" stroke={c.wire} strokeWidth="2.4" />
          <text x="396" y="151" textAnchor="end" fill={c.current} fontSize="13" fontWeight="700">
            {spec.sourceLabel && spec.sourceLabel !== 'IN' ? spec.sourceLabel : (<>I<tspan dy="3" fontSize="9">N</tspan></>)}
          </text>
          {/* Top & bottom rails */}
          <line x1="425" y1="106" x2="615" y2="106" stroke={c.wire} strokeWidth="2.4" />
          <line x1="425" y1="188" x2="615" y2="188" stroke={c.wire} strokeWidth="2.4" />
          {/* Parallel resistor RN in middle */}
          <line x1="515" y1="106" x2="515" y2="122" stroke={c.wire} strokeWidth="2.2" />
          <polyline points="515,122 506,129 524,137 506,145 524,153 506,161 524,169 515,174" fill="none" stroke={c.resistor} strokeWidth="2.6" />
          <line x1="515" y1="174" x2="515" y2="188" stroke={c.wire} strokeWidth="2.2" />
          <text x="498" y="151" textAnchor="end" fill={c.resistor} fontSize="13" fontWeight="700">
            {spec.resistorLabel && spec.resistorLabel !== 'RN' ? spec.resistorLabel : (<>R<tspan dy="3" fontSize="9">N</tspan></>)}
          </text>
        </g>
      )}

      {/* Terminals a-b & Load RL on right circuit */}
      <circle cx="572" cy="106" r="4.5" fill={c.terminal} />
      <circle cx="572" cy="188" r="4.5" fill={c.terminal} />
      <text x="572" y="94" textAnchor="middle" fill={c.terminal} fontSize="12.5" fontWeight="700">a</text>
      <text x="572" y="206" textAnchor="middle" fill={c.terminal} fontSize="12.5" fontWeight="700">b</text>
      <line x1="615" y1="106" x2="615" y2="122" stroke={c.wire} strokeWidth="2.2" />
      <polyline points="615,122 606,129 624,137 606,145 624,153 606,161 624,169 615,174" fill="none" stroke={c.load} strokeWidth="2.5" />
      <line x1="615" y1="174" x2="615" y2="188" stroke={c.wire} strokeWidth="2.2" />
      <text x="632" y="152" textAnchor="start" fill={c.load} fontSize="12.5" fontWeight="700">
        {spec.loadLabel && spec.loadLabel !== 'RL' ? spec.loadLabel : (<>R<tspan dy="3" fontSize="9">L</tspan></>)}
      </text>

      {spec.footer && !/[*/]/.test(spec.footer) ? (
        <text x="350" y="264" textAnchor="middle" fill={c.sub} fontSize="13" fontWeight="600">{spec.footer}</text>
      ) : isThevenin ? (
        <g>
          <text x="305" y="256" textAnchor="end" fill={c.title} fontSize="13.5" fontWeight="700">
            I<tspan dy="3" fontSize="9.5">L</tspan><tspan dy="-3"> =</tspan>
          </text>
          <text x="358" y="246" textAnchor="middle" fill={c.source} fontSize="12.5" fontWeight="700">
            V<tspan dy="3" fontSize="9">th</tspan>
          </text>
          <line x1="316" y1="252" x2="400" y2="252" stroke={c.sub} strokeWidth="1.4" />
          <text x="358" y="269" textAnchor="middle" fill={c.sub} fontSize="12.5" fontWeight="700">
            R<tspan dy="3" fontSize="9">th</tspan><tspan dy="-3"> + R</tspan><tspan dy="3" fontSize="9">L</tspan>
          </text>
        </g>
      ) : (
        <g>
          <text x="322" y="256" textAnchor="end" fill={c.title} fontSize="13.5" fontWeight="700">
            I<tspan dy="3" fontSize="9.5">L</tspan><tspan dy="-3"> = I</tspan><tspan dy="3" fontSize="9.5">N</tspan><tspan dy="-3"> ×</tspan>
          </text>
          <text x="374" y="246" textAnchor="middle" fill={c.resistor} fontSize="12.5" fontWeight="700">
            R<tspan dy="3" fontSize="9">N</tspan>
          </text>
          <line x1="332" y1="252" x2="416" y2="252" stroke={c.sub} strokeWidth="1.4" />
          <text x="374" y="269" textAnchor="middle" fill={c.sub} fontSize="12.5" fontWeight="700">
            R<tspan dy="3" fontSize="9">N</tspan><tspan dy="-3"> + R</tspan><tspan dy="3" fontSize="9">L</tspan>
          </text>
        </g>
      )}
    </svg>
  );
}

export default function SmartDiagramRenderer({ rawJson, paperMode = false }) {
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const svgContainerRef = useRef(null);

  const parsed = useMemo(() => {
    try {
      const obj = JSON.parse(rawJson);
      if (
        obj &&
        ['right_triangle', 'waveform', 'norton_equivalent', 'thevenin_equivalent', 'series_rlc'].includes(obj.type)
      ) {
        return { ok: true, spec: obj };
      }
      return { ok: false, spec: null };
    } catch {
      return { ok: false, spec: null };
    }
  }, [rawJson]);

  if (!parsed.ok) {
    return (
      <pre className="mermaid-fallback">
        <code>{rawJson}</code>
      </pre>
    );
  }

  const handleCopy = () => {
    navigator.clipboard?.writeText(rawJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadSvg = () => {
    const svgEl = svgContainerRef.current?.querySelector('svg');
    if (!svgEl) return;
    const serialized = new XMLSerializer().serializeToString(svgEl);
    const blob = new Blob([serialized], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${parsed.spec.type}_diagram_${Date.now()}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  const diagramSvg =
    parsed.spec.type === 'right_triangle' ? (
      <RightTriangleSvg spec={parsed.spec} paperMode={paperMode} />
    ) : parsed.spec.type === 'waveform' ? (
      <WaveformSvg spec={parsed.spec} paperMode={paperMode} />
    ) : (
      <CircuitSchematicSvg type={parsed.spec.type} spec={parsed.spec} paperMode={paperMode} />
    );

  return (
    <>
      <div className={`ai-diagram-card ${paperMode ? 'paper' : ''}`}>
        <div className="ai-diagram-header">
          <span className="ai-diagram-badge">📐 Precision Mathematical Diagram</span>
          <div className="ai-diagram-actions">
            <button type="button" onClick={() => setShowSource((s) => !s)}>
              <Code2 size={13} /> {showSource ? 'Diagram' : 'JSON'}
            </button>
            <button type="button" onClick={handleCopy}>
              {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
            </button>
            <button type="button" onClick={handleDownloadSvg}>
              <Download size={13} /> SVG
            </button>
            <button type="button" onClick={() => setZoomOpen(true)}>
              <Maximize2 size={13} />
            </button>
          </div>
        </div>

        {showSource ? (
          <pre className="ai-diagram-source">
            <code>{rawJson}</code>
          </pre>
        ) : (
          <div ref={svgContainerRef} className="ai-diagram-canvas is-inline-svg">
            {diagramSvg}
          </div>
        )}
      </div>

      {zoomOpen && (
        <div className="ai-diagram-modal-backdrop" onClick={() => setZoomOpen(false)}>
          <div className={`ai-diagram-modal ${paperMode ? 'paper' : ''}`} onClick={(e) => e.stopPropagation()}>
            <div className="ai-diagram-modal-bar">
              <span>{parsed.spec.title || 'Precision Diagram'}</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={handleDownloadSvg}>
                  <Download size={14} /> Download SVG
                </button>
                <button type="button" onClick={() => setZoomOpen(false)}>
                  <X size={16} />
                </button>
              </div>
            </div>
            <div className="ai-diagram-modal-body is-inline-svg">{diagramSvg}</div>
          </div>
        </div>
      )}
    </>
  );
}
