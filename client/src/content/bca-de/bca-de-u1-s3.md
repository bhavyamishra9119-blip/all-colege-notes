# Boolean Algebra (Laws, Theorems, Duality & De Morgan's Theorem)
> 🟢 **BCA UNIT–I • SECTION 3** | **Syllabus:** Laws and theorems of Boolean algebra, De Morgan's theorem.

---

## 1. Boolean Algebra Fundamentals & Duality Principle
- Developed by **George Boole (1854)** and adapted to switching circuits by **Claude Shannon (1938)**, **Boolean Algebra** operates over the two-element truth-value set $B = \{0, 1\}$ (`0` = FALSE, `1` = TRUE) on Boolean variables ($A, B, C, \dots$) with three operators: **OR (`+`)**, **AND (`·`)**, and **NOT (`'` or overbar $\overline{A}$, logical negation/complement of $A$)**.
- **Principle of Duality:** Every valid Boolean identity stays true if you simultaneously swap **`+` $\leftrightarrow$ `·`** and **`0` $\leftrightarrow$ `1`** (leaving variables and complements untouched).
  - Example: Dual of $A + 0 = A$ is $A \cdot 1 = A$; dual of $A + B \cdot C = (A + B)(A + C)$ is $A(B + C) = AB + AC$.

---

## 2. Fundamental Laws & Theorems of Boolean Algebra

| Law / Theorem Name | OR / Additive Identity | AND / Multiplicative Dual | Exam Note |
| :--- | :--- | :--- | :--- |
| **Identity Law** | $A + 0 = A$ | $A \cdot 1 = A$ | Zero for OR, One for AND |
| **Null / Dominance Law** | $A + 1 = 1$ | $A \cdot 0 = 0$ | Anything OR 1 = 1 |
| **Idempotent Law** | $A + A = A$ | $A \cdot A = A$ | No coefficients ($2A$) or squares ($A^2$) |
| **Complement Law** | $A + \overline{A} = 1$ | $A \cdot \overline{A} = 0$ | Key for K-Map & **SOP** (Sum of Products) collapsing |
| **Involution (Double Negation)** | $\overline{(\overline{A})} = A$ | — | Double bar cancels out |
| **Commutative Law** | $A + B = B + A$ | $A \cdot B = B \cdot A$ | Order doesn't matter |
| **Associative Law** | $(A + B) + C = A + (B + C)$ | $(AB)C = A(BC)$ | Regrouping allowed |
| **Distributive Law** | $A(B + C) = AB + AC$ | **$A + BC = (A + B)(A + C)$** | Second distributive form is crucial in **POS** (Product of Sums)! |
| **Absorption Law** | **$A + AB = A$** | **$A(A + B) = A$** | Eliminates redundant longer terms |
| **Redundancy / Simplification** | $A + \overline{A}B = A + B$ | $A(\overline{A} + B) = AB$ | Instant two-term simplifier |
| **Consensus Theorem** | $AB + \overline{A}C + BC = AB + \overline{A}C$ | $(A+B)(\overline{A}+C)(B+C) = (A+B)(\overline{A}+C)$ | Removes consensus term $BC$ |

---

## 3. De Morgan's Two Theorems
- **Theorem 1 (Complement of Sum = Product of Complements; where $\equiv$ means "is logically equivalent to" and NOR = NOT-OR):**
  $$\overline{A + B} = \overline{A} \cdot \overline{B} \qquad (\text{NOR} \equiv \text{Bubbled AND})$$
- **Theorem 2 (Complement of Product = Sum of Complements; where NAND = NOT-AND):**
  $$\overline{A \cdot B} = \overline{A} + \overline{B} \qquad (\text{NAND} \equiv \text{Bubbled OR})$$

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 DE MORGAN'S EQUIVALENT GATE IDENTITIES ("BREAK THE LINE, CHANGE THE SIGN")</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 160" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="160" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="24" y="24" width="332" height="112" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="190" y="48" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Theorem 1: (A + B)' = A' · B'</text>
      <text x="190" y="74" text-anchor="middle" fill="#cbd5e1" font-size="10">NOR Gate ≡ Negative-Input AND</text>
      <text x="190" y="96" text-anchor="middle" fill="#94a3b8" font-size="9.5">Both A and B must be 0 for Output = 1</text>
      <text x="190" y="118" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">Break Overbar → Swap OR (+) to AND (·)</text>

      <rect x="384" y="24" width="332" height="112" rx="10" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="550" y="48" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="800">Theorem 2: (A · B)' = A' + B'</text>
      <text x="550" y="74" text-anchor="middle" fill="#cbd5e1" font-size="10">NAND Gate ≡ Negative-Input OR</text>
      <text x="550" y="96" text-anchor="middle" fill="#94a3b8" font-size="9.5">If either A=0 or B=0, Output = 1</text>
      <text x="550" y="118" text-anchor="middle" fill="#d8b4fe" font-size="9" font-weight="700">Break Overbar → Swap AND (·) to OR (+)</text>
    </svg>
  </div>
