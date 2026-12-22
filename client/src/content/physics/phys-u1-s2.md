### 1. Fresnel vs. Fraunhofer Diffraction (12-Point Analysis)

| # | Parameter | Fresnel Diffraction | Fraunhofer Diffraction |
| :--- | :--- | :--- | :--- |
| **1** | **Source Distance** | Source is at **finite distance** from diffracting aperture. | Source is effectively at **infinite distance**. |
| **2** | **Screen Distance** | Screen is at **finite distance**. | Screen is effectively at **infinite distance**. |
| **3** | **Incident Wavefront** | Spherical or cylindrical wavefront. | Strictly **plane wavefront**. |
| **4** | **Diffracted Wavefront** | Spherical or cylindrical. | Strictly **plane wavefront**. |
| **5** | **Optical Lenses** | No lenses required. | Requires two convex lenses (collimator & focus). |
| **6** | **Phase Variations** | Quadratic phase terms (Fresnel integrals). | Linear phase variations across aperture. |
| **7** | **Mathematical Rigor** | Fresnel zones / Cornu spiral integration. | Fourier transform / simple phasor summation. |
| **8** | **Fringe Geometry** | Shadows of aperture; non-uniform spacing. | Spectral patterns; regular minima & maxima. |
| **9** | **Center of Pattern** | Can be bright or dark based on zone count. | Always a bright **Central Principal Maximum**. |
| **10** | **Real-Life Occurrence**| Edge of razor blade, small circular obstacle. | Spectrometers, telescope apertures, diffraction gratings. |
| **11** | **Observational Ease** | Requires critical alignment, no optical bench. | Standard spectrometer telescope configuration. |
| **12** | **Energy Concentration**| Dispersed over irregular shadow fringes. | Over **95%** of energy focused in central maximum. |

---

### 2. Fraunhofer Single Slit Diffraction Derivation

A slit of width $a$ is illuminated normally by a plane wave of wavelength $\lambda$. Dividing the slit into $N$ equal elements of width $dx = a/N$, the resultant amplitude $R$ at diffraction angle $\theta$ (measured from the central axis) obtained by phasor addition is:
$$R = A_0 \frac{\sin\alpha}{\alpha} \quad \text{where } \alpha = \frac{\pi a \sin\theta}{\lambda}$$
Here $A_0$ is the maximum resultant amplitude at the center ($\theta = 0$), and $\alpha$ represents half the total phase difference between waves from the two edges of the slit. The intensity distribution $I(\theta)$ (with $I_0$ denoting the peak intensity at the central maximum) is:
$$I(\theta) = I_0 \left(\frac{\sin\alpha}{\alpha}\right)^2$$

- **Central Maximum ($\theta = 0$):** As $\alpha \to 0$, $\lim_{\alpha \to 0}\frac{\sin\alpha}{\alpha} = 1 \implies I = I_0$.
- **Minima Condition:** $\sin\alpha = 0$ while $\alpha \neq 0 \implies \alpha = \pm m\pi$ (where $m = 1, 2, 3, \dots$ is the diffraction minimum order):
  $$a \sin\theta = \pm m \lambda$$
- **Secondary Maxima Condition:** $\frac{dI}{d\alpha} = 0 \implies \tan\alpha = \alpha$. Solved graphically: $\alpha \approx \pm 1.43\pi, \pm 2.46\pi, \pm 3.47\pi$.
- **Intensity Ratio:** Comparing the central maximum $I_0$ to the first three secondary maxima intensities ($I_1, I_2, I_3$): $I_0 : I_1 : I_2 : I_3 = 1 : 0.045 : 0.016 : 0.008$.
- **Central Angular Width:** $2\theta = \frac{2\lambda}{a}$ (Linear width on screen at focal length $f$ is $2f\lambda/a$).

---

<example level="easy" title="Easy: First Minimum Angle in Single-Slit Diffraction">
**Question:**
Monochromatic light of wavelength $\lambda = 600\text{ nm}$ is incident normally on a single slit of width $a = 0.12\text{ mm}$. Find the angular position $\theta$ (in radians) of the first diffraction minimum.

