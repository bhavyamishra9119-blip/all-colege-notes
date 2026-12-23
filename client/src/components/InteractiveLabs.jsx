import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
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
 * Shared Instrument Shell (Tonal Elevation + Cyber & Digital Parity)
 * ============================================================================ */
function LabShell({ title, subtitle, badge, icon: Icon, rawJson, paperMode, headerExtra, children }) {
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (!rawJson) return;
    navigator.clipboard?.writeText(rawJson);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`acn-lab-card interactive-lab-shell ${paperMode ? 'paper' : ''}`}>
      <div className="acn-lab-header">
        <div style={{ minWidth: 0, flex: '1 1 auto' }}>
          <div className="acn-lab-title">{title}</div>
          {subtitle && <p className="acn-lab-subtitle">{subtitle}</p>}
        </div>

        <div className="acn-lab-actions" style={{ flexShrink: 0 }}>
          {badge && (
            <span
              style={{
                fontSize: '0.72rem',
                fontWeight: 700,
                padding: '4px 10px',
                borderRadius: '999px',
                background: 'var(--lab-surface-2)',
                color: 'var(--lab-text)'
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
                className={`acn-lab-btn ${showSource ? 'is-active' : ''}`}
                onClick={() => setShowSource((s) => !s)}
                title="View Spec JSON"
              >
                <Code2 size={13} />
              </button>
              <button type="button" className="acn-lab-btn" onClick={handleCopy} title="Copy Lab Spec">
                {copied ? <Check size={13} /> : <Copy size={13} />}
              </button>
            </>
          )}
        </div>
      </div>

      {showSource && rawJson ? (
        <pre
          style={{
            margin: 0,
            padding: '14px',
            borderRadius: '12px',
            fontSize: '0.78rem',
            overflowX: 'auto',
            background: 'var(--lab-surface)',
            color: 'var(--lab-text)'
          }}
        >
          <code>{rawJson}</code>
        </pre>
      ) : (
        children
      )}
    </div>
  );
}

/* ============================================================================
 * 1. LOGIC GATE & UNIVERSAL REALIZATION SANDBOX (FLUSH IEEE GEOMETRY)
 * ============================================================================ */
const GATE_DEFS = {
  NOT: { category: 'Basic Gate', ic: 'IC 7404', expr: "Y = A'", desc: 'Inverter: Outputs exact complement of input A.', unary: true, fn: (a) => (a ? 0 : 1) },
  AND: { category: 'Basic Gate', ic: 'IC 7408', expr: 'Y = A · B', desc: 'Output is 1 ONLY when both A and B are 1.', fn: (a, b) => (a & b) },
  OR: { category: 'Basic Gate', ic: 'IC 7432', expr: 'Y = A + B', desc: 'Output is 1 when at least one input is 1.', fn: (a, b) => (a | b) },
  NAND: { category: 'Universal Gate', ic: 'IC 7400', expr: "Y = (A · B)'", desc: 'Output is 0 ONLY when both inputs are 1.', fn: (a, b) => (a & b ? 0 : 1) },
  NOR: { category: 'Universal Gate', ic: 'IC 7402', expr: "Y = (A + B)'", desc: 'Output is 1 ONLY when both inputs are 0.', fn: (a, b) => (a | b ? 0 : 1) },
  XOR: { category: 'Arithmetic Gate', ic: 'IC 7486', expr: 'Y = A ⊕ B', desc: 'Inequality Detector: Output is 1 when inputs differ.', fn: (a, b) => (a ^ b) },
  XNOR: { category: 'Derived Gate', ic: 'IC 74266', expr: "(A ⊕ B)'", desc: 'Equality Detector: Output is 1 when inputs are IDENTICAL.', fn: (a, b) => (a ^ b ? 0 : 1) },
  NAND4_XOR: { category: 'Universal Realization', ic: '4× IC 7400', expr: 'Y = A ⊕ B', desc: 'Click any gate G1–G4 to inspect its De Morgan algebra.', fn: (a, b) => (a ^ b) },
  NAND5_XNOR: { category: 'Universal Realization', ic: '5× IC 7400', expr: "Y = (A ⊕ B)'", desc: '4-NAND XOR cascaded into 1 NAND inverter G5.', fn: (a, b) => (a ^ b ? 0 : 1) }
};

function IeeeNandMini({ x, y, label, active, selected, onClick }) {
  return (
    <g onClick={onClick} style={{ cursor: 'pointer' }}>
      <path
        d={`M ${x},${y - 16} L ${x + 18},${y - 16} A 16,16 0 0 1 ${x + 18},${y + 16} L ${x},${y + 16} Z`}
        fill={selected ? 'var(--lab-accent-soft)' : 'var(--lab-gate-fill)'}
        stroke={selected ? 'var(--lab-accent)' : 'var(--lab-gate-stroke)'}
        strokeWidth={selected ? '2.4' : '2'}
        strokeLinejoin="round"
      />
      <circle
        cx={x + 39}
        cy={y}
        r="4.5"
        fill="var(--lab-gate-fill)"
        stroke={selected ? 'var(--lab-accent)' : active ? 'var(--lab-wire-on)' : 'var(--lab-gate-stroke)'}
        strokeWidth="2"
      />
      <text
        x={x + 15}
        y={y + 4}
        textAnchor="middle"
        fill="var(--lab-text)"
        fontSize="10.5"
        fontWeight="800"
        fontFamily="ui-monospace, monospace"
      >
        {label}
      </text>
    </g>
  );
}

function GlowLine({ x1, y1, x2, y2, stroke, glow = false, width = 3 }) {
  return (
    <>
      {glow && (
        <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeOpacity="0.28" strokeWidth={width + 5} strokeLinecap="round" />
      )}
      <line x1={x1} y1={y1} x2={x2} y2={y2} stroke={stroke} strokeWidth={width} strokeLinecap="round" />
    </>
  );
}

function GlowPath({ d, stroke, glow = false, width = 2.6 }) {
  return (
    <>
      {glow && (
        <path d={d} fill="none" stroke={stroke} strokeOpacity="0.26" strokeWidth={width + 4.5} strokeLinecap="round" />
      )}
      <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" />
    </>
  );
}

