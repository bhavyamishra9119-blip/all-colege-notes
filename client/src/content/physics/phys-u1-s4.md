### 1. Fundamental Characteristics of Laser Light

LASER stands for **Light Amplification by Stimulated Emission of Radiation**.
1. **Extreme Monochromaticity:** Spectral linewidth $\Delta\lambda \approx 10^{-6}\text{ \AA}$ (where $\text{\AA}$ denotes Angstroms, $1\text{ \AA} = 10^{-10}\text{ m}$).
2. **Directionality & Low Divergence:** Beam divergence angle $\theta < 1\text{ mrad}$ (milliradians).
3. **High Coherence:** Exceptional temporal coherence length (kilometers) and spatial wavefront coherence.
4. **Enormous Intensity:** Focused laser beams exceed solar core flux density ($>10^{12}\text{ W/cm}^2$).

---

### 2. Einstein's A and B Coefficients Derivation

Consider a lower atomic energy level $E_1$ (with atomic population density $N_1$) and an upper energy level $E_2$ (with population density $N_2$) in thermal equilibrium with radiation of frequency $\nu$ and spectral energy density $u(\nu)$ at absolute temperature $T$:
1. **Absorption** (transition rate $R_{12}$, Einstein absorption coefficient $B_{12}$): $R_{12} = B_{12} N_1 u(\nu)$
2. **Spontaneous Emission** (transition rate $R_{21,\text{sp}}$, Einstein spontaneous emission coefficient $A_{21}$): $R_{21,\text{sp}} = A_{21} N_2$
3. **Stimulated Emission** (transition rate $R_{21,\text{st}}$, Einstein stimulated emission coefficient $B_{21}$): $R_{21,\text{st}} = B_{21} N_2 u(\nu)$

At thermodynamic equilibrium: Rate of Upward Transitions = Rate of Downward Transitions:
$$B_{12} N_1 u(\nu) = A_{21} N_2 + B_{21} N_2 u(\nu) \implies u(\nu) = \frac{A_{21}}{B_{12}\frac{N_1}{N_2} - B_{21}}$$
From Maxwell-Boltzmann statistics (where $k_B$ is Boltzmann's constant and $h$ is Planck's constant): $N_1/N_2 = e^{(E_2 - E_1)/k_B T} = e^{h\nu/k_B T}$:
$$u(\nu) = \frac{A_{21}}{B_{21}} \left[ \frac{1}{\frac{B_{12}}{B_{21}} e^{h\nu/k_B T} - 1} \right]$$
Comparing directly with **Planck's Law of Blackbody Radiation**:
$$u(\nu) = \frac{8\pi h \nu^3}{c^3} \left[ \frac{1}{e^{h\nu/k_B T} - 1} \right]$$
We arrive at two fundamental Einstein identities:
$$B_{12} = B_{21} \qquad \frac{A_{21}}{B_{21}} = \frac{8\pi h \nu^3}{c^3} \propto \nu^3$$
*Physical Implication:* The probability of spontaneous emission increases dramatically with frequency $\nu^3$, explaining why gamma-ray and X-ray lasers require astronomical pumping powers compared to microwave MASERs (Microwave Amplification by Stimulated Emission of Radiation).

---

### 3. Population Inversion & Metastable States
Under thermal equilibrium, $N_1 > N_2$. For net optical gain, one must enforce **Population Inversion ($N_2 > N_1$)**. This is achieved by pumping atoms into a **Metastable State** having an unusually long lifetime ($\sim 10^{-3}\text{ s}$ compared to normal $10^{-8}\text{ s}$).

---

### 4. Four-Level Helium-Neon (He-Ne) Gas Laser
- **Active Medium:** Gas mixture of Helium and Neon in a 10:1 ratio at low pressure ($\sim 1\text{ torr}$).
- **Pumping Mechanism:** High-voltage Direct Current (DC) electrical discharge. Fast electrons excite He atoms from ground state $1^1S_0$ to metastable levels $2^1S_0$ ($20.61\text{ eV}$, where $\text{eV}$ denotes electron-volts) and $2^3S_1$ ($19.82\text{ eV}$).
- **Resonant Energy Transfer:** Excited He atoms collide inelastically with ground state Neon atoms, transferring energy with minimal energy mismatch ($\Delta E \approx 0.05\text{ eV}$) to excite Neon into $3s$ ($20.66\text{ eV}$) and $2s$ ($19.78\text{ eV}$) states.
- **Laser Emission:** Stimulated radiative transition occurs from Neon $3s \to 2p$, emitting a continuous, highly coherent red laser beam at:
  $$\lambda = 632.8\text{ nm}$$
