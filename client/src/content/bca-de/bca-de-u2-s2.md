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

<step-diagrams title="4-Variable K-Map Grouping (Wrap-Around)" badge="4-STEP K-MAP">
  <step label="Plot 1s" summary="Plot 1s at minterms m0, m2, m5, m7, m8, m10, m13, m15 in Gray-code order (00, 01, 11, 10)">
    <svg viewBox="0 0 580 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="220" rx="10" fill="#f8fafc"/>
      <text x="290" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 1: Plot Minterms on 4-Variable Gray-Code K-Map</text>
      <!-- Axis labels -->
      <text x="64" y="46" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">AB \ CD</text>
      <text x="115" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f766e">00</text>
      <text x="175" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f766e">01</text>
      <text x="235" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f766e">11</text>
      <text x="295" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f766e">10</text>
      <text x="74" y="78" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#7c3aed">00</text>
      <text x="74" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#7c3aed">01</text>
      <text x="74" y="150" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#7c3aed">11</text>
      <text x="74" y="186" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#7c3aed">10</text>
      <!-- Grid -->
      <rect x="85" y="54" width="240" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="54" x2="145" y2="198" stroke="#cbd5e1"/><line x1="205" y1="54" x2="205" y2="198" stroke="#cbd5e1"/><line x1="265" y1="54" x2="265" y2="198" stroke="#cbd5e1"/>
      <line x1="85" y1="90" x2="325" y2="90" stroke="#cbd5e1"/><line x1="85" y1="126" x2="325" y2="126" stroke="#cbd5e1"/><line x1="85" y1="162" x2="325" y2="162" stroke="#cbd5e1"/>
      <!-- Values Row 00 -->
      <text x="115" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="92" y="65" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m0</text>
      <text x="175" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="152" y="65" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m1</text>
      <text x="235" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="212" y="65" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m3</text>
      <text x="295" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="272" y="65" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m2</text>
      <!-- Values Row 01 -->
      <text x="115" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="92" y="101" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m4</text>
      <text x="175" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="152" y="101" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m5</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="212" y="101" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m7</text>
      <text x="295" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="272" y="101" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m6</text>
      <!-- Values Row 11 -->
      <text x="115" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="92" y="137" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m12</text>
      <text x="175" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="152" y="137" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m13</text>
      <text x="235" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="212" y="137" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m15</text>
      <text x="295" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="272" y="137" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m14</text>
      <!-- Values Row 10 -->
      <text x="115" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="92" y="173" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m8</text>
      <text x="175" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="152" y="173" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m9</text>
      <text x="235" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="212" y="173" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m11</text>
      <text x="295" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="272" y="173" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m10</text>
      <!-- Info Box -->
      <rect x="348" y="54" width="212" height="144" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="454" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">Minterms Plotted (8 × 1s)</text>
      <text x="362" y="102" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">• ∑m(0, 2, 5, 7, 8, 10, 13, 15)</text>
      <text x="362" y="124" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">• Note Gray-code jump: 01 → 11</text>
      <text x="362" y="146" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">• Outer corners wrap toroidally</text>
      <text x="362" y="168" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#1d4ed8">• Next: Look for Quad (4-cell) loops!</text>
    </svg>
  </step>
  <step label="Corner Quad" summary="Wrap-around 4 corners (m0, m2, m8, m10): rows 00 &amp; 10 (B=0), cols 00 &amp; 10 (D=0) → B'D'">
    <svg viewBox="0 0 580 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="220" rx="10" fill="#f8fafc"/>
      <text x="290" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 2: Loop Wrap-Around Corner Quad (m<tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">8</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">10</tspan><tspan dy="-2">)</tspan></text>
      <text x="64" y="46" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">AB \ CD</text>
      <text x="115" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#ea580c">00</text>
      <text x="175" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">01</text>
      <text x="235" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">11</text>
      <text x="295" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#ea580c">10</text>
      <text x="74" y="78" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#ea580c">00</text>
      <text x="74" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">01</text>
      <text x="74" y="150" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">11</text>
      <text x="74" y="186" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#ea580c">10</text>
      <rect x="85" y="54" width="240" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="54" x2="145" y2="198" stroke="#cbd5e1"/><line x1="205" y1="54" x2="205" y2="198" stroke="#cbd5e1"/><line x1="265" y1="54" x2="265" y2="198" stroke="#cbd5e1"/>
      <line x1="85" y1="90" x2="325" y2="90" stroke="#cbd5e1"/><line x1="85" y1="126" x2="325" y2="126" stroke="#cbd5e1"/><line x1="85" y1="162" x2="325" y2="162" stroke="#cbd5e1"/>
      <!-- Corner wrap highlights -->
      <path d="M 85 86 L 136 86 Q 141 86 141 81 L 141 54" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <path d="M 325 86 L 274 86 Q 269 86 269 81 L 269 54" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <path d="M 85 166 L 136 166 Q 141 166 141 171 L 141 198" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <path d="M 325 166 L 274 166 Q 269 166 269 171 L 269 198" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <!-- Cell Values -->
      <text x="115" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">1</text>
      <text x="295" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">1</text>
      <text x="175" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#64748b">1</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#64748b">1</text>
      <text x="175" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#64748b">1</text>
      <text x="235" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#64748b">1</text>
      <text x="115" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">1</text>
      <text x="295" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">1</text>
      <!-- Explanation -->
      <rect x="348" y="54" width="212" height="144" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
      <text x="454" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#9a3412">Corner Quad Reduction</text>
      <text x="362" y="100" font-family="Inter, sans-serif" font-size="9.5" fill="#7c2d12">• Rows 00 &amp; 10: A flips (0↔1)</text>
      <text x="362" y="118" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#c2410c">  B stays 0 → B&#x2032;</text>
      <text x="362" y="140" font-family="Inter, sans-serif" font-size="9.5" fill="#7c2d12">• Cols 00 &amp; 10: C flips (0↔1)</text>
      <text x="362" y="158" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#c2410c">  D stays 0 → D&#x2032;</text>
      <rect x="384" y="168" width="140" height="22" rx="6" fill="#ffedd5" stroke="#ea580c"/>
      <text x="454" y="183" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">Term 1 = B&#x2032;D&#x2032;</text>
    </svg>
  </step>
  <step label="Center Quad" summary="Center 2×2 Quad (m5, m7, m13, m15): rows 01 &amp; 11 (B=1), cols 01 &amp; 11 (D=1) → BD">
    <svg viewBox="0 0 580 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="220" rx="10" fill="#f8fafc"/>
      <text x="290" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 3: Loop Center 2×2 Quad (m<tspan dy="2" font-size="7.5">5</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">7</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">13</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">15</tspan><tspan dy="-2">)</tspan></text>
      <text x="64" y="46" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">AB \ CD</text>
      <text x="115" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">00</text>
      <text x="175" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#9333ea">01</text>
      <text x="235" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#9333ea">11</text>
      <text x="295" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">10</text>
      <text x="74" y="78" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">00</text>
      <text x="74" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#9333ea">01</text>
      <text x="74" y="150" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#9333ea">11</text>
      <text x="74" y="186" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">10</text>
      <rect x="85" y="54" width="240" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="54" x2="145" y2="198" stroke="#cbd5e1"/><line x1="205" y1="54" x2="205" y2="198" stroke="#cbd5e1"/><line x1="265" y1="54" x2="265" y2="198" stroke="#cbd5e1"/>
      <line x1="85" y1="90" x2="325" y2="90" stroke="#cbd5e1"/><line x1="85" y1="126" x2="325" y2="126" stroke="#cbd5e1"/><line x1="85" y1="162" x2="325" y2="162" stroke="#cbd5e1"/>
      <!-- Subtle Corner Quad -->
      <path d="M 85 86 L 136 86 Q 141 86 141 81 L 141 54" fill="none" stroke="#fdba74" stroke-width="1.8"/>
      <path d="M 325 86 L 274 86 Q 269 86 269 81 L 269 54" fill="none" stroke="#fdba74" stroke-width="1.8"/>
      <path d="M 85 166 L 136 166 Q 141 166 141 171 L 141 198" fill="none" stroke="#fdba74" stroke-width="1.8"/>
      <path d="M 325 166 L 274 166 Q 269 166 269 171 L 269 198" fill="none" stroke="#fdba74" stroke-width="1.8"/>
      <!-- Active Center Quad -->
      <rect x="150" y="94" width="110" height="64" rx="10" fill="#faf5ff" stroke="#9333ea" stroke-width="2.6"/>
      <text x="115" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">1</text>
      <text x="295" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">1</text>
      <text x="175" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#7e22ce">1</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#7e22ce">1</text>
      <text x="175" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#7e22ce">1</text>
      <text x="235" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#7e22ce">1</text>
      <text x="115" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">1</text>
      <text x="295" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">1</text>
      <!-- Explanation -->
      <rect x="348" y="54" width="212" height="144" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.6"/>
      <text x="454" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#581c87">Center Quad Reduction</text>
      <text x="362" y="100" font-family="Inter, sans-serif" font-size="9.5" fill="#581c87">• Rows 01 &amp; 11: A flips (0↔1)</text>
      <text x="362" y="118" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#7e22ce">  B stays 1 → B</text>
      <text x="362" y="140" font-family="Inter, sans-serif" font-size="9.5" fill="#581c87">• Cols 01 &amp; 11: C flips (0↔1)</text>
      <text x="362" y="158" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#7e22ce">  D stays 1 → D</text>
      <rect x="384" y="168" width="140" height="22" rx="6" fill="#f3e8ff" stroke="#9333ea"/>
      <text x="454" y="183" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#581c87">Term 2 = BD</text>
    </svg>
  </step>
  <step label="Final SOP" summary="Combine both essential quads covering all eight 1s → F = B'D' + BD = (B ⊕ D)'">
    <svg viewBox="0 0 580 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="220" rx="10" fill="#f8fafc"/>
      <text x="290" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 4: Minimized SOP Expression (All 1s Covered)</text>
      <rect x="85" y="54" width="240" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="54" x2="145" y2="198" stroke="#cbd5e1"/><line x1="205" y1="54" x2="205" y2="198" stroke="#cbd5e1"/><line x1="265" y1="54" x2="265" y2="198" stroke="#cbd5e1"/>
      <line x1="85" y1="90" x2="325" y2="90" stroke="#cbd5e1"/><line x1="85" y1="126" x2="325" y2="126" stroke="#cbd5e1"/><line x1="85" y1="162" x2="325" y2="162" stroke="#cbd5e1"/>
      <path d="M 85 86 L 136 86 Q 141 86 141 81 L 141 54" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <path d="M 325 86 L 274 86 Q 269 86 269 81 L 269 54" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <path d="M 85 166 L 136 166 Q 141 166 141 171 L 141 198" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <path d="M 325 166 L 274 166 Q 269 166 269 171 L 269 198" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <rect x="150" y="94" width="110" height="64" rx="10" fill="#faf5ff" stroke="#9333ea" stroke-width="2.2"/>
      <text x="115" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#c2410c">1</text>
      <text x="295" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#c2410c">1</text>
      <text x="175" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#7e22ce">1</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#7e22ce">1</text>
      <text x="175" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#7e22ce">1</text>
      <text x="235" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#7e22ce">1</text>
      <text x="115" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#c2410c">1</text>
      <text x="295" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#c2410c">1</text>
      <text x="115" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">00</text><text x="175" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">01</text><text x="235" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">11</text><text x="295" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">10</text>
      <text x="74" y="78" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">00</text><text x="74" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">01</text><text x="74" y="150" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">11</text><text x="74" y="186" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">10</text>
      <!-- Result Box -->
      <rect x="348" y="54" width="212" height="144" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="454" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Final Simplified Output</text>
      <text x="454" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#15803d">F = B&#x2032;D&#x2032; + BD</text>
      <text x="454" y="130" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">= (B ⊕ D)&#x2032; (B XNOR D)</text>
      <text x="454" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#166534">2 Essential Prime Implicants</text>
      <text x="454" y="176" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#166534">A &amp; C completely eliminated!</text>
    </svg>
  </step>
</step-diagrams>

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

<step-diagrams title="4-Variable K-Map with Don't Cares" badge="4-STEP DON'T CARE">
  <step label="Plot 1 &amp; ×" summary="Plot mandatory 1s (1, 3, 7, 11, 15) and Don't Cares × (0, 2, 5) on 4×4 Gray-code map">
    <svg viewBox="0 0 580 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="220" rx="10" fill="#f8fafc"/>
      <text x="290" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 1: Plot Minterms (1) &amp; Don't Cares (×)</text>
      <text x="64" y="46" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">AB \ CD</text>
      <text x="115" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f766e">00</text>
      <text x="175" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f766e">01</text>
      <text x="235" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f766e">11</text>
      <text x="295" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#0f766e">10</text>
      <text x="74" y="78" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#7c3aed">00</text>
      <text x="74" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#7c3aed">01</text>
      <text x="74" y="150" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#7c3aed">11</text>
      <text x="74" y="186" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#7c3aed">10</text>
      <rect x="85" y="54" width="240" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="54" x2="145" y2="198" stroke="#cbd5e1"/><line x1="205" y1="54" x2="205" y2="198" stroke="#cbd5e1"/><line x1="265" y1="54" x2="265" y2="198" stroke="#cbd5e1"/>
      <line x1="85" y1="90" x2="325" y2="90" stroke="#cbd5e1"/><line x1="85" y1="126" x2="325" y2="126" stroke="#cbd5e1"/><line x1="85" y1="162" x2="325" y2="162" stroke="#cbd5e1"/>
      <!-- Row 00 -->
      <text x="115" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#d97706">×</text><text x="92" y="65" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m0</text>
      <text x="175" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="152" y="65" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m1</text>
      <text x="235" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="212" y="65" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m3</text>
      <text x="295" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#d97706">×</text><text x="272" y="65" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m2</text>
      <!-- Row 01 -->
      <text x="115" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="92" y="101" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m4</text>
      <text x="175" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#d97706">×</text><text x="152" y="101" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m5</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="212" y="101" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m7</text>
      <text x="295" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text><text x="272" y="101" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m6</text>
      <!-- Row 11 -->
      <text x="115" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text>
      <text x="175" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text>
      <text x="235" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="212" y="137" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m15</text>
      <text x="295" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text>
      <!-- Row 10 -->
      <text x="115" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text>
      <text x="175" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text>
      <text x="235" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">1</text><text x="212" y="173" font-family="Inter, sans-serif" font-size="7.5" fill="#94a3b8">m11</text>
      <text x="295" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" fill="#cbd5e1">0</text>
      <!-- Info Box -->
      <rect x="348" y="54" width="212" height="144" rx="8" fill="#fffbeb" stroke="#d97706" stroke-width="1.5"/>
      <text x="454" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#92400e">Don't Care Strategy</text>
      <text x="362" y="102" font-family="Inter, sans-serif" font-size="9.5" fill="#1e3a8a" font-weight="700">• Mandatory 1s: 1, 3, 7, 11, 15</text>
      <text x="362" y="124" font-family="Inter, sans-serif" font-size="9.5" fill="#b45309" font-weight="700">• Don't Cares (×): 0, 2, 5</text>
      <text x="362" y="148" font-family="Inter, sans-serif" font-size="9.2" fill="#334155">• Treat × as 1 ONLY if it</text>
      <text x="362" y="164" font-family="Inter, sans-serif" font-size="9.2" fill="#334155">  grows a loop covering a 1!</text>
      <text x="362" y="184" font-family="Inter, sans-serif" font-size="9.2" font-weight="700" fill="#b91c1c">• Never make an all-× loop.</text>
    </svg>
  </step>
  <step label="Row 00 Quad" summary="Include × at m0, m2 with m1, m3 to form full Row 00 Quad → A'B'">
    <svg viewBox="0 0 580 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="220" rx="10" fill="#f8fafc"/>
      <text x="290" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 2: Grow m<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2"> into Row 00 Quad Using × (m</tspan><tspan dy="2" font-size="7.5">0</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">)</tspan></text>
      <text x="64" y="46" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">AB \ CD</text>
      <text x="115" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">00</text><text x="175" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">01</text><text x="235" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">11</text><text x="295" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">10</text>
      <text x="74" y="78" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#2563eb">00</text>
      <text x="74" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">01</text><text x="74" y="150" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">11</text><text x="74" y="186" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">10</text>
      <rect x="85" y="54" width="240" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="54" x2="145" y2="198" stroke="#cbd5e1"/><line x1="205" y1="54" x2="205" y2="198" stroke="#cbd5e1"/><line x1="265" y1="54" x2="265" y2="198" stroke="#cbd5e1"/>
      <line x1="85" y1="90" x2="325" y2="90" stroke="#cbd5e1"/><line x1="85" y1="126" x2="325" y2="126" stroke="#cbd5e1"/><line x1="85" y1="162" x2="325" y2="162" stroke="#cbd5e1"/>
      <!-- Row 00 Quad Loop -->
      <rect x="90" y="58" width="230" height="28" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2.5"/>
      <text x="115" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#d97706">×</text>
      <text x="175" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
      <text x="235" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
      <text x="295" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#d97706">×</text>
      <text x="175" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#d97706">×</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#64748b">1</text>
      <text x="235" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#64748b">1</text>
      <text x="235" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#64748b">1</text>
      <!-- Explanation -->
      <rect x="348" y="54" width="212" height="144" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="454" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">Row 00 Quad Gain</text>
      <text x="362" y="100" font-family="Inter, sans-serif" font-size="9.5" fill="#1e3a8a">• Without ×: pair (m1, m3) = A&#x2032;B&#x2032;D</text>
      <text x="362" y="122" font-family="Inter, sans-serif" font-size="9.5" fill="#1d4ed8" font-weight="700">• With m0(×), m2(×): full Quad!</text>
      <text x="362" y="144" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">• C &amp; D both vary; A=0, B=0 fixed</text>
      <rect x="384" y="166" width="140" height="22" rx="6" fill="#dbeafe" stroke="#2563eb"/>
      <text x="454" y="181" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">Term 1 = A&#x2032;B&#x2032;</text>
    </svg>
  </step>
  <step label="Col 11 Quad" summary="Loop Column 11 (m3, m7, m15, m11) vertically → CD">
    <svg viewBox="0 0 580 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="220" rx="10" fill="#f8fafc"/>
      <text x="290" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 3: Loop Column 11 Quad (m<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">7</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">15</tspan><tspan dy="-2">, m</tspan><tspan dy="2" font-size="7.5">11</tspan><tspan dy="-2">)</tspan></text>
      <text x="64" y="46" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#2563eb">AB \ CD</text>
      <text x="115" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">00</text><text x="175" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">01</text><text x="235" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#16a34a">11</text><text x="295" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#64748b">10</text>
      <text x="74" y="78" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">00</text><text x="74" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">01</text><text x="74" y="150" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">11</text><text x="74" y="186" text-anchor="end" font-family="Inter, sans-serif" font-size="10" fill="#64748b">10</text>
      <rect x="85" y="54" width="240" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="54" x2="145" y2="198" stroke="#cbd5e1"/><line x1="205" y1="54" x2="205" y2="198" stroke="#cbd5e1"/><line x1="265" y1="54" x2="265" y2="198" stroke="#cbd5e1"/>
      <line x1="85" y1="90" x2="325" y2="90" stroke="#cbd5e1"/><line x1="85" y1="126" x2="325" y2="126" stroke="#cbd5e1"/><line x1="85" y1="162" x2="325" y2="162" stroke="#cbd5e1"/>
      <!-- Subtle Row 00 Quad -->
      <rect x="90" y="58" width="230" height="28" rx="8" fill="none" stroke="#93c5fd" stroke-width="1.8"/>
      <!-- Active Col 11 Quad -->
      <rect x="212" y="58" width="46" height="136" rx="8" fill="#ecfdf5" fill-opacity="0.7" stroke="#16a34a" stroke-width="2.6"/>
      <text x="115" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#d97706">×</text>
      <text x="175" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#64748b">1</text>
      <text x="235" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
      <text x="295" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#d97706">×</text>
      <text x="175" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#d97706">×</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
      <text x="235" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
      <text x="235" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
      <!-- Explanation -->
      <rect x="348" y="54" width="212" height="144" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="454" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">Column 11 Quad</text>
      <text x="362" y="102" font-family="Inter, sans-serif" font-size="9.5" fill="#166534">• Covers m3, m7, m15, m11</text>
      <text x="362" y="124" font-family="Inter, sans-serif" font-size="9.5" fill="#166534">• A &amp; B vary across all 4 rows</text>
      <text x="362" y="146" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">• C = 1, D = 1 stay constant</text>
      <rect x="384" y="166" width="140" height="22" rx="6" fill="#dcfce7" stroke="#16a34a"/>
      <text x="454" y="181" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Term 2 = CD</text>
    </svg>
  </step>
  <step label="Ignore m5 &amp; Final" summary="All mandatory 1s covered; unused × at m5 is left as 0 → F = A'B' + CD">
    <svg viewBox="0 0 580 220" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="220" rx="10" fill="#f8fafc"/>
      <text x="290" y="20" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 4: Coverage Check (m<tspan dy="2" font-size="7.5">5</tspan><tspan dy="-2"> Safely Ignored) → F = A&#x2032;B&#x2032; + CD</tspan></text>
      <rect x="85" y="54" width="240" height="144" rx="6" fill="#ffffff" stroke="#334155" stroke-width="1.8"/>
      <line x1="145" y1="54" x2="145" y2="198" stroke="#cbd5e1"/><line x1="205" y1="54" x2="205" y2="198" stroke="#cbd5e1"/><line x1="265" y1="54" x2="265" y2="198" stroke="#cbd5e1"/>
      <line x1="85" y1="90" x2="325" y2="90" stroke="#cbd5e1"/><line x1="85" y1="126" x2="325" y2="126" stroke="#cbd5e1"/><line x1="85" y1="162" x2="325" y2="162" stroke="#cbd5e1"/>
      <rect x="90" y="58" width="230" height="28" rx="8" fill="#eff6ff" fill-opacity="0.7" stroke="#2563eb" stroke-width="2.2"/>
      <rect x="212" y="58" width="46" height="136" rx="8" fill="#ecfdf5" fill-opacity="0.55" stroke="#16a34a" stroke-width="2.2"/>
      <!-- Unused m5 circled dashed gray -->
      <circle cx="175" cy="108" r="12" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.4" stroke-dasharray="3 2"/>
      <text x="175" y="113" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#64748b">×</text>
      <text x="115" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#d97706">×</text>
      <text x="175" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
      <text x="235" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
      <text x="295" y="77" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#d97706">×</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
      <text x="235" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
      <text x="235" y="186" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
      <text x="115" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">00</text><text x="175" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">01</text><text x="235" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">11</text><text x="295" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">10</text>
      <text x="74" y="78" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">00</text><text x="74" y="114" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">01</text><text x="74" y="150" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">11</text><text x="74" y="186" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">10</text>
      <!-- Result Box -->
      <rect x="348" y="54" width="212" height="144" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="454" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Minimum SOP Result</text>
      <text x="454" y="108" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#15803d">F = A&#x2032;B&#x2032; + CD</text>
      <text x="454" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#166534">✓ Every mandatory 1 covered</text>
      <text x="454" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">× at m5 left unused (treated 0)</text>
      <text x="454" y="178" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#b45309">No wasted term for m5!</text>
    </svg>
  </step>
</step-diagrams>

1. **Place `1`s at `1, 3, 7, 11, 15` and `×` (Don't Cares) at `0, 2, 5`.**
2. **Form Largest Essential Groups:**
   - **Row 00 Quad (`m0×, m1, m3, m2×`):** Covers `1` and `3` cleanly using Don't Cares `0, 2`! Row is `00` ($A=0, B=0$) while `C, D` both vary $\implies$ **$\overline{A}\overline{B}$**.
   - **Column 11 Quad (`m3, m7, m15, m11`):** Covers `3, 7, 11, 15` cleanly! Column is `11` ($C=1, D=1$) while `A, B` both vary $\implies$ **$CD$**.
3. **Check Coverage:** Every mandatory `1` (`1, 3, 7, 11, 15`) is covered; Don't Care `m5` is safely ignored (never add extra terms just for `×`!).
4. **Final Answer:** $F = \mathbf{\overline{A}\overline{B} + CD}$.
</example>


```interactive_lab
{"type":"kmap_lab","title":"Interactive 2/3/4-Variable Karnaugh Map Minimizer (SOP & POS)","vars":3,"minterms":[0,2,4,5,6]}
```
