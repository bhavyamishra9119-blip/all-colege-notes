# Shift Registers (SISO, SIPO, PISO & PIPO)
> 🟠 **BCA UNIT–IV • SECTION 1** | **Syllabus:** Shift registers: SISO, SIPO, PISO, PIPO.

---

## 1. Register Architecture & D Flip-Flop Storage
- A **Register** is a group of $n$ **Flip-Flops** (usually **D Flip-Flops**, where `D` = Data/Delay, sharing a common **Clock `CLK`** and **`Clear`** asynchronous reset line) capable of storing an $n$-bit binary word simultaneously.
- A **Shift Register** chains each flip-flop output $Q_i$ to the neighboring flip-flop input $D_{i+1}$ (`Q_A → D_B → D_C → D_D`) so every clock pulse shifts stored bits 1 position left or right!

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 4 SHIFT REGISTER DATA MOVEMENT MODES (SISO • SIPO • PISO • PIPO)</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="185" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="103" y="48" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">1. SISO</text>
      <text x="103" y="68" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Serial-In Serial-Out</text>
      <text x="103" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">In: n clocks • Out: n−1 clocks</text>
      <text x="103" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">Total time: (2n − 1) pulses</text>
      <text x="103" y="138" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">Digital Time Delay Line</text>

      <rect x="198" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="281" y="48" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">2. SIPO</text>
      <text x="281" y="68" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Serial-In Parallel-Out</text>
      <text x="281" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">Load: n clocks (1 bit/pulse)</text>
      <text x="281" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">Read: All Q0..Qn at once</text>
      <text x="281" y="138" text-anchor="middle" fill="#22c55e" font-size="9" font-weight="700">UART / USB Receiver (74164)</text>

      <rect x="376" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="459" y="48" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="800">3. PISO</text>
      <text x="459" y="68" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Parallel-In Serial-Out</text>
      <text x="459" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">Shift/Load' control MUX</text>
      <text x="459" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">1 clock load → n−1 shift out</text>
      <text x="459" y="138" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">Serial Transmission (74165)</text>

      <rect x="554" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="637" y="48" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="800">4. PIPO</text>
      <text x="637" y="68" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Parallel-In Parallel-Out</text>
      <text x="637" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">Direct D0..Dn → Q0..Qn</text>
      <text x="637" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">Fastest: 1 clock load/read</text>
      <text x="637" y="138" text-anchor="middle" fill="#a855f7" font-size="9" font-weight="700">CPU Buffer Storage (74175)</text>
    </svg>
  </div>
</div>

---

## 2. Detailed Comparison of SISO, SIPO, PISO & PIPO

| Shift Register Type | Data Entry | Data Exit | Clock Pulses Needed ($n$-bit word) | Real-World Digital Role |
| :--- | :--- | :--- | :--- | :--- |
| **SISO** (Serial-In Serial-Out) | **1 bit / clock** into $D_0$ | **1 bit / clock** out of $Q_{n-1}$ | **$n$ clocks** to load + **$(n-1)$ clocks** to shift out = $2n-1$ | Hardware **Time Delay** ($\Delta t = n \cdot T_{\text{clk}}$, where $\Delta t$ = total delay and $T_{\text{clk}}$ = clock period) |
| **SIPO** (Serial-In Parallel-Out) | **1 bit / clock** into $D_0$ | **All $n$ pins** read together ($Q_0 \dots Q_{n-1}$) | **$n$ clocks** total to receive & read full byte | Serial-to-Parallel conversion (**UART** Universal Asynchronous Receiver/Transmitter **RX** Receiver, **LED** Light-Emitting Diode Drivers) |
| **PISO** (Parallel-In Serial-Out) | **All $n$ bits** loaded together (`SHIFT/LOAD' = 0`, where `'` = active-low bar) | **1 bit / clock** shifted out serially (`SHIFT/LOAD' = 1`) | **1 clock** parallel load + **$(n-1)$ shift clocks** | Parallel-to-Serial link (**SPI** Serial Peripheral Interface / Keyboard transmitter) |
| **PIPO** (Parallel-In Parallel-Out) | **All $n$ bits** applied to $D_0 \dots D_{n-1}$ | **All $n$ bits** appear on $Q_0 \dots Q_{n-1}$ | **1 clock** cycle (fastest!) | Temporary **CPU** (Central Processing Unit) Latch / Data Bus Buffer |

