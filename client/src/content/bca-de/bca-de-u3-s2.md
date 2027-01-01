# Sequential Circuits (RS Latch, RS/D/T/JK/Master-Slave Flip-Flops & Clock Waveforms)
> 🔵 **BCA UNIT–III • SECTION 2** | **Syllabus:** RS Latch, RS Flip Flop, D Flip Flop, T Flip Flop, JK Flip Flop, JK Master Slave Flip Flop, Clock wave forms and its characteristics.

---

## 1. Combinational vs. Sequential Circuits & Clock Waveforms
- **Sequential Circuits:** Outputs depend on BOTH **present inputs** AND **past stored states (Feedback Memory)**, unlike Combinational circuits (`Present Inputs Only`).
- **Clock Signal ($CLK$):** Periodic rectangular square wave synchronizing flip-flop state updates across digital chips, characterized by **Period ($T = T_{\text{on}} + T_{\text{off}}$)** (where $T_{\text{on}}$ = HIGH duration, $T_{\text{off}}$ = LOW duration), **Frequency ($f = 1/T$)** in Hertz (**Hz**; **MHz** = Megahertz, $10^6\text{ Hz}$), and **Duty Cycle** $= (T_{\text{on}}/T) \times 100\%$.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 CLOCK WAVEFORM PARAMETERS &amp; EDGE vs. LEVEL TRIGGERING</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="175" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <!-- Clock Wave -->
      <polyline points="40,118 90,118 90,48 210,48 210,118 330,118 330,48 450,48 450,118 510,118" fill="none" stroke="#38bdf8" stroke-width="3"/>

      <!-- Edge Markers -->
      <polygon points="90,74 84,86 96,86" fill="#22c55e"/>
      <text x="90" y="36" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="800">Positive Edge (↑)</text>

      <polygon points="210,92 204,80 216,80" fill="#ec4899"/>
      <text x="210" y="138" text-anchor="middle" fill="#f9a8d4" font-size="9.5" font-weight="800">Negative Edge (↓)</text>

      <!-- Period & Ton -->
      <line x1="90" y1="62" x2="210" y2="62" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="3 2"/>
      <text x="150" y="76" text-anchor="middle" fill="#fcd34d" font-size="9.5" font-weight="700">Ton (HIGH)</text>

      <line x1="90" y1="154" x2="330" y2="154" stroke="#a855f7" stroke-width="2"/>
      <text x="210" y="168" text-anchor="middle" fill="#d8b4fe" font-size="10" font-weight="800">Period T = Ton + Toff (Freq f = 1 / T)</text>

      <!-- Summary Box -->
      <rect x="526" y="22" width="194" height="132" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/>
      <text x="623" y="46" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">Trigger &amp; Timing Rules</text>
      <text x="538" y="70" fill="#cbd5e1" font-size="9.2">• Duty Cycle = (Ton / T) × 100%</text>
      <text x="538" y="88" fill="#cbd5e1" font-size="9.2">• Latch: Level-Sensitive (HIGH/LOW)</text>
      <text x="538" y="106" fill="#cbd5e1" font-size="9.2">• Flip-Flop: Edge-Triggered (↑ or ↓)</text>
      <text x="538" y="124" fill="#cbd5e1" font-size="9.2">• Setup Time (tsu) before clock edge</text>
      <text x="538" y="142" fill="#cbd5e1" font-size="9.2">• Hold Time (th) stable after edge</text>
    </svg>
  </div>
</div>

---

## 2. RS Latch vs. Clocked RS, D, T, JK & JK Master–Slave Flip-Flops
- **RS (SR, Reset–Set) Latch:** Built from cross-coupled **NOR** (NOT-OR) gates (Active-High Set $S$, Reset $R$) or **NAND** (NOT-AND) gates (Active-Low $\overline{S}, \overline{R}$), producing normal output $Q$ and complemented output $\overline{Q}$. Continuously tracks inputs whenever enabled (**Level-Triggered**).
  - NOR RS Latch: $S=1, R=0 \implies \mathbf{Set}\,(Q=1)$; $S=0, R=1 \implies \mathbf{Reset}\,(Q=0)$; $S=0, R=0 \implies \mathbf{Hold}$; $S=1, R=1 \implies \mathbf{Invalid / Forbidden}$ ($Q = \overline{Q} = 0$).

