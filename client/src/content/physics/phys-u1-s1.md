### 1. Huygens' Principle & Superposition of Waves

**Huygens' Principle** forms the physical basis of wave optics:
1. Every point on an advancing primary wavefront serves as an independent secondary source of spherical wavelets radiating forward with wave speed $c$.
2. The envelope surface tangential to these forward wavelets at any later time $t + \Delta t$ (where $\Delta t$ is a small elapsed time interval) establishes the new primary wavefront.

---

### 2. Division of Wavefront vs. Division of Amplitude

| Dimension | Division of Wavefront | Division of Amplitude |
| :--- | :--- | :--- |
| **Physical Mechanism** | Wavefront from a localized source is physically divided into two by apertures/prisms. | Wave amplitude is split by partial reflection and partial refraction at boundaries. |
| **Source Geometry** | Demands a narrow pinhole or slit source. | Can utilize broad, extended light sources. |
| **Interference Fringes** | Fringes are non-localized in space. | Fringes are localized (e.g. localized at film surface). |
| **Prototypical Systems** | **Young's Double Slit (YDSE), Fresnel Biprism, Lloyd's Mirror.** | **Newton's Rings, Thin Dielectric Films, Michelson Interferometer.** |

---

### 3. Newton's Rings: Derivation of Ring Diameters

When a plano-convex lens of large radius of curvature $R$ rests upon an optically flat glass plate, an air film of circular symmetry and varying thickness $t$ is formed.

> 🟢 **Stokes' Phase Shift Theorem:**
> When light reflects at the boundary of an optically denser medium (air-to-glass interface at the flat plate), an abrupt phase reversal of $\pi$ radians occurs, introducing an additional optical path difference of **$\pm \lambda / 2$** (where $\lambda$ is the wavelength of the light).

For normal incidence (angle of refraction $r = 0^\circ$, so $\cos r = 1$) in an air film (refractive index $\mu = 1$), the net optical path difference $\Delta$ is:
$$\Delta = 2t - \frac{\lambda}{2}$$

From the geometry of a sphere of radius $R$ enclosing contact radius $r_n$ (for the $n^{\text{th}}$ ring, where $n = 0, 1, 2, \dots$ is the ring order) and film thickness $t$:
$$r_n^2 = t(2R - t) \approx 2Rt \implies 2t = \frac{r_n^2}{R} = \frac{D_n^2}{4R}$$
where $D_n = 2r_n$ is the diameter of the $n^{\text{th}}$ fringe ring.

#### (A) Condition for Dark Rings (Destructive Interference)
$$\Delta = 2t - \frac{\lambda}{2} = (2n - 1)\frac{\lambda}{2} \implies 2t = n\lambda$$
$$\frac{D_n^2}{4R} = n\lambda \implies D_n = 2\sqrt{n\lambda R} \implies D_n \propto \sqrt{n}$$
**Conclusion:** Diameters of dark rings are directly proportional to square roots of consecutive natural numbers ($0, 1, 2, 3...$).

#### (B) Condition for Bright Rings (Constructive Interference)
$$\Delta = 2t - \frac{\lambda}{2} = n\lambda \implies 2t = (2n - 1)\frac{\lambda}{2}$$
$$\frac{D_n^2}{4R} = (2n - 1)\frac{\lambda}{2} \implies D_n = \sqrt{2(2n - 1)\lambda R} \implies D_n \propto \sqrt{2n - 1}$$
**Conclusion:** Diameters of bright rings are proportional to square roots of consecutive odd numbers ($1, 3, 5...$).

#### (C) Measurement of Wavelength $\lambda$ & Refractive Index $\mu$
$$\lambda = \frac{D_{n+p}^2 - D_n^2}{4pR} \qquad \mu = \frac{(D_{n+p}^2 - D_n^2)_{\text{air}}}{(D_{n+p}^2 - D_n^2)_{\text{liquid}}}$$
where $p$ is the integer number of rings separating the $n^{\text{th}}$ and $(n+p)^{\text{th}}$ rings, and $D_{n+p}$ is the diameter of the $(n+p)^{\text{th}}$ ring.
*Why is the center dark in reflection?* At point of contact $O$, film thickness $t = 0$. Hence path difference $\Delta = -\lambda/2$, fulfilling the exact condition for destructive interference!

---