---

## 3. Universal & Bidirectional Shift Register Concepts
- **Bidirectional Shift Register:** Uses an $M$ (**Mode `Right/Left'`**) control with `2:1` **MUX** (Multiplexer) gates at every flip-flop input:
  - $M = 1 \implies$ shifts **Right** (divides unsigned binary by $2$!).
  - $M = 0 \implies$ shifts **Left** (multiplies unsigned binary by $2$!).
- **Universal Shift Register (Integrated Circuit `IC 74194`):** Supports all 4 modes controlled by 2 select bits `(S1, S0)`: **Hold (`00`)**, **Shift Right (`01`)**, **Shift Left (`10`)**, and **Parallel Load (`11`)**.

---

### 🎓 Graded Worked Examples (Unit IV — Section 1)

<example level="easy" title="Easy: Clock Cycles Required for 8-Bit SISO, SIPO, PISO & PIPO">
**Question:**
How many clock pulses are needed to completely **load AND retrieve** an **8-bit byte (`n = 8`)** in: **(a) SISO**, **(b) SIPO**, **(c) PISO**, and **(d) PIPO**?

**Step-by-Step Solution:**
1. **SISO ($n$ load $+ (n-1)$ shift out):** $8 + 7 = \mathbf{15\text{ clock pulses}}$ (total $2n - 1$).
2. **SIPO ($n$ serial load, parallel read immediately):** **$\mathbf{8\text{ clock pulses}}$**.
3. **PISO ($1$ parallel load $+ (n-1)$ serial shift out):** $1 + 7 = \mathbf{8\text{ clock pulses}}$.
4. **PIPO (parallel load & read on single clock edge):** **$\mathbf{1\text{ clock pulse}}$**.
</example>

<example level="medium" title="Medium: Tracing a 4-Bit SIPO Shift Register Loading `1011`">
**Question:**
A 4-bit SIPO Shift Register (`Q_A Q_B Q_C Q_D`, initially cleared `0000`) receives serial input **`1011`** **LSB** (Least Significant Bit)-first (`1`, then `1`, then `0`, then `1`) into $D_A$. Trace `Q_A Q_B Q_C Q_D` after each of the 4 clock pulses.

**Step-by-Step Solution:**

