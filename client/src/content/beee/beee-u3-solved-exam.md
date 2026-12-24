> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 10.3 Common Emitter (CE) Characteristics (Continued)

- **Input Characteristics ($I_B$ vs. $V_{BE}$ at constant $V_{CE}$):**
  - Follows a forward-diode shape: base current $I_B$ (in $\mu\text{A}$) rises sharply once base–emitter voltage $V_{BE} > 0.7\text{ V}$ (Si).
  - Raising collector–emitter voltage $V_{CE}$ narrows the base width $\to$ reduces base recombination $\to$ lowers $I_B$ slightly for a fixed $V_{BE}$ (curve shifts slightly right).
  - **Input Resistance:** $r_i = \frac{\Delta V_{BE}}{\Delta I_B}$ $\to$ moderate ($500\,\Omega - 2\text{ k}\Omega$).
- **Output Characteristics ($I_C$ vs. $V_{CE}$ at constant $I_B$):**
  - **Saturation Region ($0 < V_{CE} < 0.2\text{ V}$):** Collector current $I_C$ climbs rapidly to the knee ($V_{CE(\text{sat})} \approx 0.2\text{ V}$); $I_C$ is limited by load resistor $R_C$, not $I_B$.
  - **Active Region ($V_{CE} > 0.2\text{ V}$):** Curves slope gently upward (Early effect); $I_C = \beta I_B + I_{CEO}$ (where $\beta$ = CE current gain and $I_{CEO}$ = collector–emitter leakage current).
  - **Cut-off Region (below $I_B = 0$):** Only leakage current $I_{CEO} = (\beta + 1)I_{CBO}$ remains.
  - **Output Resistance:** $r_o = \frac{\Delta V_{CE}}{\Delta I_C}$ $\to$ moderate ($10 - 50\text{ k}\Omega$).
- **Why Most Popular?** Only BJT configuration delivering both high voltage gain AND high current gain $\implies$ highest power gain (with $180^\circ$ phase inversion).

#### 10.4 Common Collector (CC / Emitter Follower) Configuration

- **Terminals:** Input = Base & Collector ($V_{BC}$, $I_B$) | Output = Emitter & Collector ($V_{EC}$, $I_E$).
- **Input Characteristics ($I_B$ vs. $V_{BC}$ at constant $V_{EC}$):** Since $V_{EC} = V_{EB} + V_{BC}$, raising $V_{EC}$ shifts the turn-on curve noticeably to the right.
- **Input Resistance:** Very high ($100\text{ k}\Omega - 500\text{ k}\Omega$).
- **Output Characteristics ($I_E$ vs. $V_{EC}$ at constant $I_B$):** Because $I_E = (\beta + 1)I_B \approx I_C$, the output curve family closely mirrors CE output curves.
- **Output Resistance:** Very low ($10 - 50\,\Omega$).
- **Key Behavior:** Voltage gain $A_v \approx 1$ with $0^\circ$ phase shift $\to$ emitter voltage tracks base voltage (hence **Emitter Follower**).

