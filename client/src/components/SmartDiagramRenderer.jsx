import React, { useMemo, useRef, useState } from 'react';
import { Copy, Check, Download, Maximize2, X, Code2 } from 'lucide-react';
import { solveDcNetlistMna, fmtNum } from '../utils/mathCircuitVerifier';

const SUBSCRIPT_VAR_RE = /^([A-Za-z])(?:_\{?([A-Za-z0-9]+)\}?|([0-9]+|th|eq|max|min|rms|avg|sc|oc|th|in|out|total)|([LNRs]))$/;

function SvgSubText({ text }) {
  const str = String(text ?? '');
  const parts = [];
  const tokenRe = /\b([A-Za-z](?:_\{?[A-Za-z0-9]+\}?|[0-9]+|th|eq|rms|avg|sc|oc|max|min|in|out|total|L|N|R|s))\b/g;
  let last = 0;
  let m;
  let idx = 0;
  while ((m = tokenRe.exec(str)) !== null) {
    if (m.index > last) parts.push(str.slice(last, m.index));
    const tok = m[1];
    const sm = tok.match(SUBSCRIPT_VAR_RE);
    if (sm && (sm[2] || sm[3] || sm[4])) {
      const base = sm[1];
      const sub = sm[2] || sm[3] || sm[4];
      parts.push(
        <React.Fragment key={idx++}>
          {base}
          <tspan dy="3" fontSize="9.5">{sub}</tspan>
          <tspan dy="-3" fontSize="12.5" />
        </React.Fragment>
      );
    } else {
      parts.push(tok);
    }
    last = tokenRe.lastIndex;
  }
  if (last < str.length) parts.push(str.slice(last));
  return <>{parts}</>;
}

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

