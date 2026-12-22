### 1. Classical Theory (Drude-Lorentz) & Its Severe Failures

- **Electrical Conductivity:** $\sigma = \frac{n e^2 \tau}{m}$ (where $\sigma$ is electrical conductivity, $n$ is free-electron number density, $e$ is elementary charge, $\tau$ is mean free relaxation time between collisions, and $m$ is electron mass).
- **Wiedemann-Franz Law:** $\frac{K}{\sigma T} = \frac{3}{2}\left(\frac{k_B}{e}\right)^2 = L$ (where $K$ is thermal conductivity and $L$ is the Lorenz number).
- **Classical Failures:**
  1. *Specific Heat Catastrophe:* Predicts electronic specific heat $C_{v,\text{el}} = \frac{3}{2}R$ (where $R$ is the universal gas constant). Observed value is $\sim 0.01 R$ at room temperature (overestimated by a factor of 100!).
  2. *Paramagnetism:* Predicts Curie temperature dependence for magnetic susceptibility $\chi \propto 1/T$, but metal electron paramagnetism is experimentally independent of temperature.

---

### 2. Quantum Free Electron Theory (Sommerfeld) & Fermi-Dirac Distribution

Sommerfeld treated electrons as quantum particles obeying the **Pauli Exclusion Principle** and **Fermi-Dirac Statistics**, giving the occupation probability $f(E)$ of a state with electron energy $E$ relative to the Fermi energy $E_F$:
$$f(E) = \frac{1}{e^{(E - E_F)/k_B T} + 1}$$
- **At $T = 0\text{ K}$:**
  - For $E < E_F$: $f(E) = 1$ (all quantum states filled).
  - For $E > E_F$: $f(E) = 0$ (all quantum states vacant).
- **At $T > 0\text{ K}$:** Thermal energy smears occupancy within $\sim k_B T$ of $E_F$. At $E = E_F$:
  $$f(E_F) = \frac{1}{1 + 1} = 0.5 \quad (50\% \text{ probability})$$

---

### 3. Derivation of Fermi Energy $E_F$ at 0 K

The 3D density of quantum states $g(E)$ (number of states per unit energy, with reduced Planck's constant $\hbar = h/(2\pi)$ and electron spin degeneracy 2) is:
$$g(E) dE = \frac{V}{2\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} E^{1/2} dE$$
Integrating up to the zero-temperature Fermi energy $E_F(0)$ for total electron count $N$:
$$N = \int_0^{E_F(0)} g(E) dE = \frac{V}{3\pi^2} \left(\frac{2m}{\hbar^2}\right)^{3/2} [E_F(0)]^{3/2}$$
Solving for $E_F(0)$ in terms of electron density $n = N/V$:
$$E_F(0) = \frac{\hbar^2}{2m} (3\pi^2 n)^{2/3}$$

---

### 4. Thermionic Emission: Richardson-Dushman Equation
Thermal ejection of electrons (thermionic emission current density $J$) when thermal kinetic energy exceeds the work function barrier $\phi$:
$$J = A T^2 e^{-\phi / (k_B T)}$$
- Universal Richardson constant: $A = \frac{4\pi m e k_B^2}{h^3} \approx 1.2 \times 10^6\text{ A}\cdot\text{m}^{-2}\cdot\text{K}^{-2} = 120\text{ A/cm}^2\text{K}^2$ (where $h$ is Planck's constant).
- $\phi$: Cathode work function ($2\text{ to }5\text{ eV}$).

---

<example level="easy" title="Easy: Fermi-Dirac Occupation Probability Above the Fermi Level">
**Question:**
Calculate the Fermi-Dirac occupation probability $f(E)$ for an electron energy level located $0.10\text{ eV}$ above the Fermi energy ($E - E_F = 0.10\text{ eV}$) at room temperature $T = 300\text{ K}$. ($k_B = 8.617 \times 10^{-5}\text{ eV/K}$.)

**Step-by-Step Solution:**
1. Compute thermal energy $k_B T$:
   $$k_B T = 8.617 \times 10^{-5} \times 300 = 0.02585\text{ eV}$$
2. Compute the exponent $\frac{E - E_F}{k_B T} = \frac{0.10}{0.02585} \approx 3.8685$.
3. Substitute into the Fermi-Dirac function:
   $$f(E) = \frac{1}{e^{3.8685} + 1} = \frac{1}{47.87 + 1} = \frac{1}{48.87} \approx 0.0205$$

<div class="example-answer-box">
🎯 **Verified Result:** $f(E) \approx 0.0205$ ($2.05\%$)
</div>
</example>

<example level="medium" title="Medium: Fermi Energy of Sodium at 0 K">
**Question:**
Sodium has a free-electron number density $n = 2.54 \times 10^{28}\text{ m}^{-3}$. Calculate its Fermi energy $E_F(0)$ in $\text{eV}$. ($\hbar = 1.054 \times 10^{-34}\text{ J}\cdot\text{s}$, $m_e = 9.11 \times 10^{-31}\text{ kg}$, $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$.)

**Step-by-Step Solution:**
1. Compute $(3\pi^2 n)^{2/3}$:
   $$3\pi^2 n = 3(9.8696)(2.54 \times 10^{28}) \approx 7.521 \times 10^{29}\text{ m}^{-3}$$
   $$(7.521 \times 10^{29})^{2/3} = (752.1 \times 10^{27})^{2/3} \approx 8.273 \times 10^{19}\text{ m}^{-2}$$
2. Substitute into $E_F(0) = \frac{\hbar^2}{2m_e}(3\pi^2 n)^{2/3}$:
   $$E_F(0) = \frac{(1.054 \times 10^{-34})^2}{2 \times 9.11 \times 10^{-31}} \times 8.273 \times 10^{19} \approx 5.044 \times 10^{-19}\text{ J}$$
3. Convert to $\text{eV}$:
   $$E_F(0) = \frac{5.044 \times 10^{-19}}{1.6 \times 10^{-19}} \approx 3.15\text{ eV}$$

<div class="example-answer-box">
🎯 **Verified Result:** $E_F(0) \approx 3.15\text{ eV}$
</div>
</example>

<example level="hard" title="Hard: Thermionic Emission Current Density via Richardson-Dushman">
**Question:**
A tungsten cathode with work function $\phi = 4.5\text{ eV}$ and Richardson constant $A = 60\text{ A/cm}^2\text{K}^2$ is heated to $T = 2500\text{ K}$. Calculate the thermionic emission current density $J$ in $\text{A/cm}^2$. ($k_B = 8.617 \times 10^{-5}\text{ eV/K}$.)

**Step-by-Step Solution:**
1. Compute the dimensionless barrier ratio $\frac{\phi}{k_B T}$:
   $$\frac{\phi}{k_B T} = \frac{4.5}{8.617 \times 10^{-5} \times 2500} = \frac{4.5}{0.215425} \approx 20.889$$
2. Evaluate the exponential factor:
   $$e^{-20.889} \approx 8.473 \times 10^{-10}$$
3. Substitute into the Richardson-Dushman equation $J = A T^2 e^{-\phi / (k_B T)}$:
   $$J = 60 \times (2500)^2 \times 8.473 \times 10^{-10} = 3.75 \times 10^8 \times 8.473 \times 10^{-10} \approx 0.318\text{ A/cm}^2$$

<div class="example-answer-box">
🎯 **Verified Result:** $J \approx 0.318\text{ A/cm}^2$
</div>
</example>