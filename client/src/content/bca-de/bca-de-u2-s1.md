# Logic Gates, Universal Gates & Arithmetic Circuits (Half/Full Adder & Subtractor)
> 🟡 **BCA UNIT–II • SECTION 1** | **Syllabus:** OR, AND, NOT, NAND, NOR, XOR and XNOR gates, gate circuits, Half Adder, Half subtractor, Full Adder, Full subtractor.

---

## 1. The 7 Logic Gates (Basic, Universal & Derived)
- Notation: $A, B$ = binary input bits (`0` or `1`), $Y$ = gate output bit, $\cdot$ = logical AND, $+$ = logical OR, $\overline{A}$ = logical NOT (complement of $A$), $\oplus$ = Exclusive-OR (**XOR**), and **IC** = Integrated Circuit.

| Gate | Symbol / Boolean Eq | Truth Condition | IC Number (74xx) | Key Classification |
| :--- | :--- | :--- | :--- | :--- |
| **AND** | $Y = A \cdot B$ | `1` ONLY when ALL inputs are `1` | `7408` | Basic Gate |
| **OR** | $Y = A + B$ | `1` when AT LEAST ONE input is `1` | `7432` | Basic Gate |
| **NOT** | $Y = \overline{A}$ | Inverts input (`0 → 1`, `1 → 0`) | `7404` | Basic Gate (Inverter) |
| **NAND (NOT-AND)** | $Y = \overline{A \cdot B}$ | `0` ONLY when ALL inputs are `1` | `7400` | **Universal Gate** |
| **NOR (NOT-OR)** | $Y = \overline{A + B}$ | `1` ONLY when ALL inputs are `0` | `7402` | **Universal Gate** |
| **XOR (Exclusive-OR)** | $Y = A \oplus B = \overline{A}B + A\overline{B}$ | `1` when inputs **DIFFER** (`0,1` or `1,0`) | `7486` | Arithmetic / Parity Gate |
| **XNOR (Exclusive-NOR)** | $Y = \overline{A \oplus B} = AB + \overline{A}\,\overline{B}$ | `1` when inputs are **EQUAL** (`0,0` or `1,1`) | `74266` | Equality / Comparator Gate |

- **Why NAND and NOR are Universal Gates:** Any Boolean circuit (`NOT`, `AND`, `OR`, `XOR`) can be constructed **purely using only NAND gates** (or purely using only NOR gates), simplifying mass IC fabrication!
  - `NOT` with NAND: tie both inputs $\to \overline{A \cdot A} = \overline{A}$.
  - `AND` with NAND: NAND followed by NAND-NOT (`2` NANDs).
  - `OR` with NAND: invert $A$ and $B$ first, then NAND (`3` NANDs via De Morgan: $\overline{\overline{A}\cdot\overline{B}} = A+B$).

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 COMBINATIONAL ARITHMETIC BUILDING BLOCKS (HALF/FULL ADDER &amp; SUBTRACTOR)</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="185" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="103" y="48" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">Half Adder (HA)</text>
      <text x="103" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Inputs: A, B (2 bits)</text>
      <text x="103" y="94" text-anchor="middle" fill="#67e8f9" font-size="9.5">Sum S = A ⊕ B</text>
      <text x="103" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5">Carry C = A · B</text>
      <text x="103" y="138" text-anchor="middle" fill="#22c55e" font-size="9" font-weight="700">1 XOR + 1 AND Gate</text>

      <rect x="198" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="281" y="48" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Full Adder (FA)</text>
      <text x="281" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Inputs: A, B, Cin (3 bits)</text>
      <text x="281" y="94" text-anchor="middle" fill="#67e8f9" font-size="9.5">S = A ⊕ B ⊕ Cin</text>
      <text x="281" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5">Cout = AB + Cin(A ⊕ B)</text>
      <text x="281" y="138" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">2 Half Adders + 1 OR</text>

      <rect x="376" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="459" y="48" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="800">Half Subtractor (HS)</text>
      <text x="459" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Inputs: A, B (A − B)</text>
      <text x="459" y="94" text-anchor="middle" fill="#67e8f9" font-size="9.5">Diff D = A ⊕ B</text>
      <text x="459" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5">Borrow Bo = A' · B</text>
      <text x="459" y="138" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">1 XOR + 1 NOT + 1 AND</text>

      <rect x="554" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#ec4899" stroke-width="2"/>
      <text x="637" y="48" text-anchor="middle" fill="#f9a8d4" font-size="11.5" font-weight="800">Full Subtractor (FS)</text>
      <text x="637" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Inputs: A, B, Bin</text>
      <text x="637" y="94" text-anchor="middle" fill="#67e8f9" font-size="9.5">D = A ⊕ B ⊕ Bin</text>
      <text x="637" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5">Bout = A'B + Bin(A ⊕ B)'</text>
      <text x="637" y="138" text-anchor="middle" fill="#ec4899" font-size="9" font-weight="700">2 Half Sub + 1 OR</text>
    </svg>
  </div>
</div>

---

## 2. Half Adder vs. Full Adder Truth Tables & Equations
- **Half Adder:** Adds 2 single bits $A, B$ to produce Sum ($S$) and Carry ($C$); cannot accept a carry-in from a lower column!
  - $S = A \oplus B$, $C = A \cdot B$.