<div class="pdf-svg-card">
<svg viewBox="0 0 750 250" xmlns="http://www.w3.org/2000/svg">
  <rect width="750" height="250" rx="10" fill="#f8fafc"/>
  <!-- Column 1: CB -->
  <rect x="14" y="14" width="232" height="222" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="130" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">Common Base (CB)</text>
  <!-- CB Input -->
  <text x="130" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#475569">Input: I<tspan dy="2" font-size="7">E</tspan><tspan dy="-2"> vs V</tspan><tspan dy="2" font-size="7">EB</tspan></text>
  <line x1="42" y1="118" x2="220" y2="118" stroke="#64748b" stroke-width="1.4"/>
  <line x1="42" y1="58" x2="42" y2="118" stroke="#64748b" stroke-width="1.4"/>
  <path d="M 42 118 L 95 117 Q 112 114 128 64" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 42 118 L 82 117 Q 98 114 114 64" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 2"/>
  <text x="168" y="88" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#1d4ed8">V<tspan dy="2" font-size="6.5">CB2</tspan><tspan dy="-2"> &gt; V</tspan><tspan dy="2" font-size="6.5">CB1</tspan></text>
  <!-- CB Output -->
  <text x="130" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#475569">Output: I<tspan dy="2" font-size="7">C</tspan><tspan dy="-2"> vs V</tspan><tspan dy="2" font-size="7">CB</tspan></text>
  <line x1="42" y1="214" x2="220" y2="214" stroke="#64748b" stroke-width="1.4"/>
  <line x1="82" y1="146" x2="82" y2="214" stroke="#64748b" stroke-width="1.4"/>
  <path d="M 54 214 L 82 188 L 210 186" fill="none" stroke="#16a34a" stroke-width="2"/>
  <path d="M 58 214 L 82 164 L 210 162" fill="none" stroke="#15803d" stroke-width="2"/>
  <text x="64" y="160" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#dc2626">Sat.</text>
  <text x="150" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#15803d">Active (I<tspan dy="2" font-size="6.5">E2</tspan><tspan dy="-2">&gt;I</tspan><tspan dy="2" font-size="6.5">E1</tspan><tspan dy="-2">)</tspan></text>
  <text x="150" y="226" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#64748b">Cut-off (I<tspan dy="2" font-size="6.5">E</tspan><tspan dy="-2"> = 0)</tspan></text>

  <!-- Column 2: CE -->
  <rect x="259" y="14" width="232" height="222" rx="8" fill="#ffffff" stroke="#16a34a" stroke-width="1.6"/>
  <text x="375" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Common Emitter (CE)</text>
  <!-- CE Input -->
  <text x="375" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#475569">Input: I<tspan dy="2" font-size="7">B</tspan><tspan dy="-2"> vs V</tspan><tspan dy="2" font-size="7">BE</tspan></text>
  <line x1="287" y1="118" x2="465" y2="118" stroke="#64748b" stroke-width="1.4"/>
  <line x1="287" y1="58" x2="287" y2="118" stroke="#64748b" stroke-width="1.4"/>
  <path d="M 287 118 L 336 117 Q 352 114 368 64" fill="none" stroke="#2563eb" stroke-width="2"/>
  <path d="M 287 118 L 348 117 Q 364 114 380 64" fill="none" stroke="#0284c7" stroke-width="1.6" stroke-dasharray="4 2"/>
  <text x="422" y="88" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#1d4ed8">V<tspan dy="2" font-size="6.5">CE2</tspan><tspan dy="-2"> &gt; V</tspan><tspan dy="2" font-size="6.5">CE1</tspan></text>
  <!-- CE Output -->
  <text x="375" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#475569">Output: I<tspan dy="2" font-size="7">C</tspan><tspan dy="-2"> vs V</tspan><tspan dy="2" font-size="7">CE</tspan></text>
  <line x1="287" y1="214" x2="465" y2="214" stroke="#64748b" stroke-width="1.4"/>
  <line x1="287" y1="146" x2="287" y2="214" stroke="#64748b" stroke-width="1.4"/>
  <rect x="287" y="148" width="22" height="66" fill="#fee2e2" fill-opacity="0.7"/>
  <path d="M 287 214 L 308 190 L 455 184" fill="none" stroke="#16a34a" stroke-width="2"/>
  <path d="M 287 214 L 310 166 L 455 156" fill="none" stroke="#15803d" stroke-width="2"/>
  <text x="298" y="160" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#dc2626">Sat.</text>
  <text x="385" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#15803d">Active (I<tspan dy="2" font-size="6.5">B2</tspan><tspan dy="-2">&gt;I</tspan><tspan dy="2" font-size="6.5">B1</tspan><tspan dy="-2">)</tspan></text>
  <text x="385" y="226" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#64748b">Cut-off (I<tspan dy="2" font-size="6.5">B</tspan><tspan dy="-2"> = 0)</tspan></text>

  <!-- Column 3: CC -->
  <rect x="504" y="14" width="232" height="222" rx="8" fill="#ffffff" stroke="#9333ea" stroke-width="1.6"/>
  <text x="620" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#581c87">Common Collector (CC)</text>
  <!-- CC Input -->
  <text x="620" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#475569">Input: I<tspan dy="2" font-size="7">B</tspan><tspan dy="-2"> vs V</tspan><tspan dy="2" font-size="7">BC</tspan></text>
  <line x1="532" y1="118" x2="710" y2="118" stroke="#64748b" stroke-width="1.4"/>
  <line x1="532" y1="58" x2="532" y2="118" stroke="#64748b" stroke-width="1.4"/>
  <path d="M 532 118 L 570 116 Q 586 112 602 64" fill="none" stroke="#9333ea" stroke-width="2"/>
  <path d="M 532 118 L 598 116 Q 614 112 630 64" fill="none" stroke="#7e22ce" stroke-width="1.6" stroke-dasharray="4 2"/>
  <text x="668" y="88" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#6d28d9">V<tspan dy="2" font-size="6.5">EC2</tspan><tspan dy="-2"> &gt; V</tspan><tspan dy="2" font-size="6.5">EC1</tspan></text>
  <!-- CC Output -->
  <text x="620" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#475569">Output: I<tspan dy="2" font-size="7">E</tspan><tspan dy="-2"> vs V</tspan><tspan dy="2" font-size="7">EC</tspan></text>
  <line x1="532" y1="214" x2="710" y2="214" stroke="#64748b" stroke-width="1.4"/>
  <line x1="532" y1="146" x2="532" y2="214" stroke="#64748b" stroke-width="1.4"/>
  <path d="M 532 214 L 554 190 L 700 184" fill="none" stroke="#9333ea" stroke-width="2"/>
  <path d="M 532 214 L 556 166 L 700 156" fill="none" stroke="#7e22ce" stroke-width="2"/>
  <text x="628" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#6d28d9">Active: I<tspan dy="2" font-size="6.5">E</tspan><tspan dy="-2"> = (β+1)I</tspan><tspan dy="2" font-size="6.5">B</tspan></text>
  <text x="628" y="226" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" fill="#64748b">Cut-off (I<tspan dy="2" font-size="6.5">B</tspan><tspan dy="-2"> = 0)</tspan></text>