- **Depopulation:** Fast spontaneous decay occurs from $2p \to 1s$, followed by non-radiative de-excitation to the ground state via physical collisions with the capillary tube walls.

---

<example level="easy" title="Easy: Photon Energy of a He-Ne Laser Transition">
**Question:**
A Helium-Neon (He-Ne) laser emits continuous red light at wavelength $\lambda = 632.8\text{ nm}$ from the $3s \to 2p$ transition in Neon. Calculate the energy difference $\Delta E$ between these two levels in electron-volts ($\text{eV}$). (Use $h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}$, $c = 3.0 \times 10^8\text{ m/s}$, and $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$.)

**Step-by-Step Solution:**
1. The photon energy in Joules is:
   $$\Delta E = \frac{hc}{\lambda} = \frac{6.626 \times 10^{-34} \times 3.0 \times 10^8}{632.8 \times 10^{-9}} = \frac{1.9878 \times 10^{-25}}{6.328 \times 10^{-7}} \approx 3.1413 \times 10^{-19}\text{ J}$$
2. Convert to electron-volts:
   $$\Delta E = \frac{3.1413 \times 10^{-19}}{1.6 \times 10^{-19}} \approx 1.96\text{ eV}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\Delta E \approx 1.96\text{ eV}$
</div>
</example>

<example level="medium" title="Medium: Ratio of Spontaneous to Stimulated Emission Rates">
**Question:**
For an atomic transition emitting visible radiation at $\lambda = 600\text{ nm}$ in thermal equilibrium at room temperature $T = 300\text{ K}$, calculate the ratio of the spontaneous emission rate to the stimulated emission rate. (Use $k_B = 1.38 \times 10^{-23}\text{ J/K}$.)

**Step-by-Step Solution:**
1. From Einstein's relations and Planck's radiation law, the ratio of spontaneous to stimulated emission rates is:
   $$\frac{R_{21,\text{sp}}}{R_{21,\text{st}}} = \frac{A_{21}}{B_{21} u(\nu)} = e^{h\nu / k_B T} - 1$$
2. Compute the dimensionless exponent $\frac{h\nu}{k_B T} = \frac{hc}{\lambda k_B T}$:
   $$\frac{hc}{\lambda k_B T} = \frac{6.626 \times 10^{-34} \times 3.0 \times 10^8}{600 \times 10^{-9} \times 1.38 \times 10^{-23} \times 300} = \frac{1.9878 \times 10^{-25}}{2.484 \times 10^{-27}} \approx 80.024$$
3. Evaluate the exponential:
   $$\frac{R_{21,\text{sp}}}{R_{21,\text{st}}} = e^{80.024} - 1 \approx 5.68 \times 10^{34}$$
   This confirms why optical lasers require non-equilibrium population inversion rather than thermal excitation.

<div class="example-answer-box">
🎯 **Verified Result:** $R_{21,\text{sp}} / R_{21,\text{st}} \approx 5.68 \times 10^{34}$
</div>
</example>

<example level="hard" title="Hard: Thermal Population Ratio and Crossover Temperature">
**Question:**
Consider the $632.8\text{ nm}$ transition in Neon ($\Delta E = 3.1413 \times 10^{-19}\text{ J}$):
(a) Calculate the thermal equilibrium population ratio $N_2 / N_1$ at $T = 300\text{ K}$.
(b) Determine the temperature $T^*$ at which the rate of spontaneous emission equals the rate of stimulated emission.

**Step-by-Step Solution:**
1. **(a) Population ratio at $T = 300\text{ K}$:**
   $$\frac{\Delta E}{k_B T} = \frac{3.1413 \times 10^{-19}}{1.38 \times 10^{-23} \times 300} = \frac{3.1413 \times 10^{-19}}{4.14 \times 10^{-21}} \approx 75.88$$
   By Maxwell-Boltzmann statistics:
   $$\frac{N_2}{N_1} = e^{-\Delta E / k_B T} = e^{-75.88} \approx 1.11 \times 10^{-33}$$
2. **(b) Crossover temperature $T^*$ where $R_{21,\text{sp}} = R_{21,\text{st}}$:**
   $$e^{\Delta E / k_B T^*} - 1 = 1 \implies e^{\Delta E / k_B T^*} = 2 \implies \frac{\Delta E}{k_B T^*} = \ln 2 \approx 0.6931$$
   $$T^* = \frac{\Delta E}{k_B \ln 2} = \frac{3.1413 \times 10^{-19}}{1.38 \times 10^{-23} \times 0.6931} \approx 3.28 \times 10^4\text{ K}$$

<div class="example-answer-box">
🎯 **Verified Result:** $N_2 / N_1 \approx 1.11 \times 10^{-33}$ and $T^* \approx 3.28 \times 10^4\text{ K}$
</div>
</example>