<step-diagrams title="4-Bit SIPO Shift Register Trace (1011)" badge="4-CLOCK TRACE">
  <step label="Clock 1" summary="Initial 0000 → Clock 1 shifts LSB '1' into QA → register becomes 1 0 0 0">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Clock 1: Initial 0000 → LSB Bit '1' Shifts into Q<tspan dy="2" font-size="7.5">A</tspan></text>
      <!-- Serial In -->
      <rect x="16" y="64" width="52" height="28" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="42" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">In = 1</text>
      <line x1="68" y1="78" x2="100" y2="78" stroke="#2563eb" stroke-width="2.4"/>
      <polygon points="100,78 92,74 92,82" fill="#2563eb"/>
      <!-- 4 D Flip-Flops -->
      <rect x="102" y="54" width="84" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="144" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#1e3a8a">FF-A (Q<tspan dy="2" font-size="7">A</tspan><tspan dy="-2">)</tspan></text>
      <text x="144" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#1d4ed8">1</text>
      <line x1="186" y1="78" x2="218" y2="78" stroke="#94a3b8" stroke-width="2"/>
      <rect x="220" y="54" width="84" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="262" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#64748b">FF-B (Q<tspan dy="2" font-size="7">B</tspan><tspan dy="-2">)</tspan></text>
      <text x="262" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#94a3b8">0</text>
      <line x1="304" y1="78" x2="336" y2="78" stroke="#94a3b8" stroke-width="2"/>
      <rect x="338" y="54" width="84" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="380" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#64748b">FF-C (Q<tspan dy="2" font-size="7">C</tspan><tspan dy="-2">)</tspan></text>
      <text x="380" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#94a3b8">0</text>
      <line x1="422" y1="78" x2="454" y2="78" stroke="#94a3b8" stroke-width="2"/>
      <rect x="456" y="54" width="84" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="498" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#64748b">FF-D (Q<tspan dy="2" font-size="7">D</tspan><tspan dy="-2">)</tspan></text>
      <text x="498" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#94a3b8">0</text>
      <!-- Shared CLK rail -->
      <text x="42" y="148" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#475569">CLK ↑</text>
      <line x1="68" y1="144" x2="498" y2="144" stroke="#475569" stroke-width="1.8"/>
      <line x1="144" y1="144" x2="144" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="262" y1="144" x2="262" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="380" y1="144" x2="380" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="498" y1="144" x2="498" y2="122" stroke="#475569" stroke-width="1.8"/>
      <rect x="130" y="164" width="320" height="24" rx="6" fill="#eff6ff" stroke="#2563eb"/>
      <text x="290" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">After Clock 1: Q<tspan dy="2" font-size="7.5">A</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">B</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">C</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">D</tspan><tspan dy="-2"> = 1 0 0 0 (Remaining: 1 0 1)</tspan></text>
    </svg>
  </step>
  <step label="Clock 2" summary="Clock 2 shifts next '1' into QA and pushes previous bit to QB → 1 1 0 0">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Clock 2: New '1' Enters Q<tspan dy="2" font-size="7.5">A</tspan><tspan dy="-2"> ; Previous '1' Shifts Right → Q</tspan><tspan dy="2" font-size="7.5">B</tspan></text>
      <rect x="16" y="64" width="52" height="28" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="42" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">In = 1</text>
      <line x1="68" y1="78" x2="100" y2="78" stroke="#2563eb" stroke-width="2.4"/>
      <polygon points="100,78 92,74 92,82" fill="#2563eb"/>
      <rect x="102" y="54" width="84" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="144" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#1e3a8a">FF-A (Q<tspan dy="2" font-size="7">A</tspan><tspan dy="-2">)</tspan></text>
      <text x="144" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#1d4ed8">1</text>
      <line x1="186" y1="78" x2="218" y2="78" stroke="#ea580c" stroke-width="2.4"/>
      <polygon points="218,78 210,74 210,82" fill="#ea580c"/>
      <rect x="220" y="54" width="84" height="68" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="262" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#9a3412">FF-B (Q<tspan dy="2" font-size="7">B</tspan><tspan dy="-2">)</tspan></text>
      <text x="262" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#c2410c">1</text>
      <line x1="304" y1="78" x2="336" y2="78" stroke="#94a3b8" stroke-width="2"/>
      <rect x="338" y="54" width="84" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="380" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#64748b">FF-C (Q<tspan dy="2" font-size="7">C</tspan><tspan dy="-2">)</tspan></text>
      <text x="380" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#94a3b8">0</text>
      <line x1="422" y1="78" x2="454" y2="78" stroke="#94a3b8" stroke-width="2"/>
      <rect x="456" y="54" width="84" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="498" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#64748b">FF-D (Q<tspan dy="2" font-size="7">D</tspan><tspan dy="-2">)</tspan></text>
      <text x="498" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#94a3b8">0</text>
      <text x="42" y="148" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#475569">CLK ↑</text>
      <line x1="68" y1="144" x2="498" y2="144" stroke="#475569" stroke-width="1.8"/>
      <line x1="144" y1="144" x2="144" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="262" y1="144" x2="262" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="380" y1="144" x2="380" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="498" y1="144" x2="498" y2="122" stroke="#475569" stroke-width="1.8"/>
      <rect x="130" y="164" width="320" height="24" rx="6" fill="#fff7ed" stroke="#ea580c"/>
      <text x="290" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#9a3412">After Clock 2: Q<tspan dy="2" font-size="7.5">A</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">B</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">C</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">D</tspan><tspan dy="-2"> = 1 1 0 0 (Remaining: 1 0)</tspan></text>
    </svg>
  </step>
  <step label="Clock 3" summary="Clock 3 shifts '0' into QA and shifts existing bits right → 0 1 1 0">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Clock 3: Bit '0' Enters Q<tspan dy="2" font-size="7.5">A</tspan><tspan dy="-2"> ; Previous Bits Shift Right → 0 1 1 0</tspan></text>
      <rect x="16" y="64" width="52" height="28" rx="6" fill="#f1f5f9" stroke="#475569" stroke-width="1.8"/>
      <text x="42" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#334155">In = 0</text>
      <line x1="68" y1="78" x2="100" y2="78" stroke="#475569" stroke-width="2.4"/>
      <polygon points="100,78 92,74 92,82" fill="#475569"/>
      <rect x="102" y="54" width="84" height="68" rx="8" fill="#f1f5f9" stroke="#475569" stroke-width="2.2"/>
      <text x="144" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#334155">FF-A (Q<tspan dy="2" font-size="7">A</tspan><tspan dy="-2">)</tspan></text>
      <text x="144" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#334155">0</text>
      <line x1="186" y1="78" x2="218" y2="78" stroke="#2563eb" stroke-width="2.2"/>
      <polygon points="218,78 210,74 210,82" fill="#2563eb"/>
      <rect x="220" y="54" width="84" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <text x="262" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#1e3a8a">FF-B (Q<tspan dy="2" font-size="7">B</tspan><tspan dy="-2">)</tspan></text>
      <text x="262" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#1d4ed8">1</text>
      <line x1="304" y1="78" x2="336" y2="78" stroke="#ea580c" stroke-width="2.2"/>
      <polygon points="336,78 328,74 328,82" fill="#ea580c"/>
      <rect x="338" y="54" width="84" height="68" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="380" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#9a3412">FF-C (Q<tspan dy="2" font-size="7">C</tspan><tspan dy="-2">)</tspan></text>
      <text x="380" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#c2410c">1</text>
      <line x1="422" y1="78" x2="454" y2="78" stroke="#94a3b8" stroke-width="2"/>
      <rect x="456" y="54" width="84" height="68" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.8"/>
      <text x="498" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#64748b">FF-D (Q<tspan dy="2" font-size="7">D</tspan><tspan dy="-2">)</tspan></text>
      <text x="498" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#94a3b8">0</text>
      <text x="42" y="148" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#475569">CLK ↑</text>
      <line x1="68" y1="144" x2="498" y2="144" stroke="#475569" stroke-width="1.8"/>
      <line x1="144" y1="144" x2="144" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="262" y1="144" x2="262" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="380" y1="144" x2="380" y2="122" stroke="#475569" stroke-width="1.8"/>
      <line x1="498" y1="144" x2="498" y2="122" stroke="#475569" stroke-width="1.8"/>
      <rect x="130" y="164" width="320" height="24" rx="6" fill="#faf5ff" stroke="#9333ea"/>
      <text x="290" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#581c87">After Clock 3: Q<tspan dy="2" font-size="7.5">A</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">B</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">C</tspan><tspan dy="-2">Q</tspan><tspan dy="2" font-size="7.5">D</tspan><tspan dy="-2"> = 0 1 1 0 (Remaining MSB: 1)</tspan></text>
    </svg>
  </step>
  <step label="Clock 4 (Done)" summary="Clock 4 shifts MSB '1' into QA → full word 1 0 1 1 ready on parallel pins QA..QD">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Clock 4: MSB '1' Loaded → Parallel Output Q<tspan dy="2" font-size="7.5">A</tspan><tspan dy="-2">..Q</tspan><tspan dy="2" font-size="7.5">D</tspan><tspan dy="-2"> = 1 0 1 1 Ready!</tspan></text>
      <rect x="16" y="64" width="52" height="28" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="42" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">In = 1</text>
      <line x1="68" y1="78" x2="100" y2="78" stroke="#16a34a" stroke-width="2.4"/>
      <polygon points="100,78 92,74 92,82" fill="#16a34a"/>
      <!-- All 4 FFs active green -->
      <rect x="102" y="54" width="84" height="68" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="144" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#14532d">Q<tspan dy="2" font-size="7">A</tspan><tspan dy="-2"> (MSB)</tspan></text>
      <text x="144" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#15803d">1</text>
      <line x1="186" y1="78" x2="218" y2="78" stroke="#16a34a" stroke-width="2.2"/>
      <rect x="220" y="54" width="84" height="68" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="262" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#14532d">Q<tspan dy="2" font-size="7">B</tspan></text>
      <text x="262" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#15803d">0</text>
      <line x1="304" y1="78" x2="336" y2="78" stroke="#16a34a" stroke-width="2.2"/>
      <rect x="338" y="54" width="84" height="68" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="380" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#14532d">Q<tspan dy="2" font-size="7">C</tspan></text>
      <text x="380" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#15803d">1</text>
      <line x1="422" y1="78" x2="454" y2="78" stroke="#16a34a" stroke-width="2.2"/>
      <rect x="456" y="54" width="84" height="68" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="498" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#14532d">Q<tspan dy="2" font-size="7">D</tspan><tspan dy="-2"> (LSB)</tspan></text>
      <text x="498" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="18" font-weight="800" fill="#15803d">1</text>
      <!-- Parallel tap arrows down -->
      <line x1="144" y1="122" x2="144" y2="152" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="262" y1="122" x2="262" y2="152" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="380" y1="122" x2="380" y2="152" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="498" y1="122" x2="498" y2="152" stroke="#16a34a" stroke-width="2.2"/>
      <rect x="112" y="156" width="416" height="28" rx="7" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
      <text x="320" y="174" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Parallel Output Bus Readout: 1 0 1 1 (Total = 4 Clocks)</text>
    </svg>
  </step>
