# SOP, POS, Minterms/Maxterms, Truth Tables & K-Map Simplification (with Don't Cares)
> 🟡 **BCA UNIT–II • SECTION 2** | **Syllabus:** Sum of products and Product of sums, canonical form, min-term, max-term of Boolean expressions, Truth Tables, Karnaugh maps and its simplification, Don't care condition simplification.

---

## 1. Minterms, Maxterms, SOP & POS Canonical Forms
- **Minterm ($m_i$) & Canonical SOP (Sum of Products):** A product (**AND**) term at truth-table row index $i$ containing **every variable** (normal for `1`, complemented for `0`). Outputs `1` on **exactly one row** ($\sum m(\dots)$ = OR/sum of listed minterm indices where output is `1`).
- **Maxterm ($M_i$) & Canonical POS (Product of Sums):** A sum (**OR**) term at row index $i$ containing **every variable** (normal for `0`, complemented for `1`). Outputs `0` on **exactly one row** ($\prod M(\dots)$ = AND/product of listed maxterm indices where output is `0`).
- **Complement Bridge:** $\overline{m_i} = M_i$. Switching between Canonical SOP and POS uses the **missing indices**!
  - Example (3 vars, where $F(A, B, C)$ = Boolean output function): If $F(A, B, C) = \sum m(1, 3, 5, 7)$, then POS is $F = \prod M(0, 2, 4, 6)$.

| Row $i$ | $A$ | $B$ | $C$ | Minterm ($m_i$ — look for `1`) | Maxterm ($M_i$ — look for `0`) |
| :---: | :---: | :---: | :---: | :--- | :--- |
| `0` | `0` | `0` | `0` | $\overline{A}\overline{B}\overline{C}$ | $A + B + C$ |
| `1` | `0` | `0` | `1` | $\overline{A}\overline{B}C$ | $A + B + \overline{C}$ |
| `2` | `0` | `1` | `0` | $\overline{A}B\overline{C}$ | $A + \overline{B} + C$ |
| `5` | `1` | `0` | `1` | $A\overline{B}C$ | $\overline{A} + B + \overline{C}$ |
| `7` | `1` | `1` | `1` | $ABC$ | $\overline{A} + \overline{B} + \overline{C}$ |

---