<example level="easy" title="Easy: Diameter of a Dark Ring in Newton's Rings">
**Question:**
In a Newton's rings experiment using monochromatic light of wavelength $\lambda = 500\text{ nm}$ and a plano-convex lens of radius of curvature $R = 2.0\text{ m}$, calculate the diameter of the $4^{\text{th}}$ dark ring.

**Step-by-Step Solution:**
1. The diameter of the $n^{\text{th}}$ dark ring in reflected light is given by:
   $$D_n = 2\sqrt{n\lambda R}$$
2. Substitute $n = 4$, $\lambda = 500 \times 10^{-9}\text{ m}$, and $R = 2.0\text{ m}$:
   $$D_4 = 2\sqrt{4 \times 500 \times 10^{-9} \times 2.0} = 2\sqrt{4 \times 10^{-6}}$$
3. Simplify the square root:
   $$D_4 = 2 \times 2 \times 10^{-3}\text{ m} = 4 \times 10^{-3}\text{ m} = 4.0\text{ mm}$$

<div class="example-answer-box">
🎯 **Verified Result:** $D_4 = 4.0\text{ mm}$
</div>
</example>

<example level="medium" title="Medium: Determining Wavelength from Ring Diameter Differences">
**Question:**
In a Newton's rings setup with a lens of radius of curvature $R = 0.5\text{ m}$, the diameter of the $4^{\text{th}}$ dark ring is $2.0\text{ mm}$ and the diameter of the $14^{\text{th}}$ dark ring is $4.0\text{ mm}$. Determine the wavelength $\lambda$ of the light used.

**Step-by-Step Solution:**
1. Use the difference of squares formula for dark rings separated by $p$ orders:
   $$\lambda = \frac{D_{n+p}^2 - D_n^2}{4pR}$$
2. Here $n = 4$, $n + p = 14 \implies p = 10$, $D_4 = 2.0 \times 10^{-3}\text{ m}$, and $D_{14} = 4.0 \times 10^{-3}\text{ m}$.
3. Compute $D_{14}^2 - D_4^2$:
   $$D_{14}^2 - D_4^2 = (4.0 \times 10^{-3})^2 - (2.0 \times 10^{-3})^2 = (16 - 4) \times 10^{-6}\text{ m}^2 = 12 \times 10^{-6}\text{ m}^2$$
4. Substitute into the wavelength formula with $R = 0.5\text{ m}$:
   $$\lambda = \frac{12 \times 10^{-6}}{4 \times 10 \times 0.5} = \frac{12 \times 10^{-6}}{20} = 6.0 \times 10^{-7}\text{ m} = 600\text{ nm}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\lambda = 600\text{ nm}$
</div>
</example>

<example level="hard" title="Hard: Refractive Index of a Liquid and Lens Curvature">
**Question:**
In a Newton's rings experiment using light of wavelength $\lambda = 600\text{ nm}$, the difference in the squares of the diameters of the $12^{\text{th}}$ and $2^{\text{nd}}$ dark rings in an air film is $24 \times 10^{-6}\text{ m}^2$. When a transparent liquid is introduced between the lens and the glass plate, the difference for the same ring pair becomes $18 \times 10^{-6}\text{ m}^2$. Calculate:
(a) the refractive index $\mu$ of the liquid, and
(b) the radius of curvature $R$ of the plano-convex lens.

**Step-by-Step Solution:**
1. **(a) Refractive index of the liquid:**
   $$\mu = \frac{(D_{12}^2 - D_2^2)_{\text{air}}}{(D_{12}^2 - D_2^2)_{\text{liquid}}} = \frac{24 \times 10^{-6}}{18 \times 10^{-6}} = \frac{4}{3} \approx 1.33$$
2. **(b) Radius of curvature $R$ of the lens:**
   Using the air-film data with $p = 12 - 2 = 10$ and $\lambda = 600 \times 10^{-9}\text{ m}$:
   $$\lambda = \frac{(D_{12}^2 - D_2^2)_{\text{air}}}{4pR} \implies R = \frac{(D_{12}^2 - D_2^2)_{\text{air}}}{4p\lambda}$$
3. Substitute values:
   $$R = \frac{24 \times 10^{-6}}{4 \times 10 \times 600 \times 10^{-9}} = \frac{24 \times 10^{-6}}{24 \times 10^{-6}} = 1.0\text{ m}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\mu = 1.33$ and $R = 1.0\text{ m}$
</div>
</example>