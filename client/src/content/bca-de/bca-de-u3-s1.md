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