| Flip-Flop (**FF**) | Inputs | Characteristic Equation (Next State $Q_{n+1}$ from Present State $Q_n$) | Key Behavior & Problem Solved |
| :--- | :--- | :--- | :--- |
| **RS Flip-Flop** | $S, R$ | $Q_{n+1} = S + \overline{R}Q_n$ ($SR=0$) | Adds $CLK$ gate to RS Latch; **$S=1, R=1$ still Forbidden/Indeterminate!** |
| **D (Delay/Data) FF** | $D$ | $Q_{n+1} = D$ | Connects $R = \overline{S}$ via inverter — eliminates `1,1` forbidden state; stores **1 bit (`Buffer / Register`)** |
| **T (Toggle) FF** | $T$ | $Q_{n+1} = T \oplus Q_n = T\overline{Q_n} + \overline{T}Q_n$ ($\oplus$ = Exclusive-OR) | $T=0$: **Hold**; $T=1$: **Toggle** ($\overline{Q_n}$); core building block of **Counters** |
| **JK Flip-Flop** | $J, K$ | $Q_{n+1} = J\overline{Q_n} + \overline{K}Q_n$ | Fixes RS `1,1` forbidden state ($J$ = Set control, $K$ = Reset control)! **$J=1, K=1 \implies$ Toggle ($\overline{Q_n}$)** |
| **JK Master–Slave FF** | $J, K$ | $Q_{n+1} = J\overline{Q_n} + \overline{K}Q_n$ | **Two cascaded flip-flops** (Master on `CLK=1`, Slave on `CLK=0` via inverter) — completely **eliminates Race-Around Condition** |

### Individual Flip-Flop Truth Tables (SR, D & T)

| $S$ | $R$ | $Q_{n+1}$ (SR FF) |
| :---: | :---: | :--- |
| `0` | `0` | $Q_n$ (Hold) |
| `0` | `1` | `0` (Reset) |
| `1` | `0` | `1` (Set) |
| `1` | `1` | **Invalid** |

| $D$ | $Q_{n+1}$ (D FF) | $T$ | $Q_{n+1}$ (T FF) |
| :---: | :--- | :---: | :--- |
| `0` | `0` (Reset) | `0` | $Q_n$ (Hold) |
| `1` | `1` (Set) | `1` | $\overline{Q_n}$ (Toggle) |

### Truth Summary Table (JK Flip-Flop & Derived D / T)

| $J$ | $K$ | $Q_{n+1}$ | Mode Name | Equivalent $D$ / $T$ Input |
| :---: | :---: | :---: | :--- | :--- |
| `0` | `0` | $Q_n$ | **No Change (Hold)** | $T = 0$ ($Q_n$) |
| `0` | `1` | `0` | **Reset** | $D = 0$ |
| `1` | `0` | `1` | **Set** | $D = 1$ |
| `1` | `1` | $\overline{Q_n}$ | **Toggle** (Inverts state!) | $T = 1$ ($\overline{Q_n}$) |

---

## 3. Race-Around Condition & How JK Master–Slave Eliminates It
- **The Problem (Level-Triggered JK Flip-Flop):** When $J = 1, K = 1$ during a **long HIGH clock pulse** ($t_{\text{HIGH}} > t_p(\text{FF})$, where $t_{\text{HIGH}}$ = clock HIGH duration and $t_p(\text{FF})$ = flip-flop propagation delay), the output $Q$ toggles continuously (`0 → 1 → 0 → 1...`) multiple times within a single clock pulse, leaving final $Q$ unpredictable!
- **Two Standard Solutions:**
  1. **Edge Triggering:** Use an edge-detector pulse narrow enough that pulse width $t_{\text{pulse}} < t_p$.
  2. **JK Master–Slave Flip-Flop:** Master tracks $(J, K)$ while `CLK = 1` (Slave is locked because its inverted clock is `0`). When `CLK` drops `1 → 0`, Master freezes and transfers its captured bit cleanly to Slave **exactly once per clock cycle**!

---

### 🎓 Graded Worked Examples (Unit III — Section 2)

<example level="easy" title="Easy: Calculating Clock Frequency & Duty Cycle">
**Question:**
A clock waveform stays **HIGH** for $T_{\text{on}} = 15\text{ ns}$ and **LOW** for $T_{\text{off}} = 35\text{ ns}$. Find its **Period ($T$)**, **Frequency ($f$)** in MHz, and **Duty Cycle (%)**.