</step-diagrams>

- **Initial State:** `0 0 0 0`
1. **Clock 1 (Input = `1`):** `Q_A` becomes `1`, old `Q_A..Q_C` shift right $\implies$ **`1 0 0 0`**.
2. **Clock 2 (Input = `1`):** New `1` enters `Q_A`, previous `1` shifts to `Q_B` $\implies$ **`1 1 0 0`**.
3. **Clock 3 (Input = `0`):** `0` enters `Q_A`, bits shift right $\implies$ **`0 1 1 0`**.
4. **Clock 4 (Input = `1`):** **MSB** (Most Significant Bit) `1` enters `Q_A`, bits shift right $\implies$ **`1 0 1 1`**!
- All 4 bits `1011` are now readable simultaneously in parallel on `Q_A..Q_D`!
</example>

<example level="hard" title="Hard: Designing PISO Control Gate Logic & SISO Time-Delay Calculation">
**Question:**
(a) Write the combinational MUX logic expression feeding flip-flop $D_1$ in a **PISO Shift Register** with control line $S/\overline{L}$ (`SHIFT = 1`, `LOAD = 0`), previous stage output $Q_0$, and parallel input $P_1$.
(b) Calculate the exact signal delay produced by a **6-bit SISO** driven by a **$2\text{ MHz}$** (Megahertz, $10^6\text{ Hz}$) clock if output is taken serially from $Q_5$ after all 6 bits shift through.

**Step-by-Step Solution:**
1. **(a) PISO Control Equation for $D_1$:**
   - When $S/\overline{L} = 0$ (`LOAD`), select parallel pin $P_1$.
   - When $S/\overline{L} = 1$ (`SHIFT`), select previous flip-flop $Q_0$:
   $$D_1 = \overline{(S/\overline{L})} \cdot P_1 + (S/\overline{L}) \cdot Q_0$$
2. **(b) 6-Bit SISO Time Delay at frequency $f = 2\text{ MHz}$:**
   - Clock Period ($T = 1/f$): $T = \frac{1}{2 \times 10^6} = 0.5\,\mu\text{s} = 500\text{ ns}$ ($\mu\text{s}$ = microseconds, $10^{-6}\text{ s}$; $\text{ns}$ = nanoseconds, $10^{-9}\text{ s}$).
   - For $n = 6$ flip-flops, propagation across all 6 stages requires $6$ clock edges (time delay $\Delta t = n \cdot T$):
     $$\Delta t = 6 \times 0.5\,\mu\text{s} = \mathbf{3.0\,\mu\text{s}}$$
</example>