export function CircuitNetlistSvg({ spec = {}, paperMode = false }) {
  const c = paperMode
    ? {
        bg: '#ffffff',
        panelBg: '#f8fafc',
        title: '#0f172a',
        wire: '#334155',
        source: '#2563eb',
        current: '#059669',
        resistor: '#d97706',
        inductor: '#0284c7',
        capacitor: '#7c3aed',
        diode: '#db2777',
        highlight: '#ef4444',
        node: '#0ea5e9',
        sub: '#475569',
        badgeBg: '#ecfdf5',
        badgeText: '#065f46'
      }
    : {
        bg: '#0b1220',
        panelBg: '#0f172a',
        title: '#f8fafc',
        wire: '#94a3b8',
        source: '#38bdf8',
        current: '#34d399',
        resistor: '#fbbf24',
        inductor: '#60a5fa',
        capacitor: '#c084fc',
        diode: '#f472b6',
        highlight: '#f87171',
        node: '#22d3ee',
        sub: '#cbd5e1',
        badgeBg: 'rgba(16, 185, 129, 0.14)',
        badgeText: '#6ee7b7'
      };

  const nodes = Array.isArray(spec.nodes) ? spec.nodes : [];
  const branches = Array.isArray(spec.branches) ? spec.branches : [];
  const loops = Array.isArray(spec.loops) ? spec.loops : [];

  const nodeMap = useMemo(() => {
    const map = new Map();
    const xs = nodes.map((n) => Number(n.x) || 0);
    const ys = nodes.map((n) => Number(n.y) || 0);
    const minX = xs.length ? Math.min(...xs) : 0;
    const minY = ys.length ? Math.min(...ys) : 0;
    const maxX = xs.length ? Math.max(...xs) : 2;
    const maxY = ys.length ? Math.max(...ys) : 1;
    const spanX = Math.max(1, maxX - minX);
    const spanY = Math.max(1, maxY - minY);
    const stepX = Math.min(185, Math.max(130, 520 / spanX));
    const stepY = Math.min(155, Math.max(115, 250 / spanY));
    const padX = 95;
    const padY = 82;

    for (const n of nodes) {
      map.set(String(n.id), {
        ...n,
        px: padX + ((Number(n.x) || 0) - minX) * stepX,
        py: padY + ((Number(n.y) || 0) - minY) * stepY
      });
    }
    const width = Math.max(540, padX * 2 + spanX * stepX);
    const height = Math.max(290, padY + spanY * stepY + 95);
    return { map, width, height, padX, padY, stepX, stepY, minX, minY };
  }, [nodes]);

  const mnaSummary = useMemo(() => {
    if (spec.verify === false) return null;
    const hasNumeric = branches.some((b) => (b.kind === 'resistor' || b.kind === 'vsource' || b.kind === 'isource') && Number.isFinite(Number(b.value)));
    if (!hasNumeric) return null;
    const res = solveDcNetlistMna({ branches, refNode: spec.refNode });
    if (!res.ok) return null;
    const nodeEntries = Object.entries(res.nodeVoltages)
      .filter(([k]) => k !== res.refNode)
      .slice(0, 4)
      .map(([k, v]) => `V(${k})=${fmtNum(v)}V`);
    return nodeEntries.length ? `MNA Verified: ${nodeEntries.join(' · ')}` : null;
  }, [branches, spec.verify, spec.refNode]);

  const degreeMap = useMemo(() => {
    const counts = new Map();
    for (const b of branches) {
      if (b.kind === 'open') continue;
      counts.set(String(b.from), (counts.get(String(b.from)) || 0) + 1);
      counts.set(String(b.to), (counts.get(String(b.to)) || 0) + 1);
    }
    return counts;
  }, [branches]);

  return (
    <svg
      viewBox={`0 0 ${nodeMap.width} ${nodeMap.height}`}
      width="100%"
      data-smart-diagram="true"
      style={{ display: 'block', background: c.bg, borderRadius: '8px' }}
    >
      <text x={nodeMap.width / 2} y="30" textAnchor="middle" fill={c.title} fontSize="15.5" fontWeight="700">
        {spec.title || 'Network Schematic'}
      </text>

      {branches.map((b, idx) => {
        const u = nodeMap.map.get(String(b.from));
        const v = nodeMap.map.get(String(b.to));
        if (!u || !v) return null;
        const mx = (u.px + v.px) / 2;
        const my = (u.py + v.py) / 2;
        const dx = v.px - u.px;
        const dy = v.py - u.py;
        const len = Math.hypot(dx, dy);
        if (len < 1) return null;
        const angle = (Math.atan2(dy, dx) * 180) / Math.PI;
        const halfComp = Math.min(34, len * 0.28);
        const kind = String(b.kind || 'wire').toLowerCase();
        const strokeCol = b.highlight ? c.highlight : kind === 'resistor' ? c.resistor : kind === 'vsource' ? c.source : kind === 'isource' ? c.current : kind === 'inductor' ? c.inductor : kind === 'capacitor' ? c.capacitor : kind === 'diode' ? c.diode : c.wire;

        // Place branch label neatly outside component symbols (clear of r=20 source rims)
        const nx = -dy / len;
        const ny = dx / len;
        const isVertical = Math.abs(dy) > Math.abs(dx);
        const isSource = kind === 'vsource' || kind === 'isource';
        const vertOffset = isSource ? 38 : 26;
        const horizOffset = isSource ? -32 : -24;
        const onRightSide = mx > nodeMap.width / 2;
        const lx = mx + (isVertical ? (onRightSide ? vertOffset : -vertOffset) : nx * horizOffset);
        const ly = my + (isVertical ? 4 : ny * horizOffset);
        const labelAnchor = isVertical ? (onRightSide ? 'start' : 'end') : 'middle';
        const labelText = b.label || (b.value !== undefined ? `${b.value}${kind === 'resistor' ? 'Ω' : kind === 'vsource' ? 'V' : kind === 'isource' ? 'A' : ''}` : '');

        return (
          <g key={idx}>
            {kind === 'wire' ? (
              <line x1={u.px} y1={u.py} x2={v.px} y2={v.py} stroke={strokeCol} strokeWidth="2.4" />
            ) : (
              <g transform={`translate(${mx}, ${my}) rotate(${angle})`}>
                <line x1={-len / 2} y1="0" x2={-halfComp} y2="0" stroke={c.wire} strokeWidth="2.4" />
                <line x1={halfComp} y1="0" x2={len / 2} y2="0" stroke={c.wire} strokeWidth="2.4" />

                {kind === 'resistor' && (
                  <polyline
                    points={`${-halfComp},0 ${-halfComp * 0.72},-9 ${-halfComp * 0.43},9 ${-halfComp * 0.14},-9 ${halfComp * 0.14},9 ${halfComp * 0.43},-9 ${halfComp * 0.72},9 ${halfComp},0`}
                    fill="none"
                    stroke={strokeCol}
                    strokeWidth="2.6"
                    strokeLinejoin="round"
                  />
                )}
                {kind === 'inductor' && (
                  <path
                    d={`M ${-halfComp} 0 Q ${-halfComp * 0.75} -16 ${-halfComp * 0.5} 0 Q ${-halfComp * 0.25} -16 0 0 Q ${halfComp * 0.25} -16 ${halfComp * 0.5} 0 Q ${halfComp * 0.75} -16 ${halfComp} 0`}
                    fill="none"
                    stroke={strokeCol}
                    strokeWidth="2.6"
                  />
                )}
                {kind === 'capacitor' && (
                  <>
                    <line x1={-6} y1="-15" x2={-6} y2="15" stroke={strokeCol} strokeWidth="3" />
                    <line x1={6} y1="-15" x2={6} y2="15" stroke={strokeCol} strokeWidth="3" />
                    <line x1={-halfComp} y1="0" x2={-6} y2="0" stroke={c.wire} strokeWidth="2.4" />
                    <line x1={6} y1="0" x2={halfComp} y2="0" stroke={c.wire} strokeWidth="2.4" />
                  </>
                )}
                {kind === 'vsource' && (
                  <>
                    <circle cx="0" cy="0" r="20" fill={c.panelBg} stroke={strokeCol} strokeWidth="2.6" />
                    <text x="10" y="4" textAnchor="middle" fill={c.title} fontSize="13" fontWeight="800">+</text>
                    <text x="-10" y="4" textAnchor="middle" fill={c.title} fontSize="14" fontWeight="800">−</text>
                  </>
                )}
                {kind === 'isource' && (
                  <>
                    <circle cx="0" cy="0" r="20" fill={c.panelBg} stroke={strokeCol} strokeWidth="2.6" />
                    <line x1="-11" y1="0" x2="8" y2="0" stroke={strokeCol} strokeWidth="2.5" />
                    <polygon points="6,-5 14,0 6,5" fill={strokeCol} />
                  </>
                )}
                {kind === 'diode' && (
                  <>
                    <polygon points="-10,-11 10,0 -10,11" fill={strokeCol} />
                    <line x1="10" y1="-11" x2="10" y2="11" stroke={strokeCol} strokeWidth="2.8" />
                  </>
                )}
                {kind === 'switch' && (
                  <>
                    <circle cx={-halfComp} cy="0" r="3" fill={c.node} />
                    <circle cx={halfComp} cy="0" r="3" fill={c.node} />
                    {b.closed ? (
                      <line x1={-halfComp} y1="0" x2={halfComp} y2="0" stroke={c.current} strokeWidth="2.8" />
                    ) : (
                      <line x1={-halfComp} y1="0" x2={halfComp * 0.85} y2="-14" stroke={c.highlight} strokeWidth="2.6" />
                    )}
                  </>
                )}
                {kind === 'open' && (
                  <>
                    <circle cx={-halfComp} cy="0" r="4" fill="none" stroke={c.highlight} strokeWidth="2" />
                    <circle cx={halfComp} cy="0" r="4" fill="none" stroke={c.highlight} strokeWidth="2" />
                  </>
                )}
              </g>
            )}

            {labelText && (
              <text
                x={lx}
                y={ly}
                textAnchor={labelAnchor}
                fill={strokeCol}
                fontSize="12.5"
                fontWeight="700"
              >
                <SvgSubText text={labelText} />
              </text>
            )}

            {b.currentLabel && (
              <text
                x={mx}
                y={my + (Math.abs(dy) > Math.abs(dx) ? 0 : 20)}
                textAnchor="middle"
                fill={c.current}
                fontSize="11.5"
                fontWeight="700"
              >
                <SvgSubText text={b.currentLabel} />
              </text>
            )}
          </g>
        );
      })}

      {/* Node dots, labels & ground symbols */}
      {[...nodeMap.map.values()].map((n, idx) => {
        const deg = degreeMap.get(String(n.id)) || 0;
        const isTerminal = n.terminal || deg === 1;
        return (
          <g key={idx}>
            {(deg >= 3 || isTerminal) && (
              <circle
                cx={n.px}
                cy={n.py}
                r={isTerminal ? 5 : 4}
                fill={isTerminal ? c.bg : c.node}
                stroke={c.node}
                strokeWidth="2.2"
              />
            )}
            {n.label && (
              <text x={n.px + 10} y={n.py - 10} fill={c.node} fontSize="12.5" fontWeight="700">
                <SvgSubText text={n.label} />
              </text>
            )}
            {n.ground && (
              <g transform={`translate(${n.px}, ${n.py})`}>
                <line x1="0" y1="0" x2="0" y2="12" stroke={c.wire} strokeWidth="2" />
                <line x1="-12" y1="12" x2="12" y2="12" stroke={c.wire} strokeWidth="2.2" />
                <line x1="-8" y1="17" x2="8" y2="17" stroke={c.wire} strokeWidth="2" />
                <line x1="-4" y1="22" x2="4" y2="22" stroke={c.wire} strokeWidth="1.8" />
              </g>
            )}
          </g>
        );
      })}

      {/* Mesh loop arrows */}
      {loops.map((lp, idx) => {
        const px = nodeMap.padX + ((Number(lp.x) || 0.5) - nodeMap.minX) * nodeMap.stepX;
        const py = nodeMap.padY + ((Number(lp.y) || 0.5) - nodeMap.minY) * nodeMap.stepY;
        const ccw = lp.dir === 'ccw';
        return (
          <g key={idx} transform={`translate(${px}, ${py})`}>
            <path
              d={ccw ? 'M 14 -10 A 18 18 0 1 0 14 10' : 'M -14 -10 A 18 18 0 1 1 -14 10'}
              fill="none"
              stroke={c.current}
              strokeWidth="2"
              strokeDasharray="3 2"
            />
            <polygon
              points={ccw ? '10,12 18,12 15,4' : '-10,12 -18,12 -15,4'}
              fill={c.current}
            />
            {lp.label && (
              <text x="0" y="4" textAnchor="middle" fill={c.current} fontSize="12" fontWeight="700">
                <SvgSubText text={lp.label} />
              </text>
            )}
          </g>
        );
      })}

      {(spec.footer || mnaSummary) && (
        <text x={nodeMap.width / 2} y={nodeMap.height - 20} textAnchor="middle" fill={mnaSummary && !spec.footer ? c.badgeText : c.sub} fontSize="12.5" fontWeight="700">
          <SvgSubText text={spec.footer || mnaSummary} />
        </text>
      )}
    </svg>
  );
}