export function LogicGateSvg({ gate = 'AND', a = 1, b = 0, y = 0, quizHidden = false }) {
  const wireOff = 'var(--lab-wire-off, #64748b)';
  const wireOn = 'var(--lab-wire-on, #22c55e)';

  const isSingle = gate === 'NOT';
  const hasBubble = ['NOT', 'NAND', 'NOR', 'XNOR'].includes(gate);
  const isCurvedInput = ['OR', 'NOR', 'XOR', 'XNOR'].includes(gate);
  const isXor = ['XOR', 'XNOR'].includes(gate);

  // Exact Bezier/circle flush pin endpoints:
  // XOR rear arc at y=52/88 sits at x≈92; OR inner arc at y=52/88 sits at x≈102; AND/NOT flat edge sits at x=96
  const inEndX = isXor ? 92 : isCurvedInput ? 102 : 96;
  // NOT triangle tip is at x=166 -> bubble cx=172.5, outStartX=179; others end at x=170 -> bubble cx=176.5, outStartX=183
  const bubbleCx = gate === 'NOT' ? 172.5 : 176.5;
  const outStartX = hasBubble ? (gate === 'NOT' ? 179 : 183) : 170;
  const outStroke = quizHidden ? 'var(--lab-warn)' : y ? wireOn : wireOff;

  return (
    <svg viewBox="0 0 280 140" className="lab-gate-svg" role="img" aria-label={`${gate} gate`}>
      {isSingle ? (
        <>
          <text x="38" y="75" textAnchor="end" className="lab-pin-label">A={a}</text>
          <GlowLine x1="46" y1="70" x2="96" y2="70" stroke={a ? wireOn : wireOff} glow={Boolean(a)} />
        </>
      ) : (
        <>
          <text x="38" y="57" textAnchor="end" className="lab-pin-label">A</text>
          <GlowLine x1="46" y1="52" x2={inEndX} y2="52" stroke={a ? wireOn : wireOff} glow={Boolean(a)} />
          <text x="38" y="93" textAnchor="end" className="lab-pin-label">B</text>
          <GlowLine x1="46" y1="88" x2={inEndX} y2="88" stroke={b ? wireOn : wireOff} glow={Boolean(b)} />
        </>
      )}

      <GlowLine x1={outStartX} y1="70" x2="217" y2="70" stroke={outStroke} glow={!quizHidden && Boolean(y)} />

      <circle
        cx="228"
        cy="70"
        r="10.5"
        fill={quizHidden ? 'var(--lab-surface-2)' : y ? 'var(--lab-high-soft)' : 'var(--lab-surface-2)'}
        stroke={outStroke}
        strokeWidth="2.4"
      />
      <text x="228" y="74.5" textAnchor="middle" className="lab-led-val">
        {quizHidden ? '?' : y}
      </text>
      <text x="247" y="75" textAnchor="start" className="lab-pin-label">Y</text>

      <g fill="var(--lab-gate-fill)" stroke="var(--lab-gate-stroke)" strokeWidth="2.8" strokeLinejoin="round">
        {gate === 'NOT' && <polygon points="96,36 96,104 166,70" />}
        {(gate === 'AND' || gate === 'NAND') && (
          <path d="M 96,36 L 136,36 A 34,34 0 0 1 136,104 L 96,104 Z" />
        )}
        {isCurvedInput && (
          <path d="M 96,36 Q 112,70 96,104 L 126,104 Q 154,104 170,70 Q 154,36 126,36 Z" />
        )}
        {isXor && <path d="M 86,36 Q 102,70 86,104" fill="none" strokeLinecap="round" />}
        {hasBubble && <circle cx={bubbleCx} cy="70" r="6.5" />}
      </g>
    </svg>
  );
}

