### 1. Attenuation & Skin Depth Derivation in Conductors

In a conducting medium with conductivity $\sigma$, permittivity $\varepsilon$, and permeability $\mu$, conduction current $\vec{J} = \sigma\vec{E}$. The wave equation becomes:
$$\nabla^2\vec{E} = \mu\sigma \frac{\partial\vec{E}}{\partial t} + \mu\varepsilon \frac{\partial^2\vec{E}}{\partial t^2}$$
For a harmonic plane wave $E(z,t) = E_0 e^{i(\omega t - \gamma z)}$ (where $i = \sqrt{-1}$), the complex propagation constant is $\gamma = \alpha + i\beta$, where $\alpha$ is the spatial attenuation constant and $\beta$ is the phase constant. For a **good conductor** ($\sigma \gg \omega\varepsilon$):
$$\gamma = \sqrt{-i\omega\mu\sigma} = \sqrt{\omega\mu\sigma} \, e^{-i\pi/4} = \sqrt{\frac{\omega\mu\sigma}{2}} - i\sqrt{\frac{\omega\mu\sigma}{2}}$$
Hence, $\alpha$ is:
$$\alpha = \sqrt{\frac{\omega\mu\sigma}{2}} = \sqrt{\pi f \mu \sigma}$$
The electric field attenuates exponentially: $E(z) = E_0 e^{-\alpha z} = E_0 e^{-z/\delta}$.

> 🟢 **Rigorous Definition: Skin Depth ($\delta$)**
> Skin depth is the penetration depth into a conducting material at which the electromagnetic wave amplitude drops to **$1/e \approx 36.8\%$** of its surface value:
> $$\delta = \frac{1}{\alpha} = \sqrt{\frac{2}{\omega \mu \sigma}} = \frac{1}{\sqrt{\pi f \mu \sigma}}$$
> *Engineering Impact:* At radio frequencies (RF), current is confined strictly to a thin microscopic skin, requiring silver-plated conductors and explaining underwater RF blackout.

---

### 2. Poynting Vector & Work-Energy Theorem

From Maxwell's curl equations, taking the scalar product with magnetic field strength $\vec{H}$:
$$-\nabla \cdot (\vec{E} \times \vec{H}) = \frac{\partial}{\partial t}\left[ \frac{1}{2}\varepsilon E^2 + \frac{1}{2}\mu H^2 \right] + \vec{J} \cdot \vec{E}$$
Integrating over closed volume $V$ bounded by surface $S$ (where $u_{\text{EM}} = \frac{1}{2}\varepsilon E^2 + \frac{1}{2}\mu H^2$ is the total electromagnetic energy density):
$$-\oint_S (\vec{E} \times \vec{H}) \cdot d\vec{A} = \frac{\partial}{\partial t} \int_V u_{\text{EM}} dV + \int_V (\vec{J} \cdot \vec{E}) dV$$
- **Poynting Vector:** $\vec{S} = \vec{E} \times \vec{H}$ represents instantaneous power flow per unit area ($\text{W/m}^2$).
- **Physical Law:** Net rate of electromagnetic energy flowing inwards across surface $S$ equals time rate of increase of stored field energy plus Ohmic Joule dissipation rate.

---

<example level="easy" title="Easy: Skin Depth of Copper at 100 MHz">
**Question:**
Calculate the skin depth $\delta$ of copper ($\sigma = 5.8 \times 10^7\text{ S/m}$, $\mu = \mu_0 = 4\pi \times 10^{-7}\text{ H/m}$) for an electromagnetic wave at frequency $f = 100\text{ MHz}$.

**Step-by-Step Solution:**
1. The skin depth in a good conductor is:
   $$\delta = \frac{1}{\sqrt{\pi f \mu \sigma}}$$
2. Substitute $f = 10^8\text{ Hz}$, $\mu = 4\pi \times 10^{-7}\text{ H/m}$, and $\sigma = 5.8 \times 10^7\text{ S/m}$:
   $$\pi f \mu \sigma = \pi (10^8)(4\pi \times 10^{-7})(5.8 \times 10^7) = 4\pi^2 \times 5.8 \times 10^8 \approx 2.290 \times 10^{10}\text{ m}^{-2}$$
3. Take the reciprocal square root:
   $$\delta = \frac{1}{\sqrt{2.290 \times 10^{10}}} \approx \frac{1}{1.513 \times 10^5} \approx 6.61 \times 10^{-6}\text{ m} = 6.61\text{ }\mu\text{m}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\delta \approx 6.61\text{ }\mu\text{m}$
</div>
</example>

<example level="medium" title="Medium: Time-Averaged Poynting Vector in Free Space">
**Question:**
A plane electromagnetic wave traveling in free space has an electric field amplitude $E_0 = 60\text{ V/m}$. Calculate the time-averaged power density (magnitude of the average Poynting vector) $\langle S \rangle$. (Use $Z_0 = 377\ \Omega$.)

**Step-by-Step Solution:**
1. For a sinusoidal plane wave, the time-averaged Poynting vector magnitude is:
   $$\langle S \rangle = \frac{1}{2} E_0 H_0 = \frac{E_0^2}{2 Z_0}$$
2. Substitute $E_0 = 60\text{ V/m}$ and $Z_0 = 377\ \Omega$:
   $$\langle S \rangle = \frac{60^2}{2 \times 377} = \frac{3600}{754} \approx 4.77\text{ W/m}^2$$

<div class="example-answer-box">
🎯 **Verified Result:** $\langle S \rangle \approx 4.77\text{ W/m}^2$
</div>
</example>

<example level="hard" title="Hard: Poynting Theorem Verification in a Current-Carrying Wire">
**Question:**
A cylindrical copper wire of radius $r = 1.0\text{ mm}$, length $L = 10\text{ m}$, and resistance $R = 0.055\ \Omega$ carries a steady Direct Current (DC) $I = 5.0\text{ A}$. Using the Poynting vector $\vec{S} = \vec{E} \times \vec{H}$ at the cylindrical surface of the wire, show that the total inward electromagnetic power flux equals the Joule heating rate $I^2 R$, and compute its numerical value.

**Step-by-Step Solution:**
1. The axial electric field inside and at the surface of the wire (with voltage drop $V = IR$) is:
   $$E = \frac{V}{L} = \frac{IR}{L}$$
2. By Ampere's law, the azimuthal magnetic field strength at the wire's surface ($r = 1.0\text{ mm}$) is:
   $$H = \frac{I}{2\pi r}$$
3. Since $\vec{E}$ is axial and $\vec{H}$ is azimuthal, $\vec{S} = \vec{E} \times \vec{H}$ points **radially inward** into the wire with magnitude:
   $$S = E H = \left(\frac{IR}{L}\right)\left(\frac{I}{2\pi r}\right)$$
4. Integrate over the lateral surface area $A = 2\pi r L$ to find the total inward power $P_{\text{in}}$:
   $$P_{\text{in}} = S \cdot A = \left(\frac{IR}{L}\right)\left(\frac{I}{2\pi r}\right)(2\pi r L) = I^2 R$$
5. Substitute $I = 5.0\text{ A}$ and $R = 0.055\ \Omega$:
   $$P_{\text{in}} = (5.0)^2 (0.055) = 25 \times 0.055 = 1.375\text{ W}$$

<div class="example-answer-box">
🎯 **Verified Result:** $P_{\text{in}} = I^2 R = 1.375\text{ W}$
</div>
</example>