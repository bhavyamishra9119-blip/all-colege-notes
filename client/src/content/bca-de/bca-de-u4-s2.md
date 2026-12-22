# Counters (Asynchronous/Ripple, Synchronous, MOD-N, Ring, Johnson & Up/Down)
> 🟠 **BCA UNIT–IV • SECTION 2** | **Syllabus:** Asynchronous counters, Synchronous counters, Designing of modulo-n counter, ring counter, ripple counter, Johnson counter, Up-Counter, Down-Counter.

---

## 1. Asynchronous (Ripple) vs. Synchronous Counters
- A **Counter** is a sequential circuit driven by clock pulses that steps through a predefined sequence of binary states using **T** (Toggle) or **JK** ($J$ = Set, $K$ = Reset; setting `J=K=1` gives Toggle mode) Flip-Flops.

| Feature | Asynchronous (Ripple) Counter | Synchronous Counter |
| :--- | :--- | :--- |
| **Clock Connection** | External clock feeds **only LSB Flip-Flop 0 (`FF 0`)**; every subsequent FF is clocked by the previous FF output ($Q_i$) | A **single common clock (`CLK`)** drives **ALL Flip-Flops simultaneously** |
| **Delay & Max Speed** | Cumulative **ripple delay** ($n \cdot t_p$, where $t_p$ = propagation delay per flip-flop); glitches occur briefly during carry ripple | Fixed **single-stage delay** ($t_p$ + gate delay); operates cleanly at **much higher MHz/GHz (Gigahertz, $10^9\text{ Hz}$) frequencies** |
| **Hardware Design** | Very simple wiring (`J=K=1` on every FF) | Requires combinational steering gates feeding $J_i, K_i$ or $D_i$ (inputs of the $i$-th flip-flop) |

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 COUNTER TOPOLOGIES: MOD-N • UP/DOWN • RING • JOHNSON</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="185" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="103" y="48" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Ripple Up / Down</text>
      <text x="103" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Q → Next CLK (Neg Edge)</text>
      <text x="103" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">Gives UP Count (0, 1, 2...)</text>
      <text x="103" y="112" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Q' → Next CLK (Neg Edge)</text>
      <text x="103" y="138" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">Gives DOWN Count (7, 6...)</text>

      <rect x="198" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="281" y="48" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">Modulo-N (MOD-N)</text>
      <text x="281" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">N States (0 to N − 1)</text>
      <text x="281" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">Needs n FFs: 2ⁿ ≥ N</text>
      <text x="281" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">NAND detects N → CLR' = 0</text>
      <text x="281" y="138" text-anchor="middle" fill="#22c55e" font-size="9" font-weight="700">MOD-10 Decade (BCD 7490)</text>

      <rect x="376" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="459" y="48" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="800">Ring Counter</text>
      <text x="459" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Feedback: Q_last → D_first</text>
      <text x="459" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">4 FFs → 4 States (MOD-N)</text>
      <text x="459" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">1000 → 0100 → 0010 → 0001</text>
      <text x="459" y="138" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">No External Decoder Needed!</text>

      <rect x="554" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="637" y="48" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="800">Johnson Counter</text>
      <text x="637" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Feedback: Q'_last → D_first</text>
      <text x="637" y="92" text-anchor="middle" fill="#94a3b8" font-size="9">4 FFs → 8 States (MOD-2N)</text>
      <text x="637" y="112" text-anchor="middle" fill="#94a3b8" font-size="9">0000→1000→1100→1110→1111</text>
      <text x="637" y="138" text-anchor="middle" fill="#a855f7" font-size="9" font-weight="700">Twisted Ring • Glitch-Free</text>
    </svg>
  </div>
</div>

---

## 2. Designing Modulo-N (MOD-N) & Up/Down Counters
- **Modulus (`MOD-N`):** Total number of distinct states visited before repeating (`0, 1, ..., N−1`).
  - **Minimum Flip-Flops Needed:** Choose smallest integer $n$ such that **$2^n \ge N$**.
  - **Frequency Division:** A MOD-$N$ counter divides the input clock frequency ($f_{\text{clk}}$) by modulus $N$ to produce output frequency $f_{\text{out}} = \frac{f_{\text{clk}}}{N}$.
- **Steps to Design a MOD-$N$ Ripple Counter (e.g., MOD-6 or MOD-10 Decade Counter):**
  1. Choose $n$ flip-flops (`2^3 = 8 ≥ 6` $\implies 3$ FFs for MOD-6; `2^4 = 16 ≥ 10` $\implies 4$ FFs for MOD-10).
  2. Identify the **first invalid state $N$** (for MOD-10 **BCD** [Binary-Coded Decimal], $10_{10} = \mathbf{1010_2}$, i.e., $Q_3 = 1, Q_1 = 1$).
  3. Wire those `1`-bits into a **NAND** (NOT-AND) gate whose output connects to every flip-flop's **Active-Low Asynchronous Reset (`CLR'`)** pin. The instant `1010` appears, `CLR'` drops to `0`, immediately resetting the counter cleanly back to **`0000`**!
- **Up-Counter vs. Down-Counter:**
  - **Ripple Up-Counter (Negative-Edge FFs):** Connect **$Q$** output to the next FF's clock input (`000 → 001 → 010 → ... → 111`).
  - **Ripple Down-Counter (Negative-Edge FFs):** Connect **$\overline{Q}$** (complemented/inverted output) to the next FF's clock input (`111 → 110 → 101 → ... → 000`).
  - **Up/Down Mode Selector ($M$):** Pass $M \cdot Q + \overline{M} \cdot \overline{Q}$ into the next clock/trigger (`M=1` Counts Up; `M=0` Counts Down).