**Step-by-Step Solution:**
1. **Total Period ($T$):** $T = T_{\text{on}} + T_{\text{off}} = 15 + 35 = \mathbf{50\text{ ns}} = 50 \times 10^{-9}\text{ s}$.
2. **Frequency ($f$):**
   $$f = \frac{1}{T} = \frac{1}{50 \times 10^{-9}} = 20 \times 10^6\text{ Hz} = \mathbf{20\text{ MHz}}$$
3. **Duty Cycle:**
   $$\text{Duty Cycle} = \frac{T_{\text{on}}}{T} \times 100\% = \frac{15}{50} \times 100\% = \mathbf{30\%}$$
</example>

<example level="medium" title="Medium: Excitation Table & Converting JK Flip-Flop into D and T Flip-Flops">
**Question:**
Write the **JK Excitation Table** ($Q_n \to Q_{n+1}$ transitions) and show the exact wiring to convert a **JK Flip-Flop** into **(a) D Flip-Flop** and **(b) T Flip-Flop**.

**Step-by-Step Solution:**

<step-diagrams title="JK Excitation &amp; Conversion to D / T FF" badge="3-STEP CONVERSION">
  <step label="JK Excitation" summary="Required (J, K) inputs for every Qn → Qn+1 transition (X = Don't Care)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 1: JK Flip-Flop Excitation State Diagram</text>
      <!-- State Q=0 and Q=1 -->
      <circle cx="110" cy="105" r="28" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="110" y="110" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">Q = 0</text>
      <circle cx="270" cy="105" r="28" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="270" y="110" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">Q = 1</text>
      <!-- Transition 0->1 -->
      <path d="M 134 86 Q 190 42 246 86" fill="none" stroke="#16a34a" stroke-width="2.2"/>
      <polygon points="246,86 235,84 241,76" fill="#16a34a"/>
      <text x="190" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">0 → 1: J=1, K=X</text>
      <!-- Transition 1->0 -->
      <path d="M 246 124 Q 190 168 134 124" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="134,124 145,126 139,134" fill="#dc2626"/>
      <text x="190" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#b91c1c">1 → 0: J=X, K=1</text>
      <!-- Self loops -->
      <path d="M 86 90 C 44 65 44 145 86 120" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="48" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#1d4ed8">0→0: 0,X</text>
      <path d="M 294 90 C 336 65 336 145 294 120" fill="none" stroke="#7c3aed" stroke-width="2"/>
      <text x="328" y="58" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#6d28d9">1→1: X,0</text>
      <!-- Compact Table -->
      <rect x="372" y="42" width="188" height="136" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="372" y="42" width="188" height="26" rx="8" fill="#e2e8f0"/>
      <text x="412" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">Q<tspan dy="2" font-size="7">n</tspan><tspan dy="-2"> → Q</tspan><tspan dy="2" font-size="7">n+1</tspan></text>
      <text x="486" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1d4ed8">J</text>
      <text x="530" y="59" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">K</text>
      <text x="412" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#334155">0 → 0</text><text x="486" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">0</text><text x="530" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">X</text>
      <text x="412" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#334155">0 → 1</text><text x="486" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">1</text><text x="530" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">X</text>
      <text x="412" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#334155">1 → 0</text><text x="486" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">X</text><text x="530" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#b91c1c">1</text>
      <text x="412" y="160" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#334155">1 → 1</text><text x="486" y="160" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">X</text><text x="530" y="160" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#b91c1c">0</text>
    </svg>
  </step>
  <step label="JK → D FF" summary="Connect J = D and K = D' via NOT gate so D=1 Sets (1,0) and D=0 Resets (0,1)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 2: Converting JK Flip-Flop → D (Data) Flip-Flop</text>
      <!-- D input & inverter -->
      <text x="48" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#2563eb">D</text>
      <line x1="62" y1="66" x2="215" y2="66" stroke="#2563eb" stroke-width="2.4"/>
      <circle cx="102" cy="66" r="4" fill="#2563eb"/>
      <polyline points="102,66 102,132 132,132" fill="none" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="132,121 132,143 156,132" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
      <circle cx="160.5" cy="132" r="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="164.5" y1="132" x2="215" y2="132" stroke="#dc2626" stroke-width="2.4"/>
      <text x="190" y="124" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">D&#x2032;</text>
      <!-- Clock -->
      <text x="150" y="103" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#475569">CLK</text>
      <line x1="156" y1="99" x2="215" y2="99" stroke="#475569" stroke-width="2"/>
      <!-- JK FF Block -->
      <rect x="215" y="42" width="130" height="114" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <polygon points="215,92 227,99 215,106" fill="none" stroke="#475569" stroke-width="1.8"/>
      <text x="230" y="70" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">J</text>
      <text x="230" y="136" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#b91c1c">K</text>
      <text x="280" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">JK FF</text>
      <text x="330" y="70" text-anchor="end" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">Q</text>
      <text x="330" y="136" text-anchor="end" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#64748b">Q&#x2032;</text>
      <line x1="345" y1="66" x2="386" y2="66" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="345" y1="132" x2="386" y2="132" stroke="#64748b" stroke-width="2"/>
      <!-- Summary Box -->
      <rect x="400" y="46" width="160" height="108" rx="8" fill="#ffffff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="480" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">J = D,  K = D&#x2032;</text>
      <text x="480" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">D = 0 → J=0, K=1 (Reset)</text>
      <text x="480" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">D = 1 → J=1, K=0 (Set)</text>
      <text x="480" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1d4ed8">Q<tspan dy="2" font-size="7.5">n+1</tspan><tspan dy="-2"> = D</tspan></text>
    </svg>
  </step>
  <step label="JK → T FF" summary="Tie J and K together to T (J = K = T) so T=0 Holds (0,0) and T=1 Toggles (1,1)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 3: Converting JK Flip-Flop → T (Toggle) Flip-Flop</text>
      <!-- T input tied to J & K -->
      <text x="54" y="103" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#9333ea">T</text>
      <line x1="68" y1="99" x2="118" y2="99" stroke="#9333ea" stroke-width="2.4"/>
      <circle cx="118" cy="99" r="4" fill="#9333ea"/>
      <polyline points="118,99 118,66 215,66" fill="none" stroke="#9333ea" stroke-width="2.4"/>
      <polyline points="118,99 118,132 215,132" fill="none" stroke="#9333ea" stroke-width="2.4"/>
      <!-- Clock -->
      <text x="162" y="103" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#475569">CLK</text>
      <line x1="168" y1="99" x2="215" y2="99" stroke="#475569" stroke-width="2"/>
      <!-- JK FF Block -->
      <rect x="215" y="42" width="130" height="114" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="2.4"/>
      <polygon points="215,92 227,99 215,106" fill="none" stroke="#475569" stroke-width="1.8"/>
      <text x="230" y="70" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#7e22ce">J</text>
      <text x="230" y="136" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#7e22ce">K</text>
      <text x="280" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#581c87">JK FF</text>
      <text x="330" y="70" text-anchor="end" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">Q</text>
      <text x="330" y="136" text-anchor="end" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#64748b">Q&#x2032;</text>
      <line x1="345" y1="66" x2="386" y2="66" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="345" y1="132" x2="386" y2="132" stroke="#64748b" stroke-width="2"/>
      <!-- Summary Box -->
      <rect x="400" y="46" width="160" height="108" rx="8" fill="#ffffff" stroke="#9333ea" stroke-width="1.5"/>
      <text x="480" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#581c87">Tie J = K = T</text>
      <text x="480" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">T = 0 → J=0, K=0 (Hold)</text>
      <text x="480" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#7e22ce">T = 1 → J=1, K=1 (Toggle)</text>
      <text x="480" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#581c87">Q<tspan dy="2" font-size="7.5">n+1</tspan><tspan dy="-2"> = T ⊕ Q</tspan><tspan dy="2" font-size="7.5">n</tspan></text>
    </svg>
  </step>
