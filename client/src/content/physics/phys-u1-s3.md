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
<step-diagrams title="Cascaded Malus's Law Polarization &amp; Intensity Drop" badge="3-STEP POLARIZATION">
  <step label="Incident Beam" summary="Plane-polarized beam enters at intensity I₀ = 64 W/m² with vertical electric field axis (0°)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">1. Incident Plane-Polarized Beam (I₀ = 64 W/m², Axis 0°)</text>
      <line x1="45" y1="108" x2="310" y2="108" stroke="#475569" stroke-width="2" stroke-dasharray="5,3"/>
      <path d="M 65 108 Q 90 50 115 108 T 165 108 T 215 108 T 265 108" fill="none" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="90" y1="108" x2="90" y2="78" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="140" y1="108" x2="140" y2="138" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="190" y1="108" x2="190" y2="78" stroke="#2563eb" stroke-width="1.8"/>
      <line x1="240" y1="108" x2="240" y2="138" stroke="#2563eb" stroke-width="1.8"/>
      <text x="165" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">E⃗ vibrates vertically (0°)</text>
      <rect x="345" y="48" width="210" height="118" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="450" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">Initial Beam Intensity</text>
      <text x="450" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1d4ed8">I₀ = 64 W/m²</text>
      <rect x="375" y="122" width="150" height="16" rx="4" fill="#2563eb"/>
      <text x="450" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#334155">100% Baseline Power</text>
    </svg>
  </step>
  <step label="Analyzer 1 (30°)" summary="1st Analyzer tilted 30° transmits E₁ = E₀ cos 30° → I₁ = 64 × cos²(30°) = 48 W/m²">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#c2410c">2. After Analyzer 1 (θ₁ = 30°): Axis Rotates &amp; Intensity Drops to 75%</text>
      <line x1="40" y1="108" x2="345" y2="108" stroke="#475569" stroke-width="1.8" stroke-dasharray="5,3"/>
      <path d="M 50 108 Q 75 52 100 108 T 150 108" fill="none" stroke="#2563eb" stroke-width="2.4"/>
      <text x="100" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#1d4ed8">I₀ = 64 W/m²</text>
      <ellipse cx="185" cy="108" rx="18" ry="48" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <line x1="173" y1="138" x2="197" y2="78" stroke="#ea580c" stroke-width="2.4"/>
      <text x="185" y="175" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">Analyzer 1 (30°)</text>
      <path d="M 215 108 Q 240 62 265 108 T 315 108" fill="none" stroke="#ea580c" stroke-width="2.4"/>
      <text x="265" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#c2410c">Pol. at 30°</text>
      <rect x="360" y="48" width="200" height="118" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
      <text x="460" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#9a3412">Malus's Law (Step 1)</text>
      <text x="460" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#0f172a">I₁ = I₀ cos²(30°) = 64 × (3/4)</text>
      <text x="460" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#c2410c">I₁ = 48 W/m²</text>
      <rect x="385" y="132" width="150" height="14" rx="4" fill="#fed7aa"/>
      <rect x="385" y="132" width="112" height="14" rx="4" fill="#ea580c"/>
    </svg>
  </step>
  <step label="Analyzer 2 (60°)" summary="2nd Analyzer is at 60° to Analyzer 1's axis → I₂ = 48 × cos²(60°) = 48 × 1/4 = 12 W/m²">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">3. After Analyzer 2 (θ₂ = 60° relative): Final Output I₂ = 12 W/m²</text>
      <line x1="35" y1="108" x2="345" y2="108" stroke="#475569" stroke-width="1.8" stroke-dasharray="5,3"/>
      <path d="M 45 108 Q 70 62 95 108 T 145 108" fill="none" stroke="#ea580c" stroke-width="2.2"/>
      <text x="95" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#c2410c">I₁ = 48 W/m²</text>
      <ellipse cx="185" cy="108" rx="18" ry="48" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="167" y1="108" x2="203" y2="108" stroke="#16a34a" stroke-width="2.4"/>
      <text x="185" y="175" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">Analyzer 2 (+60°)</text>
      <path d="M 215 108 Q 240 85 265 108 T 315 108" fill="none" stroke="#16a34a" stroke-width="2.4"/>
      <text x="265" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">Pol. at 90°</text>
      <rect x="360" y="48" width="200" height="118" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="460" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">Malus's Law (Step 2)</text>
      <text x="460" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#0f172a">I₂ = I₁ cos²(60°) = 48 × (1/4)</text>
      <text x="460" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">I₂ = 12 W/m²</text>
      <rect x="385" y="132" width="150" height="14" rx="4" fill="#bbf7d0"/>
      <rect x="385" y="132" width="28" height="14" rx="4" fill="#16a34a"/>
    </svg>
  </step>
</step-diagrams>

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