**Step-by-Step Solution:**
1. The condition for the $m^{\text{th}}$ diffraction minimum in Fraunhofer single-slit diffraction is:
   $$a \sin\theta = m\lambda$$
2. For the first minimum ($m = 1$), with $\lambda = 600 \times 10^{-9}\text{ m}$ and $a = 0.12 \times 10^{-3}\text{ m}$:
   $$\sin\theta = \frac{600 \times 10^{-9}}{0.12 \times 10^{-3}} = \frac{6 \times 10^{-7}}{1.2 \times 10^{-4}} = 5.0 \times 10^{-3}$$
3. Using the small-angle approximation $\sin\theta \approx \theta$:
   $$\theta \approx 0.005\text{ rad} \text{ (or } 0.286^\circ\text{)}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\theta = 5.0 \times 10^{-3}\text{ rad}$ ($\approx 0.286^\circ$)
</div>
</example>

<example level="medium" title="Medium: Linear Width of the Central Maximum">
**Question:**
A single slit of width $a = 0.2\text{ mm}$ is illuminated normally by plane waves of wavelength $\lambda = 500\text{ nm}$. A convex lens of focal length $f = 2.0\text{ m}$ placed just after the slit focuses the Fraunhofer diffraction pattern onto a screen. Calculate the linear width of the central principal maximum.

**Step-by-Step Solution:**
1. The linear width $W$ of the central maximum between the two first-order minima on either side is:
   $$W = \frac{2f\lambda}{a}$$
2. Convert quantities to SI units: $f = 2.0\text{ m}$, $\lambda = 500 \times 10^{-9}\text{ m}$, $a = 0.2 \times 10^{-3}\text{ m}$.
3. Substitute into the formula:
   $$W = \frac{2 \times 2.0 \times 500 \times 10^{-9}}{0.2 \times 10^{-3}} = \frac{2.0 \times 10^{-6}}{2.0 \times 10^{-4}} = 1.0 \times 10^{-2}\text{ m} = 10\text{ mm}$$

<div class="example-answer-box">
🎯 **Verified Result:** $W = 10\text{ mm}$ ($1.0\text{ cm}$)
</div>
</example>

<example level="hard" title="Hard: Slit Width and Relative Intensity at Half-Minimum">
**Question:**
In a Fraunhofer single-slit diffraction pattern using light of wavelength $\lambda = 500\text{ nm}$, the second minimum is observed at $\sin\theta = 0.01$. Calculate:
(a) the slit width $a$, and
(b) the relative intensity $I(\theta)/I_0$ at an angle where $\alpha = \pi / 2$.

**Step-by-Step Solution:**
1. **(a) Slit width $a$:**
   For the second minimum ($m = 2$):
   $$a \sin\theta = 2\lambda \implies a = \frac{2 \times 500 \times 10^{-9}}{0.01} = \frac{10^{-6}}{10^{-2}} = 1.0 \times 10^{-4}\text{ m} = 0.1\text{ mm}$$
2. **(b) Relative intensity at $\alpha = \pi/2$:**
   Using the Fraunhofer intensity distribution $I(\theta) = I_0 \left(\frac{\sin\alpha}{\alpha}\right)^2$:
   $$\frac{I(\theta)}{I_0} = \left(\frac{\sin(\pi/2)}{\pi/2}\right)^2 = \left(\frac{1}{\pi/2}\right)^2 = \frac{4}{\pi^2}$$
3. Evaluate numerically ($\pi^2 \approx 9.8696$):
   $$\frac{I(\theta)}{I_0} \approx \frac{4}{9.8696} \approx 0.4053 \text{ (or } 40.53\%\text{)}$$

<div class="example-answer-box">
🎯 **Verified Result:** $a = 0.1\text{ mm}$ and $I(\theta)/I_0 = 4/\pi^2 \approx 0.4053$
</div>
</example>