- **Full Adder:** Adds 3 bits ($A, B$, and Carry-In $C_{\text{in}}$ from a lower stage) to produce Sum ($S$) and Carry-Out ($C_{\text{out}}$ to the next stage), built from **2 Half Adders + 1 OR gate**:
  - $S = A \oplus B \oplus C_{\text{in}}$
  - $C_{\text{out}} = AB + C_{\text{in}}(A \oplus B) = AB + BC_{\text{in}} + AC_{\text{in}}$

| $A$ | $B$ | $C_{\text{in}}$ | Full Adder Sum ($S$) | Full Adder Carry ($C_{\text{out}}$) |
| :---: | :---: | :---: | :---: | :---: |
| `0` | `0` | `0` | `0` | `0` |
| `0` | `0` | `1` | `1` | `0` |
| `0` | `1` | `0` | `1` | `0` |
| `0` | `1` | `1` | `0` | `1` |
| `1` | `0` | `0` | `1` | `0` |
| `1` | `0` | `1` | `0` | `1` |
| `1` | `1` | `0` | `0` | `1` |
| `1` | `1` | `1` | `1` | `1` |

---

## 3. Half Subtractor vs. Full Subtractor Equations
- **Half Subtractor ($A - B$):**
  - Difference $D = A \oplus B$, Borrow $B_{\text{out}} = \overline{A} \cdot B$ (`1` only when $A=0, B=1$).
- **Full Subtractor ($A - B - B_{\text{in}}$, where $B_{\text{in}}$ = Borrow-In bit from a lower stage):**
  - Difference $D = A \oplus B \oplus B_{\text{in}}$
  - Borrow-Out $B_{\text{out}} = \overline{A}B + B_{\text{in}}\overline{(A \oplus B)} = \overline{A}B + \overline{A}B_{\text{in}} + B B_{\text{in}}$.

---

### 🎓 Graded Worked Examples (Unit II — Section 1)

<example level="easy" title="Easy: Implementing NOT, AND & OR Using Only NAND Gates">
**Question:**
Show how to build **(a) NOT**, **(b) AND**, and **(c) OR** gates using only 2-input **NAND** gates (`Universal Gate`), stating exact gate counts.

**Step-by-Step Solution:**
1. **`NOT` Gate (1 NAND):** Connect both inputs to $A$: $\overline{A \cdot A} = \overline{A}$.
2. **`AND` Gate (2 NANDs):** Feed NAND(`A, B`) into a NAND-NOT inverter: $\overline{\overline{A \cdot B}} = A \cdot B$.
3. **`OR` Gate (3 NANDs):** Invert $A$ (1 NAND) and $B$ (1 NAND), then feed $\overline{A}, \overline{B}$ into a 3rd NAND: $\overline{\overline{A}\cdot\overline{B}} = A + B$ (De Morgan!).
</example>

<example level="medium" title="Medium: Building XOR Gate Using Minimum NAND Gates (4 NANDs)">
**Question:**
Construct a 2-input **XOR Gate** ($Y = A \oplus B = \overline{A}B + A\overline{B}$) using exactly **4 NAND gates** and verify all 4 input combinations.

**Step-by-Step Solution:**
1. **Gate 1 output:** $G_1 = \overline{A \cdot B}$.
2. **Gate 2 ($G_2$) & Gate 3 ($G_3$):** $G_2 = \overline{A \cdot G_1} = \overline{A} + AB$? Carefully: $G_2 = \overline{A \cdot \overline{AB}} = \overline{A} + AB = \overline{A} + B$? No: by De Morgan $\overline{A \cdot (\overline{A} + \overline{B})} = \overline{A} + AB$! Better written: $A \cdot \overline{AB} = A(\overline{A} + \overline{B}) = A\overline{B}$, so **Gate 2 outputs $G_2 = \overline{A\overline{B}}$**, and **Gate 3 outputs $G_3 = \overline{\overline{A}B}$**.
3. **Gate 4:** NAND(`G2, G3`) $= \overline{\overline{A\overline{B}} \cdot \overline{\overline{A}B}} = A\overline{B} + \overline{A}B = \mathbf{A \oplus B}$.
4. **Gate Count:** Exactly **4 two-input NAND gates**!
</example>

<example level="hard" title="Hard: Proving How Two Half Adders + 1 OR Gate Form a Full Adder">
**Question:**
Derive algebraically how connecting **two Half Adders** (`HA1` and `HA2`) plus one **OR gate** implements a complete **Full Adder ($S, C_{\text{out}}$)**.

**Step-by-Step Solution:**
1. **First Half Adder (`HA1` on inputs $A, B$, giving Sum $S_1$ and Carry $C_1$):**
   $$S_1 = A \oplus B, \qquad C_1 = A \cdot B$$
2. **Second Half Adder (`HA2` on inputs $S_1, C_{\text{in}}$, giving Carry $C_2$):**
   $$S = S_1 \oplus C_{\text{in}} = \mathbf{A \oplus B \oplus C_{\text{in}}}$$
   $$C_2 = S_1 \cdot C_{\text{in}} = (A \oplus B)C_{\text{in}}$$
3. **Final OR Gate ($C_{\text{out}} = C_1 + C_2$):**
   $$C_{\text{out}} = AB + C_{\text{in}}(\overline{A}B + A\overline{B}) = AB + \overline{A}BC_{\text{in}} + A\overline{B}C_{\text{in}}$$
   Since $AB + \overline{A}BC_{\text{in}} = B(A + \overline{A}C_{\text{in}}) = B(A + C_{\text{in}}) = AB + BC_{\text{in}}$, similarly simplifying with $A$ gives:
   $$C_{\text{out}} = \mathbf{AB + BC_{\text{in}} + AC_{\text{in}}}$$
</example>
