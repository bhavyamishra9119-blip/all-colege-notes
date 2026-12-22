# Combinational Circuits (MUX, DEMUX, Decoders, Encoders & Digital IC Characteristics)
> 🔵 **BCA UNIT–III • SECTION 1** | **Syllabus:** Multiplexers, De-Multiplexer, BCD to Decimal, Decoder, Encoder, Decimal to BCD-Decoder, characteristics of digital integrated circuits.

---

## 1. Multiplexer (MUX) vs. De-Multiplexer (DEMUX)
- **Multiplexer (`2ⁿ : 1` Data Selector):** Accepts **$2^n$ data inputs** ($I_0 \dots I_{2^n-1}$), **$n$ Select lines** ($S_{n-1}\dots S_0$), and routes **1 selected input** onto a single output line $Y$.
  - **4:1 MUX Equation** (where overbar $\overline{S}$ = logical NOT/complement, adjacent terms = logical AND, and $+$ = logical OR): $Y = \overline{S_1}\overline{S_0}I_0 + \overline{S_1}S_0I_1 + S_1\overline{S_0}I_2 + S_1S_0I_3$.
  - **Bonus Use:** Can implement any $(n+1)$-variable Boolean function directly as a **Universal Function Generator** without **Karnaugh Map (`K-Map`)** gate networks!
- **De-Multiplexer (`1 : 2ⁿ` Data Distributor):** Reverse of MUX — receives **1 Data Input $D$** + **$n$ Select lines** and routes $D$ to exactly **1 of $2^n$ outputs** ($Y_0 \dots Y_{2^n-1}$).

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 COMBINATIONAL DATA ROUTING &amp; CODE CONVERSION MODULES</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 180" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="180" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="22" width="166" height="136" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="103" y="46" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Multiplexer (MUX)</text>
      <text x="103" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9.5">2ⁿ Inputs + n Select → 1 Out</text>
      <text x="103" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">4:1 MUX uses 2 Select lines</text>
      <text x="103" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">8:1 MUX uses 3 Select lines</text>
      <text x="103" y="138" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">Many-to-One Selector</text>

      <rect x="198" y="22" width="166" height="136" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="281" y="46" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">De-Multiplexer</text>
      <text x="281" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9.5">1 Data + n Select → 2ⁿ Out</text>
      <text x="281" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">Acts as Decoder when D = 1</text>
      <text x="281" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">(Enable = Data Input)</text>
      <text x="281" y="138" text-anchor="middle" fill="#22c55e" font-size="9" font-weight="700">One-to-Many Distributor</text>

      <rect x="376" y="22" width="166" height="136" rx="10" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="459" y="46" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="800">Decoder (n → 2ⁿ)</text>
      <text x="459" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9.5">3-to-8 Binary Decoder (74138)</text>
      <text x="459" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">BCD-to-Decimal (4-to-10)</text>
      <text x="459" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">Decodes Minterms m0..m9</text>
      <text x="459" y="138" text-anchor="middle" fill="#d8b4fe" font-size="9" font-weight="700">Memory Address &amp; Display</text>

      <rect x="554" y="22" width="166" height="136" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="637" y="46" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="800">Encoder (2ⁿ → n)</text>
      <text x="637" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Octal-to-Binary (8-to-3)</text>
      <text x="637" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">Decimal-to-BCD (10-to-4)</text>
      <text x="637" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">Priority Encoder resolves ties</text>
      <text x="637" y="138" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">Keyboard &amp; IRQ Priority</text>
    </svg>
  </div>
</div>

---

## 2. Decoders, BCD-to-Decimal, Encoders & Decimal-to-BCD Converters

1. **Binary Decoder ($n \to 2^n$):** Converts $n$-bit binary inputs into $2^n$ mutually exclusive output lines (e.g. `2-to-4`, `3-to-8`), generating all **minterms** (all $2^n$ unique AND-combinations of the $n$ inputs, $m_0 \dots m_{2^n-1}$)!
2. **BCD-to-Decimal Decoder (`4-to-10`, Integrated Circuit `IC 7442`):** Accepts 4-bit **BCD** (Binary-Coded Decimal: `A, B, C, D`) for `0000`–`1001` and activates exactly **1 out of 10 decimal output pins** (`Y₀` to `Y₉`). Inputs `1010`–`1111` leave all 10 outputs inactive.
3. **Binary Encoder ($2^n \to n$):** Inverse of Decoder — compresses $2^n$ active-one input pins into an $n$-bit binary code.
   - **Decimal-to-BCD Encoder (`10-to-4`, IC `74147`):** Encodes 10 decimal keypad switches (`D₀`–`D₉`) into a 4-bit BCD output (`Y₃ Y₂ Y₁ Y₀`, where `Y₃ = D₈ + D₉`, `Y₂ = D₄+D₅+D₆+D₇`, `Y₁ = D₂+D₃+D₆+D₇`, `Y₀ = D₁+D₃+D₅+D₇+D₉`).
   - **Priority Encoder:** When multiple keys/interrupts press simultaneously, outputs the binary code of the **highest-priority input**.

