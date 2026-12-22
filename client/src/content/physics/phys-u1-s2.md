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
<step-diagrams title="Fraunhofer Single-Slit Diffraction &amp; Sinc² Profile" badge="4-STEP DIFFRACTION">
  <step label="Wavefront" summary="Plane wave (λ = 500 nm) illuminates single slit of width a; secondary wavelets fan out by angle θ">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">1. Plane Wavefront Incident on Slit Width a</text>
      <line x1="60" y1="44" x2="60" y2="166" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,3"/>
      <line x1="95" y1="44" x2="95" y2="166" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,3"/>
      <line x1="130" y1="44" x2="130" y2="166" stroke="#2563eb" stroke-width="2" stroke-dasharray="4,3"/>
      <line x1="45" y1="80" x2="165" y2="80" stroke="#ea580c" stroke-width="2"/>
      <line x1="45" y1="105" x2="165" y2="105" stroke="#ea580c" stroke-width="2"/>
      <line x1="45" y1="130" x2="165" y2="130" stroke="#ea580c" stroke-width="2"/>
      <rect x="165" y="28" width="12" height="44" fill="#334155"/>
      <rect x="165" y="138" width="12" height="44" fill="#334155"/>
      <line x1="154" y1="72" x2="154" y2="138" stroke="#dc2626" stroke-width="1.8"/>
      <text x="148" y="110" text-anchor="end" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#dc2626">a</text>
      <path d="M 177 80 A 45 45 0 0 1 215 105" fill="none" stroke="#3b82f6" stroke-width="1.4"/>
      <path d="M 177 105 A 45 45 0 0 1 215 130" fill="none" stroke="#3b82f6" stroke-width="1.4"/>
      <line x1="177" y1="76" x2="365" y2="54" stroke="#16a34a" stroke-width="2"/>
      <line x1="177" y1="105" x2="365" y2="83" stroke="#16a34a" stroke-width="2"/>
      <line x1="177" y1="134" x2="365" y2="112" stroke="#16a34a" stroke-width="2"/>
      <line x1="177" y1="105" x2="370" y2="105" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="315" y="99" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">θ</text>
      <rect x="390" y="54" width="168" height="106" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="474" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">Given Parameters</text>
      <text x="474" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#0f172a">λ = 500 nm</text>
      <text x="474" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#0f172a">2nd Min at sin θ = 0.01</text>
      <text x="474" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#1d4ed8">Edge path diff = a sin θ</text>
    </svg>
  </step>
  <step label="2nd Minimum" summary="At m = 2 minimum, slit splits into 4 destructive zones (a sin θ = 2λ) → a = 0.1 mm">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#c2410c">2. Second Minimum (m = 2): 4 Equal Destructive Zones</text>
      <rect x="65" y="34" width="12" height="26" fill="#334155"/>
      <rect x="65" y="156" width="12" height="26" fill="#334155"/>
      <rect x="72" y="60" width="6" height="24" fill="#dbeafe" stroke="#2563eb"/>
      <rect x="72" y="84" width="6" height="24" fill="#fee2e2" stroke="#dc2626"/>
      <rect x="72" y="108" width="6" height="24" fill="#dcfce7" stroke="#16a34a"/>
      <rect x="72" y="132" width="6" height="24" fill="#fef3c7" stroke="#d97706"/>
      <text x="58" y="76" text-anchor="end" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#1d4ed8">Zone 1</text>
      <text x="58" y="100" text-anchor="end" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#dc2626">Zone 2</text>
      <text x="58" y="124" text-anchor="end" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#15803d">Zone 3</text>
      <text x="58" y="148" text-anchor="end" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#b45309">Zone 4</text>
      <line x1="78" y1="60" x2="290" y2="42" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="78" y1="84" x2="290" y2="66" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="78" y1="108" x2="290" y2="90" stroke="#16a34a" stroke-width="1.8"/>
      <line x1="78" y1="156" x2="290" y2="138" stroke="#d97706" stroke-width="1.8"/>
      <line x1="78" y1="60" x2="135" y2="150" stroke="#0f172a" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="150" y="162" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">Δ = a sin θ = 2λ</text>
      <rect x="315" y="46" width="245" height="126" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
      <text x="437" y="70" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#9a3412">Zone Pair Cancellation</text>
      <text x="437" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a">Zone 1 cancels Zone 2 (Δ = λ/2)</text>
      <text x="437" y="110" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a">Zone 3 cancels Zone 4 (Δ = λ/2)</text>
      <text x="437" y="134" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#c2410c">a = 2λ / sin θ = 10⁻⁶ / 0.01</text>
      <text x="437" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#9a3412">a = 0.1 mm</text>
    </svg>
  </step>
  <step label="Intensity Curve" summary="Fraunhofer I(θ) = I₀ (sin α / α)² peaks at α = 0 and hits zeros at α = ±π, ±2π">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">3. Fraunhofer Intensity Envelope: I(θ) = I₀ (sin α / α)²</text>
      <line x1="60" y1="162" x2="520" y2="162" stroke="#334155" stroke-width="2"/>
      <line x1="290" y1="36" x2="290" y2="168" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
      <path d="M 75 160 Q 95 154 115 162 Q 150 144 185 162 Q 225 140 245 78 Q 290 22 335 78 Q 355 140 395 162 Q 430 144 465 162 Q 485 154 505 160" fill="#dbeafe" fill-opacity="0.55" stroke="#2563eb" stroke-width="2.6"/>
      <circle cx="290" cy="48" r="4" fill="#1d4ed8"/>
      <text x="304" y="48" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1e3a8a">I₀ (α = 0)</text>
      <circle cx="185" cy="162" r="4" fill="#dc2626"/>
      <circle cx="395" cy="162" r="4" fill="#dc2626"/>
      <circle cx="115" cy="162" r="4" fill="#ea580c"/>
      <circle cx="465" cy="162" r="4" fill="#ea580c"/>
      <text x="185" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#dc2626">−π</text>
      <text x="395" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#dc2626">+π (1st Min)</text>
      <text x="115" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#c2410c">−2π</text>
      <text x="465" y="180" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#c2410c">+2π (2nd Min)</text>
    </svg>
  </step>
  <step label="α = π/2 Point" summary="Halfway to 1st minimum (α = π/2): phasor chain forms a semicircle → I / I₀ = 4 / π² ≈ 40.53%">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">4. Relative Intensity at α = π/2 (Halfway to First Minimum)</text>
      <path d="M 55 160 Q 120 142 145 78 Q 180 30 215 78 Q 240 142 305 160" fill="#dbeafe" fill-opacity="0.45" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="40" y1="160" x2="315" y2="160" stroke="#334155" stroke-width="1.8"/>
      <line x1="215" y1="78" x2="215" y2="160" stroke="#16a34a" stroke-width="2" stroke-dasharray="4,2"/>
      <circle cx="215" cy="78" r="5" fill="#16a34a"/>
      <text x="225" y="72" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">α = π/2</text>
      <text x="215" y="176" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#15803d">0.405 I₀</text>
      <text x="255" y="176" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#dc2626">π</text>
      <rect x="330" y="44" width="230" height="132" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="445" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">Semicircular Phasor Result</text>
      <text x="445" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#0f172a">Total edge phase 2α = π rad</text>
      <text x="445" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#15803d">I / I₀ = [sin(π/2) / (π/2)]²</text>
      <text x="445" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">= 4 / π² ≈ 0.4053</text>
      <text x="445" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#166534">(40.53% of central peak)</text>
    </svg>
  </step>
</step-diagrams>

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