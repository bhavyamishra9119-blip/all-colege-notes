### 1. Polarization Fundamentals

In electromagnetic waves, the electric field $\vec{E}$ vibrates transversely to the propagation axis.
- **Unpolarized Light:** Symmetrical vibrations in all planes perpendicular to the propagation ray.
- **Linearly (Plane) Polarized Light:** Electric field vibrations restricted strictly to a single plane.

---

### 2. Brewster's Law & Polarizing Angle

When unpolarized light is incident on a transparent dielectric medium at the polarizing angle $i_p$, the reflected ray is 100% plane-polarized perpendicular to the plane of incidence.
- Reflected ray and refracted ray are mutually perpendicular: $i_p + r = 90^\circ \implies r = 90^\circ - i_p$.
- From Snell's Law: $\mu = \frac{\sin i_p}{\sin r} = \frac{\sin i_p}{\sin(90^\circ - i_p)} = \frac{\sin i_p}{\cos i_p} = \tan i_p$.
$$\mu = \tan(i_p)$$

---

### 3. Malus's Law
When plane-polarized light of intensity $I_0$ passes through an analyzer oriented at angle $\theta$ relative to the transmission axis of the polarizer, the transmitted intensity $I$ is:
$$I = I_0 \cos^2\theta$$
- When $\theta = 0^\circ$ (parallel axes): $I = I_0$ (maximum transmission).
- When $\theta = 90^\circ$ (crossed nicols): $I = 0$ (complete extinction).

---

### 4. Birefringence & Retardation Plates
In anisotropic crystals (e.g. Calcite $\text{CaCO}_3$, Quartz), an incident ray splits into an **Ordinary Ray (O-ray)** obeying Snell's Law and an **Extraordinary Ray (E-ray)** with direction-dependent velocity. Here $\mu_o$ and $\mu_e$ are the crystal's refractive indices for the O-ray and E-ray, respectively, and $t$ is the plate thickness:
- **Quarter-Wave Plate (QWP):** Introduces path difference $\lambda/4$ (phase shift $\pi/2$):
  $$t = \frac{\lambda}{4(\mu_o - \mu_e)}$$
- **Half-Wave Plate (HWP):** Introduces path difference $\lambda/2$ (phase shift $\pi$):
  $$t = \frac{\lambda}{2(\mu_o - \mu_e)}$$

---

<example level="easy" title="Easy: Brewster's Polarizing Angle and Refracted Angle">
**Question:**
Unpolarized light is incident on a transparent glass slab of refractive index $\mu = \sqrt{3}$ at Brewster's polarizing angle. Determine the polarizing angle $i_p$ and the corresponding angle of refraction $r$.

**Step-by-Step Solution:**
1. By Brewster's Law:
   $$\tan i_p = \mu = \sqrt{3}$$
2. Taking the inverse tangent:
   $$i_p = \tan^{-1}(\sqrt{3}) = 60^\circ$$
3. At the polarizing angle, the reflected and refracted rays are perpendicular ($i_p + r = 90^\circ$):
   $$r = 90^\circ - 60^\circ = 30^\circ$$

<div class="example-answer-box">
🎯 **Verified Result:** $i_p = 60^\circ$ and $r = 30^\circ$
</div>
</example>

<example level="medium" title="Medium: Cascaded Analyzers Using Malus's Law">
**Question:**
Plane-polarized light of intensity $I_0 = 64\text{ W/m}^2$ passes sequentially through two ideal analyzers. The transmission axis of the first analyzer is oriented at $30^\circ$ to the incident polarization plane, and the second analyzer's axis is at $60^\circ$ relative to the first analyzer's axis. Find the final transmitted intensity $I_2$.

**Step-by-Step Solution:**
1. By Malus's Law, the intensity after the first analyzer ($\theta_1 = 30^\circ$) is:
   $$I_1 = I_0 \cos^2(30^\circ) = 64 \times \left(\frac{\sqrt{3}}{2}\right)^2 = 64 \times \frac{3}{4} = 48\text{ W/m}^2$$
2. Light emerging from the first analyzer is polarized along its transmission axis. Passing through the second analyzer ($\theta_2 = 60^\circ$):
   $$I_2 = I_1 \cos^2(60^\circ) = 48 \times \left(\frac{1}{2}\right)^2 = 48 \times \frac{1}{4} = 12\text{ W/m}^2$$

<div class="example-answer-box">
🎯 **Verified Result:** $I_2 = 12\text{ W/m}^2$
</div>
</example>

<example level="hard" title="Hard: Thickness of Quartz Quarter-Wave and Half-Wave Plates">
**Question:**
Calculate the minimum thickness of (a) a quarter-wave plate (QWP) and (b) a half-wave plate (HWP) made of quartz for sodium light of wavelength $\lambda = 589\text{ nm}$, given $\mu_e = 1.553$ and $\mu_o = 1.544$.

**Step-by-Step Solution:**
1. Compute the birefringence magnitude:
   $$|\mu_e - \mu_o| = |1.553 - 1.544| = 0.009$$
2. **(a) Minimum thickness for a Quarter-Wave Plate ($\Delta = \lambda/4$):**
   $$t_{\text{QWP}} = \frac{\lambda}{4|\mu_e - \mu_o|} = \frac{589 \times 10^{-9}}{4 \times 0.009} = \frac{589 \times 10^{-9}}{0.036} \approx 1.636 \times 10^{-5}\text{ m} = 16.36\text{ }\mu\text{m}$$
3. **(b) Minimum thickness for a Half-Wave Plate ($\Delta = \lambda/2$):**
   $$t_{\text{HWP}} = \frac{\lambda}{2|\mu_e - \mu_o|} = 2\,t_{\text{QWP}} \approx 3.272 \times 10^{-5}\text{ m} = 32.72\text{ }\mu\text{m}$$

<div class="example-answer-box">
🎯 **Verified Result:** $t_{\text{QWP}} \approx 16.36\text{ }\mu\text{m}$ and $t_{\text{HWP}} \approx 32.72\text{ }\mu\text{m}$
</div>
</example>