function PhasorDiagramSvg({ spec = {}, paperMode = false }) {
  const c = getPalette(paperMode);
  const cx = 240;
  const cy = 175;
  const maxR = 115;
  const vectors = Array.isArray(spec.vectors) ? spec.vectors : [];
  const maxMag = Math.max(1, ...vectors.map((v) => Math.abs(Number(v.mag) || 1)));
  const colors = paperMode
    ? ['#2563eb', '#059669', '#d97706', '#dc2626', '#7c3aed']
    : ['#38bdf8', '#34d399', '#fbbf24', '#f87171', '#c084fc'];

  return (
    <svg viewBox="0 0 560 325" width="100%" data-smart-diagram="true" style={{ display: 'block', background: c.bg, borderRadius: '8px' }}>
      <text x="280" y="30" textAnchor="middle" fill={c.title} fontSize="15.5" fontWeight="700">
        {spec.title || 'AC Phasor Diagram'}
      </text>
      <line x1={cx - 140} y1={cy} x2={cx + 155} y2={cy} stroke={c.axis} strokeWidth="1.5" strokeDasharray="4 4" />
      <line x1={cx} y1={cy + 125} x2={cx} y2={cy - 130} stroke={c.axis} strokeWidth="1.5" strokeDasharray="4 4" />
      <text x={cx + 162} y={cy + 4} fill={c.axisText} fontSize="11.5" fontWeight="600">Ref (0°)</text>
      <text x={cx} y={cy - 136} textAnchor="middle" fill={c.axisText} fontSize="11.5" fontWeight="600">+j (90°)</text>

      {vectors.map((vec, idx) => {
        const mag = Number(vec.mag) || 0.8;
        const deg = Number(vec.angleDeg) || 0;
        const rad = (deg * Math.PI) / 180;
        const r = Math.max(36, (mag / maxMag) * maxR);
        const ex = cx + r * Math.cos(rad);
        const ey = cy - r * Math.sin(rad);
        const col = vec.color || colors[idx % colors.length];
        const ux = Math.cos(rad);
        const uy = -Math.sin(rad);
        const p1x = ex - 10 * ux - 4.5 * uy;
        const p1y = ey - 10 * uy + 4.5 * ux;
        const p2x = ex - 10 * ux + 4.5 * uy;
        const p2y = ey - 10 * uy - 4.5 * ux;
        return (
          <g key={idx}>
            <line x1={cx} y1={cy} x2={ex} y2={ey} stroke={col} strokeWidth="3" strokeLinecap="round" />
            <polygon points={`${ex},${ey} ${p1x},${p1y} ${p2x},${p2y}`} fill={col} />
            <text x={ex + ux * 16} y={ey + uy * 16 + 4} textAnchor={ux >= -0.1 ? 'start' : 'end'} fill={col} fontSize="12.5" fontWeight="700">
              <SvgSubText text={vec.label || `P${idx + 1} (${deg}°)`} />
            </text>
          </g>
        );
      })}

      <circle cx={cx} cy={cy} r="4" fill={c.title} />
      {spec.footer && (
        <text x="280" y="306" textAnchor="middle" fill={c.footer} fontSize="13" fontWeight="600">
          <SvgSubText text={spec.footer} />
        </text>
      )}
    </svg>
  );
}