</step-diagrams>

1. **JK Excitation Rules (where $X$ = Don't Care, meaning `0` or `1`):**
   - $0 \to 0$: $J = 0, K = X$ | $0 \to 1$: $J = 1, K = X$
   - $1 \to 0$: $J = X, K = 1$ | $1 \to 1$: $J = X, K = 0$
2. **JK $\to$ D Flip-Flop:** Tie $J = D$ and invert $K = \overline{D}$ (so `D=1` gives `J=1, K=0` Set; `D=0` gives `J=0, K=1` Reset).
3. **JK $\to$ T Flip-Flop:** Tie both inputs together: **$J = K = T$** (so `T=0` gives Hold `0,0`; `T=1` gives Toggle `1,1`).
</example>

<example level="hard" title="Hard: Explaining Race-Around Condition & Master-Slave Timing Isolation">
**Question:**
A level-triggered JK Flip-Flop has propagation delay $t_p = 10\text{ ns}$ and receives a clock pulse with $T_{\text{on}} = 45\text{ ns}$ while $J=1, K=1$. Explain what happens physically inside the output, how many unstable toggles occur, and how a **JK Master–Slave Flip-Flop** fixes it.

**Step-by-Step Solution:**

<step-diagrams title="Race-Around vs. Master–Slave Isolation" badge="3-STEP TIMING">
  <step label="Race-Around" summary="When J=K=1 and Ton (45 ns) &gt; tp (10 ns), Q toggles 4+ times inside one HIGH clock pulse">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#b91c1c">Step 1: Level-Triggered Race-Around (J = K = 1, T<tspan dy="2" font-size="7.5">on</tspan><tspan dy="-2"> = 45 ns &gt; t</tspan><tspan dy="2" font-size="7.5">p</tspan><tspan dy="-2"> = 10 ns)</tspan></text>
      <!-- Highlight HIGH window -->
      <rect x="130" y="42" width="240" height="118" fill="#fef3c7" fill-opacity="0.65" stroke="#f59e0b" stroke-dasharray="4 3"/>
      <text x="250" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b45309">T<tspan dy="2" font-size="7">on</tspan><tspan dy="-2"> = 45 ns (Clock HIGH)</tspan></text>
      <!-- CLK waveform -->
      <text x="48" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">CLK</text>
      <polyline points="78,94 130,94 130,66 370,66 370,94 540,94" fill="none" stroke="#2563eb" stroke-width="2.6"/>
      <!-- Q waveform racing 4+ times -->
      <text x="48" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#dc2626">Q</text>
      <polyline points="78,148 166,148 166,118 214,118 214,148 262,148 262,118 310,118 310,148 358,148 358,118 540,118" fill="none" stroke="#dc2626" stroke-width="2.5"/>
      <text x="190" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#b91c1c">1</text>
      <text x="238" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#b91c1c">2</text>
      <text x="286" y="112" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#b91c1c">3</text>
      <text x="334" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="700" fill="#b91c1c">4</text>
      <rect x="110" y="168" width="360" height="22" rx="6" fill="#fef2f2" stroke="#dc2626"/>
      <text x="290" y="183" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#991b1b">⌊45 / 10⌋ = 4+ unintended toggles → Final Q is unpredictable!</text>
    </svg>
  </step>
  <step label="CLK = 1 (Master)" summary="Phase 1 (CLK = 1): Master FF samples J, K into QM while Slave gets CLK' = 0 and stays locked">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 2 (Phase 1): CLK = 1 → Master Active, Slave Locked</text>
      <text x="48" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#2563eb">J = 1</text>
      <text x="48" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#2563eb">K = 1</text>
      <line x1="70" y1="60" x2="112" y2="60" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="70" y1="112" x2="112" y2="112" stroke="#2563eb" stroke-width="2.2"/>
      <!-- Active Master -->
      <rect x="112" y="42" width="136" height="90" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="180" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">MASTER FF</text>
      <rect x="134" y="78" width="92" height="20" rx="5" fill="#dbeafe"/>
      <text x="180" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#1d4ed8">ENABLED (CLK=1)</text>
      <text x="180" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#2563eb">Captures Q<tspan dy="2" font-size="7">M</tspan></text>
      <!-- Wires Master to Slave -->
      <line x1="248" y1="60" x2="328" y2="60" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="248" y1="112" x2="328" y2="112" stroke="#64748b" stroke-width="2"/>
      <text x="288" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1d4ed8">Q<tspan dy="2" font-size="7">M</tspan></text>
      <text x="288" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#64748b">Q<tspan dy="2" font-size="7">M</tspan><tspan dy="-2">&#x2032;</tspan></text>
      <!-- Muted Slave -->
      <rect x="328" y="42" width="136" height="90" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="396" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#475569">SLAVE FF</text>
      <rect x="350" y="78" width="92" height="20" rx="5" fill="#e2e8f0"/>
      <text x="396" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#64748b">LOCKED (CLK&#x2032;=0)</text>
      <text x="396" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">Output Q held steady</text>
      <!-- Output Q -->
      <line x1="464" y1="60" x2="516" y2="60" stroke="#94a3b8" stroke-width="2"/>
      <text x="536" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#64748b">Q (Hold)</text>
      <!-- Clock + Inverter -->
      <text x="54" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">CLK = 1</text>
      <line x1="84" y1="162" x2="294" y2="162" stroke="#2563eb" stroke-width="2.2"/>
      <polyline points="180,162 180,132" fill="none" stroke="#2563eb" stroke-width="2.2"/>
      <polygon points="294,152 294,172 316,162" fill="#fef2f2" stroke="#dc2626" stroke-width="2"/>
      <circle cx="320.5" cy="162" r="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
      <polyline points="324.5,162 396,162 396,132" fill="none" stroke="#64748b" stroke-width="2"/>
      <text x="364" y="178" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#b91c1c">CLK&#x2032; = 0</text>
    </svg>
  </step>
  <step label="CLK 1→0 (Slave)" summary="Phase 2 (CLK: 1 → 0): Master freezes immediately; Slave opens once (CLK' = 1) to copy QM → Q">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 3 (Phase 2): CLK Drops 1 → 0 → Master Locks, Slave Copies Once</text>
      <text x="48" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#94a3b8">J</text>
      <text x="48" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#94a3b8">K</text>
      <line x1="70" y1="60" x2="112" y2="60" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="70" y1="112" x2="112" y2="112" stroke="#cbd5e1" stroke-width="1.8"/>
      <!-- Locked Master -->
      <rect x="112" y="42" width="136" height="90" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5 3"/>
      <text x="180" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#475569">MASTER FF</text>
      <rect x="134" y="78" width="92" height="20" rx="5" fill="#e2e8f0"/>
      <text x="180" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#64748b">LOCKED (CLK=0)</text>
      <text x="180" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">Q<tspan dy="2" font-size="7">M</tspan><tspan dy="-2"> frozen safely</tspan></text>
      <!-- Wires Master to Slave -->
      <line x1="248" y1="60" x2="328" y2="60" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="248" y1="112" x2="328" y2="112" stroke="#16a34a" stroke-width="2"/>
      <text x="288" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">Q<tspan dy="2" font-size="7">M</tspan></text>
      <!-- Active Slave -->
      <rect x="328" y="42" width="136" height="90" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="396" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">SLAVE FF</text>
      <rect x="346" y="78" width="100" height="20" rx="5" fill="#dcfce7"/>
      <text x="396" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#15803d">ENABLED (CLK&#x2032;=1)</text>
      <text x="396" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">Transfers Q<tspan dy="2" font-size="7">M</tspan><tspan dy="-2"> → Q</tspan></text>
      <!-- Output Q -->
      <line x1="464" y1="60" x2="504" y2="60" stroke="#16a34a" stroke-width="2.6"/>
      <rect x="504" y="44" width="62" height="32" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="535" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Q ✓</text>
      <!-- Clock + Inverter -->
      <text x="54" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#64748b">CLK = 0</text>
      <line x1="84" y1="162" x2="294" y2="162" stroke="#64748b" stroke-width="2"/>
      <polyline points="180,162 180,132" fill="none" stroke="#94a3b8" stroke-width="1.8"/>
      <polygon points="294,152 294,172 316,162" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <circle cx="320.5" cy="162" r="4" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
      <polyline points="324.5,162 396,162 396,132" fill="none" stroke="#16a34a" stroke-width="2.4"/>
      <text x="364" y="178" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#15803d">CLK&#x2032; = 1 (1 Toggle Only!)</text>
    </svg>
  </step>
</step-diagrams>

1. **Number of Unintended Toggles:** Because the clock remains HIGH ($45\text{ ns}$) much longer than gate delay ($10\text{ ns}$), output $Q$ feeds back to input NANDs and flips $\lfloor 45 / 10 \rfloor = 4+$ times ($\lfloor \cdot \rfloor$ = floor / integer part) during **one** clock pulse (**Race-Around Condition**).
2. **Master–Slave Two-Phase Isolation:**
   - While `CLK = 1`: **Master** reacts to $J, K$, while **Slave** gets inverted $\overline{CLK} = 0$ and stays locked.
   - At falling edge (`CLK: 1 → 0`): **Master** locks immediately ($\text{CLK}=0$), while **Slave** opens ($\overline{CLK}=1$) and copies Master's state to $Q$ **only once**, eliminating feedback racing completely.
</example>

```interactive_lab
{"type":"flip_flop_lab","title":"Interactive Flip-Flop Sandbox (SR, D, T, JK)","defaultType":"JK"}
```