---

## 3. Characteristics of Digital Integrated Circuits (ICs)

| Digital IC Parameter | Definition & Ideal Goal | Typical Value (**TTL** = Transistor-Transistor Logic `74LS` vs **CMOS** = Complementary Metal-Oxide-Semiconductor `74HC`) |
| :--- | :--- | :--- |
| **Fan-In** | Maximum number of inputs a single gate accepts cleanly | Typically `2` to `8` inputs |
| **Fan-Out** | Maximum number of identical standard loads driven safely by 1 gate output | TTL: `10` gates; CMOS: `50+` (static) |
| **Propagation Delay ($t_p$)** | Average switching time (`(t_PHL + t_PLH)/2`, where $t_{PHL}$ = HIGH-to-LOW delay and $t_{PLH}$ = LOW-to-HIGH delay) from input change to output change (**minimize!**) | `3–10 ns` (nanoseconds, $10^{-9}\text{ s}$) |
| **Power Dissipation ($P_D$)** | **DC** (Direct Current) supply power drawn per gate (**minimize!**) | TTL: `2–10 mW` (milliwatts); CMOS: **`< 0.01 mW` static** |
| **Noise Margin ($N_M$)** | Maximum unwanted voltage noise tolerated without corrupting `0`/`1` logic (**maximize!**) — High Noise Margin $N_{MH} = V_{OH} - V_{IH}$ (minimum HIGH output $V_{OH}$ minus minimum HIGH input $V_{IH}$) and Low Noise Margin $N_{ML} = V_{IL} - V_{OL}$ (maximum LOW input $V_{IL}$ minus maximum LOW output $V_{OL}$) | ~0.4 V (Volts) TTL, ~1.5 V CMOS |
| **Figure of Merit (SPP)** | **Speed–Power Product** $= t_p \times P_D$ measured in picojoules (`pJ`) — lower = superior IC! | `TTL 74LS: ~20 pJ`; `CMOS` ultra-low static |

---

### 🎓 Graded Worked Examples (Unit III — Section 1)

<example level="easy" title="Easy: 4:1 MUX Output Trace & Decoder vs. Encoder Sizing">
**Question:**
For a **4:1 Multiplexer** with $I_0 = 1, I_1 = 0, I_2 = 1, I_3 = 0$, determine output $Y$ when $(S_1, S_0) = (1, 0)$ and $(1, 1)$. Also state the exact input/output pin counts of a **BCD-to-Decimal Decoder** vs a **Decimal-to-BCD Encoder**.

**Step-by-Step Solution:**
1. **4:1 MUX Trace:**
   - $(S_1, S_0) = (1, 0) \implies$ selects $I_2 = \mathbf{1}$.
   - $(S_1, S_0) = (1, 1) \implies$ selects $I_3 = \mathbf{0}$.
2. **BCD-to-Decimal Decoder:** **4 Inputs** (8421 BCD) $\to$ **10 Outputs** (`0–9`).
3. **Decimal-to-BCD Encoder:** **10 Inputs** (`0–9` keys) $\to$ **4 Outputs** (8421 BCD).
</example>

<example level="medium" title="Medium: Implementing a 3-Variable Function with a 4:1 MUX">
**Question:**
Implement Boolean function $F(A, B, C) = \sum m(1, 3, 5, 6)$ (where $\sum m(\dots)$ denotes the OR/sum of listed minterms) using a single **4:1 Multiplexer** with select lines $S_1 = A, S_0 = B$ and data inputs in terms of $C$.

**Step-by-Step Solution:**