</svg>
<div class="pdf-figure-caption">Figure 12: Input and Output Characteristics of BJT in CB, CE, and CC Configurations</div>
</div>

#### 10.5 Comparison of CB, CE, and CC BJT Configurations

| Parameter | Common Base (CB) | Common Emitter (CE) | Common Collector (CC) |
| :--- | :--- | :--- | :--- |
| **Input / Output Ports** | Emitter–Base / Collector–Base | Base–Emitter / Collector–Emitter | Base–Collector / Emitter–Collector |
| **Input Resistance ($R_i$)** | Very Low ($20 - 50\,\Omega$) | Moderate ($500\,\Omega - 2\text{ k}\Omega$) | Very High ($100 - 500\text{ k}\Omega$) |
| **Output Resistance ($R_o$)** | Very High ($100\text{ k}\Omega - 1\text{ M}\Omega$) | Moderate ($10 - 50\text{ k}\Omega$) | Very Low ($10 - 50\,\Omega$) |
| **Current Gain** | $\alpha < 1$ ($0.95 - 0.99$) | High ($\beta = 20 - 500$) | Highest ($\gamma = \beta + 1$) |
| **Voltage Gain ($A_v$)** | High ($100 - 500$) | High ($100 - 500$) | Unity ($\approx 1$) |
| **Power Gain ($A_p$)** | Moderate | Highest ($\approx 10{,}000$) | Low |
| **Phase Shift** | $0^\circ$ (In-phase) | $180^\circ$ (Inverted) | $0^\circ$ (In-phase) |
| **Main Application** | High-frequency **RF** (Radio Frequency) stages | Audio & voltage amplifiers | Impedance matching / Buffer |

