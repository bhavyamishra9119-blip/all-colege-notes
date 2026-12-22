### 1. Derivation of Free-Space Wave Equation

In source-free vacuum ($\rho = 0, \vec{J} = 0$):
1. $\nabla \cdot \vec{E} = 0$
2. $\nabla \cdot \vec{B} = 0$
3. $\nabla \times \vec{E} = -\frac{\partial\vec{B}}{\partial t}$
4. $\nabla \times \vec{B} = \mu_0\varepsilon_0 \frac{\partial\vec{E}}{\partial t}$

Taking curl of Faraday's Law (3):
$$\nabla \times (\nabla \times \vec{E}) = -\frac{\partial}{\partial t}(\nabla \times \vec{B})$$
Applying vector identity $\nabla \times (\nabla \times \vec{E}) = \nabla(\nabla \cdot \vec{E}) - \nabla^2 \vec{E}$, and substituting (1) and (4):
$$0 - \nabla^2 \vec{E} = -\frac{\partial}{\partial t}\left( \mu_0\varepsilon_0 \frac{\partial\vec{E}}{\partial t} \right) \implies \nabla^2 \vec{E} = \mu_0\varepsilon_0 \frac{\partial^2\vec{E}}{\partial t^2}$$
Similarly for magnetic field: $\nabla^2 \vec{B} = \mu_0\varepsilon_0 \frac{\partial^2\vec{B}}{\partial t^2}$.

Comparing with the 3D classical wave equation $\nabla^2 \psi = \frac{1}{v^2} \frac{\partial^2\psi}{\partial t^2}$ (for a general scalar wave function $\psi$ traveling at wave speed $v$) establishes that electromagnetic radiation travels in vacuum with speed $c$:
$$c = \frac{1}{\sqrt{\mu_0 \varepsilon_0}} = \frac{1}{\sqrt{(4\pi \times 10^{-7})(8.854 \times 10^{-12})}} \approx 2.998 \times 10^8\text{ m/s}$$

---

### 2. Transverse Nature & Intrinsic Impedance
- Wavevector $\vec{k}$ is perpendicular to both fields: $\vec{k} \cdot \vec{E} = 0$ and $\vec{k} \cdot \vec{B} = 0$.
- Amplitude ratio: $E_0 / B_0 = c$ (where $B_0$ is the magnetic flux density amplitude).
- **Characteristic Free-Space Impedance ($Z_0$):** Defining $H_0$ as the magnetic field strength amplitude:
  $$Z_0 = \frac{E_0}{H_0} = \sqrt{\frac{\mu_0}{\varepsilon_0}} = \sqrt{\frac{4\pi \times 10^{-7}}{8.854 \times 10^{-12}}} \approx 376.73\ \Omega \approx 377\ \Omega$$

---

<example level="easy" title="Easy: Magnetic Field Amplitude from Electric Field Amplitude">
**Question:**
A plane electromagnetic wave propagates in free space with an electric field amplitude $E_0 = 120\text{ V/m}$. Calculate the magnetic flux density amplitude $B_0$ and magnetic field strength amplitude $H_0$. (Use $c = 3.0 \times 10^8\text{ m/s}$ and $Z_0 = 377\ \Omega$.)

**Step-by-Step Solution:**
1. Using $E_0 / B_0 = c$:
   $$B_0 = \frac{E_0}{c} = \frac{120}{3.0 \times 10^8} = 4.0 \times 10^{-7}\text{ T} = 0.4\text{ }\mu\text{T}$$
2. Using the free-space impedance $Z_0 = E_0 / H_0$:
   $$H_0 = \frac{E_0}{Z_0} = \frac{120}{377} \approx 0.318\text{ A/m}$$

<div class="example-answer-box">
🎯 **Verified Result:** $B_0 = 0.4\text{ }\mu\text{T}$ and $H_0 \approx 0.318\text{ A/m}$
</div>
</example>

<example level="medium" title="Medium: Wavevector and Magnetic Field Expression">
**Question:**
A plane electromagnetic wave in free space has electric field $\vec{E}(z,t) = 60 \cos(2\pi \times 10^8 t - kz)\hat{i}\text{ V/m}$. Determine:
(a) the wavenumber $k$ and wavelength $\lambda$, and
(b) the vector expression for $\vec{B}(z,t)$.

**Step-by-Step Solution:**
1. **(a) Wavenumber and wavelength:**
   Here $\omega = 2\pi \times 10^8\text{ rad/s}$, so $f = 10^8\text{ Hz}$:
   $$\lambda = \frac{c}{f} = \frac{3.0 \times 10^8}{10^8} = 3.0\text{ m}$$
   $$k = \frac{\omega}{c} = \frac{2\pi \times 10^8}{3.0 \times 10^8} = \frac{2\pi}{3}\text{ rad/m} \approx 2.094\text{ rad/m}$$
2. **(b) Magnetic field $\vec{B}(z,t)$:**
   The wave propagates in the $+\hat{k}$ ($+z$) direction and $\vec{E}$ is along $+\hat{i}$. Since the unit vectors obey $\hat{E} \times \hat{B} = \hat{k}$, $\vec{B}$ must point along $+\hat{j}$.
   $$B_0 = \frac{E_0}{c} = \frac{60}{3.0 \times 10^8} = 2.0 \times 10^{-7}\text{ T}$$
   $$\vec{B}(z,t) = 2.0 \times 10^{-7} \cos\left(2\pi \times 10^8 t - \frac{2\pi}{3}z\right)\hat{j}\text{ T}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\lambda = 3.0\text{ m}$, $k = 2\pi/3\text{ rad/m}$, and $\vec{B}(z,t) = 2.0 \times 10^{-7} \cos(2\pi \times 10^8 t - \frac{2\pi}{3}z)\hat{j}\text{ T}$
</div>
</example>

<example level="hard" title="Hard: EM Wave Propagation in a Lossless Dielectric">
**Question:**
A plane electromagnetic wave with $E_0 = 150\text{ V/m}$ propagates through a non-magnetic ($\mu = \mu_0$) lossless dielectric medium of relative permittivity $\varepsilon_r = 2.25$. Calculate:
(a) the wave speed $v$ in the medium,
(b) the intrinsic impedance $Z$ of the medium, and
(c) the magnetic flux density amplitude $B_0$ in the medium.

**Step-by-Step Solution:**
1. **(a) Wave speed $v$:**
   $$v = \frac{1}{\sqrt{\mu_0 \varepsilon_r \varepsilon_0}} = \frac{c}{\sqrt{\varepsilon_r}} = \frac{3.0 \times 10^8}{\sqrt{2.25}} = \frac{3.0 \times 10^8}{1.5} = 2.0 \times 10^8\text{ m/s}$$
2. **(b) Intrinsic impedance $Z$:**
   $$Z = \sqrt{\frac{\mu_0}{\varepsilon_r \varepsilon_0}} = \frac{Z_0}{\sqrt{\varepsilon_r}} = \frac{376.73}{1.5} \approx 251.15\ \Omega$$
3. **(c) Magnetic flux density amplitude $B_0$:**
   $$B_0 = \frac{E_0}{v} = \frac{150}{2.0 \times 10^8} = 7.5 \times 10^{-7}\text{ T} = 0.75\text{ }\mu\text{T}$$

<div class="example-answer-box">
🎯 **Verified Result:** $v = 2.0 \times 10^8\text{ m/s}$, $Z \approx 251.15\ \Omega$, and $B_0 = 0.75\text{ }\mu\text{T}$
</div>
</example>