export function LogicGateLab({ spec = {}, rawJson, paperMode = false }) {
  const gates = Object.keys(GATE_DEFS);
  const initialGate = GATE_DEFS[spec.defaultGate] ? spec.defaultGate : 'AND';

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
  const quizHidden = quizMode && guess === null;

  const wireStroke = (val) => (val ? 'var(--lab-wire-on)' : 'var(--lab-wire-off)');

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
    G1: { chip: 'Gate G1 (Input NAND)', expr: `Y₁ = (A · B)' = ${y1}`, detail: `Inputs A=${a}, B=${b} → NAND outputs (${a}·${b})' = ${y1}.` },
    G2: { chip: 'Gate G2 (Upper Branch)', expr: `Y₂ = (A · Y₁)' = ${y2}`, detail: `Inputs A=${a}, Y₁=${y1} → isolates A·B' minterm.` },
    G3: { chip: 'Gate G3 (Lower Branch)', expr: `Y₃ = (B · Y₁)' = ${y3}`, detail: `Inputs B=${b}, Y₁=${y1} → isolates A'·B minterm.` },
    G4: { chip: 'Gate G4 (Output NAND)', expr: `Y₄ = (Y₂ · Y₃)' = ${y4}`, detail: `De Morgan: (${y2}·${y3})' = A·B' + A'·B = A ⊕ B.` },
    G5: { chip: 'Gate G5 (Inverter)', expr: `Y = (Y₄ · Y₄)' = ${out}`, detail: `NAND inverter converts XOR → XNOR.` }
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
      subtitle="Toggle inputs A & B to simulate live wire states, truth table outputs, and NAND equivalences."
      icon={Cpu}
      rawJson={rawJson}
      paperMode={paperMode}
      headerExtra={
        <button
          type="button"
          className={`acn-lab-btn ${quizMode ? 'is-active' : ''}`}
          onClick={() => {
            setQuizMode((q) => !q);
            setGuess(null);
          }}
        >
          <HelpCircle size={13} /> {quizMode ? 'Quiz Active' : 'Quiz Me'}
        </button>
      }
    >
      <div className="acn-lab-tabs">
        {gates.map((g) => (
          <button
            key={g}
            type="button"
            className={`acn-lab-tab ${g === gate ? 'is-active' : ''}`}
            onClick={() => resetGuess(a, b, g)}
          >
            {g === 'NAND4_XOR' ? '4-NAND XOR' : g === 'NAND5_XNOR' ? '5-NAND XNOR' : g}
          </button>
        ))}
      </div>

      <div className="acn-lab-grid">
        {/* Left Instrument Panel: Input Toggles + Vertically Centered SVG Circuit */}
        <div className="acn-lab-surface" style={{ display: 'flex', flexDirection: 'column' }}>
          <div className="acn-input-bar">
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--lab-muted)' }}>Input A</span>
                <button
                  type="button"
                  className={`acn-toggle-circle ${a ? 'is-high' : ''}`}
                  onClick={() => resetGuess(a ? 0 : 1, b)}
                >
                  {a}
                </button>
              </div>
              {!def.unary && (
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--lab-muted)' }}>Input B</span>
                  <button
                    type="button"
                    className={`acn-toggle-circle ${b ? 'is-high' : ''}`}
                    onClick={() => resetGuess(a, b ? 0 : 1)}
                  >
                    {b}
                  </button>
                </div>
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
                      className={`acn-lab-tab ${isCur ? 'is-active' : ''}`}
                      style={{ padding: '4px 8px', fontSize: '0.72rem' }}
                      onClick={() => resetGuess(pa, pb)}
                    >
                      {pa}{pb}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <div className="acn-lab-canvas-center">
            {isNandCircuit ? (
              <svg
                viewBox={gate === 'NAND5_XNOR' ? '0 0 432 172' : '0 0 384 172'}
                width="100%"
                style={{ minWidth: '290px', maxWidth: '440px', margin: '0 auto', display: 'block' }}
              >
                {/* Bus lines using zero-filter dual-stroke glow (immune to horizontal bbox clip) */}
                <GlowPath d="M 58 42 H 184" stroke={wireStroke(a)} glow={Boolean(a)} />
                <GlowPath d="M 58 130 H 184" stroke={wireStroke(b)} glow={Boolean(b)} />
                <GlowPath d="M 86 42 V 78 H 104" stroke={wireStroke(a)} glow={Boolean(a)} />
                <GlowPath d="M 86 130 V 94 H 104" stroke={wireStroke(b)} glow={Boolean(b)} />
                <circle cx="86" cy="42" r="3.2" fill={wireStroke(a)} />
                <circle cx="86" cy="130" r="3.2" fill={wireStroke(b)} />

                {/* Input Terminal Pills (anchored flush onto bus lines) */}
                <rect x="6" y="29" width="52" height="26" rx="13" fill={a ? 'var(--lab-accent-soft)' : 'var(--lab-surface-2)'} stroke={a ? 'var(--lab-accent)' : 'var(--lab-border)'} strokeWidth="1.4" />
                <text x="32" y="46" textAnchor="middle" fill="var(--lab-text)" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">A = {a}</text>

                <rect x="6" y="117" width="52" height="26" rx="13" fill={b ? 'var(--lab-accent-soft)' : 'var(--lab-surface-2)'} stroke={b ? 'var(--lab-accent)' : 'var(--lab-border)'} strokeWidth="1.4" />
                <text x="32" y="134" textAnchor="middle" fill="var(--lab-text)" fontSize="11.5" fontWeight="800" fontFamily="ui-monospace, monospace">B = {b}</text>

                {/* G1 output split to G2 & G3 */}
                <GlowPath d="M 148 86 H 166 V 56 H 184" stroke={wireStroke(y1)} glow={Boolean(y1)} />
                <GlowPath d="M 166 86 V 116 H 184" stroke={wireStroke(y1)} glow={Boolean(y1)} />
                <circle cx="166" cy="86" r="3.2" fill={wireStroke(y1)} />

                {/* G2 & G3 outputs to G4 */}
                <GlowPath d="M 228 49 H 250 V 78 H 266" stroke={wireStroke(y2)} glow={Boolean(y2)} />
                <GlowPath d="M 228 123 H 250 V 94 H 266" stroke={wireStroke(y3)} glow={Boolean(y3)} />

                {/* Final Output Wire */}
                {gate === 'NAND5_XNOR' ? (
                  <>
                    <GlowPath d="M 310 86 H 330" stroke={wireStroke(y4)} glow={Boolean(y4)} />
                    <GlowPath d="M 330 86 V 78 H 336 M 330 86 V 94 H 336" stroke={wireStroke(y4)} glow={Boolean(y4)} />
                    <GlowPath d="M 380 86 H 398" stroke={quizHidden ? 'var(--lab-warn)' : wireStroke(out)} glow={!quizHidden && Boolean(out)} />
                  </>
                ) : (
                  <GlowPath d="M 310 86 H 334" stroke={quizHidden ? 'var(--lab-warn)' : wireStroke(out)} glow={!quizHidden && Boolean(out)} />
                )}

                <IeeeNandMini x={104} y={86} label="G1" active={y1} selected={selectedNand === 'G1'} onClick={() => setSelectedNand('G1')} />
                <IeeeNandMini x={184} y={49} label="G2" active={y2} selected={selectedNand === 'G2'} onClick={() => setSelectedNand('G2')} />
                <IeeeNandMini x={184} y={123} label="G3" active={y3} selected={selectedNand === 'G3'} onClick={() => setSelectedNand('G3')} />
                <IeeeNandMini x={266} y={86} label="G4" active={y4} selected={selectedNand === 'G4'} onClick={() => setSelectedNand('G4')} />
                {gate === 'NAND5_XNOR' && (
                  <IeeeNandMini x={336} y={86} label="G5" active={out} selected={selectedNand === 'G5'} onClick={() => setSelectedNand('G5')} />
                )}

                <circle
                  cx={gate === 'NAND5_XNOR' ? 409 : 346}
                  cy="86"
                  r="11.5"
                  fill={quizHidden ? 'var(--lab-surface-2)' : out ? 'var(--lab-high-soft)' : 'var(--lab-surface-2)'}
                  stroke={quizHidden ? 'var(--lab-warn)' : wireStroke(out)}
                  strokeWidth="2.4"
                />
                <text x={gate === 'NAND5_XNOR' ? 409 : 346} y="90" textAnchor="middle" className="lab-led-val">
                  {quizHidden ? '?' : out}
                </text>
                <text x={gate === 'NAND5_XNOR' ? 426 : 364} y="90" className="lab-pin-label">Y</text>
              </svg>
            ) : (
              <LogicGateSvg gate={gate} a={a} b={b} y={out} quizHidden={quizHidden} />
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
                borderRadius: '10px',
                background: 'var(--lab-surface-2)',
                marginTop: '6px'
              }}
            >
              <span style={{ fontSize: '0.8rem', fontWeight: 700, color: 'var(--lab-warn)' }}>Predict Y:</span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                {[0, 1].map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    className={`acn-lab-tab ${guess === opt ? 'is-active' : ''}`}
                    style={{ padding: '4px 12px' }}
                    onClick={() => setGuess(opt)}
                  >
                    {opt}
                  </button>
                ))}
                {guess !== null &&
                  (guess === out ? (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: 'var(--lab-high)', fontSize: '0.78rem', fontWeight: 700 }}>
                      <CheckCircle2 size={14} /> Correct
                    </span>
                  ) : (
                    <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', color: '#ef4444', fontSize: '0.78rem', fontWeight: 700 }}>
                      <XCircle size={14} /> Y = {out}
                    </span>
                  ))}
              </div>
            </div>
          )}
        </div>

        {/* Right Panel: Hero Formula + Rounded Grid Truth Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div className="acn-lab-surface">
            <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '4px' }}>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: '999px',
                  background: 'var(--lab-surface-2)',
                  color: 'var(--lab-muted)'
                }}
              >
                {isNandCircuit ? nandGateInfo.chip : def.category}
              </span>
              <span
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 700,
                  padding: '3px 10px',
                  borderRadius: '999px',
                  background: 'var(--lab-surface-2)',
                  color: 'var(--lab-muted)'
                }}
              >
                {def.ic}
              </span>
            </div>
            <div className="acn-hero-formula">{isNandCircuit ? nandGateInfo.expr : def.expr}</div>
            <div style={{ fontSize: '0.82rem', color: 'var(--lab-muted)', lineHeight: 1.45 }}>
              {isNandCircuit ? nandGateInfo.detail : def.desc}
            </div>
          </div>

          <div className="acn-lab-surface">
            <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--lab-muted)', letterSpacing: '0.05em', marginBottom: '8px' }}>
              LIVE TRUTH TABLE
            </div>
            <div
              className="acn-tt-row"
              style={{
                gridTemplateColumns: def.unary ? 'repeat(2, 1fr)' : isNandCircuit ? 'repeat(4, 1fr)' : 'repeat(3, 1fr)',
                fontWeight: 700,
                cursor: 'default',
                borderBottom: '1px solid var(--lab-border)',
                borderRadius: 0,
                marginBottom: '4px'
              }}
            >
              <span>A</span>
              {!def.unary && <span>B</span>}
              {isNandCircuit && <span>Y₁</span>}
              <span>Y</span>
            </div>
            <div className="acn-tt-list">
              {rows.map((r, idx) => {
                const isActive = r.a === a && (def.unary || r.b === b);
                const hiddenVal = quizHidden && isActive ? '?' : r.y;
                return (
                  <div
                    key={idx}
                    onClick={() => resetGuess(r.a, r.b)}
                    className={`acn-tt-row ${isActive ? 'is-active' : ''}`}
                    style={{
                      gridTemplateColumns: def.unary ? 'repeat(2, 1fr)' : isNandCircuit ? 'repeat(4, 1fr)' : 'repeat(3, 1fr)'
                    }}
                  >
                    <span>{r.a}</span>
                    {!def.unary && <span>{r.b}</span>}
                    {isNandCircuit && <span>{r.a & r.b ? 0 : 1}</span>}
                    <span style={{ color: hiddenVal === 1 ? 'var(--lab-high)' : hiddenVal === '?' ? 'var(--lab-warn)' : undefined }}>
                      {hiddenVal}
                    </span>
                  </div>
                );
              })}
            </div>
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

  if (targets.length === 0) return { expr: targetBit === 1 ? '0' : '1', groups: [] };
  if (targets.length === numCells) return { expr: targetBit === 1 ? '1' : '0', groups: [{ mask: 0, fixed: 0, cells: targets, term: '1' }] };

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
      if (valid) candidates.push({ mask: freeMask, fixed: fixedVal, cells, size: cells.length });
    }
  }

  const primes = candidates.filter(
    (c) => !candidates.some((big) => big.size > c.size && c.cells.every((cell) => big.cells.includes(cell)))
  );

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
      parts.push(targetBit === 1 ? (bitVal === 1 ? varNames[i] : `${varNames[i]}'`) : (bitVal === 0 ? varNames[i] : `${varNames[i]}'`));
    }
    return targetBit === 1 ? parts.join('·') || '1' : `(${parts.join(' + ')})`;
  };

  const groups = chosen.map((g, idx) => ({
    ...g,
    color: GROUP_COLORS[idx % GROUP_COLORS.length],
    term: formatTerm(g)
  }));

  const expr = targetBit === 1 ? groups.map((g) => g.term).join(' + ') : groups.map((g) => g.term).join(' · ');
  return { expr, groups };
}

export function KMapLab({ spec = {}, rawJson, paperMode = false }) {
  const initVars = [2, 3, 4].includes(Number(spec.vars)) ? Number(spec.vars) : 3;
  const initMinterms = Array.isArray(spec.minterms) ? spec.minterms : [0, 2, 4, 5, 6];

  const [vars, setVars] = useState(initVars);
  const [minterms, setMinterms] = useState(() => new Set(initMinterms));
  const [mode, setMode] = useState('SOP');
  const [activeGroupIdx, setActiveGroupIdx] = useState(-1);
  const [hoverCell, setHoverCell] = useState(null);
  const [quizMode, setQuizMode] = useState(false);
  const [guessCount, setGuessCount] = useState(null);

  const rowBits = vars === 4 ? GRAY_4 : GRAY_2;
  const colBits = vars === 2 ? GRAY_2 : GRAY_4;
  const { expr, groups } = useMemo(() => solveMinimalKMap(vars, minterms, mode === 'SOP' ? 1 : 0), [vars, minterms, mode]);
  const hideLoops = quizMode && guessCount === null;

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
    setGuessCount(null);
  };

  const applyPreset = (p) => {
    setVars(p.vars);
    setMinterms(new Set(p.minterms));
    setActiveGroupIdx(-1);
    setGuessCount(null);
  };

  const highlightedCells = activeGroupIdx >= 0 && groups[activeGroupIdx] ? new Set(groups[activeGroupIdx].cells) : null;

  return (
    <LabShell
      title={spec.title || `${vars}-Variable Karnaugh Map Lab`}
      subtitle="Tap any cell to flip 0 ↔ 1, or click a simplified term pill to highlight its loop."
      icon={Grid}
      rawJson={rawJson}
      paperMode={paperMode}
      headerExtra={
        <div style={{ display: 'flex', gap: '4px' }}>
          {['SOP', 'POS'].map((m) => (
            <button
              key={m}
              type="button"
              className={`acn-lab-btn ${mode === m ? 'is-active' : ''}`}
              onClick={() => {
                setMode(m);
                setActiveGroupIdx(-1);
                setGuessCount(null);
              }}
            >
              {m}
            </button>
          ))}
          <button
            type="button"
            className={`acn-lab-btn ${quizMode ? 'is-active' : ''}`}
            onClick={() => {
              setQuizMode((q) => !q);
              setGuessCount(null);
            }}
          >
            <HelpCircle size={13} /> {quizMode ? 'Quiz Active' : 'Quiz Me'}
          </button>
        </div>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
        <div className="acn-lab-tabs" style={{ marginBottom: 0 }}>
          {presets.map((p) => (
            <button key={p.label} type="button" className="acn-lab-tab" onClick={() => applyPreset(p)}>
              {p.label}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: '4px' }}>
          {[2, 3, 4].map((v) => (
            <button
              key={v}
              type="button"
              className={`acn-lab-tab ${vars === v ? 'is-active' : ''}`}
              onClick={() => {
                setVars(v);
                setMinterms((prev) => new Set([...prev].filter((m) => m < (1 << v))));
                setActiveGroupIdx(-1);
              }}
            >
              {v}-Var
            </button>
          ))}
        </div>
      </div>

      <div className="acn-lab-surface" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px', marginBottom: '14px' }}>
        {hideLoops ? (
          <div style={{ width: '100%', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '10px' }}>
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--lab-warn)' }}>
              Quiz: How many minimal {mode} groups simplify this map?
            </span>
            <div style={{ display: 'flex', gap: '6px' }}>
              {[0, 1, 2, 3, 4].map((cnt) => (
                <button
                  key={cnt}
                  type="button"
                  className="acn-lab-tab"
                  style={{ padding: '5px 12px' }}
                  onClick={() => setGuessCount(cnt)}
                >
                  {cnt === 4 ? '4+' : cnt}
                </button>
              ))}
            </div>
          </div>
        ) : (
          <>
            <div>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, color: 'var(--lab-muted)', textTransform: 'uppercase' }}>
                Minimal {mode}
                {quizMode && guessCount !== null && (
                  <span style={{ marginLeft: '8px', color: (guessCount === 4 ? groups.length >= 4 : guessCount === groups.length) ? 'var(--lab-high)' : '#ef4444' }}>
                    {(guessCount === 4 ? groups.length >= 4 : guessCount === groups.length) ? '✓ Correct!' : `✗ Actual: ${groups.length} group(s)`}
                  </span>
                )}
              </span>
              <div className="acn-hero-formula" style={{ fontSize: '1.35rem', margin: '2px 0 0', color: 'var(--lab-accent)' }}>
                F = {expr}
              </div>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
              {groups.map((g, idx) => {
                const active = activeGroupIdx === idx;
                return (
                  <button
                    key={`${g.term}-${idx}`}
                    type="button"
                    onClick={() => setActiveGroupIdx(active ? -1 : idx)}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '999px',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      fontFamily: 'ui-monospace, monospace',
                      border: `1.5px solid ${g.color}`,
                      background: active ? g.color : 'var(--lab-surface-2)',
                      color: active ? '#09111f' : g.color,
                      cursor: 'pointer'
                    }}
                  >
                    {g.term} ({g.size})
                  </button>
                );
              })}
            </div>
          </>
        )}
      </div>

      <div className="acn-lab-surface" style={{ overflowX: 'auto' }}>
        <div style={{ minWidth: vars === 2 ? '230px' : '310px', maxWidth: '450px', margin: '0 auto' }}>
          <div style={{ display: 'grid', gridTemplateColumns: `64px repeat(${colBits.length}, 1fr)`, gap: '8px', alignItems: 'center' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 800, color: 'var(--lab-accent)', textAlign: 'center' }}>
              {vars === 2 ? 'A \\ B' : vars === 3 ? 'A \\ BC' : 'AB \\ CD'}
            </div>
            {colBits.map((cb) => (
              <div key={cb} style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--lab-muted)', textAlign: 'center', fontFamily: 'monospace' }}>
                {cb}
              </div>
            ))}

            {rowBits.map((rb) => (
              <React.Fragment key={rb}>
                <div style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--lab-muted)', textAlign: 'center', fontFamily: 'monospace' }}>
                  {rb}
                </div>
                {colBits.map((cb) => {
                  const m = parseInt(`${rb}${cb}`, 2);
                  const val = minterms.has(m) ? 1 : 0;
                  const cellGroups = hideLoops ? [] : groups.filter((g) => g.cells.includes(m));
                  const primaryGroup =
                    !hideLoops && activeGroupIdx >= 0 && groups[activeGroupIdx]?.cells.includes(m)
                      ? groups[activeGroupIdx]
                      : cellGroups[0];
                  const dimmed = !hideLoops && highlightedCells && !highlightedCells.has(m);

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
                        borderRadius: '12px',
                        border: `1.8px solid ${primaryGroup ? primaryGroup.color : 'var(--lab-border)'}`,
                        background: primaryGroup ? `${primaryGroup.color}22` : val === 1 ? 'var(--lab-high-soft)' : 'var(--lab-surface-2)',
                        opacity: dimmed ? 0.3 : 1,
                        color: val === 1 ? 'var(--lab-text)' : 'var(--lab-muted)',
                        cursor: 'pointer',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'opacity 140ms ease'
                      }}
                    >
                      <span style={{ position: 'absolute', top: '4px', left: '7px', fontSize: '0.64rem', color: 'var(--lab-muted)', fontFamily: 'monospace' }}>
                        m{m}
                      </span>
                      <span style={{ fontSize: '1.15rem', fontWeight: 800 }}>{val}</span>
                    </button>
                  );
                })}
              </React.Fragment>
            ))}
          </div>

          <div style={{ marginTop: '12px', display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--lab-muted)' }}>
            <span>Σm({[...minterms].sort((x, y) => x - y).join(', ')})</span>
            <span>
              {hoverCell !== null
                ? `m${hoverCell} = ${hoverCell.toString(2).padStart(vars, '0')} → ${minterms.has(hoverCell) ? 1 : 0}`
                : 'Tap any cell to toggle'}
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
  const chartRef = useRef(null);
  const preset = spec.preset || 'rlc_resonance';

  const [rOhm, setROhm] = useState(Number(spec.R) || 20);
  const [lMh, setLMh] = useState(Number(spec.L) || 50);
  const [cUf, setCUf] = useState(Number(spec.C) || 25);
  const [taylorFn, setTaylorFn] = useState(spec.fn || 'sin');
  const [degree, setDegree] = useState(Number(spec.degree) || 3);
  const [zeta, setZeta] = useState(Number(spec.zeta) || 0.35);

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
        primaryLabel: `Exact @ 1: ${exact1.toFixed(4)}`,
        secondaryLabel: `P_${degree}(1) = ${approx1.toFixed(4)} | Err = ${Math.abs(exact1 - approx1).toExponential(2)}`,
        evalPoly
      };
    }
    if (preset === 'damped_wave') {
      return {
        primaryLabel: `ζ = ${zeta.toFixed(2)}`,
        secondaryLabel: `Envelope y_env(t) = ±e^(-${zeta.toFixed(2)}·t)`
      };
    }
    const L = lMh * 1e-3;
    const C = cUf * 1e-6;
    const f0 = 1 / (2 * Math.PI * Math.sqrt(L * C));
    const qFactor = (1 / rOhm) * Math.sqrt(L / C);
    const bw = f0 / Math.max(qFactor, 0.01);
    return {
      f0,
      qFactor,
      bw,
      primaryLabel: `f₀ = ${f0.toFixed(1)} Hz · Q = ${qFactor.toFixed(2)}`,
      secondaryLabel: `Bandwidth BW = ${bw.toFixed(1)} Hz · Peak I = ${(100 / rOhm).toFixed(2)} A`
    };
  }, [preset, rOhm, lMh, cUf, taylorFn, degree, zeta]);

  useEffect(() => {
    if (!chartRef.current) return undefined;
    let cancelled = false;
    let chart = null;
    let observer = null;

    const canvasBg = paperMode ? '#f8fafc' : '#0b1324';
    const textMuted = paperMode ? '#475569' : '#94a3b8';
    const accentColor = paperMode ? '#2563eb' : '#38bdf8';
    const highColor = paperMode ? '#16a34a' : '#22c55e';
    const gridBorder = paperMode ? '#e2e8f0' : 'rgba(148, 163, 184, 0.14)';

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
        xName = 'x (rad)';
        yName = 'f(x)';
        series = [
          { name: `Exact ${taylorFn}(x)`, type: 'line', showSymbol: false, data: exactPts, lineStyle: { width: 2.5, color: highColor } },
          { name: `Taylor P_${degree}(x)`, type: 'line', showSymbol: false, data: approxPts, lineStyle: { width: 2.5, type: 'dashed', color: accentColor } }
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
          { name: 'y(t)', type: 'line', showSymbol: false, data: wavePts, lineStyle: { width: 2.5, color: accentColor } },
          { name: 'Envelope e^(-ζt)', type: 'line', showSymbol: false, data: envPts, lineStyle: { width: 1.8, type: 'dashed', color: '#f59e0b' } }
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
            name: 'I(f) @ 100V',
            type: 'line',
            smooth: true,
            showSymbol: false,
            data: pts,
            lineStyle: { width: 3, color: accentColor },
            markLine: {
              silent: true,
              symbol: 'none',
              data: [{ xAxis: Number(metrics.f0.toFixed(1)), lineStyle: { color: highColor, type: 'dashed' }, label: { position: 'end', distance: 6, formatter: `f₀ = ${metrics.f0.toFixed(1)} Hz`, color: highColor, fontWeight: 700 } }]
            }
          }
        ];
      }

      chart.setOption({
        backgroundColor: canvasBg,
        tooltip: { trigger: 'axis' },
        legend: { top: 8, right: 16, textStyle: { color: textMuted, fontSize: 11 } },
        grid: { top: 54, right: 20, bottom: 40, left: 46, containLabel: true },
        xAxis: { type: 'value', name: xName, nameLocation: 'middle', nameGap: 24, nameTextStyle: { color: textMuted }, axisLabel: { color: textMuted }, splitLine: { lineStyle: { color: gridBorder } } },
        yAxis: { type: 'value', name: yName, nameGap: 14, nameTextStyle: { color: textMuted }, axisLabel: { color: textMuted }, splitLine: { lineStyle: { color: gridBorder } } },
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
  }, [preset, rOhm, lMh, cUf, taylorFn, degree, zeta, metrics, paperMode]);

  return (
    <LabShell
      title={
        spec.title ||
        (preset === 'taylor_series'
          ? 'Taylor Polynomial Convergence Explorer'
          : preset === 'damped_wave'
            ? 'Damped Oscillation & Decay Envelope Lab'
            : 'Series RLC AC Resonance & Q-Factor Lab')
      }
      subtitle="Drag the sliders to inspect real-time resonance shift, damping, or series error."
      badge={metrics.primaryLabel}
      icon={Activity}
      rawJson={rawJson}
      paperMode={paperMode}
    >
      <div className="acn-input-bar" style={{ gap: '14px' }}>
        {preset === 'taylor_series' ? (
          <>
            <div style={{ display: 'flex', gap: '6px' }}>
              {['sin', 'cos', 'exp'].map((fn) => (
                <button
                  key={fn}
                  type="button"
                  className={`acn-lab-tab ${taylorFn === fn ? 'is-active' : ''}`}
                  onClick={() => setTaylorFn(fn)}
                >
                  {fn === 'exp' ? 'eˣ' : `${fn}(x)`}
                </button>
              ))}
            </div>
            <label style={{ flex: 1, minWidth: '170px', fontSize: '0.8rem', fontWeight: 700 }}>
              Degree n = {degree}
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
            <label style={{ flex: 1, minWidth: '130px', fontSize: '0.78rem', fontWeight: 700 }}>
              R = {rOhm} Ω
              <input type="range" min="5" max="80" value={rOhm} onChange={(e) => setROhm(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
            <label style={{ flex: 1, minWidth: '130px', fontSize: '0.78rem', fontWeight: 700 }}>
              L = {lMh} mH
              <input type="range" min="10" max="150" value={lMh} onChange={(e) => setLMh(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
            <label style={{ flex: 1, minWidth: '130px', fontSize: '0.78rem', fontWeight: 700 }}>
              C = {cUf} µF
              <input type="range" min="5" max="100" value={cUf} onChange={(e) => setCUf(Number(e.target.value))} style={{ width: '100%' }} />
            </label>
          </>
        )}
      </div>

      <div className="acn-lab-surface" style={{ padding: '6px' }}>
        <div ref={chartRef} style={{ width: '100%', height: '270px', borderRadius: '10px', overflow: 'hidden' }} />
      </div>

      <div style={{ marginTop: '10px', fontSize: '0.82rem', fontWeight: 700, color: 'var(--lab-accent)', textAlign: 'center' }}>
        {metrics.secondaryLabel}
      </div>
    </LabShell>
  );
}

/* ============================================================================
 * 4. TRACE-DRIVEN ALGORITHM & C MEMORY VISUALIZER
 * ============================================================================ */
function buildAlgoTrace(preset, spec = {}) {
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
        { line: 0, vars: { x: '25 (0x100)', p: 'uninit', arr: 'uninit' }, heap: [], msg: 'Stack allocates x = 25 at address 0x100.' },
        { line: 1, vars: { x: '25 (0x100)', p: '0x100 → x', arr: 'uninit' }, heap: [], msg: 'Pointer p stores address of x (0x100). *p reads 25.' },
        { line: 2, vars: { x: '25 (0x100)', p: '0x100 → x', arr: '0x500 → Heap' }, heap: ['?', '?', '?'], heapState: 'allocated', msg: 'malloc reserves 12 contiguous bytes on the Heap at 0x500.' },
        { line: 3, vars: { x: '25 (0x100)', p: '0x100 → x', arr: '0x500 → Heap' }, heap: ['25', '50', '?'], heapState: 'allocated', msg: 'Writes arr[0] = *p (25) and arr[1] = 50 into Heap.' },
        { line: 4, vars: { x: '25 (0x100)', p: '0x100 → x', arr: 'NULL' }, heap: ['FREED', 'FREED', 'FREED'], heapState: 'freed', msg: 'free(arr) releases Heap block; arr = NULL prevents dangling pointer.' }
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
        { line: 1, stack: ['fact(3)', 'fact(2)', 'fact(1)'], vars: { n: 1, ret: '1 (Base)' }, msg: 'Base case n <= 1 reached! fact(1) returns 1.' },
        { line: 2, stack: ['fact(3)', 'fact(2)'], vars: { n: 2, ret: '2 × 1 = 2' }, msg: 'fact(1) pops; fact(2) computes 2 × 1 = 2.' },
        { line: 2, stack: ['fact(3)'], vars: { n: 3, ret: '3 × 2 = 6' }, msg: 'fact(2) pops; fact(3) returns final result 6.' }
      ]
    };
  }
  if (preset === 'bubble_sort') {
    const rawArr = Array.isArray(spec.array) && spec.array.length >= 3
      ? spec.array.slice(0, 7).map((n) => Number(n) || 0)
      : [42, 17, 63, 25, 11];
    const work = [...rawArr];
    const frames = [
      { line: 0, arr: [...work], compare: [], sortedFrom: work.length, msg: `Initial unsorted array [${work.join(', ')}].` }
    ];
    for (let i = 0; i < work.length - 1; i++) {
      let swapped = false;
      for (let j = 0; j < work.length - 1 - i; j++) {
        const gt = work[j] > work[j + 1];
        frames.push({
          line: 2,
          arr: [...work],
          compare: [j, j + 1],
          sortedFrom: work.length - i,
          msg: gt
            ? `Pass ${i + 1}: arr[${j}] (${work[j]}) > arr[${j + 1}] (${work[j + 1]}) → SWAP!`
            : `Pass ${i + 1}: arr[${j}] (${work[j]}) <= arr[${j + 1}] (${work[j + 1]}) → keep order.`
        });
        if (gt) {
          [work[j], work[j + 1]] = [work[j + 1], work[j]];
          swapped = true;
          frames.push({
            line: 3,
            arr: [...work],
            compare: [j, j + 1],
            sortedFrom: work.length - i,
            msg: `Swapped → [${work.join(', ')}].`
          });
        }
      }
      if (!swapped) break;
    }
    frames.push({
      line: 4,
      arr: [...work],
      compare: [],
      sortedFrom: 0,
      msg: `Array fully sorted: [${work.join(', ')}]!`
    });
    return {
      title: `Bubble Sort Dry-Run Trace (${rawArr.length} Elements)`,
      code: [
        'for (int i = 0; i < n - 1; i++)',
        '  for (int j = 0; j < n - 1 - i; j++)',
        '    if (arr[j] > arr[j + 1])',
        '      swap(arr[j], arr[j + 1]);',
        '// Sorted!'
      ],
      frames
    };
  }

  // Deterministic dynamic Binary Search generator
  const baseArr = Array.isArray(spec.array) && spec.array.length >= 3
    ? [...spec.array.slice(0, 8).map((n) => Number(n) || 0)].sort((x, y) => x - y)
    : [10, 22, 35, 47, 58, 71, 89];
  const key = Number.isFinite(Number(spec.target)) ? Number(spec.target) : baseArr[Math.min(4, baseArr.length - 1)];
  let low = 0;
  let high = baseArr.length - 1;
  const frames = [
    { line: 0, low, mid: null, high, found: -1, msg: `Initialize low = 0 (${baseArr[0]}) and high = ${high} (${baseArr[high]}), target = ${key}.` }
  ];
  while (low <= high) {
    const mid = low + Math.floor((high - low) / 2);
    frames.push({ line: 2, low, mid, high, found: -1, msg: `mid = ${low} + (${high} - ${low})/2 = ${mid} → arr[${mid}] = ${baseArr[mid]}.` });
    if (baseArr[mid] === key) {
      frames.push({ line: 3, low, mid, high, found: mid, msg: `arr[${mid}] == ${key} FOUND in ${Math.ceil(frames.length / 2)} probe(s)!` });
      break;
    } else if (baseArr[mid] < key) {
      low = mid + 1;
      frames.push({ line: 4, low, mid, high, found: -1, msg: `${baseArr[mid]} < ${key} → discard left half; set low = ${low}.` });
    } else {
      high = mid - 1;
      frames.push({ line: 4, low, mid, high, found: -1, msg: `${baseArr[mid]} > ${key} → discard right half; set high = ${high}.` });
    }
  }
  if (frames[frames.length - 1].found === -1) {
    frames.push({ line: 1, low, mid: null, high, found: -1, msg: `low (${low}) > high (${high}) → ${key} is NOT present in array.` });
  }
  return {
    title: `Binary Search Pointer Trace (Target = ${key})`,
    code: [
      `int low = 0, high = ${baseArr.length - 1}, key = ${key};`,
      'while (low <= high) {',
      '  int mid = low + (high - low) / 2;',
      '  if (arr[mid] == key) return mid;',
      '  else low/high adjusted;',
      '}'
    ],
    arr: baseArr,
    frames
  };
}