---

### 11. Applications of Bipolar Junction Transistors

#### 11.1 BJT as a Linear Amplifier (Active Region)

- **Operating Requirement:** The transistor must be DC-biased stably at a quiescent operating point (**Q-point**) in the center of the Active Region ($J_E$ forward, $J_C$ reverse) so both positive and negative AC swings amplify without clipping.
- **Step-by-Step Signal Amplification (CE Amplifier):**
  1. A weak AC input signal ($v_{\text{in}}$, e.g., in $\text{mV}$) is applied at the base terminal.
  2. During the positive input swing, $V_{BE}$ rises slightly $\to$ base current rises by small change $\Delta I_B$.
  3. Transistor action multiplies this change by $\beta \to$ collector current jumps by $\Delta I_C = \beta \Delta I_B$.
  4. The large $\Delta I_C$ flowing through collector load $R_C$ produces a large drop ($\Delta I_C R_C$).
  5. Because output voltage $V_{\text{out}} = V_{CC} - I_C R_C$, an increase in $I_C$ pulls $V_{\text{out}}$ downward $\to$ yields a strongly magnified, $180^\circ$ phase-inverted output wave.
- **Practical Uses:** Audio speakers and microphone preamplifiers, hearing aids, radio/TV receiver stages, and biomedical sensor amplification.

#### 11.2 BJT as an Electronic Switch (Cut-off & Saturation Regions)

- **Operating Principle:** Operates exclusively at the two extreme ends of its load line — **Cut-off (OFF)** and **Saturation (ON)** — switching millions of times per second with zero mechanical wear.
- **State 1 — Switch OPEN / OFF (Cut-off Mode):**
  - Input $V_{\text{in}} = 0\text{ V}$ (or $< 0.7\text{ V}$) $\to J_E$ and $J_C$ are both reverse-biased.
  - Base current $I_B = 0 \to$ Collector current $I_C \approx 0$.
  - Output voltage $V_{\text{out}} = V_{CC} - (0 \times R_C) = V_{CC}$ (Digital Logic **HIGH / 1**).
- **State 2 — Switch CLOSED / ON (Saturation Mode):**
  - High input voltage $V_{\text{in}}$ drives base current past the saturation threshold:
    $$I_B \ge \frac{I_{C(\text{sat})}}{\beta} \quad \text{where} \quad I_{C(\text{sat})} \approx \frac{V_{CC}}{R_C}$$
  - Both junctions become forward-biased; collector–emitter path behaves like a closed switch.
  - Output voltage collapses to $V_{\text{out}} = V_{CE(\text{sat})} \approx 0.2\text{ V} \approx 0\text{ V}$ (Digital Logic **LOW / 0**).
- **Practical Uses:** Digital logic gates (NOT inverter, NAND, NOR), microcontroller drivers for **LEDs** (Light-Emitting Diodes), relays, buzzers, and DC motors, plus switching power supplies.

#### 11.3 Additional Key BJT Applications

- **Impedance Matching / Buffer Stage (CC Configuration):** Very high input impedance avoids loading weak signal sources, while very low output impedance efficiently drives low-resistance loads like speakers.
- **Constant Current Source:** Uses the flat active-region collector current (nearly independent of $V_{CE}$) to maintain steady bias currents inside analog integrated circuits (**ICs**).
- **High-Frequency RF Amplifier (CB Configuration):** Eliminates Miller feedback capacitance, enabling stable amplification at **VHF** (Very High Frequency) and **UHF** (Ultra High Frequency) radio frequencies.

