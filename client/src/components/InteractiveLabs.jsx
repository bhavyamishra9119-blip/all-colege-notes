import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Play,
  Pause,
  SkipBack,
  SkipForward,
  RotateCcw,
  Cpu,
  Grid,
  Activity,
  Terminal,
  HelpCircle,
  CheckCircle2,
  XCircle,
  Code2,
  Copy,
  Check
} from 'lucide-react';
import InteractiveTheveninLab from './InteractiveTheveninLab';

/* ============================================================================
 * Shared Theme Tokens (Cyber Dark vs Digital Light)
 * ============================================================================ */
function getLabTheme(paperMode = false) {
  if (paperMode) {
    return {
      bg: '#ffffff',
      surface: '#f8fafc',
      surfaceAlt: '#eff6ff',
      border: '#cbd5e1',
      text: '#0f172a',
      muted: '#475569',
      accent: '#2563eb',
      accentSoft: 'rgba(37, 99, 235, 0.12)',
      high: '#16a34a',
      highSoft: 'rgba(22, 163, 74, 0.14)',
      warn: '#d97706',
      wireOff: '#94a3b8',
      wireOn: '#16a34a',
      canvasBg: '#f8fafc'
    };
  }
  return {
    bg: '#09111f',
    surface: '#111c33',
    surfaceAlt: '#162442',
    border: '#1e3a5f',
    text: '#e2e8f0',
    muted: '#94a3b8',
    accent: '#38bdf8',
    accentSoft: 'rgba(56, 189, 248, 0.15)',
    high: '#22c55e',
    highSoft: 'rgba(34, 197, 94, 0.16)',
    warn: '#fbbf24',
    wireOff: '#475569',
    wireOn: '#22c55e',
    canvasBg: '#060c18'
  };
}

function LabShell({ title, subtitle, badge, icon: Icon, rawJson, paperMode, headerExtra, children }) {
  const t = getLabTheme(paperMode);
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!rawJson) return;
    navigator.clipboard?.writeText(rawJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="interactive-lab-shell"
      style={{
        background: t.bg,
        border: `1.5px solid ${t.border}`,
        borderRadius: '14px',
        margin: '14px 0',
        color: t.text,
        overflow: 'hidden',
        boxShadow: paperMode
          ? '0 4px 16px rgba(15, 23, 42, 0.06)'
          : '0 8px 28px rgba(0, 0, 0, 0.35)'
      }}
    >
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '10px 14px',
          background: t.surface,
          borderBottom: `1px solid ${t.border}`
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', minWidth: 0 }}>
          {Icon && <Icon size={16} style={{ color: t.accent, flexShrink: 0 }} />}
          <div>
            <div style={{ fontWeight: 800, fontSize: '0.94rem', color: t.text, lineHeight: 1.25 }}>
              {title}
            </div>
            {subtitle && (
              <div style={{ fontSize: '0.76rem', color: t.muted, marginTop: '2px' }}>
                {subtitle}
              </div>
            )}
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '6px' }}>
          {badge && (
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '3px 8px',
                borderRadius: '999px',
                background: t.accentSoft,
                color: t.accent,
                border: `1px solid ${t.border}`
              }}
            >
              {badge}
            </span>
          )}
          {headerExtra}
          {rawJson && (
            <>
              <button
                type="button"
                onClick={() => setShowSource((s) => !s)}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  padding: '4px 8px',
                  borderRadius: '6px',
                  border: `1px solid ${t.border}`,
                  background: 'transparent',
                  color: t.muted,
                  cursor: 'pointer'
                }}
              >
                <Code2 size={12} /> {showSource ? 'Lab' : 'Spec'}
              </button>
              <button
                type="button"
                onClick={handleCopy}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '4px',
                  fontSize: '0.74rem',
                  fontWeight: 600,
                  padding: '4px 8px',
                  borderRadius: '6px',
                  border: `1px solid ${t.border}`,
                  background: 'transparent',
                  color: t.muted,
                  cursor: 'pointer'
                }}
              >
                {copied ? <Check size={12} /> : <Copy size={12} />}
              </button>
            </>
          )}
        </div>
      </div>

      {showSource && rawJson ? (
        <pre
          style={{
            margin: 0,
            padding: '12px',
            fontSize: '0.78rem',
            overflowX: 'auto',
            background: t.canvasBg,
            color: t.text
          }}
        >
          <code>{rawJson}</code>
        </pre>
      ) : (
        <div style={{ padding: '12px 14px' }}>{children}</div>
      )}
    </div>
  );
}

/* ============================================================================
 * 1. LOGIC GATE & UNIVERSAL REALIZATION SANDBOX
 * ============================================================================ */
const GATE_DEFS = {
  NOT: { ic: 'IC 7404', expr: "Y = A'", desc: 'Inverter: Outputs complement of A.', unary: true, fn: (a) => (a ? 0 : 1) },
  AND: { ic: 'IC 7408', expr: 'Y = A · B', desc: 'Output is 1 ONLY when both A and B are 1.', fn: (a, b) => (a & b) },
  OR: { ic: 'IC 7432', expr: 'Y = A + B', desc: 'Output is 1 when at least one input is 1.', fn: (a, b) => (a | b) },
  NAND: { ic: 'IC 7400', expr: "Y = (A · B)'", desc: 'Universal Gate: Output is 0 ONLY when both inputs are 1.', fn: (a, b) => (a & b ? 0 : 1) },
  NOR: { ic: 'IC 7402', expr: "Y = (A + B)'", desc: 'Universal Gate: Output is 1 ONLY when both inputs are 0.', fn: (a, b) => (a | b ? 0 : 1) },
  XOR: { ic: 'IC 7486', expr: 'Y = A ⊕ B', desc: 'Inequality Detector: Output is 1 when inputs differ.', fn: (a, b) => (a ^ b) },
  XNOR: { ic: 'IC 74266', expr: "Y = (A ⊕ B)'", desc: 'Equality Detector: Output is 1 when inputs are IDENTICAL.', fn: (a, b) => (a ^ b ? 0 : 1) },
  NAND4_XOR: { ic: '4× IC 7400', expr: "Y = ((A·Y₁)' · (B·Y₁)')' = A ⊕ B", desc: 'Universal 4-NAND realization of XOR. Click any gate G1–G4 to inspect its proof.', fn: (a, b) => (a ^ b) },
  NAND5_XNOR: { ic: '5× IC 7400', expr: "Y = (A ⊕ B)' via Inverter G5", desc: 'Universal 5-NAND XNOR (4-NAND XOR followed by 1 NAND inverter).', fn: (a, b) => (a ^ b ? 0 : 1) }
};

function renderSingleGateSymbol(gate, x, y, stroke) {
  if (gate === 'NOT') {
    return (
      <g stroke={stroke} strokeWidth="2.5" fill="none">
        <polygon points={`${x},${y - 22} ${x + 42},${y} ${x},${y + 22}`} />
        <circle cx={x + 48} cy={y} r="5.5" />
      </g>
    );
  }
  const hasBubble = gate === 'NAND' || gate === 'NOR' || gate === 'XNOR';
  const hasXorArc = gate === 'XOR' || gate === 'XNOR';
  const isOrShape = gate === 'OR' || gate === 'NOR' || gate === 'XOR' || gate === 'XNOR';

  return (
    <g stroke={stroke} strokeWidth="2.5" fill="none">
      {hasXorArc && (
        <path d={`M ${x - 8} ${y - 22} Q ${x + 4} ${y} ${x - 8} ${y + 22}`} />
      )}
      {isOrShape ? (
        <path
          d={`M ${x} ${y - 22} Q ${x + 12} ${y} ${x} ${y + 22} Q ${x + 34} ${y + 22} ${x + 52} ${y} Q ${x + 34} ${y - 22} ${x} ${y - 22} Z`}
        />
      ) : (
        <path
          d={`M ${x} ${y - 22} L ${x + 24} ${y - 22} A 22 22 0 0 1 ${x + 24} ${y + 22} L ${x} ${y + 22} Z`}
        />
      )}
      {hasBubble && <circle cx={x + 58} cy={y} r="5.5" />}
    </g>
  );
}