---

## 3. Ring Counter vs. Johnson (Twisted Ring) Counter

| Property | Ring Counter | Johnson (Twisted Ring / Switch-Tail) Counter |
| :--- | :--- | :--- |
| **Feedback Connection** | **Normal output $Q_{\text{last}} \to D_0$** (output of the last flip-flop feeds back into the first stage input) | **Inverted output $\overline{Q_{\text{last}}} \to D_0$** |
| **Modulus ($n$ Flip-Flops)** | **MOD-$n$** ($n$ states; e.g., 4 FFs = 4 states) | **MOD-$2n$** ($2n$ states; e.g., 4 FFs = 8 states!) |
| **Required Initial Seed** | Must pre-load `1000` (cannot start at `0000`!) | Self-starts cleanly from all-zeros **`0000`** |
| **4-FF State Sequence** | `1000 → 0100 → 0010 → 0001` | `0000 → 1000 → 1100 → 1110 → 1111 → 0111 → 0011 → 0001` |

---

### 🎓 Graded Worked Examples (Unit IV — Section 2)

<example level="easy" title="Easy: Flip-Flop Count & Output Frequency of Cascaded MOD Counters">
**Question:**
Find the **minimum number of flip-flops** required for **(a) MOD-12 Counter**, **(b) 4-FF Ring Counter**, and **(c) 4-FF Johnson Counter**, plus the final output frequency if a $120\text{ kHz}$ (kilohertz, $10^3\text{ Hz}$) clock drives a MOD-12 counter.

**Step-by-Step Solution:**
1. **(a) MOD-12 Counter:** $2^3 = 8 < 12$, $2^4 = 16 \ge 12 \implies \mathbf{4\text{ Flip-Flops}}$ required.
2. **(b) 4-FF Ring Counter Modulus:** $N = n = \mathbf{\text{MOD-4}}$ (4 states).
3. **(c) 4-FF Johnson Counter Modulus:** $N = 2n = 2(4) = \mathbf{\text{MOD-8}}$ (8 states).
4. **Output Frequency:** $f_{\text{out}} = \frac{120\text{ kHz}}{12} = \mathbf{10\text{ kHz}}$.
</example>

<example level="medium" title="Medium: Designing a MOD-10 (Decade / BCD) Asynchronous Counter">
**Question:**
Design the reset feedback logic for a **MOD-10 (Decade / BCD) Ripple Counter** (`0000` through `1001`) using 4 JK Flip-Flops with Active-Low `CLR'` inputs.

**Step-by-Step Solution:**
1. **Flip-Flop Count:** $2^4 = 16 \ge 10 \implies$ use **4 negative-edge JK Flip-Flops** ($Q_3 Q_2 Q_1 Q_0$) with all $J=K=1$, each $Q_i$ driving next `CLK`.
2. **Identify Reset Trigger State ($10_{10}$):**
   $$10_{10} = \mathbf{1010_2} \implies Q_3 = 1,\; Q_2 = 0,\; Q_1 = 1,\; Q_0 = 0$$
3. **NAND Gate Feedback Wiring:** Connect **$Q_3$ and $Q_1$** (notice `1010` is the first number where BOTH $Q_3$ and $Q_1$ become `1`!) into a 2-input **NAND gate**, and feed its output $\overline{Q_3 \cdot Q_1}$ directly to all four `CLR'` pins!
4. **Result:** Valid states `0000`–`1001` run normally; on the 10th clock edge, transient `1010` immediately drops `CLR'` to `0` and resets back to `0000`.
</example>

<example level="hard" title="Hard: Synchronous MOD-6 Up-Counter Design Using Excitation Tables">
**Question:**
Design a **3-bit Synchronous Counter** stepping through `000 → 001 → 010 → 011 → 100 → 101 → 000` (**MOD-6**, treating unused states `110, 111` as **Don't Cares**) using **T Flip-Flops** (`Q_2 Q_1 Q_0`).

**Step-by-Step Solution:**
1. **Present $\to$ Next State & T-Excitation ($T_i = Q_i \oplus Q_{i+}$, where $Q_i$ = present state, $Q_{i+}$ = next state, and $\oplus$ = Exclusive-OR `XOR`):**
   - `000 → 001`: $T_2=0, T_1=0, T_0=1$
   - `001 → 010`: $T_2=0, T_1=1, T_0=1$
   - `010 → 011`: $T_2=0, T_1=0, T_0=1$
   - `011 → 100`: $T_2=1, T_1=1, T_0=1$
   - `100 → 101`: $T_2=0, T_1=0, T_0=1$
   - `101 → 000`: $T_2=1, T_1=0, T_0=1$
   - (`110, 111` have $T = X, X, X$, where $X$ = Don't Care!)
2. **Simplify via 3-Variable Karnaugh Map (`K-Map`, using minterms $m_i$):**
   - **$T_0$:** Equals `1` on every valid row $\implies T_0 = \mathbf{1}$ (always toggles!).
   - **$T_1$:** `1` on `001 (m1)` and `011 (m3)`, with Don't Cares `m6, m7` $\implies$ loop `m1, m3` gives $T_1 = \mathbf{\overline{Q_2} Q_0}$.
   - **$T_2$:** `1` on `011 (m3)` and `101 (m5)`, with Don't Cares `m6, m7` $\implies$ loop `(m3, m7)` + `(m5, m7)` gives $T_2 = \mathbf{Q_1 Q_0 + Q_2 Q_0}$.
3. **Wire Common `CLK`:** Connect all 3 clock inputs together with those exact T expressions!
</example>