<div class="pdf-svg-card">
<svg viewBox="0 0 740 225" xmlns="http://www.w3.org/2000/svg">
  <rect width="740" height="225" rx="10" fill="#f8fafc"/>
  <!-- Panel (a): BJT as CE Amplifier -->
  <rect x="16" y="16" width="346" height="193" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="189" y="36" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">(a) BJT as a CE Linear Amplifier</text>
  <!-- Small input sine -->
  <path d="M 32 126 Q 40 112 48 126 Q 56 140 64 126" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="48" y="154" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#1d4ed8">Weak v<tspan dy="2" font-size="7">in</tspan></text>
  <!-- Coupling wire to Base -->
  <line x1="70" y1="126" x2="128" y2="126" stroke="#0f172a" stroke-width="2"/>
  <!-- NPN symbol -->
  <circle cx="148" cy="126" r="22" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <line x1="138" y1="112" x2="138" y2="140" stroke="#0f172a" stroke-width="2.8"/>
  <line x1="128" y1="126" x2="138" y2="126" stroke="#0f172a" stroke-width="2"/>
  <line x1="138" y1="118" x2="158" y2="106" stroke="#0f172a" stroke-width="2"/>
  <line x1="138" y1="134" x2="158" y2="146" stroke="#0f172a" stroke-width="2"/>
  <polygon points="151,139 158,146 148,146" fill="#0f172a"/>
  <!-- Collector +VCC & RC -->
  <line x1="158" y1="54" x2="158" y2="106" stroke="#0f172a" stroke-width="2"/>
  <rect x="148" y="68" width="20" height="24" rx="3" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
  <text x="176" y="84" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">R<tspan dy="2" font-size="7">C</tspan></text>
  <text x="158" y="49" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#dc2626">+V<tspan dy="2" font-size="7.5">CC</tspan></text>
  <!-- Emitter ground -->
  <line x1="158" y1="146" x2="158" y2="168" stroke="#0f172a" stroke-width="2"/>
  <line x1="144" y1="168" x2="172" y2="168" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="149" y1="173" x2="167" y2="173" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Output wire + inverted wave -->
  <line x1="158" y1="102" x2="232" y2="102" stroke="#16a34a" stroke-width="2.2"/>
  <circle cx="158" cy="102" r="3" fill="#16a34a"/>
  <path d="M 244 102 Q 260 142 276 102 Q 292 62 308 102" fill="none" stroke="#16a34a" stroke-width="2.4"/>
  <text x="276" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">Large v<tspan dy="2" font-size="7">out</tspan><tspan dy="-2"> (180°)</tspan></text>
  <text x="189" y="198" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#1e40af">Active Region: ΔI<tspan dy="2" font-size="7">C</tspan><tspan dy="-2"> = β · ΔI</tspan><tspan dy="2" font-size="7">B</tspan></text>

  <!-- Panel (b): BJT as Electronic Switch -->
  <rect x="378" y="16" width="346" height="193" rx="8" fill="#ffffff" stroke="#ea580c" stroke-width="1.6"/>
  <text x="551" y="36" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#9a3412">(b) BJT as an Electronic Switch</text>
  <!-- Vin & RB -->
  <text x="394" y="130" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1d4ed8">V<tspan dy="2" font-size="7">in</tspan></text>
  <line x1="414" y1="126" x2="486" y2="126" stroke="#0f172a" stroke-width="2"/>
  <rect x="430" y="116" width="30" height="20" rx="3" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="445" y="111" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#1d4ed8">R<tspan dy="2" font-size="7">B</tspan></text>
  <!-- NPN symbol -->
  <circle cx="506" cy="126" r="22" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <line x1="496" y1="112" x2="496" y2="140" stroke="#0f172a" stroke-width="2.8"/>
  <line x1="486" y1="126" x2="496" y2="126" stroke="#0f172a" stroke-width="2"/>
  <line x1="496" y1="118" x2="516" y2="106" stroke="#0f172a" stroke-width="2"/>
  <line x1="496" y1="134" x2="516" y2="146" stroke="#0f172a" stroke-width="2"/>
  <polygon points="509,139 516,146 506,146" fill="#0f172a"/>
  <!-- Collector +VCC & RC -->
  <line x1="516" y1="54" x2="516" y2="106" stroke="#0f172a" stroke-width="2"/>
  <rect x="506" y="68" width="20" height="24" rx="3" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
  <text x="534" y="84" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">R<tspan dy="2" font-size="7">C</tspan></text>
  <text x="516" y="49" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#dc2626">+V<tspan dy="2" font-size="7.5">CC</tspan></text>
  <line x1="516" y1="146" x2="516" y2="168" stroke="#0f172a" stroke-width="2"/>
  <line x1="502" y1="168" x2="530" y2="168" stroke="#0f172a" stroke-width="2.2"/>
  <line x1="507" y1="173" x2="525" y2="173" stroke="#0f172a" stroke-width="1.8"/>
  <!-- State Boxes -->
  <rect x="558" y="64" width="150" height="44" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.4"/>
  <text x="633" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#991b1b">V<tspan dy="2" font-size="7">in</tspan><tspan dy="-2"> = LOW (OFF)</tspan></text>
  <text x="633" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#b91c1c">V<tspan dy="2" font-size="7">out</tspan><tspan dy="-2"> = V</tspan><tspan dy="2" font-size="7">CC</tspan><tspan dy="-2"> (Logic 1)</tspan></text>
  <rect x="558" y="118" width="150" height="44" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/>
  <text x="633" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#14532d">V<tspan dy="2" font-size="7">in</tspan><tspan dy="-2"> = HIGH (ON)</tspan></text>
  <text x="633" y="153" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">V<tspan dy="2" font-size="7">out</tspan><tspan dy="-2"> ≈ 0.2 V (Logic 0)</tspan></text>
  <text x="551" y="198" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#9a3412">Cut-off (OFF) ↔ Saturation (ON)</text>