</div>

### Truth Table Verification of De Morgan's Laws

| $A$ | $B$ | $A+B$ | $\overline{A+B}$ | $\overline{A}\cdot\overline{B}$ | $A\cdot B$ | $\overline{A\cdot B}$ | $\overline{A}+\overline{B}$ |
| :---: | :---: | :---: | :---: | :---: | :---: | :---: | :---: |
| `0` | `0` | `0` | **`1`** | **`1`** | `0` | **`1`** | **`1`** |
| `0` | `1` | `1` | **`0`** | **`0`** | `0` | **`1`** | **`1`** |
| `1` | `0` | `1` | **`0`** | **`0`** | `0` | **`1`** | **`1`** |
| `1` | `1` | `1` | **`0`** | **`0`** | `1` | **`0`** | **`0`** |

---

### 🎓 Graded Worked Examples (Unit I — Section 3)

<example level="easy" title="Easy: Proving Absorption Law & Second Distributive Law">
**Question:**
Prove algebraically: **(a)** $A + AB = A$, and **(b)** $A + \overline{A}B = A + B$.

**Step-by-Step Solution:**
1. **Part (a) — $A + AB = A$:**
   - Factor $A$ using Identity $A = A \cdot 1$: $A \cdot 1 + A \cdot B = A(1 + B)$.
   - By Null Law ($1 + B = 1$): $A \cdot 1 = \mathbf{A}$. (Proved!)
2. **Part (b) — $A + \overline{A}B = A + B$:**
   - Apply Second Distributive Law (using dummy variables $X, Y, Z$) $X + YZ = (X + Y)(X + Z)$:
     $A + \overline{A}B = (A + \overline{A})(A + B)$.
   - By Complement Law ($A + \overline{A} = 1$): $1 \cdot (A + B) = \mathbf{A + B}$. (Proved!)
</example>

<example level="medium" title="Medium: Simplifying Multi-Variable Expression Using Boolean Laws">
**Question:**
Simplify Boolean output function $F = AB + A(B + C) + B(B + C)$ to its minimum literal form.

**Step-by-Step Solution:**
1. **Expand Brackets (Distributive Law):**
   $$F = AB + AB + AC + BB + BC$$
2. **Apply Idempotent Law ($AB + AB = AB$ and $BB = B$):**
   $$F = AB + AC + B + BC$$
3. **Apply Absorption Law ($B + BC = B$):**
   $$F = AB + B + AC$$
4. **Apply Absorption Again ($B + AB = B$):**
   $$F = \mathbf{B + AC}$$
</example>

<example level="hard" title="Hard: Applying De Morgan's Theorem on Nested Complements & Proof of Consensus Theorem">
**Question:**
Apply De Morgan's Theorem to simplify $Y = \overline{\overline{(A + \overline{B}C)} \cdot (\overline{AB + \overline{C}})}$ into SOP form, and prove the **Consensus Theorem**: $AB + \overline{A}C + BC = AB + \overline{A}C$.

**Step-by-Step Solution:**
1. **Simplify output $Y$ via De Morgan:**
   - Break the outer bar using arbitrary sub-expressions $P, Q$ ($\overline{P \cdot Q} = \overline{P} + \overline{Q}$):
     $Y = (A + \overline{B}C) + (AB + \overline{C})$ (double bars cancel on left term).
   - Wait—check right term: original right factor was $\overline{AB + \overline{C}}$, so outer bar cancels its bar too:
     $Y = A + \overline{B}C + AB + \overline{C}$.
   - Absorb $A + AB = A$, and simplify $C + \overline{C}$? Careful: $\overline{B}C + \overline{C} = \overline{B} + \overline{C}$ (Redundancy Law with $X = \overline{C}$).
   - **Final Answer:** $Y = \mathbf{A + \overline{B} + \overline{C}}$.
2. **Prove Consensus Theorem ($AB + \overline{A}C + BC$):**
   - Multiply $BC$ by $1 = (A + \overline{A})$:
     $AB + \overline{A}C + (A + \overline{A})BC = AB + \overline{A}C + ABC + \overline{A}BC$.
   - Group terms: $AB(1 + C) + \overline{A}C(1 + B) = \mathbf{AB + \overline{A}C}$. (Proved!)
</example>
