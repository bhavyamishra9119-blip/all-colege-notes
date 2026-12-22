### 1. de Broglie Hypothesis & Matter Waves

Louis de Broglie postulated that moving matter possesses an associated dual wave character with de Broglie wavelength $\lambda$:
$$\lambda = \frac{h}{p} = \frac{h}{mv} = \frac{h}{\sqrt{2mE_k}}$$
where $h$ is Planck's constant, $p$ is the particle's linear momentum, $m$ is its mass, $v$ is its speed, and $E_k$ is its kinetic energy. For an electron (of elementary charge $e$) accelerated through an electric potential difference $V$ volts:
$$\lambda = \frac{h}{\sqrt{2meV}} = \frac{1.227}{\sqrt{V}}\text{ nm} = \frac{12.27}{\sqrt{V}}\text{ \AA}$$
For $V = 100\text{ V}$, $\lambda = 1.227\text{ \AA}$, matching crystal lattice spacings (Davisson-Germer electron diffraction proof).

---

### 2. Phase Velocity vs. Group Velocity

- **Phase Velocity ($v_p$):** Velocity of individual monochromatic wave crest: $v_p = \omega / k$ (where $\omega$ is angular frequency and $k$ is wavenumber).
- **Group Velocity ($v_g$):** Velocity of composite wave packet envelope carrying energy: $v_g = d\omega / dk$.
- **Interrelation:**
  $$v_g = v_p - \lambda \frac{dv_p}{d\lambda} \qquad v_p \cdot v_g = c^2 \quad \text{(Relativistic, where } c \text{ is the speed of light in vacuum)}$$
- **Fundamental Identity:** The group velocity of a de Broglie matter wave packet is identically equal to classical particle velocity:
  $$v_g = v_{\text{particle}}$$

---

### 3. Heisenberg Uncertainty Principle & Nuclear Electron Proof

$$\Delta x \cdot \Delta p_x \ge \frac{\hbar}{2} \qquad \Delta E \cdot \Delta t \ge \frac{\hbar}{2}$$
where $\Delta x$ and $\Delta p_x$ are the uncertainties in position and $x$-momentum, $\Delta E$ and $\Delta t$ are the uncertainties in energy and time interval, and $\hbar = h / (2\pi)$ is the reduced Planck's constant.

> 🟢 **Proof: Non-Existence of Free Electrons Inside the Atomic Nucleus**
> Typical nuclear diameter is $2R \approx 10^{-14}\text{ m}$ (nuclear radius $R$). If an electron resides inside the nucleus, its position uncertainty is at most $\Delta x \approx 10^{-14}\text{ m}$.
> By Heisenberg's principle:
> $$\Delta p \ge \frac{\hbar}{2\Delta x} = \frac{1.054 \times 10^{-34}}{2 \times 10^{-14}} \approx 5.27 \times 10^{-21}\text{ kg}\cdot\text{m/s}$$
> Relativistic energy $E \approx pc$:
> $$E \approx (5.27 \times 10^{-21})(3 \times 10^8) \approx 1.58 \times 10^{-12}\text{ J} \approx 9.87\text{ to }20\text{ MeV}$$
> (where $\text{MeV}$ denotes megaelectron-volts). Experimental $\beta$-decay reveals emitted electrons possess energies of only $2\text{ to }3\text{ MeV}$. Hence, **electrons cannot exist as static constituents of the nucleus**.

---

<example level="easy" title="Easy: de Broglie Wavelength of an Accelerated Electron">
**Question:**
An electron is accelerated from rest through a potential difference of $V = 400\text{ V}$. Calculate its de Broglie wavelength in nanometers ($\text{nm}$) and Angstroms ($\text{\AA}$).

**Step-by-Step Solution:**
1. For a non-relativistic electron accelerated through $V$ volts:
   $$\lambda = \frac{1.227}{\sqrt{V}}\text{ nm}$$
2. Substitute $V = 400\text{ V}$:
   $$\lambda = \frac{1.227}{\sqrt{400}} = \frac{1.227}{20} = 0.06135\text{ nm} = 0.6135\text{ \AA}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\lambda = 0.06135\text{ nm}$ ($0.6135\text{ \AA}$)
</div>
</example>

<example level="medium" title="Medium: Relativistic Phase Velocity and Group Velocity">
**Question:**
A relativistic particle's de Broglie matter wave has a phase velocity $v_p = 1.25c$. Calculate its group velocity $v_g$ and determine the classical speed $v$ of the particle.

**Step-by-Step Solution:**
1. Use the relativistic dispersion identity $v_p \cdot v_g = c^2$:
   $$v_g = \frac{c^2}{v_p} = \frac{c^2}{1.25c} = 0.8c$$
2. Substitute $c = 3.0 \times 10^8\text{ m/s}$:
   $$v_g = 0.8 \times 3.0 \times 10^8 = 2.4 \times 10^8\text{ m/s}$$
3. Since the group velocity of a matter-wave packet equals the particle velocity ($v = v_g$):
   $$v = 0.8c = 2.4 \times 10^8\text{ m/s}$$

<div class="example-answer-box">
🎯 **Verified Result:** $v_g = v = 0.8c = 2.4 \times 10^8\text{ m/s}$
</div>
</example>

<example level="hard" title="Hard: Minimum Velocity Uncertainty from Heisenberg's Principle">
**Question:**
An electron's position is measured to within an uncertainty of $\Delta x = 0.5\text{ \AA}$ ($5.0 \times 10^{-11}\text{ m}$). Using Heisenberg's uncertainty principle, find the minimum uncertainty in its momentum $\Delta p_x$ and the corresponding minimum uncertainty in its velocity $\Delta v_x$. ($\hbar = 1.054 \times 10^{-34}\text{ J}\cdot\text{s}$, electron mass $m_e = 9.11 \times 10^{-31}\text{ kg}$.)

**Step-by-Step Solution:**
1. From Heisenberg's uncertainty relation $\Delta x \cdot \Delta p_x \ge \frac{\hbar}{2}$:
   $$\Delta p_{x,\min} = \frac{\hbar}{2\Delta x} = \frac{1.054 \times 10^{-34}}{2 \times 5.0 \times 10^{-11}} = \frac{1.054 \times 10^{-34}}{1.0 \times 10^{-10}} = 1.054 \times 10^{-24}\text{ kg}\cdot\text{m/s}$$
2. Compute the corresponding minimum velocity uncertainty:
   $$\Delta v_{x,\min} = \frac{\Delta p_{x,\min}}{m_e} = \frac{1.054 \times 10^{-24}}{9.11 \times 10^{-31}} \approx 1.157 \times 10^6\text{ m/s}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\Delta p_{x,\min} = 1.054 \times 10^{-24}\text{ kg}\cdot\text{m/s}$ and $\Delta v_{x,\min} \approx 1.157 \times 10^6\text{ m/s}$
</div>
</example>