## 2. Karnaugh Map (K-Map) Architecture & Gray-Code Ordering

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 4-VARIABLE K-MAP CELL MAP (GRAY CODE ORDER: 00 • 01 • 11 • 10)</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 205" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="205" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <!-- Left K-map Grid -->
      <text x="58" y="34" fill="#7dd3fc" font-size="11" font-weight="800">AB \ CD</text>
      <text x="148" y="34" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">00 (C'D')</text>
      <text x="218" y="34" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">01 (C'D)</text>
      <text x="288" y="34" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">11 (CD)</text>
      <text x="358" y="34" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">10 (CD')</text>

      <text x="86" y="64" text-anchor="end" fill="#f9a8d4" font-size="10" font-weight="700">00 (A'B')</text>
      <text x="86" y="96" text-anchor="end" fill="#f9a8d4" font-size="10" font-weight="700">01 (A'B)</text>
      <text x="86" y="128" text-anchor="end" fill="#fcd34d" font-size="10" font-weight="700">11 (AB)</text>
      <text x="86" y="160" text-anchor="end" fill="#f9a8d4" font-size="10" font-weight="700">10 (AB')</text>

      <rect x="112" y="44" width="282" height="128" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
      <line x1="183" y1="44" x2="183" y2="172" stroke="#334155"/><line x1="253" y1="44" x2="253" y2="172" stroke="#334155"/><line x1="323" y1="44" x2="323" y2="172" stroke="#334155"/>
      <line x1="112" y1="76" x2="394" y2="76" stroke="#334155"/><line x1="112" y1="108" x2="394" y2="108" stroke="#334155"/><line x1="112" y1="140" x2="394" y2="140" stroke="#334155"/>

      <!-- Cell Indices -->
      <text x="148" y="64" text-anchor="middle" fill="#cbd5e1" font-size="11">m0</text><text x="218" y="64" text-anchor="middle" fill="#cbd5e1" font-size="11">m1</text><text x="288" y="64" text-anchor="middle" fill="#cbd5e1" font-size="11">m3</text><text x="358" y="64" text-anchor="middle" fill="#cbd5e1" font-size="11">m2</text>
      <text x="148" y="96" text-anchor="middle" fill="#cbd5e1" font-size="11">m4</text><text x="218" y="96" text-anchor="middle" fill="#cbd5e1" font-size="11">m5</text><text x="288" y="96" text-anchor="middle" fill="#cbd5e1" font-size="11">m7</text><text x="358" y="96" text-anchor="middle" fill="#cbd5e1" font-size="11">m6</text>
      <text x="148" y="128" text-anchor="middle" fill="#cbd5e1" font-size="11">m12</text><text x="218" y="128" text-anchor="middle" fill="#cbd5e1" font-size="11">m13</text><text x="288" y="128" text-anchor="middle" fill="#cbd5e1" font-size="11">m15</text><text x="358" y="128" text-anchor="middle" fill="#cbd5e1" font-size="11">m14</text>
      <text x="148" y="160" text-anchor="middle" fill="#cbd5e1" font-size="11">m8</text><text x="218" y="160" text-anchor="middle" fill="#cbd5e1" font-size="11">m9</text><text x="288" y="160" text-anchor="middle" fill="#cbd5e1" font-size="11">m11</text><text x="358" y="160" text-anchor="middle" fill="#cbd5e1" font-size="11">m10</text>

      <!-- Grouping Rules -->
      <rect x="424" y="24" width="292" height="156" rx="10" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="570" y="48" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="800">5 Golden K-Map Simplification Rules</text>
      <text x="440" y="72" fill="#cbd5e1" font-size="9.8">1. Group sizes MUST be powers of 2: 16, 8, 4, 2, 1</text>
      <text x="440" y="92" fill="#cbd5e1" font-size="9.8">2. Make LARGEST possible groups first (fewest literals)</text>
      <text x="440" y="112" fill="#cbd5e1" font-size="9.8">3. Wrap-around allowed (top↔bottom, left↔right)</text>
      <text x="440" y="132" fill="#cbd5e1" font-size="9.8">4. Overlaps allowed if every loop adds a new 1</text>
      <text x="440" y="152" fill="#fcd34d" font-size="9.8" font-weight="700">5. Don't Cares (d): include ONLY to grow bigger loops!</text>
    </svg>
  </div>
</div>

- **SOP K-Map Steps:** Plot `1`s for minterms and `d` (`×`) for **Don't Cares** (input combinations that never occur or whose output does not matter, treatable as `0` or `1` to form larger loops) $\to$ loop largest power-of-2 groups covering every `1` (never build a loop containing *only* Don't Cares!) $\to$ write variables that remain constant across each loop (`1 = A`, `0 = A'`). Note: K-Map axes use **Gray Code** (`00, 01, 11, 10`), where adjacent cells differ by only 1 bit.
- **POS K-Map Steps:** Plot **`0`s** for maxterms (`∏M`) and `d` for Don't Cares $\to$ loop largest groups of `0`s $\to$ write sum terms inverted (`0 = A`, `1 = A'`).

---

### 🎓 Graded Worked Examples (Unit II — Section 2)

<example level="easy" title="Easy: Converting SOP to Canonical Form & POS Dual">
**Question:**
Convert $F(A, B, C) = A + \overline{B}C$ into **(a) Canonical SOP ($\sum m$)** and **(b) Canonical POS ($\prod M$)**.

**Step-by-Step Solution:**
1. **Expand Missing Literals (`A + A' = 1`):**
   - $A = A(B + \overline{B})(C + \overline{C}) = ABC + AB\overline{C} + A\overline{B}C + A\overline{B}\overline{C} = m_7 + m_6 + m_5 + m_4$.
   - $\overline{B}C = (A + \overline{A})\overline{B}C = A\overline{B}C + \overline{A}\overline{B}C = m_5 + m_1$.
2. **Canonical SOP ($\sum m$):** Remove duplicate $m_5$:
   $$F(A, B, C) = \sum m(1, 4, 5, 6, 7)$$
3. **Canonical POS ($\prod M$):** Pick remaining indices out of $\{0..7\}$:
   $$F(A, B, C) = \prod M(0, 2, 3) = (A+B+C)(A+\overline{B}+C)(A+\overline{B}+\overline{C})$$
</example>

<example level="medium" title="Medium: 4-Variable K-Map Simplification (Wrap-Around Quad + Pair)">
**Question:**
Minimize 4-input function $F(A, B, C, D) = \sum m(0, 2, 5, 7, 8, 10, 13, 15)$ (adding 4th variable $D$) using a 4-variable K-Map.

**Step-by-Step Solution:**
1. **Four Corner / Edge Wrap Quad (`m0, m2, m8, m10`):**
   - Rows `00` and `10` ($B$ stays **`0`**, $A$ changes) + Columns `00` and `10` ($D$ stays **`0`**, $C$ changes).
   - Yields term: **$\overline{B}\overline{D}$**.
2. **Center Quad (`m5, m7, m13, m15`):**
   - Rows `01` and `11` ($B$ stays **`1`**) + Columns `01` and `11` ($D$ stays **`1`**).
   - Yields term: **$BD$**.
3. **Minimized Result:** $F = \mathbf{\overline{B}\overline{D} + BD} = \overline{B \oplus D}$ (`B XNOR D`).
</example>

<example level="hard" title="Hard: 4-Variable K-Map with Don't Care Conditions">
**Question:**
Simplify $F(A, B, C, D) = \sum m(1, 3, 7, 11, 15) + \sum d(0, 2, 5)$ (where $\sum d(\dots)$ lists Don't Care indices) into minimum SOP expression.

**Step-by-Step Solution:**
1. **Place `1`s at `1, 3, 7, 11, 15` and `×` (Don't Cares) at `0, 2, 5`.**
2. **Form Largest Essential Groups:**
   - **Row 00 Quad (`m0×, m1, m3, m2×`):** Covers `1` and `3` cleanly using Don't Cares `0, 2`! Row is `00` ($A=0, B=0$) while `C, D` both vary $\implies$ **$\overline{A}\overline{B}$**.
   - **Column 11 Quad (`m3, m7, m15, m11`):** Covers `3, 7, 11, 15` cleanly! Column is `11` ($C=1, D=1$) while `A, B` both vary $\implies$ **$CD$**.
3. **Check Coverage:** Every mandatory `1` (`1, 3, 7, 11, 15`) is covered; Don't Care `m5` is safely ignored (never add extra terms just for `×`!).
4. **Final Answer:** $F = \mathbf{\overline{A}\overline{B} + CD}$.
</example>