export function AlgoMemoryLab({ spec = {}, rawJson, paperMode = false }) {
  const [preset, setPreset] = useState(spec.preset || 'binary_search');
  const trace = useMemo(() => buildAlgoTrace(preset, spec), [preset, spec]);
  const [stepIdx, setStepIdx] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [quizMode, setQuizMode] = useState(false);
  const [quizFeedback, setQuizFeedback] = useState('');

  const cur = trace.frames[Math.min(stepIdx, trace.frames.length - 1)] || trace.frames[0];
  const activeArr = cur.arr || trace.arr;
  const nextFrame = stepIdx < trace.frames.length - 1 ? trace.frames[stepIdx + 1] : null;
  const quizOptions = useMemo(() => {
    if (!quizMode || !nextFrame) return [];
    const pool = trace.frames
      .map((f, idx) => ({ msg: f.msg, isCorrect: idx === stepIdx + 1 }))
      .filter((item, idx) => idx !== stepIdx);
    const distractors = pool.filter((item) => !item.isCorrect && item.msg !== nextFrame.msg).slice(0, 2);
    const merged = [{ msg: nextFrame.msg, isCorrect: true }, ...distractors];
    // Deterministic rotation by stepIdx so correct option varies position cleanly
    const shift = stepIdx % merged.length;
    return [...merged.slice(shift), ...merged.slice(0, shift)];
  }, [quizMode, nextFrame, trace.frames, stepIdx]);

  useEffect(() => {
    setStepIdx(0);
    setPlaying(false);
    setQuizFeedback('');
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
      subtitle="Step through execution to inspect active code lines, pointers, Stack frames, and Heap blocks."
      badge={`Step ${stepIdx + 1} / ${trace.frames.length}`}
      icon={Terminal}
      rawJson={rawJson}
      paperMode={paperMode}
      headerExtra={
        <button
          type="button"
          className={`acn-lab-btn ${quizMode ? 'is-active' : ''}`}
          onClick={() => {
            setQuizMode((q) => !q);
            setPlaying(false);
            setQuizFeedback('');
          }}
        >
          <HelpCircle size={13} /> {quizMode ? 'Quiz Active' : 'Quiz Me'}
        </button>
      }
    >
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '8px', marginBottom: '12px' }}>
        <div className="acn-lab-tabs" style={{ marginBottom: 0 }}>
          {[
            ['binary_search', 'Binary Search'],
            ['bubble_sort', 'Bubble Sort'],
            ['pointer_dma', 'C Pointers & malloc()'],
            ['recursion_stack', 'Recursion Stack']
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`acn-lab-tab ${preset === key ? 'is-active' : ''}`}
              onClick={() => setPreset(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: '5px' }}>
          <button type="button" className="acn-lab-btn" onClick={() => setStepIdx(0)} title="Reset">
            <RotateCcw size={13} />
          </button>
          <button type="button" className="acn-lab-btn" onClick={() => setStepIdx((s) => Math.max(0, s - 1))} title="Prev">
            <SkipBack size={13} />
          </button>
          <button type="button" className="acn-lab-btn is-active" onClick={() => setPlaying((p) => !p)}>
            {playing ? <Pause size={13} /> : <Play size={13} />} {playing ? 'Pause' : 'Auto'}
          </button>
          <button type="button" className="acn-lab-btn" onClick={() => setStepIdx((s) => Math.min(trace.frames.length - 1, s + 1))} title="Next">
            <SkipForward size={13} />
          </button>
        </div>
      </div>

      <div className="acn-lab-grid">
        <div className="acn-lab-surface" style={{ fontFamily: 'ui-monospace, monospace', fontSize: '0.8rem', overflowX: 'auto' }}>
          {trace.code.map((line, i) => {
            const active = cur.line === i;
            return (
              <div
                key={i}
                style={{
                  padding: '4px 10px',
                  borderRadius: '8px',
                  background: active ? 'var(--lab-accent-soft)' : 'transparent',
                  color: active ? 'var(--lab-text)' : 'var(--lab-muted)',
                  fontWeight: active ? 800 : 500,
                  whiteSpace: 'pre'
                }}
              >
                {i + 1}. {line}
              </div>
            );
          })}
        </div>

        <div className="acn-lab-surface" style={{ overflowX: 'auto' }}>
          {activeArr && (
            <div style={{ display: 'flex', gap: '6px', justifyContent: 'center', marginTop: '8px', minWidth: '280px' }}>
              {activeArr.map((val, idx) => {
                const isMid = cur.mid === idx;
                const isFound = cur.found === idx;
                const isCompare = Array.isArray(cur.compare) && cur.compare.includes(idx);
                const isSorted = typeof cur.sortedFrom === 'number' && idx >= cur.sortedFrom;
                const outOfBounds = typeof cur.low === 'number' && (idx < cur.low || idx > cur.high);
                return (
                  <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: outOfBounds ? 0.32 : 1 }}>
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '10px',
                        border: `1.8px solid ${
                          isFound || isSorted
                            ? 'var(--lab-high)'
                            : isMid || isCompare
                              ? 'var(--lab-accent)'
                              : 'var(--lab-border)'
                        }`,
                        background:
                          isFound || isSorted
                            ? 'var(--lab-high-soft)'
                            : isMid || isCompare
                              ? 'var(--lab-accent-soft)'
                              : 'var(--lab-surface-2)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.86rem'
                      }}
                    >
                      {val}
                    </div>
                    <span style={{ fontSize: '0.68rem', color: 'var(--lab-muted)', marginTop: '2px' }}>[{idx}]</span>
                    <span style={{ fontSize: '0.68rem', fontWeight: 800, color: isFound || isSorted ? 'var(--lab-high)' : isMid || isCompare ? 'var(--lab-accent)' : 'var(--lab-warn)' }}>
                      {[
                        cur.low === idx ? 'L' : '',
                        cur.mid === idx ? 'M' : '',
                        cur.high === idx ? 'H' : '',
                        Array.isArray(cur.compare) && cur.compare[0] === idx ? 'j' : '',
                        Array.isArray(cur.compare) && cur.compare[1] === idx ? 'j+1' : ''
                      ].filter(Boolean).join('/')}
                    </span>
                  </div>
                );
              })}
            </div>
          )}

          {cur.vars && (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--lab-accent)' }}>STACK VARIABLES</div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '6px' }}>
                {Object.entries(cur.vars).map(([k, v]) => (
                  <div key={k} style={{ padding: '5px 10px', borderRadius: '8px', background: 'var(--lab-surface-2)', fontSize: '0.76rem', fontFamily: 'monospace' }}>
                    <strong>{k}</strong> = <span style={{ color: 'var(--lab-accent)' }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(cur.stack) && (
            <div style={{ marginTop: '10px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: 'var(--lab-warn)', marginBottom: '4px' }}>CALL STACK (TOP ↑)</div>
              <div style={{ display: 'flex', flexDirection: 'column-reverse', gap: '4px' }}>
                {cur.stack.map((frame, i) => (
                  <div key={i} style={{ padding: '5px 10px', borderRadius: '8px', background: 'var(--lab-accent-soft)', color: 'var(--lab-accent)', fontSize: '0.78rem', fontFamily: 'monospace', fontWeight: 700 }}>
                    {frame}
                  </div>
                ))}
              </div>
            </div>
          )}

          {Array.isArray(cur.heap) && cur.heap.length > 0 && (
            <div style={{ marginTop: '10px' }}>
              <div style={{ fontSize: '0.72rem', fontWeight: 800, color: cur.heapState === 'freed' ? '#ef4444' : 'var(--lab-high)', marginBottom: '4px' }}>
                HEAP MEMORY (0x500)
              </div>
              <div style={{ display: 'flex', gap: '6px' }}>
                {cur.heap.map((hv, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: '5px 11px',
                      borderRadius: '8px',
                      fontFamily: 'monospace',
                      fontSize: '0.76rem',
                      fontWeight: 800,
                      border: `1.5px solid ${cur.heapState === 'freed' ? '#ef4444' : 'var(--lab-high)'}`,
                      background: cur.heapState === 'freed' ? 'rgba(239,68,68,0.12)' : 'var(--lab-high-soft)'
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

      <div style={{ marginTop: '12px', padding: '10px 14px', borderRadius: '12px', background: 'var(--lab-surface-2)', fontSize: '0.84rem', fontWeight: 600 }}>
        {cur.msg}
      </div>

      {quizMode && nextFrame && (
        <div style={{ marginTop: '10px', padding: '12px 14px', borderRadius: '12px', background: 'var(--lab-surface)', border: '1px solid var(--lab-border)' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 800, color: 'var(--lab-warn)' }}>
              QUIZ: What happens on the NEXT step?
            </span>
            {quizFeedback && (
              <span style={{ fontSize: '0.76rem', fontWeight: 800, color: quizFeedback.startsWith('✓') ? 'var(--lab-high)' : '#ef4444' }}>
                {quizFeedback}
              </span>
            )}
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            {quizOptions.map((opt, idx) => (
              <button
                key={idx}
                type="button"
                className="acn-lab-tab"
                style={{ textAlign: 'left', borderRadius: '10px', padding: '8px 12px', lineHeight: 1.35 }}
                onClick={() => {
                  if (opt.isCorrect) {
                    setQuizFeedback('✓ Correct! Advancing...');
                    setTimeout(() => {
                      setStepIdx((s) => Math.min(trace.frames.length - 1, s + 1));
                      setQuizFeedback('');
                    }, 450);
                  } else {
                    setQuizFeedback('✗ Not that transition — inspect the active code line.');
                  }
                }}
              >
                {opt.msg}
              </button>
            ))}
          </div>
        </div>
      )}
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
