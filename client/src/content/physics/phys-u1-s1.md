### Unit I Overview: Wave Optics & Lasers

```mermaid
flowchart LR
  U1["Unit I: Wave Optics & Lasers"]
  T1["1. Interference & Newton Rings"]
  T2["2. Diffraction of Light"]
  T3["3. Polarization & Optics"]
  T4["4. Quantum Laser Physics"]

  U1 --> T1
  U1 --> T2
  U1 --> T3
  U1 --> T4

  S1a["Huygens Wavelet Principle"]
  S1b["Wavefront vs Amplitude"]
  S1c["Newton Rings Derivations"]
  T1 --> S1a
  T1 --> S1b
  T1 --> S1c

  S2a["Fresnel vs Fraunhofer"]
  S2b["Single-Slit Phasor Theory"]
  S2c["Diffraction Grating"]
  T2 --> S2a
  T2 --> S2b
  T2 --> S2c

  S3a["Brewster & Malus Laws"]
  S3b["Birefringence & Double Ref"]
  S3c["Quarter & Half Wave Plates"]
  T3 --> S3a
  T3 --> S3b
  T3 --> S3c

  S4a["Einstein A & B Coeffs"]
  S4b["Population Inversion"]
  S4c["4-Level He-Ne & Ruby Laser"]
  T4 --> S4a
  T4 --> S4b
  T4 --> S4c

  style U1 fill:#0f172a,stroke:#475569,color:#f8fafc,stroke-width:2.5px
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
<step-diagrams title="Newton's Rings: Air vs. Liquid Film" badge="4-STEP OPTICS">
  <step label="Air Setup" summary="Plano-convex lens (radius R) on glass plate forms wedge air film (μ = 1); plate reflection adds λ/2 phase shift">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">1. Plano-Convex Lens on Glass Plate (Air Film)</text>
      <rect x="70" y="148" width="440" height="24" rx="3" fill="#cbd5e1" stroke="#475569" stroke-width="1.6"/>
      <text x="290" y="164" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#1e293b">Optically Flat Glass Plate (μ = 1.5)</text>
      <path d="M 95 90 Q 290 198 485 90 L 485 78 L 95 78 Z" fill="#dbeafe" fill-opacity="0.7" stroke="#2563eb" stroke-width="2"/>
      <text x="155" y="96" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#1d4ed8">Plano-Convex Lens (R)</text>
      <circle cx="290" cy="146" r="4" fill="#dc2626"/>
      <text x="290" y="140" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">O (t = 0)</text>
      <line x1="395" y1="28" x2="395" y2="122" stroke="#ea580c" stroke-width="2"/>
      <polygon points="395,70 391,60 399,60" fill="#ea580c"/>
      <line x1="395" y1="122" x2="387" y2="34" stroke="#16a34a" stroke-width="2"/>
      <polygon points="387,34 384,44 392,43" fill="#16a34a"/>
      <line x1="395" y1="122" x2="404" y2="148" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="3,2"/>
      <line x1="404" y1="148" x2="414" y2="34" stroke="#9333ea" stroke-width="2"/>
      <polygon points="414,34 409,43 417,44" fill="#9333ea"/>
      <circle cx="404" cy="148" r="3.5" fill="#9333ea"/>
      <rect x="424" y="98" width="140" height="44" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="1.4"/>
      <text x="494" y="116" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#6b21a8">Stokes' Shift at Plate</text>
      <text x="494" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#581c87">Δ = 2t − λ/2 (Air: μ = 1)</text>
    </svg>
  </step>
  <step label="Air Rings" summary="Measure ring pair in air: (D12² − D2²)air = 24 × 10⁻⁶ m² across p = 10 dark rings">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">2. Concentric Newton's Rings in Air (λ = 600 nm)</text>
      <circle cx="170" cy="110" r="74" fill="#fef08a" fill-opacity="0.35" stroke="#0f172a" stroke-width="3.2"/>
      <circle cx="170" cy="110" r="58" fill="none" stroke="#334155" stroke-width="2.2"/>
      <circle cx="170" cy="110" r="42" fill="none" stroke="#334155" stroke-width="2"/>
      <circle cx="170" cy="110" r="28" fill="none" stroke="#2563eb" stroke-width="2.8"/>
      <circle cx="170" cy="110" r="14" fill="none" stroke="#475569" stroke-width="1.8"/>
      <circle cx="170" cy="110" r="6" fill="#0f172a"/>
      <line x1="96" y1="110" x2="244" y2="110" stroke="#dc2626" stroke-width="1.6" stroke-dasharray="4,2"/>
      <line x1="142" y1="132" x2="198" y2="132" stroke="#2563eb" stroke-width="1.8"/>
      <text x="170" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#1d4ed8">D<tspan dy="2" font-size="7">2</tspan></text>
      <text x="252" y="114" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">D<tspan dy="2" font-size="7">12</tspan></text>
      <rect x="300" y="48" width="255" height="122" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="427" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">Air Film Measurement</text>
      <text x="427" y="95" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Ring order gap: p = 12 − 2 = 10</text>
      <text x="427" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1d4ed8">(D<tspan dy="2" font-size="7.5">12</tspan><tspan dy="-2">² − D</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">²)</tspan><tspan dy="2" font-size="7.5">air</tspan><tspan dy="-2"> = 24 × 10⁻⁶ m²</tspan></text>
      <text x="427" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#334155">Central spot is dark (2t = 0, Δ = −λ/2)</text>
    </svg>
  </step>
  <step label="Liquid Film" summary="Liquid (μ) compresses wavelength to λ/μ, shrinking ring diameters → μ = 24 / 18 = 1.33">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#0f766e">3. Liquid Introduced in Wedge: Rings Contract by √μ</text>
      <circle cx="170" cy="110" r="74" fill="none" stroke="#94a3b8" stroke-width="1.6" stroke-dasharray="4,3"/>
      <circle cx="170" cy="110" r="64" fill="#ccfbf1" fill-opacity="0.5" stroke="#0f766e" stroke-width="3.2"/>
      <circle cx="170" cy="110" r="46" fill="none" stroke="#0d9488" stroke-width="2"/>
      <circle cx="170" cy="110" r="24" fill="none" stroke="#0f766e" stroke-width="2.6"/>
      <circle cx="170" cy="110" r="5" fill="#0f172a"/>
      <line x1="98" y1="110" x2="106" y2="110" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="106,110 100,107 100,113" fill="#dc2626"/>
      <line x1="242" y1="110" x2="234" y2="110" stroke="#dc2626" stroke-width="2.2"/>
      <polygon points="234,110 240,107 240,113" fill="#dc2626"/>
      <text x="170" y="192" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#0f766e">Dashed = Air D<tspan dy="2" font-size="7">12</tspan><tspan dy="-2"> | Solid = Shrunk Liquid D</tspan><tspan dy="2" font-size="7">12</tspan></text>
      <rect x="300" y="48" width="255" height="122" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="427" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Refractive Index Calculation</text>
      <text x="427" y="94" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#0f172a">(D<tspan dy="2" font-size="7.5">12</tspan><tspan dy="-2">² − D</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">²)</tspan><tspan dy="2" font-size="7.5">liq</tspan><tspan dy="-2"> = 18 × 10⁻⁶ m²</tspan></text>
      <text x="427" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">μ = (24 × 10⁻⁶) / (18 × 10⁻⁶)</text>
      <text x="427" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#14532d">μ = 4/3 ≈ 1.33</text>
    </svg>
  </step>
  <step label="Lens Radius R" summary="Solve R = (D12² − D2²)air / (4 p λ) = 24×10⁻⁶ / (4 × 10 × 600×10⁻⁹) = 1.0 m">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#581c87">4. Lens Curvature Geometry: rₙ² ≈ 2Rt → R = 1.0 m</text>
      <circle cx="155" cy="96" r="56" fill="#eff6ff" fill-opacity="0.45" stroke="#2563eb" stroke-width="2" stroke-dasharray="5,3"/>
      <path d="M 103 116 A 56 56 0 0 0 207 116" fill="none" stroke="#1d4ed8" stroke-width="3"/>
      <line x1="65" y1="152" x2="245" y2="152" stroke="#475569" stroke-width="2.5"/>
      <line x1="155" y1="96" x2="155" y2="152" stroke="#0f172a" stroke-width="1.6"/>
      <line x1="155" y1="96" x2="207" y2="116" stroke="#dc2626" stroke-width="1.8"/>
      <line x1="155" y1="116" x2="207" y2="116" stroke="#16a34a" stroke-width="2"/>
      <text x="184" y="100" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#dc2626">R</text>
      <text x="181" y="130" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">rₙ</text>
      <text x="148" y="138" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">t</text>
      <rect x="280" y="48" width="275" height="122" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.6"/>
      <text x="417" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#581c87">Radius of Curvature R</text>
      <text x="417" y="96" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#0f172a">R = (D<tspan dy="2" font-size="7.5">12</tspan><tspan dy="-2">² − D</tspan><tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">²)</tspan><tspan dy="2" font-size="7.5">air</tspan><tspan dy="-2"> / (4 · p · λ)</tspan></text>
      <text x="417" y="120" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#6b21a8">= (24 × 10⁻⁶) / (4 × 10 × 600 × 10⁻⁹)</text>
      <text x="417" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#581c87">R = 1.0 m</text>
    </svg>
  </step>
</step-diagrams>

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