function DsaTraceSvg({ spec = {}, paperMode = false }) {
  const c = getPalette(paperMode);
  const mode = String(spec.structure || spec.variant || 'array').toLowerCase();
  const items = Array.isArray(spec.items) ? spec.items : [];
  const pointers = Array.isArray(spec.pointers) ? spec.pointers : [];
  const cardFill = paperMode ? '#f1f5f9' : '#111c33';
  const border = paperMode ? '#94a3b8' : '#334155';

  if (mode === 'linked_list') {
    const startX = 36;
    const nodeW = 92;
    const gap = 36;
    const totalW = Math.max(540, startX * 2 + items.length * (nodeW + gap) + 55);
    return (
      <svg viewBox={`0 0 ${totalW} 210`} width="100%" data-smart-diagram="true" style={{ display: 'block', background: c.bg, borderRadius: '8px' }}>
        <text x={totalW / 2} y="30" textAnchor="middle" fill={c.title} fontSize="15.5" fontWeight="700">
          {spec.title || 'Linked List State'}
        </text>
        {items.map((item, i) => {
          const val = typeof item === 'object' ? item.value : item;
          const x = startX + i * (nodeW + gap);
          const y = 86;
          const isHl = typeof item === 'object' && item.highlight;
          const col = isHl ? c.angle : c.base;
          return (
            <g key={i}>
              <rect x={x} y={y} width={nodeW} height="44" rx="7" fill={cardFill} stroke={col} strokeWidth="2.2" />
              <line x1={x + 56} y1={y} x2={x + 56} y2={y + 44} stroke={col} strokeWidth="1.8" />
              <text x={x + 28} y={y + 27} textAnchor="middle" fill={c.title} fontSize="14" fontWeight="700">{String(val)}</text>
              <circle cx={x + 74} cy={y + 22} r="4" fill={c.hyp} />
              <line x1={x + 78} y1={y + 22} x2={x + nodeW + gap - 6} y2={y + 22} stroke={c.hyp} strokeWidth="2.2" />
              <polygon points={`${x + nodeW + gap - 8},${y + 17} ${x + nodeW + gap},${y + 22} ${x + nodeW + gap - 8},${y + 27}`} fill={c.hyp} />
            </g>
          );
        })}
        <text x={startX + items.length * (nodeW + gap) + 22} y="113" textAnchor="middle" fill={c.height} fontSize="13.5" fontWeight="800">NULL</text>
        {pointers.map((p, idx) => {
          const px = startX + (Number(p.index) || 0) * (nodeW + gap) + 46;
          return (
            <g key={idx}>
              <text x={px} y="62" textAnchor="middle" fill={c.angle} fontSize="12.5" fontWeight="700">{p.label}</text>
              <line x1={px} y1="67" x2={px} y2="83" stroke={c.angle} strokeWidth="2" />
            </g>
          );
        })}
        {spec.footer && (
          <text x={totalW / 2} y="182" textAnchor="middle" fill={c.footer} fontSize="12.5" fontWeight="600">{spec.footer}</text>
        )}
      </svg>
    );
  }

  // Default: Array / Stack / Queue trace
  const boxW = Math.min(72, Math.max(48, 460 / Math.max(1, items.length)));
  const totalW = Math.max(540, items.length * boxW + 90);
  const startX = (totalW - items.length * boxW) / 2;
  const y = 92;

  return (
    <svg viewBox={`0 0 ${totalW} 230`} width="100%" data-smart-diagram="true" style={{ display: 'block', background: c.bg, borderRadius: '8px' }}>
      <text x={totalW / 2} y="30" textAnchor="middle" fill={c.title} fontSize="15.5" fontWeight="700">
        {spec.title || 'Array / Trace State'}
      </text>
      {items.map((item, i) => {
        const val = typeof item === 'object' ? item.value : item;
        const isHl = typeof item === 'object' && item.highlight;
        const x = startX + i * boxW;
        return (
          <g key={i}>
            <rect x={x} y={y} width={boxW} height="48" fill={isHl ? (paperMode ? '#fef3c7' : 'rgba(251, 191, 36, 0.16)') : cardFill} stroke={isHl ? c.angle : border} strokeWidth="2" />
            <text x={x + boxW / 2} y={y + 30} textAnchor="middle" fill={c.title} fontSize="14.5" fontWeight="700">{String(val)}</text>
            <text x={x + boxW / 2} y={y + 66} textAnchor="middle" fill={c.axisText} fontSize="11.5" fontWeight="600">{i}</text>
          </g>
        );
      })}
      {pointers.map((p, idx) => {
        const px = startX + (Number(p.index) || 0) * boxW + boxW / 2;
        return (
          <g key={idx}>
            <text x={px} y={y - 26} textAnchor="middle" fill={c.hyp} fontSize="12.5" fontWeight="700">{p.label}</text>
            <line x1={px} y1={y - 20} x2={px} y2={y - 4} stroke={c.hyp} strokeWidth="2" />
            <polygon points={`${px - 4},${y - 8} ${px},${y - 1} ${px + 4},${y - 8}`} fill={c.hyp} />
          </g>
        );
      })}
      {spec.footer && (
        <text x={totalW / 2} y="204" textAnchor="middle" fill={c.footer} fontSize="12.5" fontWeight="600">{spec.footer}</text>
      )}
    </svg>
  );
}

