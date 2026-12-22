### 1. Lattice Points, Basis & Crystal Structure

- **Space Lattice:** An infinite periodic 3D geometric array of mathematical points where every point has identical spatial surroundings.
- **Basis (Motif):** A group of one or more atoms structurally associated with each lattice point.
$$\text{Crystal Structure} = \text{Space Lattice} + \text{Basis}$$

---

### 2. The 7 Crystal Systems

Here $a, b, c$ are the unit cell axial (edge) lengths, $\alpha, \beta, \gamma$ are the interaxial angles, and the Bravais lattice centering symbols denote **P** (Primitive), **I** (Body-Centered), **F** (Face-Centered), and **C** (Base/End-Centered):

| Crystal System | Axial Lengths | Interaxial Angles | Bravais Lattices Count |
| :--- | :--- | :--- | :---: |
| **Cubic** | $a = b = c$ | $\alpha = \beta = \gamma = 90^\circ$ | 3 (P, I, F) |
| **Tetragonal** | $a = b \neq c$ | $\alpha = \beta = \gamma = 90^\circ$ | 2 (P, I) |
| **Orthorhombic**| $a \neq b \neq c$ | $\alpha = \beta = \gamma = 90^\circ$ | 4 (P, C, I, F) |
| **Monoclinic** | $a \neq b \neq c$ | $\alpha = \gamma = 90^\circ \neq \beta$ | 2 (P, C) |
| **Triclinic** | $a \neq b \neq c$ | $\alpha \neq \beta \neq \gamma \neq 90^\circ$ | 1 (P) |
| **Trigonal (Rhombohedral)** | $a = b = c$ | $\alpha = \beta = \gamma \neq 90^\circ$ | 1 (P) |
| **Hexagonal** | $a = b \neq c$ | $\alpha = \beta = 90^\circ, \gamma = 120^\circ$ | 1 (P) |
| **Total** | | | **14 Bravais Lattices** |

---

<example level="easy" title="Easy: Identifying a Crystal System from Unit Cell Parameters">
**Question:**
A crystalline solid has unit cell dimensions $a = b = 4.2\text{ \AA}$, $c = 6.8\text{ \AA}$, and interaxial angles $\alpha = \beta = \gamma = 90^\circ$. Identify its crystal system and state the number of Bravais lattices belonging to this system.

**Step-by-Step Solution:**
1. Compare the given axial lengths: $a = b \neq c$.
2. Compare the interaxial angles: $\alpha = \beta = \gamma = 90^\circ$.
3. From the 7 Crystal Systems classification, these constraints uniquely define the **Tetragonal** crystal system, which has **2** Bravais lattices (Primitive `P` and Body-Centered `I`).

<div class="example-answer-box">
🎯 **Verified Result:** Tetragonal crystal system (2 Bravais lattices: P, I)
</div>
</example>

<example level="medium" title="Medium: Volume of a Hexagonal Unit Cell">
**Question:**
A hexagonal crystal has lattice parameters $a = b = 3.2\text{ \AA}$, $c = 5.2\text{ \AA}$, $\alpha = \beta = 90^\circ$, and $\gamma = 120^\circ$. Calculate the volume $V$ of its unit cell in $\text{\AA}^3$.

**Step-by-Step Solution:**
1. The base of a hexagonal unit cell is a rhombus with side $a = b = 3.2\text{ \AA}$ and included angle $\gamma = 120^\circ$. Its area is:
   $$A_{\text{base}} = ab\sin\gamma = (3.2)(3.2)\sin(120^\circ) = 10.24 \times \frac{\sqrt{3}}{2} \approx 8.868\text{ \AA}^2$$
2. Since $\alpha = \beta = 90^\circ$, the $c$-axis is perpendicular to the base, so:
   $$V = A_{\text{base}} \cdot c = 8.868 \times 5.2 \approx 46.11\text{ \AA}^3$$

<div class="example-answer-box">
🎯 **Verified Result:** $V \approx 46.11\text{ \AA}^3$
</div>
</example>

<example level="hard" title="Hard: Lattice + Basis Decomposition of the NaCl Structure">
**Question:**
Sodium chloride ($\text{NaCl}$) crystallizes in a cubic structure with lattice parameter $a = 5.64\text{ \AA}$, formed by a Face-Centered Cubic (FCC) space lattice (4 lattice points per unit cell) combined with a two-ion basis: $\text{Na}^+$ at $(0, 0, 0)$ and $\text{Cl}^-$ at $\left(\frac{1}{2}, 0, 0\right)$. Determine:
(a) the total number of $\text{NaCl}$ formula units and total ions per unit cell, and
(b) the nearest-neighbor distance between a $\text{Na}^+$ ion and a $\text{Cl}^-$ ion.

**Step-by-Step Solution:**
1. **(a) Formula units and ions per unit cell:**
   Since $\text{Crystal Structure} = \text{Space Lattice} + \text{Basis}$, each of the $4$ FCC lattice points is associated with $1\text{ Na}^+$ and $1\text{ Cl}^-$ ion.
   - Number of $\text{NaCl}$ formula units per unit cell $= 4$.
   - Total ions per unit cell $= 4\text{ Na}^+ + 4\text{ Cl}^- = 8\text{ ions}$.
2. **(b) Nearest-neighbor $\text{Na}^+ - \text{Cl}^-$ distance:**
   The basis displacement along the cube edge is $\Delta x = \frac{a}{2}$, so the nearest-neighbor separation is:
   $$d_{\text{Na-Cl}} = \frac{a}{2} = \frac{5.64}{2} = 2.82\text{ \AA}$$

<div class="example-answer-box">
🎯 **Verified Result:** $4$ formula units ($8$ ions) per unit cell; nearest-neighbor distance $d_{\text{Na-Cl}} = 2.82\text{ \AA}$
</div>
</example>