<step-diagrams title="3-Variable Function via 4:1 MUX" badge="4-STEP MUX DESIGN">
  <step label="Pair by A, B" summary="Group the 8 minterms into 4 pairs by select lines (A, B) = 00, 01, 10, 11">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 1: Partition Minterms of F(A,B,C) = ∑m(1, 3, 5, 6) by (A, B)</text>
      <rect x="44" y="38" width="492" height="120" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.6"/>
      <rect x="44" y="38" width="492" height="32" rx="8" fill="#e2e8f0"/>
      <text x="108" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">Row \ (A,B)</text>
      <text x="208" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">I<tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2"> (00)</tspan></text>
      <text x="298" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">I<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> (01)</tspan></text>
      <text x="388" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">I<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> (10)</tspan></text>
      <text x="480" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#7c3aed">I<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2"> (11)</tspan></text>
      <line x1="164" y1="38" x2="164" y2="158" stroke="#cbd5e1"/>
      <line x1="254" y1="38" x2="254" y2="158" stroke="#cbd5e1"/>
      <line x1="344" y1="38" x2="344" y2="158" stroke="#cbd5e1"/>
      <line x1="434" y1="38" x2="434" y2="158" stroke="#cbd5e1"/>
      <line x1="44" y1="114" x2="536" y2="114" stroke="#cbd5e1"/>
      <!-- Row C'=0 -->
      <text x="108" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#c2410c">C&#x2032; (C = 0)</text>
      <text x="208" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#94a3b8">m<tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2"> (0)</tspan></text>
      <text x="298" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#94a3b8">m<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> (0)</tspan></text>
      <text x="388" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#94a3b8">m<tspan dy="2" font-size="7.5">4</tspan><tspan dy="-2"> (0)</tspan></text>
      <rect x="448" y="76" width="64" height="28" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="480" y="95" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">m<tspan dy="2" font-size="7.5">6</tspan><tspan dy="-2"> (1)</tspan></text>
      <!-- Row C=1 -->
      <text x="108" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">C (C = 1)</text>
      <rect x="176" y="121" width="64" height="28" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="208" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">m<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> (1)</tspan></text>
      <rect x="266" y="121" width="64" height="28" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="298" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">m<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2"> (1)</tspan></text>
      <rect x="356" y="121" width="64" height="28" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="388" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">m<tspan dy="2" font-size="7.5">5</tspan><tspan dy="-2"> (1)</tspan></text>
      <text x="480" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#94a3b8">m<tspan dy="2" font-size="7.5">7</tspan><tspan dy="-2"> (0)</tspan></text>
      <text x="290" y="182" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.8" font-weight="700" fill="#475569">Select lines S<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">=A, S</tspan><tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2">=B pick one column; C determines the data pin value</tspan></text>
    </svg>
  </step>
  <step label="Derive I0..I3" summary="Compare each (A, B) column against C: I0 = C, I1 = C, I2 = C, and I3 = C'">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 2: Read Each MUX Data Pin (I<tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2">..I</tspan><tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2">) in Terms of C</tspan></text>
      <!-- 4 Column cards -->
      <rect x="24" y="42" width="122" height="126" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="85" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">I<tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2"> (AB = 00)</tspan></text>
      <text x="85" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">m<tspan dy="2" font-size="7">0</tspan><tspan dy="-2">=0 (C=0)</tspan></text>
      <text x="85" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">m<tspan dy="2" font-size="7">1</tspan><tspan dy="-2">=1 (C=1)</tspan></text>
      <rect x="48" y="128" width="74" height="26" rx="6" fill="#dbeafe" stroke="#2563eb"/>
      <text x="85" y="145" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">I<tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2"> = C</tspan></text>

      <rect x="160" y="42" width="122" height="126" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="221" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">I<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> (AB = 01)</tspan></text>
      <text x="221" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">m<tspan dy="2" font-size="7">2</tspan><tspan dy="-2">=0 (C=0)</tspan></text>
      <text x="221" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">m<tspan dy="2" font-size="7">3</tspan><tspan dy="-2">=1 (C=1)</tspan></text>
      <rect x="184" y="128" width="74" height="26" rx="6" fill="#dbeafe" stroke="#2563eb"/>
      <text x="221" y="145" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">I<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> = C</tspan></text>

      <rect x="296" y="42" width="122" height="126" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="357" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">I<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> (AB = 10)</tspan></text>
      <text x="357" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">m<tspan dy="2" font-size="7">4</tspan><tspan dy="-2">=0 (C=0)</tspan></text>
      <text x="357" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">m<tspan dy="2" font-size="7">5</tspan><tspan dy="-2">=1 (C=1)</tspan></text>
      <rect x="320" y="128" width="74" height="26" rx="6" fill="#dbeafe" stroke="#2563eb"/>
      <text x="357" y="145" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">I<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> = C</tspan></text>

      <rect x="432" y="42" width="124" height="126" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="494" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#991b1b">I<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2"> (AB = 11)</tspan></text>
      <text x="494" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">m<tspan dy="2" font-size="7">6</tspan><tspan dy="-2">=1 (C=0)</tspan></text>
      <text x="494" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">m<tspan dy="2" font-size="7">7</tspan><tspan dy="-2">=0 (C=1)</tspan></text>
      <rect x="457" y="128" width="74" height="26" rx="6" fill="#fee2e2" stroke="#dc2626"/>
      <text x="494" y="145" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#b91c1c">I<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2"> = C&#x2032;</tspan></text>
      <text x="290" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">Rule: Only 1=m(C=1) → C | Only 1=m(C=0) → C&#x2032; | Both 1 → 1 | Neither → 0</text>
    </svg>
  </step>
  <step label="4:1 MUX Circuit" summary="Wire C directly to I0, I1, I2 and pass C through a NOT gate into I3; drive S1=A, S0=B">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 3: Complete 4:1 MUX Hardware Wiring</text>
      <!-- Input C rail -->
      <text x="58" y="60" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#2563eb">C</text>
      <line x1="74" y1="56" x2="260" y2="56" stroke="#2563eb" stroke-width="2.2"/>
      <circle cx="118" cy="56" r="3.5" fill="#2563eb"/>
      <circle cx="118" cy="80" r="3.5" fill="#2563eb"/>
      <circle cx="118" cy="104" r="3.5" fill="#2563eb"/>
      <line x1="118" y1="56" x2="118" y2="128" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="118" y1="80" x2="260" y2="80" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="118" y1="104" x2="260" y2="104" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="118" y1="128" x2="162" y2="128" stroke="#2563eb" stroke-width="2.2"/>
      <!-- NOT Gate for I3 -->
      <polygon points="162,118 162,138 184,128" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
      <circle cx="188.5" cy="128" r="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="192.5" y1="128" x2="260" y2="128" stroke="#dc2626" stroke-width="2.2"/>
      <text x="226" y="121" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">C&#x2032;</text>
      <!-- 4:1 MUX Trapezoid -->
      <polygon points="260,36 370,56 370,132 260,152" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="275" y="60" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1e3a8a">I<tspan dy="2" font-size="7">0</tspan></text>
      <text x="275" y="84" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1e3a8a">I<tspan dy="2" font-size="7">1</tspan></text>
      <text x="275" y="108" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1e3a8a">I<tspan dy="2" font-size="7">2</tspan></text>
      <text x="275" y="132" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">I<tspan dy="2" font-size="7">3</tspan></text>
      <text x="322" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#1d4ed8">4:1</text>
      <text x="322" y="108" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">MUX</text>
      <!-- Select lines -->
      <line x1="296" y1="145" x2="296" y2="174" stroke="#7c3aed" stroke-width="2.2"/>
      <line x1="334" y1="138" x2="334" y2="174" stroke="#7c3aed" stroke-width="2.2"/>
      <text x="296" y="188" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#6d28d9">S<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> = A</tspan></text>
      <text x="338" y="188" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#6d28d9">S<tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2"> = B</tspan></text>
      <!-- Output -->
      <line x1="370" y1="94" x2="412" y2="94" stroke="#16a34a" stroke-width="2.4"/>
      <rect x="412" y="72" width="144" height="44" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="484" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Y = F(A, B, C)</text>
      <text x="484" y="108" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#15803d">1 IC + 1 NOT Gate!</text>
    </svg>
  </step>
  <step label="Verify AB=11" summary="Check A=1, B=1, C=0 (m6): (S1, S0)=11 routes I3 = C' = 1 to output Y">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 4: Live Signal Trace for Input (A=1, B=1, C=0) → Minterm m<tspan dy="2" font-size="7.5">6</tspan></text>
      <text x="58" y="60" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#64748b">C=0</text>
      <line x1="76" y1="56" x2="260" y2="56" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="118" y1="56" x2="118" y2="128" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="118" y1="80" x2="260" y2="80" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="118" y1="104" x2="260" y2="104" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="118" y1="128" x2="162" y2="128" stroke="#16a34a" stroke-width="2.4"/>
      <polygon points="162,118 162,138 184,128" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <circle cx="188.5" cy="128" r="4" fill="#ffffff" stroke="#16a34a" stroke-width="2"/>
      <line x1="192.5" y1="128" x2="260" y2="128" stroke="#16a34a" stroke-width="2.8"/>
      <text x="226" y="120" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">C&#x2032; = 1</text>
      <polygon points="260,36 370,56 370,132 260,152" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <!-- Active internal path -->
      <line x1="260" y1="128" x2="370" y2="94" stroke="#16a34a" stroke-width="2.6" stroke-dasharray="5 3"/>
      <text x="275" y="60" font-family="Inter, sans-serif" font-size="9" fill="#94a3b8">I<tspan dy="2" font-size="7">0</tspan></text>
      <text x="275" y="84" font-family="Inter, sans-serif" font-size="9" fill="#94a3b8">I<tspan dy="2" font-size="7">1</tspan></text>
      <text x="275" y="108" font-family="Inter, sans-serif" font-size="9" fill="#94a3b8">I<tspan dy="2" font-size="7">2</tspan></text>
      <text x="275" y="132" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">I<tspan dy="2" font-size="7">3</tspan></text>
      <line x1="296" y1="145" x2="296" y2="174" stroke="#7c3aed" stroke-width="2.4"/>
      <line x1="334" y1="138" x2="334" y2="174" stroke="#7c3aed" stroke-width="2.4"/>
      <text x="292" y="188" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#6d28d9">S<tspan dy="2" font-size="7">1</tspan><tspan dy="-2">=1</tspan></text>
      <text x="340" y="188" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#6d28d9">S<tspan dy="2" font-size="7">0</tspan><tspan dy="-2">=1</tspan></text>
      <line x1="370" y1="94" x2="412" y2="94" stroke="#16a34a" stroke-width="2.8"/>
      <rect x="412" y="70" width="144" height="48" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="484" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">Y = I<tspan dy="2" font-size="8">3</tspan><tspan dy="-2"> = 1 ✓</tspan></text>
      <text x="484" y="109" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#15803d">Matches m<tspan dy="2" font-size="7">6</tspan><tspan dy="-2"> = 1!</tspan></text>
    </svg>
  </step>