function FreeBodySvg({ spec = {}, paperMode = false }) {
  const c = getPalette(paperMode);
  const cx = 270;
  const cy = 155;
  const forces = Array.isArray(spec.forces) ? spec.forces : [];
  const colors = paperMode
    ? ['#dc2626', '#2563eb', '#059669', '#d97706']
    : ['#f87171', '#38bdf8', '#34d399', '#fbbf24'];
  return (
    <svg viewBox="0 0 540 310" width="100%" data-smart-diagram="true" style={{ display: 'block', background: c.bg, borderRadius: '8px' }}>
      <text x="270" y="30" textAnchor="middle" fill={c.title} fontSize="15.5" fontWeight="700">
        {spec.title || 'Free Body Diagram'}
      </text>
      <rect x={cx - 32} y={cy - 24} width="64" height="48" rx="8" fill={paperMode ? '#e2e8f0' : '#1e293b'} stroke={c.base} strokeWidth="2.4" />
      <text x={cx} y={cy + 5} textAnchor="middle" fill={c.title} fontSize="13.5" fontWeight="700">{spec.bodyLabel || 'm'}</text>
      {forces.map((f, idx) => {
        const rad = ((Number(f.angleDeg) || 0) * Math.PI) / 180;
        const len = 78;
        const sx = cx + Math.cos(rad) * 28;
        const sy = cy - Math.sin(rad) * 28;
        const ex = cx + Math.cos(rad) * (28 + len);
        const ey = cy - Math.sin(rad) * (28 + len);
        const ux = Math.cos(rad);
        const uy = -Math.sin(rad);
        const col = f.color || colors[idx % colors.length];
        return (
          <g key={idx}>
            <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={col} strokeWidth="3" strokeLinecap="round" />
            <polygon points={`${ex},${ey} ${ex - 10 * ux - 5 * uy},${ey - 10 * uy + 5 * ux} ${ex - 10 * ux + 5 * uy},${ey - 10 * uy - 5 * ux}`} fill={col} />
            <text x={ex + ux * 16} y={ey + uy * 16 + 4} textAnchor="middle" fill={col} fontSize="12.5" fontWeight="700">
              <SvgSubText text={f.label || `F${idx + 1}`} />
            </text>
          </g>
        );
      })}
      {spec.footer && (
        <text x="270" y="290" textAnchor="middle" fill={c.footer} fontSize="12.5" fontWeight="600">{spec.footer}</text>
      )}
    </svg>
  );
}