</svg>
<div class="pdf-figure-caption">Figure 13: Practical BJT Circuits — (a) Common-Emitter Amplifier and (b) Electronic Switch</div>
</div>

---

#### 11.4 Quick Exam-Revision Summary Table (Unit–3 High-Yield Values)

| Topic | Key Constant / Formula | Critical Exam Takeaway |
| :--- | :--- | :--- |
| **Band Theory** | $E_g(\text{Si}) = 1.12\text{ eV}$; $E_g(\text{Ge}) = 0.67\text{ eV}$ | Conductors: **PTC** (Positive Temp. Coeff.); Semiconductors: **NTC** |
| **Extrinsic Doping** | $n \times p = n_i^2$ (Mass Action Law) | Both N-type & P-type crystals are electrically neutral |
| **$p\text{–}n$ Junction & $V\text{–}I$** | $V_\gamma = 0.7\text{ V}$ (Si), $0.3\text{ V}$ (Ge); $V_T \approx 26\text{ mV}$ | $I_0$ doubles every $10\,^\circ\text{C}$; $V_\gamma$ drops $2\text{ mV}/^\circ\text{C}$ |
| **Rectifiers** | **HWR:** $\eta = 40.6\%,\; \gamma = 1.21$ \| **FWR:** $\eta = 81.2\%,\; \gamma = 0.482$ | Center-Tap $\text{PIV} = 2V_m$; Bridge $\text{PIV} = V_m$ |
| **Clipper & Clamper** | Clamper rule: $\tau = R_L C \ge 10 \times \frac{T}{2}$ | Clipper slices shape; Clamper shifts DC level only |
| **BJT Gains & Modes** | $I_E = I_B + I_C$; $\beta = \frac{\alpha}{1 - \alpha}$; $I_{CEO} = (\beta + 1)I_{CBO}$ | Active $\to$ Amp; Cut-off/Sat $\to$ Switch; CE $\to 180^\circ$ inversion |
