### Complete Step-by-Step Derivation of Cubic Geometries

$$\text{Atomic Packing Factor (APF)} = \frac{n_{\text{eff}} \times \frac{4}{3}\pi r^3}{a^3}$$
where $n_{\text{eff}}$ is the effective number of atoms per unit cell and $r$ is the atomic radius.

| Parameter | Simple Cubic (SC) | Body-Centered Cubic (BCC) | Face-Centered Cubic (FCC) |
| :--- | :--- | :--- | :--- |
| **Effective Atoms ($n_{\text{eff}}$)** | $8 \times \frac{1}{8} = \mathbf{1}$ | $8 \times \frac{1}{8} + 1 = \mathbf{2}$ | $8 \times \frac{1}{8} + 6 \times \frac{1}{2} = \mathbf{4}$ |
| **Coordination Number ($CN$)** | $\mathbf{6}$ | $\mathbf{8}$ | $\mathbf{12}$ |
| **Touching Geometry** | Edge: $2r = a$ | Body diagonal: $4r = \sqrt{3}a$ | Face diagonal: $4r = \sqrt{2}a$ |
| **Atomic Radius ($r$)** | $r = \frac{a}{2}$ | $r = \frac{\sqrt{3}}{4}a$ | $r = \frac{\sqrt{2}}{4}a = \frac{a}{2\sqrt{2}}$ |
| **Nearest Neighbor ($d$)** | $d = a$ | $d = \frac{\sqrt{3}}{2}a$ | $d = \frac{a}{\sqrt{2}}$ |
| **APF Proof** | $\frac{1 \times \frac{4}{3}\pi(a/2)^3}{a^3} = \frac{\pi}{6}$ | $\frac{2 \times \frac{4}{3}\pi(\frac{\sqrt{3}a}{4})^3}{a^3} = \frac{\sqrt{3}\pi}{8}$ | $\frac{4 \times \frac{4}{3}\pi(\frac{a}{2\sqrt{2}})^3}{a^3} = \frac{\sqrt{2}\pi}{6}$ |
| **Packing Efficiency** | **52.4%** | **68.0%** | **74.0% (Close-Packed)** |
| **Classic Elements** | Polonium ($\alpha$-Po) | Fe, Cr, W, Mo, Na | Cu, Al, Au, Ag, Pt |

---

<example level="easy" title="Easy: Atomic Radius and Nearest-Neighbor Distance in FCC Copper">
**Question:**
Copper crystallizes in a Face-Centered Cubic (FCC) lattice with lattice parameter $a = 3.61\text{ \AA}$. Calculate its atomic radius $r$ and nearest-neighbor distance $d$.

**Step-by-Step Solution:**
1. In an FCC unit cell, atoms touch along the face diagonal ($4r = \sqrt{2}a$):
   $$r = \frac{a}{2\sqrt{2}} = \frac{3.61}{2 \times 1.4142} = \frac{3.61}{2.8284} \approx 1.276\text{ \AA}$$
2. The nearest-neighbor distance is $d = 2r = \frac{a}{\sqrt{2}}$:
   $$d = \frac{3.61}{1.4142} \approx 2.553\text{ \AA}$$

<div class="example-answer-box">
🎯 **Verified Result:** $r \approx 1.276\text{ \AA}$ and $d \approx 2.553\text{ \AA}$
</div>
</example>

<example level="medium" title="Medium: Theoretical Density of BCC Iron">
**Question:**
$\alpha$-Iron crystallizes in a Body-Centered Cubic (BCC) structure with atomic radius $r = 1.24\text{ \AA}$ and atomic mass $M = 55.85\text{ g/mol}$. Calculate its lattice parameter $a$ and theoretical density $\rho$. (Avogadro's number $N_A = 6.022 \times 10^{23}\text{ mol}^{-1}$.)

**Step-by-Step Solution:**
1. In BCC, atoms touch along the body diagonal ($4r = \sqrt{3}a$):
   $$a = \frac{4r}{\sqrt{3}} = \frac{4 \times 1.24}{1.73205} \approx 2.864\text{ \AA} = 2.864 \times 10^{-8}\text{ cm}$$
2. Compute the unit cell volume:
   $$a^3 = (2.864 \times 10^{-8})^3 \approx 2.349 \times 10^{-23}\text{ cm}^3$$
3. With $n_{\text{eff}} = 2$ for BCC, the theoretical density is:
   $$\rho = \frac{n_{\text{eff}} M}{N_A a^3} = \frac{2 \times 55.85}{6.022 \times 10^{23} \times 2.349 \times 10^{-23}} = \frac{111.7}{14.146} \approx 7.90\text{ g/cm}^3$$

<div class="example-answer-box">
🎯 **Verified Result:** $a \approx 2.864\text{ \AA}$ and $\rho \approx 7.90\text{ g/cm}^3$
</div>
</example>

<example level="hard" title="Hard: Lattice Constant, Radius, and Void Fraction from Density">
**Question:**
An FCC metal has atomic weight $M = 63.55\text{ g/mol}$ and measured density $\rho = 8.96\text{ g/cm}^3$. Calculate its unit cell edge length $a$, atomic radius $r$, and the percentage of empty (void) volume in the unit cell. ($N_A = 6.022 \times 10^{23}\text{ mol}^{-1}$.)

**Step-by-Step Solution:**
1. Solve the density formula for $a^3$ with $n_{\text{eff}} = 4$ (FCC):
   $$a^3 = \frac{n_{\text{eff}} M}{N_A \rho} = \frac{4 \times 63.55}{6.022 \times 10^{23} \times 8.96} = \frac{254.2}{5.3957 \times 10^{24}} \approx 4.711 \times 10^{-23}\text{ cm}^3$$
2. Take the cube root:
   $$a = (47.11 \times 10^{-24})^{1/3} \approx 3.612 \times 10^{-8}\text{ cm} = 3.612\text{ \AA}$$
3. Calculate the FCC atomic radius:
   $$r = \frac{a}{2\sqrt{2}} = \frac{3.612}{2.8284} \approx 1.277\text{ \AA}$$
4. Compute the void fraction using $\text{APF}_{\text{FCC}} = \frac{\sqrt{2}\pi}{6} \approx 0.7405$:
   $$\text{Void Fraction} = 1 - 0.7405 = 0.2595 \text{ (or } 25.95\%\text{)}$$

<div class="example-answer-box">
🎯 **Verified Result:** $a \approx 3.612\text{ \AA}$, $r \approx 1.277\text{ \AA}$, and void space $= 25.95\%$
</div>
</example>