</step-diagrams>

1. **Group Minterms by $(A, B)$:**
   - $(A, B) = 00 \to m_0(0), m_1(1)$: `0` when $C=0$, `1` when $C=1 \implies I_0 = \mathbf{C}$.
   - $(A, B) = 01 \to m_2(0), m_3(1)$: `0` when $C=0$, `1` when $C=1 \implies I_1 = \mathbf{C}$.
   - $(A, B) = 10 \to m_4(0), m_5(1)$: `0` when $C=0$, `1` when $C=1 \implies I_2 = \mathbf{C}$.
   - $(A, B) = 11 \to m_6(1), m_7(0)$: `1` when $C=0$, `0` when $C=1 \implies I_3 = \mathbf{\overline{C}}$.
2. **Wiring Result:** Connect $I_0 = I_1 = I_2 = C$ and $I_3 = \overline{C}$ with $S_1=A, S_0=B$!
</example>

<example level="hard" title="Hard: Calculating IC Noise Margin, Fan-Out & Speed-Power Product">
**Question:**
A logic IC family has $V_{OH(\min)} = 4.4\text{ V}$, $V_{IH(\min)} = 3.1\text{ V}$, $V_{OL(\max)} = 0.2\text{ V}$, $V_{IL(\max)} = 1.1\text{ V}$, propagation delay $t_p = 8\text{ ns}$, and power dissipation $P_D = 2.5\text{ mW}$. Calculate **(a) High & Low Noise Margins** and **(b) Speed-Power Product (Figure of Merit)**.

**Step-by-Step Solution:**
1. **High Noise Margin ($N_{MH}$):**
   $$N_{MH} = V_{OH(\min)} - V_{IH(\min)} = 4.4 - 3.1 = \mathbf{1.3\text{ V}}$$
2. **Low Noise Margin ($N_{ML}$):**
   $$N_{ML} = V_{IL(\max)} - V_{OL(\max)} = 1.1 - 0.2 = \mathbf{0.9\text{ V}}$$
3. **Speed-Power Product (Figure of Merit):**
   $$\text{SPP} = t_p \times P_D = (8 \times 10^{-9}\text{ s}) \times (2.5 \times 10^{-3}\text{ W}) = 20 \times 10^{-12}\text{ J} = \mathbf{20\text{ pJ}}$$
</example>
