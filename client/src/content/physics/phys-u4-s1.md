### Unit IV Overview: Crystal Structures & Free Electron Theory of Metals

```mermaid
flowchart LR
  U4["Unit IV: Solid State Physics"]
  T1["1. Crystal Lattices"]
  T2["2. Cubic Cell Geometries"]
  T3["3. Crystal Point Defects"]
  T4["4. Free Electron Theory"]

  U4 --> T1
  U4 --> T2
  U4 --> T3
  U4 --> T4

  S1a["Space Lattice & Basis"]
  S1b["7 Crystal Systems"]
  S1c["14 Bravais Lattices"]
  T1 --> S1a
  T1 --> S1b
  T1 --> S1c

  S2a["Simple Cubic SC APF 52%"]
  S2b["Body-Centered BCC APF 68%"]
  S2c["Face-Centered FCC APF 74%"]
  T2 --> S2a
  T2 --> S2b
  T2 --> S2c

  S3a["Schottky Vacancy Pair"]
  S3b["Frenkel Interstitial Pair"]
  S3c["12-Point Defect Comparison"]
  T3 --> S3a
  T3 --> S3b
  T3 --> S3c

  S4a["Drude Classical Failures"]
  S4b["Sommerfeld Fermi-Dirac"]
  S4c["Fermi Energy & Thermionic"]
  T4 --> S4a
  T4 --> S4b
  T4 --> S4c

  style U4 fill:#0f172a,stroke:#475569,color:#f8fafc,stroke-width:2.5px
  style T1 fill:#1d4ed8,stroke:#60a5fa,color:#ffffff,stroke-width:2px
  style T2 fill:#047857,stroke:#34d399,color:#ffffff,stroke-width:2px
  style T3 fill:#7c3aed,stroke:#a78bfa,color:#ffffff,stroke-width:2px
  style T4 fill:#b45309,stroke:#fbbf24,color:#ffffff,stroke-width:2px
  style S1a fill:#dbeafe,stroke:#2563eb,color:#0f172a,stroke-width:1.5px
  style S1b fill:#dbeafe,stroke:#2563eb,color:#0f172a,stroke-width:1.5px
  style S1c fill:#dbeafe,stroke:#2563eb,color:#0f172a,stroke-width:1.5px
  style S2a fill:#d1fae5,stroke:#059669,color:#0f172a,stroke-width:1.5px
  style S2b fill:#d1fae5,stroke:#059669,color:#0f172a,stroke-width:1.5px
  style S2c fill:#d1fae5,stroke:#059669,color:#0f172a,stroke-width:1.5px
  style S3a fill:#ede9fe,stroke:#7c3aed,color:#0f172a,stroke-width:1.5px
  style S3b fill:#ede9fe,stroke:#7c3aed,color:#0f172a,stroke-width:1.5px
  style S3c fill:#ede9fe,stroke:#7c3aed,color:#0f172a,stroke-width:1.5px
  style S4a fill:#fef3c7,stroke:#d97706,color:#0f172a,stroke-width:1.5px
  style S4b fill:#fef3c7,stroke:#d97706,color:#0f172a,stroke-width:1.5px
  style S4c fill:#fef3c7,stroke:#d97706,color:#0f172a,stroke-width:1.5px
```

---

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