export default function SmartDiagramRenderer({ rawJson, paperMode = false, compactInDeck = false }) {
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const svgContainerRef = useRef(null);

  const parsed = useMemo(() => {
    try {
      const obj = JSON.parse(rawJson);
      if (
        obj &&
        [
          'right_triangle',
          'waveform',
          'norton_equivalent',
          'thevenin_equivalent',
          'series_rlc',
          'circuit_netlist',
          'phasor_diagram',
          'dsa_trace',
          'fbd'
        ].includes(obj.type)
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
    ) : parsed.spec.type === 'circuit_netlist' ? (
      <CircuitNetlistSvg spec={parsed.spec} paperMode={paperMode} />
    ) : parsed.spec.type === 'phasor_diagram' ? (
      <PhasorDiagramSvg spec={parsed.spec} paperMode={paperMode} />
    ) : parsed.spec.type === 'dsa_trace' ? (
      <DsaTraceSvg spec={parsed.spec} paperMode={paperMode} />
    ) : parsed.spec.type === 'fbd' ? (
      <FreeBodySvg spec={parsed.spec} paperMode={paperMode} />
    ) : (
      <CircuitSchematicSvg type={parsed.spec.type} spec={parsed.spec} paperMode={paperMode} />
    );

  return (
    <>
      {compactInDeck ? (
        <div className="ai-diagram-deck-inner">
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '6px', marginBottom: '4px' }}>
            <button type="button" className="step-deck-mini-btn" onClick={() => setShowSource((s) => !s)}>
              <Code2 size={12} /> {showSource ? 'Diagram' : 'JSON'}
            </button>
            <button type="button" className="step-deck-mini-btn" onClick={handleDownloadSvg}>
              <Download size={12} /> SVG
            </button>
            <button type="button" className="step-deck-mini-btn" onClick={() => setZoomOpen(true)} title="Expand diagram">
              <Maximize2 size={12} />
            </button>
          </div>
          {showSource ? (
            <pre className="ai-diagram-source">
              <code>{rawJson}</code>
            </pre>
          ) : (
            <div ref={svgContainerRef} className="ai-diagram-canvas is-inline-svg is-compact-in-deck">
              {diagramSvg}
            </div>
          )}
        </div>
      ) : (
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
      )}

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
