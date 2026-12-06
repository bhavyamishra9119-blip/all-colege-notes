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

export default function SmartDiagramRenderer({ rawJson, paperMode = false }) {
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const svgContainerRef = useRef(null);

  const parsed = useMemo(() => {
    try {
      const obj = JSON.parse(rawJson);
      if (obj && (obj.type === 'right_triangle' || obj.type === 'waveform')) {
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
    ) : (
      <WaveformSvg spec={parsed.spec} paperMode={paperMode} />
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