export function LogicGateLab({ spec = {}, rawJson, paperMode = false }) {
  const t = getLabTheme(paperMode);
  const gates = Object.keys(GATE_DEFS);
  const initialGate = GATE_DEFS[spec.defaultGate] ? spec.defaultGate : 'XNOR';

  const [gate, setGate] = useState(initialGate);
  const [a, setA] = useState(1);
  const [b, setB] = useState(0);
  const [selectedNand, setSelectedNand] = useState('G4');
  const [quizMode, setQuizMode] = useState(false);
  const [guess, setGuess] = useState(null);

  const def = GATE_DEFS[gate];
  const y1 = a & b ? 0 : 1;
  const y2 = a & y1 ? 0 : 1;
  const y3 = b & y1 ? 0 : 1;
  const y4 = y2 & y3 ? 0 : 1;
  const out = gate === 'NAND5_XNOR' ? (y4 ? 0 : 1) : def.fn(a, b);
  const isNandCircuit = gate === 'NAND4_XOR' || gate === 'NAND5_XNOR';

  const wireColor = (val) => (val ? t.wireOn : t.wireOff);

  const rows = def.unary
    ? [
        { a: 0, b: null, y: def.fn(0, 0) },
        { a: 1, b: null, y: def.fn(1, 0) }
      ]
    : [
        { a: 0, b: 0, y: def.fn(0, 0) },
        { a: 0, b: 1, y: def.fn(0, 1) },
        { a: 1, b: 0, y: def.fn(1, 0) },
        { a: 1, b: 1, y: def.fn(1, 1) }
      ];

  const nandGateInfo = {
    G1: { title: `Gate G1: Y₁ = (A · B)' = ${y1}`, detail: `Inputs A=${a}, B=${b} → NAND gives (${a}·${b})' = ${y1}.` },
    G2: { title: `Gate G2: Y₂ = (A · Y₁)' = ${y2}`, detail: `Inputs A=${a}, Y₁=${y1} → isolates A·B' minterm branch.` },
    G3: { title: `Gate G3: Y₃ = (B · Y₁)' = ${y3}`, detail: `Inputs B=${b}, Y₁=${y1} → isolates A'·B minterm branch.` },
    G4: { title: `Gate G4: Y₄ = (Y₂ · Y₃)' = ${y4}`, detail: `By De Morgan's Law: (${y2}·${y3})' = A·B' + A'·B = A ⊕ B.` },
    G5: { title: `Gate G5 (Inverter): Y = (Y₄ · Y₄)' = ${out}`, detail: `Ties inputs of NAND 5 together to invert XOR → XNOR.` }
  }[selectedNand] || {};

  const resetGuess = (nextA, nextB, nextGate = gate) => {
    setA(nextA);
    if (nextB !== null) setB(nextB);
    setGate(nextGate);
    setGuess(null);
  };

  return (
    <LabShell
      title={spec.title || 'Logic Gate & De Morgan Equivalence Sandbox'}
      subtitle="Toggle inputs A & B or click a truth table row to simulate live wire states."
      badge={def.ic}
      icon={Cpu}
      rawJson={rawJson}
      paperMode={paperMode}
      headerExtra={
        <button
          type="button"
          onClick={() => {
            setQuizMode((q) => !q);
            setGuess(null);
          }}
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '5px',
            fontSize: '0.74rem',
            fontWeight: 700,
            padding: '4px 10px',
            borderRadius: '999px',
            border: `1px solid ${quizMode ? t.warn : t.border}`,
            background: quizMode ? 'rgba(245, 158, 11, 0.16)' : 'transparent',
            color: quizMode ? t.warn : t.muted,
            cursor: 'pointer'
          }}
        >
          <HelpCircle size={13} /> {quizMode ? 'Quiz Active' : 'Quiz Me'}
        </button>
      }
    >
      {/* Gate Selector Pills */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px', marginBottom: '12px' }}>
        {gates.map((g) => {
          const active = g === gate;
          return (
            <button
              key={g}
              type="button"
              onClick={() => resetGuess(a, b, g)}
              style={{
                padding: '5px 10px',
                borderRadius: '999px',
                fontSize: '0.76rem',
                fontWeight: 700,
                border: `1px solid ${active ? t.accent : t.border}`,
                background: active ? t.accentSoft : t.surface,
                color: active ? t.accent : t.muted,
                cursor: 'pointer'
              }}
            >
              {g === 'NAND4_XOR' ? '4-NAND XOR' : g === 'NAND5_XNOR' ? '5-NAND XNOR' : g}
            </button>
          );
        })}
      </div>

      {/* Responsive Grid: Controls + SVG on Left, Proof + Truth Table on Right */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(265px, 1fr))', gap: '12px' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          {/* Input Toggle Bar */}
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'center',
              justifyContent: 'space-between',
              gap: '8px',
              padding: '10px 12px',
              borderRadius: '10px',
              background: t.surface,
              border: `1px solid ${t.border}`
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span style={{ fontSize: '0.82rem', fontWeight: 700 }}>A =</span>
              <button
                type="button"
                onClick={() => resetGuess(a ? 0 : 1, b)}
                style={{
                  width: '34px',
                  height: '30px',
                  borderRadius: '8px',
                  fontWeight: 800,
                  border: `1.5px solid ${a ? t.high : t.border}`,
                  background: a ? t.highSoft : t.bg,
                  color: a ? t.high : t.muted,
                  cursor: 'pointer'
                }}
              >
                {a}
              </button>
              {!def.unary && (
                <>
                  <span style={{ fontSize: '0.82rem', fontWeight: 700, marginLeft: '6px' }}>B =</span>
                  <button
                    type="button"
                    onClick={() => resetGuess(a, b ? 0 : 1)}
                    style={{
                      width: '34px',
                      height: '30px',
                      borderRadius: '8px',
                      fontWeight: 800,
                      border: `1.5px solid ${b ? t.high : t.border}`,
                      background: b ? t.highSoft : t.bg,
                      color: b ? t.high : t.muted,
                      cursor: 'pointer'
                    }}
                  >
                    {b}
                  </button>
                </>
              )}
            </div>
            {!def.unary && (
              <div style={{ display: 'flex', gap: '4px' }}>
                {[
                  [0, 0],
                  [0, 1],
                  [1, 0],
                  [1, 1]
                ].map(([pa, pb]) => {
                  const isCur = a === pa && b === pb;
                  return (
                    <button
                      key={`${pa}${pb}`}
                      type="button"
                      onClick={() => resetGuess(pa, pb)}
                      style={{
                        padding: '3px 7px',
                        borderRadius: '6px',
                        fontSize: '0.72rem',
                        fontWeight: 700,
                        border: `1px solid ${isCur ? t.accent : t.border}`,
                        background: isCur ? t.accentSoft : 'transparent',
                        color: isCur ? t.accent : t.muted,
                        cursor: 'pointer'
                      }}
                    >
                      {pa}{pb}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Reactive SVG Gate Circuit Canvas */}
          <div
            style={{
              background: t.canvasBg,
              border: `1px solid ${t.border}`,
              borderRadius: '10px',
              padding: '8px',
              overflowX: 'auto'
            }}
          >
            {isNandCircuit ? (
              <svg viewBox={gate === 'NAND5_XNOR' ? '0 0 430 165' : '0 0 365 165'} width="100%" style={{ minWidth: '300px', display: 'block' }}>
                {/* Inputs */}
                <text x="16" y="40" fill={t.accent} fontSize="12" fontWeight="700">A={a}</text>
                <text x="16" y="130" fill={t.accent} fontSize="12" fontWeight="700">B={b}</text>

                {/* Wires to G1 */}
                <path d="M 46 36 H 80 V 72 H 96" fill="none" stroke={wireColor(a)} strokeWidth="2.4" />
                <path d="M 46 126 H 80 V 92 H 96" fill="none" stroke={wireColor(b)} strokeWidth="2.4" />
                {/* Direct wires to G2 / G3 */}
                <path d="M 46 36 H 178" fill="none" stroke={wireColor(a)} strokeWidth="2.4" />
                <path d="M 46 126 H 178" fill="none" stroke={wireColor(b)} strokeWidth="2.4" />
                {/* G1 Output to G2 & G3 */}
                <path d="M 142 82 H 164 V 52 H 178" fill="none" stroke={wireColor(y1)} strokeWidth="2.4" />
                <path d="M 164 82 V 112 H 178" fill="none" stroke={wireColor(y1)} strokeWidth="2.4" />
                {/* G2 & G3 to G4 */}
                <path d="M 224 44 H 250 V 72 H 264" fill="none" stroke={wireColor(y2)} strokeWidth="2.4" />
                <path d="M 224 120 H 250 V 92 H 264" fill="none" stroke={wireColor(y3)} strokeWidth="2.4" />

                {/* Output Wire */}
                {gate === 'NAND5_XNOR' ? (
                  <>
                    <path d="M 310 82 H 335" fill="none" stroke={wireColor(y4)} strokeWidth="2.4" />
                    <path d="M 381 82 H 404" fill="none" stroke={wireColor(out)} strokeWidth="2.4" />
                  </>
                ) : (
                  <path d="M 310 82 H 340" fill="none" stroke={wireColor(out)} strokeWidth="2.4" />
                )}

                {/* Clickable Gate Cards */}
                {[
                  { id: 'G1', x: 96, y: 64, val: y1, lx: 146, ly: 76 },
                  { id: 'G2', x: 178, y: 26, val: y2, lx: 228, ly: 36 },
                  { id: 'G3', x: 178, y: 102, val: y3, lx: 228, ly: 112 },
                  { id: 'G4', x: 264, y: 64, val: y4, lx: 314, ly: 74 }
                ].map((gItem) => {
                  const sel = selectedNand === gItem.id;
                  return (
                    <g key={gItem.id} onClick={() => setSelectedNand(gItem.id)} style={{ cursor: 'pointer' }}>
                      <rect
                        x={gItem.x}
                        y={gItem.y}
                        width="38"
                        height="36"
                        rx="6"
                        fill={sel ? t.accentSoft : t.surface}
                        stroke={sel ? t.accent : t.border}
                        strokeWidth={sel ? '2.2' : '1.4'}
                      />
                      <circle cx={gItem.x + 42} cy={gItem.y + 18} r="4" fill={t.canvasBg} stroke={wireColor(gItem.val)} strokeWidth="2" />
                      <text x={gItem.x + 19} y={gItem.y + 17} textAnchor="middle" fill={t.text} fontSize="11" fontWeight="800">{gItem.id}</text>
                      <text x={gItem.x + 19} y={gItem.y + 30} textAnchor="middle" fill={t.muted} fontSize="9">NAND</text>
                      <circle cx={gItem.lx} cy={gItem.ly + 14} r="8" fill={gItem.val ? t.highSoft : t.surface} stroke={wireColor(gItem.val)} strokeWidth="1.4" />
                      <text x={gItem.lx} y={gItem.ly + 18} textAnchor="middle" fill={wireColor(gItem.val)} fontSize="10" fontWeight="800">{gItem.val}</text>
                    </g>
                  );
                })}

                {gate === 'NAND5_XNOR' && (
                  <g onClick={() => setSelectedNand('G5')} style={{ cursor: 'pointer' }}>
                    <rect
                      x="335"
                      y="64"
                      width="38"
                      height="36"
                      rx="6"
                      fill={selectedNand === 'G5' ? t.accentSoft : t.surface}
                      stroke={selectedNand === 'G5' ? t.accent : t.border}
                      strokeWidth="1.8"
                    />
                    <circle cx="377" cy="82" r="4" fill={t.canvasBg} stroke={wireColor(out)} strokeWidth="2" />
                    <text x="354" y="81" textAnchor="middle" fill={t.text} fontSize="11" fontWeight="800">G5</text>
                    <text x="354" y="94" textAnchor="middle" fill={t.muted} fontSize="9">INV</text>
                  </g>
                )}

                <text
                  x={gate === 'NAND5_XNOR' ? 412 : 346}
                  y="86"
                  fill={quizMode && guess === null ? t.warn : wireColor(out)}
                  fontSize="13"
                  fontWeight="800"
                >
                  Y={quizMode && guess === null ? '?' : out}
                </text>
              </svg>
            ) : (
              <svg viewBox="0 0 280 124" width="100%" style={{ maxWidth: '340px', margin: '0 auto', display: 'block' }}>
                <text x="22" y={def.unary ? 66 : 44} fill={t.accent} fontSize="13" fontWeight="700">A={a}</text>
                {!def.unary && <text x="22" y="88" fill={t.accent} fontSize="13" fontWeight="700">B={b}</text>}

                <line x1="56" y1={def.unary ? 62 : 40} x2="108" y2={def.unary ? 62 : 50} stroke={wireColor(a)} strokeWidth="3" />
                {!def.unary && <line x1="56" y1="84" x2="108" y2="74" stroke={wireColor(b)} strokeWidth="3" />}

                {renderSingleGateSymbol(gate, 108, 62, t.text)}

                <line
                  x1={gate === 'NOT' ? 162 : gate === 'NAND' || gate === 'NOR' || gate === 'XNOR' ? 172 : 160}
                  y1="62"
                  x2="228"
                  y2="62"
                  stroke={quizMode && guess === null ? t.warn : wireColor(out)}
                  strokeWidth="3"
                />
                <circle
                  cx="232"
                  cy="62"
                  r="11"
                  fill={quizMode && guess === null ? t.surface : out ? t.highSoft : t.surface}
                  stroke={quizMode && guess === null ? t.warn : wireColor(out)}
                  strokeWidth="2.2"
                />
                <text
                  x="232"
                  y="66"
                  textAnchor="middle"
                  fill={quizMode && guess === null ? t.warn : wireColor(out)}
                  fontSize="12"
                  fontWeight="800"
                >
                  {quizMode && guess === null ? '?' : out}
                </text>
                <text x="252" y="66" fill={t.text} fontSize="12" fontWeight="700">Y</text>
              </svg>
            )}
          </div>

          {quizMode && (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '8px',
                padding: '8px 12px',
                borderRadius: '8px',
                background: t.surfaceAlt,
                border: `1px solid ${t.warn}`
              }}
            >
              <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>
                Predict output Y:
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {[0, 1].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setGuess(opt)}
                    style={{
                      padding: '4px 12px',
                      borderRadius: '6px',
                      fontWeight: 800,
                      border: `1px solid ${guess === opt ? t.accent : t.border}`,
                      background: guess === opt ? t.accentSoft : t.bg,
                      color: t.text,
                      cursor: 'pointer'
                    }}
                  >
                    {opt}
                  </button>
                ))}
                {guess !== null && (
                  guess === out ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: t.high, fontSize: '0.78rem', fontWeight: 700 }}>
                      <CheckCircle2 size={14} /> Correct!
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#ef4444', fontSize: '0.78rem', fontWeight: 700 }}>
                      <XCircle size={14} /> Y = {out}
                    </span>
                  )
                )}
              </div>
            </div>
          )}
        </div>

        {/* Right Pane: Proof Card + Synced Truth Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <div style={{ padding: '10px 12px', borderRadius: '10px', background: t.surface, border: `1px solid ${t.border}` }}>
            <div style={{ fontSize: '0.72rem', fontWeight: 700, color: t.accent, textTransform: 'uppercase' }}>
              {isNandCircuit ? nandGateInfo.title : `Boolean Expression · ${def.ic}`}
            </div>
            <div style={{ fontSize: '1.05rem', fontWeight: 800, marginTop: '4px', fontFamily: 'monospace' }}>
              {def.expr}
            </div>
            <div style={{ fontSize: '0.8rem', color: t.muted, marginTop: '4px' }}>
              {isNandCircuit ? nandGateInfo.detail : def.desc}
            </div>
          </div>

          <div style={{ borderRadius: '10px', background: t.surface, border: `1px solid ${t.border}`, overflow: 'hidden' }}>
            <div style={{ padding: '8px 12px', fontSize: '0.74rem', fontWeight: 800, color: t.muted, borderBottom: `1px solid ${t.border}` }}>
              SYNCHRONIZED TRUTH TABLE (TAP ANY ROW)
            </div>
            <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.84rem', textAlign: 'center' }}>
              <thead>
                <tr style={{ borderBottom: `1px solid ${t.border}`, color: t.muted }}>
                  <th style={{ padding: '6px' }}>A</th>
                  {!def.unary && <th style={{ padding: '6px' }}>B</th>}
                  {isNandCircuit && <th style={{ padding: '6px' }}>Y₁</th>}
                  <th style={{ padding: '6px' }}>Y</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, idx) => {
                  const isActive = r.a === a && (def.unary || r.b === b);
                  const hiddenVal = quizMode && isActive && guess === null ? '?' : r.y;
                  return (
                    <tr
                      key={idx}
                      onClick={() => resetGuess(r.a, r.b)}
                      style={{
                        cursor: 'pointer',
                        background: isActive ? t.accentSoft : 'transparent',
                        color: isActive ? t.text : t.muted,
                        fontWeight: isActive ? 800 : 500
                      }}
                    >
                      <td style={{ padding: '6px' }}>{r.a}</td>
                      {!def.unary && <td style={{ padding: '6px' }}>{r.b}</td>}
                      {isNandCircuit && <td style={{ padding: '6px' }}>{r.a & r.b ? 0 : 1}</td>}
                      <td style={{ padding: '6px', color: hiddenVal === 1 ? t.high : hiddenVal === '?' ? t.warn : undefined }}>
                        {hiddenVal}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </LabShell>
  );
}

/* ============================================================================
 * 2. DETERMINISTIC KARNAUGH MAP (2/3/4-VAR SOP & POS) + STEP SOLVER
 * ============================================================================ */
const GRAY_2 = ['0', '1'];
const GRAY_4 = ['00', '01', '11', '10'];
const GROUP_COLORS = ['#38bdf8', '#22c55e', '#f59e0b', '#a78bfa', '#f472b6', '#2dd4bf'];

function solveMinimalKMap(vars, mintermsSet, targetBit = 1) {
  const numCells = 1 << vars;
  const targets = [];
  for (let m = 0; m < numCells; m++) {
    const val = mintermsSet.has(m) ? 1 : 0;
    if (val === targetBit) targets.push(m);
  }
  const varNames = ['A', 'B', 'C', 'D'].slice(0, vars);

  if (targets.length === 0) {
    return { expr: targetBit === 1 ? '0' : '1', groups: [] };
  }
  if (targets.length === numCells) {
    return { expr: targetBit === 1 ? '1' : '0', groups: [{ mask: 0, fixed: 0, cells: targets, term: '1' }] };
  }

  // Generate power-of-2 hypercube implicants (valid K-map rectangles of size 1,2,4,8)
  const candidates = [];
  const seen = new Set();
  for (let freeMask = 0; freeMask < numCells; freeMask++) {
    for (const m of targets) {
      const fixedVal = m & ~freeMask;
      const key = `${freeMask}:${fixedVal}`;
      if (seen.has(key)) continue;
      seen.add(key);

      const cells = [];
      let valid = true;
      for (let cand = 0; cand < numCells; cand++) {
        if ((cand & ~freeMask) === fixedVal) {
          const val = mintermsSet.has(cand) ? 1 : 0;
          if (val !== targetBit) {
            valid = false;
            break;
          }
          cells.push(cand);
        }
      }
      if (valid) {
        candidates.push({ mask: freeMask, fixed: fixedVal, cells, size: cells.length });
      }
    }
  }

  // Filter to prime implicants (no larger candidate strictly contains its cells)
  const primes = candidates.filter(
    (c) => !candidates.some((big) => big.size > c.size && c.cells.every((cell) => big.cells.includes(cell)))
  );

  // Greedy essential-first minimal cover
  const covered = new Set();
  const chosen = [];
  for (const tCell of targets) {
    const owners = primes.filter((p) => p.cells.includes(tCell));
    if (owners.length === 1 && !chosen.includes(owners[0])) {
      chosen.push(owners[0]);
      owners[0].cells.forEach((c) => covered.add(c));
    }
  }
  while (covered.size < targets.length) {
    let best = null;
    let bestGain = -1;
    for (const p of primes) {
      if (chosen.includes(p)) continue;
      const gain = p.cells.filter((c) => !covered.has(c)).length;
      if (gain > bestGain || (gain === bestGain && best && p.size > best.size)) {
        best = p;
        bestGain = gain;
      }
    }
    if (!best || bestGain <= 0) break;
    chosen.push(best);
    best.cells.forEach((c) => covered.add(c));
  }

  const formatTerm = (imp) => {
    const parts = [];
    for (let i = 0; i < vars; i++) {
      const bitPos = vars - 1 - i;
      if ((imp.mask >> bitPos) & 1) continue;
      const bitVal = (imp.fixed >> bitPos) & 1;
      if (targetBit === 1) {
        parts.push(bitVal === 1 ? varNames[i] : `${varNames[i]}'`);
      } else {
        parts.push(bitVal === 0 ? varNames[i] : `${varNames[i]}'`);
      }
    }
    return targetBit === 1 ? parts.join('·') || '1' : `(${parts.join(' + ')})`;
  };

  const groups = chosen.map((g, idx) => ({
    ...g,
    color: GROUP_COLORS[idx % GROUP_COLORS.length],
    term: formatTerm(g)
  }));

  const expr = targetBit === 1
    ? groups.map((g) => g.term).join(' + ')
    : groups.map((g) => g.term).join(' · ');

  return { expr, groups };
}

export function KMapLab({ spec = {}, rawJson, paperMode = false }) {
  const t = getLabTheme(paperMode);
  const initVars = [2, 3, 4].includes(Number(spec.vars)) ? Number(spec.vars) : 3;
  const initMinterms = Array.isArray(spec.minterms) ? spec.minterms : [0, 2, 4, 5, 6];

  const [vars, setVars] = useState(initVars);
  const [minterms, setMinterms] = useState(() => new Set(initMinterms));
  const [mode, setMode] = useState('SOP');
  const [activeGroupIdx, setActiveGroupIdx] = useState(-1);
  const [hoverCell, setHoverCell] = useState(null);

  const rowBits = vars === 4 ? GRAY_4 : GRAY_2;
  const colBits = vars === 2 ? GRAY_2 : GRAY_4;

  const { expr, groups } = useMemo(
    () => solveMinimalKMap(vars, minterms, mode === 'SOP' ? 1 : 0),
    [vars, minterms, mode]
  );

  const presets = [
    { label: 'Wrap Quad (Ex)', vars: 3, minterms: [0, 2, 4, 5, 6] },
    { label: 'Full Adder Carry', vars: 3, minterms: [3, 5, 6, 7] },
    { label: '4-Var Octet+Pair', vars: 4, minterms: [0, 1, 2, 3, 8, 9, 10, 11, 5, 7] },
    { label: '2-Var XOR', vars: 2, minterms: [1, 2] }
  ];

  const toggleCell = (m) => {
    setMinterms((prev) => {
      const next = new Set(prev);
      if (next.has(m)) next.delete(m);
      else next.add(m);
      return next;
    });
    setActiveGroupIdx(-1);
  };

  const applyPreset = (p) => {
    setVars(p.vars);
    setMinterms(new Set(p.minterms));
    setActiveGroupIdx(-1);
  };

  const highlightedCells = activeGroupIdx >= 0 && groups[activeGroupIdx]
    ? new Set(groups[activeGroupIdx].cells)
    : null;

  return (
    <LabShell
      title={spec.title || `${vars}-Variable Karnaugh Map Minimizer (${mode})`}
      subtitle="Tap any cell to flip 0 ↔ 1, or tap a simplified term pill to spotlight its group."
      badge={`F = ${expr}`}
      icon={Grid}
      rawJson={rawJson}
      paperMode={paperMode}
      headerExtra={
        <div style={{ display: 'flex', gap: '4px' }}>
          {['SOP', 'POS'].map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => {
                setMode(m);
                setActiveGroupIdx(-1);
              }}
              style={{
                padding: '4px 9px',
                borderRadius: '6px',
                fontSize: '0.72rem',
                fontWeight: 700,
                border: `1px solid ${mode === m ? t.accent : t.border}`,
                background: mode === m ? t.accentSoft : 'transparent',
                color: mode === m ? t.accent : t.muted,
                cursor: 'pointer'
              }}
            >
              {m}
            </button>
          ))}
        </div>
      }
    >
      {/* Presets + Var count */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {presets.map((p) => (
            <button
              key={p.label}
              type="button"
              onClick={() => applyPreset(p)}
              style={{
                padding: '4px 9px',
                borderRadius: '999px',
                fontSize: '0.72rem',
                fontWeight: 700,
                border: `1px solid ${t.border}`,
                background: t.surface,
                color: t.muted,
                cursor: 'pointer'
              }}
            >
              {p.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '4px' }}>
          {[2, 3, 4].map((v) => (
            <button
              key={v}
              type="button"
              onClick={() => {
                setVars(v);
                setMinterms((prev) => new Set([...prev].filter((m) => m < (1 << v))));
                setActiveGroupIdx(-1);
              }}
              style={{
                padding: '4px 8px',
                borderRadius: '6px',
                fontSize: '0.72rem',
                fontWeight: 700,
                border: `1px solid ${vars === v ? t.accent : t.border}`,
                background: vars === v ? t.accentSoft : t.surface,
                color: vars === v ? t.accent : t.muted,
                cursor: 'pointer'
              }}
            >
              {v}-Var
            </button>
          ))}
        </div>
      </div>

      {/* Expression & Group Term Pills */}
      <div
        style={{
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '10px 12px',
          borderRadius: '10px',
          background: t.surface,
          border: `1px solid ${t.border}`,
          marginBottom: '12px'
        }}
      >
        <div style={{ fontSize: '0.84rem', fontWeight: 700 }}>
          Minimal {mode}:{' '}
          <span style={{ fontFamily: 'monospace', fontSize: '1rem', color: t.accent }}>
            F = {expr}
          </span>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {groups.map((g, idx) => {
            const active = activeGroupIdx === idx;
            return (
              <button
                key={`${g.term}-${idx}`}
                type="button"
                onClick={() => setActiveGroupIdx(active ? -1 : idx)}
                style={{
                  padding: '3px 9px',
                  borderRadius: '999px',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  fontFamily: 'monospace',
                  border: `1.5px solid ${g.color}`,
                  background: active ? g.color : t.bg,
                  color: active ? '#09111f' : g.color,
                  cursor: 'pointer'
                }}
              >
                {g.term} ({g.size}-cell)
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive K-Map Grid (Scrollable cleanly on tiny phones) */}
      <div
        style={{
          background: t.canvasBg,
          border: `1px solid ${t.border}`,
          borderRadius: '10px',
          padding: '12px',
          overflowX: 'auto'
        }}
      >
        <div style={{ minWidth: vars === 2 ? '230px' : '310px', maxWidth: '460px', margin: '0 auto' }}>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: `68px repeat(${colBits.length}, 1fr)`,
              gap: '6px',
              alignItems: 'center'
            }}
          >
            <div style={{ fontSize: '0.74rem', fontWeight: 800, color: t.accent, textAlign: 'center' }}>
              {vars === 2 ? 'A \\ B' : vars === 3 ? 'A \\ BC' : 'AB \\ CD'}
            </div>
            {colBits.map((cb) => (
              <div key={cb} style={{ fontSize: '0.76rem', fontWeight: 800, color: t.muted, textAlign: 'center', fontFamily: 'monospace' }}>
                {cb}
              </div>
            ))}

            {rowBits.map((rb) => (
              <React.Fragment key={rb}>
                <div style={{ fontSize: '0.76rem', fontWeight: 800, color: t.muted, textAlign: 'center', fontFamily: 'monospace' }}>
                  {rb}
                </div>
                {colBits.map((cb) => {
                  const m = parseInt(`${rb}${cb}`, 2);
                  const val = minterms.has(m) ? 1 : 0;
                  const cellGroups = groups.filter((g) => g.cells.includes(m));
                  const primaryGroup =
                    activeGroupIdx >= 0 && groups[activeGroupIdx]?.cells.includes(m)
                      ? groups[activeGroupIdx]
                      : cellGroups[0];
                  const dimmed = highlightedCells && !highlightedCells.has(m);

                  return (
                    <button
                      key={m}
                      type="button"
                      onClick={() => toggleCell(m)}
                      onMouseEnter={() => setHoverCell(m)}
                      onMouseLeave={() => setHoverCell(null)}
                      style={{
                        position: 'relative',
                        minHeight: '56px',
                        borderRadius: '10px',
                        border: `2px solid ${primaryGroup ? primaryGroup.color : t.border}`,
                        background: primaryGroup
                          ? `${primaryGroup.color}22`
                          : val === 1
                            ? t.highSoft
                            : t.surface,
                        opacity: dimmed ? 0.32 : 1,
                        color: val === 1 ? t.text : t.muted,
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'opacity 0.15s ease, transform 0.1s ease'
                      }}
                    >
                      <span
                        style={{
                          position: 'absolute',
                          top: '4px',
                          left: '6px',
                          fontSize: '0.64rem',
                          color: t.muted,
                          fontFamily: 'monospace'
                        }}
                      >
                        m{m}
                      </span>
                      <span style={{ fontSize: '1.15rem', fontWeight: 800 }}>{val}</span>
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>

          <div style={{ marginTop: '10px', display: 'flex', justifyContent: 'space-between', fontSize: '0.74rem', color: t.muted }}>
            <span>Σm({[...minterms].sort((x, y) => x - y).join(', ')})</span>
            <span>
              {hoverCell !== null
                ? `m${hoverCell} = ${hoverCell.toString(2).padStart(vars, '0')} → ${minterms.has(hoverCell) ? 1 : 0}`
                : 'Tap any cell to edit map live'}
            </span>
          </div>
        </div>
      </div>
    </LabShell>
  );
}

/* ============================================================================
 * 3. SLIDER-DRIVEN ECHARTS PARAMETER LAB (0 KB EXTRA BUNDLE)
 * ============================================================================ */
export function EChartsParamLab({ spec = {}, rawJson, paperMode = false }) {
  const t = getLabTheme(paperMode);
  const chartRef = useRef(null);
  const preset = spec.preset || 'rlc_resonance';

  const [rOhm, setROhm] = useState(Number(spec.R) || 20);
  const [lMh, setLMh] = useState(Number(spec.L) || 50);
  const [cUf, setCUf] = useState(Number(spec.C) || 25);
  const [taylorFn, setTaylorFn] = useState(spec.fn || 'sin');
  const [degree, setDegree] = useState(Number(spec.degree) || 3);
  const [zeta, setZeta] = useState(Number(spec.zeta) || 0.35);

  // Derived metrics for readout cards
  const metrics = useMemo(() => {
    if (preset === 'taylor_series') {
      const fact = (n) => (n <= 1 ? 1 : n * fact(n - 1));
      const evalPoly = (x) => {
        let sum = 0;
        for (let k = 0; k <= degree; k++) {
          if (taylorFn === 'exp') sum += Math.pow(x, k) / fact(k);
          else if (taylorFn === 'sin' && k % 2 === 1) sum += ((k - 1) % 4 === 0 ? 1 : -1) * (Math.pow(x, k) / fact(k));
          else if (taylorFn === 'cos' && k % 2 === 0) sum += (k % 4 === 0 ? 1 : -1) * (Math.pow(x, k) / fact(k));
        }
        return sum;
      };
      const exact1 = taylorFn === 'exp' ? Math.E : taylorFn === 'cos' ? Math.cos(1) : Math.sin(1);
      const approx1 = evalPoly(1);
      return {
        primaryLabel: `Exact @ x=1: ${exact1.toFixed(4)}`,
        secondaryLabel: `P_${degree}(1): ${approx1.toFixed(4)} | Err: ${Math.abs(exact1 - approx1).toExponential(2)}`,
        evalPoly
      };
    }
    if (preset === 'damped_wave') {
      return {
        primaryLabel: `Damping ζ = ${zeta.toFixed(2)}`,
        secondaryLabel: `Envelope: y_env(t) = ±e^(-${zeta.toFixed(2)}·t)`
      };
    }
    // RLC resonance
    const L = lMh * 1e-3;
    const C = cUf * 1e-6;
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
    const qFactor = (1 / rOhm) * Math.sqrt(L / C);
    const bw = f0 / Math.max(qFactor, 0.01);
    return {
      f0,
      qFactor,
      bw,
      primaryLabel: `f₀ = ${f0.toFixed(1)} Hz | Q = ${qFactor.toFixed(2)}`,
      secondaryLabel: `Bandwidth BW = ${bw.toFixed(1)} Hz | Max I = ${(100 / rOhm).toFixed(2)} A`
    };
  }, [preset, rOhm, lMh, cUf, taylorFn, degree, zeta]);

  useEffect(() => {
    if (!chartRef.current) return undefined;
    let cancelled = false;
    let chart = null;
    let observer = null;

    import('echarts').then((echarts) => {
      if (cancelled || !chartRef.current) return;
      chart = echarts.init(chartRef.current);

      let series = [];
      let xName = 'x';
      let yName = 'y';

      if (preset === 'taylor_series') {
        const exactPts = [];
        const approxPts = [];
        for (let i = -30; i <= 30; i++) {
          const x = Number((i * 0.12).toFixed(2));
          const exactY = taylorFn === 'exp' ? Math.exp(x) : taylorFn === 'cos' ? Math.cos(x) : Math.sin(x);
          exactPts.push([x, Number(exactY.toFixed(4))]);
          approxPts.push([x, Number(metrics.evalPoly(x).toFixed(4))]);
        }
        xName = 'x (radians)';
        yName = 'f(x)';
        series = [
          { name: `Exact ${taylorFn}(x)`, type: 'line', showSymbol: false, data: exactPts, lineStyle: { width: 2.5, color: t.high } },
          { name: `Taylor P_${degree}(x)`, type: 'line', showSymbol: false, data: approxPts, lineStyle: { width: 2.5, type: 'dashed', color: t.accent } }
        ];
      } else if (preset === 'damped_wave') {
        const wavePts = [];
        const envPts = [];
        for (let i = 0; i <= 120; i++) {
          const x = Number((i * 0.08).toFixed(2));
          const env = Math.exp(-zeta * x);
          wavePts.push([x, Number((env * Math.sin(4 * x)).toFixed(4))]);
          envPts.push([x, Number(env.toFixed(4))]);
        }
        xName = 'Time t (s)';
        yName = 'y(t)';
        series = [
          { name: 'y(t)', type: 'line', showSymbol: false, data: wavePts, lineStyle: { width: 2.5, color: t.accent } },
          { name: 'Envelope e^(-ζt)', type: 'line', showSymbol: false, data: envPts, lineStyle: { width: 1.8, type: 'dashed', color: t.warn } }
        ];
      } else {
        const L = lMh * 1e-3;
        const C = cUf * 1e-6;
        const fMin = Math.max(10, Math.floor(metrics.f0 * 0.25));
        const fMax = Math.ceil(metrics.f0 * 1.85);
        const pts = [];
        for (let i = 0; i <= 100; i++) {
          const f = fMin + ((fMax - fMin) * i) / 100;
          const w = 2 * Math.PI * f;
          const xNet = w * L - 1 / (w * C);
          const z = Math.sqrt(rOhm * rOhm + xNet * xNet);
          pts.push([Number(f.toFixed(1)), Number((100 / z).toFixed(3))]);
        }
        xName = 'Frequency f (Hz)';
        yName = 'Current I (A)';
        series = [
          {
            name: 'Current I(f) @ 100V',
            type: 'line',
            smooth: true,
            showSymbol: false,
            data: pts,
            lineStyle: { width: 3, color: t.accent },
            markLine: {
              silent: true,
              symbol: 'none',
              data: [{ xAxis: Number(metrics.f0.toFixed(1)), lineStyle: { color: t.high, type: 'dashed' }, label: { formatter: `f₀ = ${metrics.f0.toFixed(1)} Hz`, color: t.high } }]
            }
          }
        ];
      }

      chart.setOption({
        backgroundColor: t.canvasBg,
        tooltip: { trigger: 'axis' },
        legend: { top: 6, textStyle: { color: t.muted, fontSize: 11 } },
        grid: { top: 38, right: 20, bottom: 38, left: 46, containLabel: true },
        xAxis: { type: 'value', name: xName, nameLocation: 'middle', nameGap: 24, nameTextStyle: { color: t.muted }, axisLabel: { color: t.muted }, splitLine: { lineStyle: { color: t.border } } },
        yAxis: { type: 'value', name: yName, nameTextStyle: { color: t.muted }, axisLabel: { color: t.muted }, splitLine: { lineStyle: { color: t.border } } },
        series
      });

      observer = new ResizeObserver(() => chart?.resize());
      observer.observe(chartRef.current);
    });

    return () => {
      cancelled = true;
      observer?.disconnect();
      chart?.dispose();
    };
  }, [preset, rOhm, lMh, cUf, taylorFn, degree, zeta, metrics, t]);

  return (
    <LabShell
      title={
        spec.title ||
        (preset === 'taylor_series'
          ? 'Interactive Taylor Polynomial Convergence Explorer'
          : preset === 'damped_wave'
            ? 'Damped Oscillation & Decay Envelope Lab'
            : 'Series RLC AC Resonance & Q-Factor Lab')
      }
      subtitle="Move the parameter sliders below to see live curve reshaping and KPI changes."
      badge={metrics.primaryLabel}
      icon={Activity}
      rawJson={rawJson}
      paperMode={paperMode}
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', marginBottom: '12px' }}>
        {preset === 'taylor_series' ? (
          <>
            <div style={{ display: 'flex', gap: '6px', alignItems: 'center' }}>
              {['sin', 'cos', 'exp'].map((fn) => (
                <button
                  key={fn}
                  type="button"
                  onClick={() => setTaylorFn(fn)}
                  style={{
                    padding: '4px 10px',
                    borderRadius: '8px',
                    fontWeight: 700,
                    fontSize: '0.78rem',
                    border: `1px solid ${taylorFn === fn ? t.accent : t.border}`,
                    background: taylorFn === fn ? t.accentSoft : t.surface,
                    color: taylorFn === fn ? t.accent : t.muted,
                    cursor: 'pointer'
                  }}
                >
                  {fn === 'exp' ? 'eˣ' : `${fn}(x)`}
                </button>
              ))}
            </div>
            <label style={{ flex: 1, minWidth: '170px', fontSize: '0.8rem', fontWeight: 700 }}>
              Polynomial Degree n = {degree}
              <input type="range" min="1" max="7" value={degree} onChange={(e) => setDegree(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
          </>
        ) : preset === 'damped_wave' ? (
          <label style={{ flex: 1, minWidth: '190px', fontSize: '0.8rem', fontWeight: 700 }}>
            Damping Factor ζ = {zeta.toFixed(2)}
            <input type="range" min="0.05" max="1.2" step="0.05" value={zeta} onChange={(e) => setZeta(Number(e.target.value))} style={{ width: '100%' }} />
          </label>
        ) : (
          <>
            <label style={{ flex: 1, minWidth: '135px', fontSize: '0.78rem', fontWeight: 700 }}>
              R = {rOhm} Ω
              <input type="range" min="5" max="80" value={rOhm} onChange={(e) => setROhm(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
            <label style={{ flex: 1, minWidth: '135px', fontSize: '0.78rem', fontWeight: 700 }}>
              L = {lMh} mH
              <input type="range" min="10" max="150" value={lMh} onChange={(e) => setLMh(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
            <label style={{ flex: 1, minWidth: '135px', fontSize: '0.78rem', fontWeight: 700 }}>
              C = {cUf} µF
              <input type="range" min="5" max="100" value={cUf} onChange={(e) => setCUf(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
          </>
        )}
      </div>

      <div ref={chartRef} style={{ width: '100%', height: '270px', borderRadius: '10px', overflow: 'hidden', border: `1px solid ${t.border}` }} />

      <div style={{ marginTop: '8px', fontSize: '0.8rem', fontWeight: 700, color: t.accent, textAlign: 'center' }}>
        {metrics.secondaryLabel}
      </div>
    </LabShell>
  );
}

/* ============================================================================
 * 4. TRACE-DRIVEN ALGORITHM & C MEMORY VISUALIZER (PYTHON-TUTOR STYLE)
 * ============================================================================ */
function buildAlgoTrace(preset) {
  if (preset === 'pointer_dma') {
    return {
      title: 'C Stack vs Heap Memory & Pointer Trace',
      code: [
        'int x = 25;',
        'int *p = &x;',
        'int *arr = (int*)malloc(3 * sizeof(int));',
        'arr[0] = *p;  arr[1] = 50;',
        'free(arr);  arr = NULL;'
      ],
      frames: [
        { line: 0, vars: { x: '25 (0x100)', p: 'uninit', arr: 'uninit' }, heap: [], msg: 'Stack frame allocates x = 25 at address 0x100.' },
        { line: 1, vars: { x: '25 (0x100)', p: '0x100 → x', arr: 'uninit' }, heap: [], msg: 'Pointer p stores address of x (0x100). *p dereferences to 25.' },
        { line: 2, vars: { x: '25 (0x100)', p: '0x100 → x', arr: '0x500 → Heap' }, heap: ['?', '?', '?'], heapState: 'allocated', msg: 'malloc reserves 12 contiguous bytes on the Heap starting at 0x500.' },
        { line: 3, vars: { x: '25 (0x100)', p: '0x100 → x', arr: '0x500 → Heap' }, heap: ['25', '50', '?'], heapState: 'allocated', msg: 'Writes arr[0] = *p (25) and arr[1] = 50 directly into Heap.' },
        { line: 4, vars: { x: '25 (0x100)', p: '0x100 → x', arr: 'NULL' }, heap: ['FREED', 'FREED', 'FREED'], heapState: 'freed', msg: 'free(arr) releases Heap block; setting arr = NULL prevents dangling pointer!' }
      ]
    };
  }
  if (preset === 'recursion_stack') {
    return {
      title: 'Recursion Call Stack Trace — fact(3)',
      code: [
        'int fact(int n) {',
        '  if (n <= 1) return 1;',
        '  return n * fact(n - 1);',
        '}'
      ],
      frames: [
        { line: 0, stack: ['fact(3)'], vars: { n: 3, ret: '...' }, msg: 'Push frame fact(3) onto System Call Stack.' },
        { line: 2, stack: ['fact(3)', 'fact(2)'], vars: { n: 2, ret: '...' }, msg: 'fact(3) pauses and pushes fact(2).' },
        { line: 1, stack: ['fact(3)', 'fact(2)', 'fact(1)'], vars: { n: 1, ret: '1 (Base Case)' }, msg: 'Base case n <= 1 reached! fact(1) returns 1.' },
        { line: 2, stack: ['fact(3)', 'fact(2)'], vars: { n: 2, ret: '2 × 1 = 2' }, msg: 'fact(1) pops; fact(2) computes 2 × 1 = 2.' },
        { line: 2, stack: ['fact(3)'], vars: { n: 3, ret: '3 × 2 = 6' }, msg: 'fact(2) pops; fact(3) returns final result 6.' }
      ]
    };
  }
  // Default: Binary Search
  const arr = [10, 22, 35, 47, 58, 71, 89];
  return {
    title: 'Binary Search Pointer & Mid Trace (Target = 58)',
    code: [
      'int low = 0, high = 6, key = 58;',
      'while (low <= high) {',
      '  int mid = low + (high - low) / 2;',
      '  if (arr[mid] == key) return mid;',
      '  else if (arr[mid] < key) low = mid + 1;',
      '}'
    ],
    arr,
    frames: [
      { line: 0, low: 0, mid: null, high: 6, found: -1, msg: 'Initialize pointers low = 0 (10) and high = 6 (89).' },
      { line: 2, low: 0, mid: 3, high: 6, found: -1, msg: 'mid = 0 + (6 - 0)/2 = 3 → arr[3] = 47.' },
      { line: 4, low: 4, mid: 3, high: 6, found: -1, msg: '47 < 58 → discard left half! Set low = mid + 1 = 4.' },
      { line: 2, low: 4, mid: 5, high: 6, found: -1, msg: 'mid = 4 + (6 - 4)/2 = 5 → arr[5] = 71.' },
      { line: 4, low: 4, mid: 5, high: 4, found: -1, msg: '71 > 58 → discard right half! Set high = mid - 1 = 4.' },
      { line: 3, low: 4, mid: 4, high: 4, found: 4, msg: 'mid = 4 → arr[4] == 58 FOUND in just 3 probes!' }
    ]
  };
}

export function AlgoMemoryLab({ spec = {}, rawJson, paperMode = false }) {
  const t = getLabTheme(paperMode);
  const [preset, setPreset] = useState(spec.preset || 'binary_search');
  const trace = useMemo(() => buildAlgoTrace(preset), [preset]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  const cur = trace.frames[Math.min(stepIdx, trace.frames.length - 1)] || trace.frames[0];

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
  }, [preset]);

  useEffect(() => {
    if (!playing) return undefined;
    const id = setInterval(() => {
      setStepIdx((prev) => {
        if (prev >= trace.frames.length - 1) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 1150);
    return () => clearInterval(id);
  }, [playing, trace.frames.length]);

  return (
    <LabShell
      title={spec.title || trace.title}
      subtitle="Step through execution to inspect active code lines, pointers, Stack frames, and Heap memory."
      badge={`Step ${stepIdx + 1} / ${trace.frames.length}`}
      icon={Terminal}
      rawJson={rawJson}
      paperMode={paperMode}
    >
      {/* Preset Switcher + Step Controls */}
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
          {[
            ['binary_search', 'Binary Search'],
            ['pointer_dma', 'C Pointers & malloc()'],
            ['recursion_stack', 'Recursion Stack']
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => setPreset(key)}
              style={{
                padding: '4px 10px',
                borderRadius: '999px',
                fontSize: '0.74rem',
                fontWeight: 700,
                border: `1px solid ${preset === key ? t.accent : t.border}`,
                background: preset === key ? t.accentSoft : t.surface,
                color: preset === key ? t.accent : t.muted,
                cursor: 'pointer'
              }}
            >
              {label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '5px' }}>
          <button type="button" onClick={() => setStepIdx(0)} title="Reset" style={{ padding: '4px 8px', borderRadius: '6px', border: `1px solid ${t.border}`, background: t.surface, color: t.text, cursor: 'pointer' }}>
            <RotateCcw size={13} />
          </button>
          <button type="button" onClick={() => setStepIdx((s) => Math.max(0, s - 1))} title="Prev" style={{ padding: '4px 8px', borderRadius: '6px', border: `1px solid ${t.border}`, background: t.surface, color: t.text, cursor: 'pointer' }}>
            <SkipBack size={13} />
          </button>
          <button type="button" onClick={() => setPlaying((p) => !p)} title="Play/Pause" style={{ padding: '4px 10px', borderRadius: '6px', border: `1px solid ${t.accent}`, background: t.accentSoft, color: t.accent, cursor: 'pointer', fontWeight: 700, fontSize: '0.74rem', display: 'inline-flex', alignItems: 'center', gap: '4px' }}>
            {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Auto'}
          </button>
          <button type="button" onClick={() => setStepIdx((s) => Math.min(trace.frames.length - 1, s + 1))} title="Next" style={{ padding: '4px 8px', borderRadius: '6px', border: `1px solid ${t.border}`, background: t.surface, color: t.text, cursor: 'pointer' }}>
            <SkipForward size={13} />
          </button>
        </div>
      </div>

      {/* Code Trace + Memory Visualization */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '12px' }}>
        {/* Left: Highlighted Code */}
        <div style={{ background: t.canvasBg, border: `1px solid ${t.border}`, borderRadius: '10px', padding: '10px', fontFamily: 'monospace', fontSize: '0.79rem', overflowX: 'auto' }}>
          {trace.code.map((line, i) => {
            const active = cur.line === i;
            return (
              <div
                key={i}
                style={{
                  padding: '3px 8px',
                  borderRadius: '4px',
                  background: active ? t.accentSoft : 'transparent',
                  borderLeft: active ? `3px solid ${t.accent}` : '3px solid transparent',
                  color: active ? t.text : t.muted,
                  fontWeight: active ? 700 : 500,
                  whiteSpace: 'pre'
                }}
              >
                {i + 1}. {line}
              </div>
            );
          })}
        </div>

        {/* Right: Visual State (Array / Stack / Heap) */}
        <div style={{ background: t.surface, border: `1px solid ${t.border}`, borderRadius: '10px', padding: '10px', overflowX: 'auto' }}>
          {trace.arr && (
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '6px', minWidth: '280px' }}>
              {trace.arr.map((val, idx) => {
                const isMid = cur.mid === idx;
                const isFound = cur.found === idx;
                const outOfBounds = idx < cur.low || idx > cur.high;
                return (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: outOfBounds ? 0.35 : 1 }}>
                    <div
                      style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '8px',
                        border: `2px solid ${isFound ? t.high : isMid ? t.accent : t.border}`,
                        background: isFound ? t.highSoft : isMid ? t.accentSoft : t.bg,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.84rem'
                      }}
                    >
                      {val}
                    </div>
                    <span style={{ fontSize: '0.68rem', color: t.muted, marginTop: '2px' }}>[{idx}]</span>
                    <span style={{ fontSize: '0.66rem', fontWeight: 800, color: isFound ? t.high : isMid ? t.accent : t.warn }}>
                      {[
                        cur.low === idx ? 'L' : '',
                        cur.mid === idx ? 'M' : '',
                        cur.high === idx ? 'H' : ''
                      ].filter(Boolean).join('/')}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {cur.vars && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: t.accent }}>STACK FRAME VARIABLES</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {Object.entries(cur.vars).map(([k, v]) => (
                  <div key={k} style={{ padding: '5px 9px', borderRadius: '7px', background: t.bg, border: `1px solid ${t.border}`, fontSize: '0.76rem', fontFamily: 'monospace' }}>
                    <strong>{k}</strong> = <span style={{ color: t.accent }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(cur.stack) && (
            <div style={{ marginTop: '8px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: t.warn, marginBottom: '4px' }}>CALL STACK (TOP ↑)</div>
              <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px' }}>
                {cur.stack.map((frame, i) => (
                  <div key={i} style={{ padding: '4px 8px', borderRadius: '6px', background: t.accentSoft, border: `1px solid ${t.accent}`, fontSize: '0.76rem', fontFamily: 'monospace', fontWeight: 700 }}>
                    {frame}
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(cur.heap) && cur.heap.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: cur.heapState === 'freed' ? '#ef4444' : t.high, marginBottom: '4px' }}>
                HEAP MEMORY (0x500)
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {cur.heap.map((hv, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '5px 10px',
                      borderRadius: '6px',
                      fontFamily: 'monospace',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      border: `1.5px solid ${cur.heapState === 'freed' ? '#ef4444' : t.high}`,
                      background: cur.heapState === 'freed' ? 'rgba(239,68,68,0.12)' : t.highSoft
                    }}
                  >
                    {hv}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Step Explanation Footer */}
      <div style={{ marginTop: '10px', padding: '8px 12px', borderRadius: '8px', background: t.surfaceAlt, border: `1px solid ${t.border}`, fontSize: '0.82rem', fontWeight: 600 }}>
        {cur.msg}
      </div>
    </LabShell>
  );
}

/* ============================================================================
 * UNIFIED LAB ROUTER
 * ============================================================================ */
export function InteractiveLabRouter({ rawJson, spec: directSpec = null, paperMode = false }) {
  const spec = useMemo(() => {
    if (directSpec && typeof directSpec === 'object') return directSpec;
    try {
      const cleaned = String(rawJson || '').trim().replace(/^json\s*\n/i, '').replace(/,\s*([}\]])/g, '$1');
      return JSON.parse(cleaned);
    } catch {
      return null;
    }
  }, [rawJson, directSpec]);

  if (!spec || typeof spec !== 'object') {
    return (
      <pre className="ai-diagram-source">
        <code>{rawJson}</code>
      </pre>
    );
  }

  const rawKind = String(spec.type || spec.engine || '').toLowerCase();
  const aliasMap = {
    kmap: 'kmap_lab',
    logic_gate: 'logic_gate_lab',
    echarts_param: 'echarts_slider_lab',
    algo_trace: 'algo_memory_lab'
  };
  const kind = aliasMap[rawKind] || rawKind;
  if (kind === 'logic_gate_lab') {
    return <LogicGateLab spec={spec} rawJson={rawJson} paperMode={paperMode} />;
  }
  if (kind === 'kmap_lab') {
    return <KMapLab spec={spec} rawJson={rawJson} paperMode={paperMode} />;
  }
  if (kind === 'echarts_slider_lab') {
    return <EChartsParamLab spec={spec} rawJson={rawJson} paperMode={paperMode} />;
  }
  if (kind === 'algo_memory_lab') {
    return <AlgoMemoryLab spec={spec} rawJson={rawJson} paperMode={paperMode} />;
  }
  if (kind === 'thevenin_lab') {
    return <InteractiveTheveninLab themeMode={paperMode ? 'clean' : 'cyber'} />;
  }

  return (
    <pre className="ai-diagram-source">
      <code>{rawJson}</code>
    </pre>
  );
}
