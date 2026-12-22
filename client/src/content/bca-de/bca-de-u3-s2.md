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
1. **Number of Unintended Toggles:** Because the clock remains HIGH ($45\text{ ns}$) much longer than gate delay ($10\text{ ns}$), output $Q$ feeds back to input NANDs and flips $\lfloor 45 / 10 \rfloor = 4+$ times ($\lfloor \cdot \rfloor$ = floor / integer part) during **one** clock pulse (**Race-Around Condition**).
2. **Master–Slave Two-Phase Isolation:**
   - While `CLK = 1`: **Master** reacts to $J, K$, while **Slave** gets inverted $\overline{CLK} = 0$ and stays locked.
   - At falling edge (`CLK: 1 → 0`): **Master** locks immediately ($\text{CLK}=0$), while **Slave** opens ($\overline{CLK}=1$) and copies Master's state to $Q$ **only once**, eliminating feedback racing completely.
</example>
