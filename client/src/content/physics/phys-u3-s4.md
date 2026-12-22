### 1. Particle in a 1D Infinite Box (Rigid Well Derivation)

Potential: $V(x) = 0$ for $0 \le x \le L$; $V(x) = \infty$ for $x < 0, x > L$.
Inside well: $\frac{d^2\psi}{dx^2} + k^2\psi = 0$ where $k^2 = \frac{2mE}{\hbar^2}$.
General solution: $\psi(x) = A\sin(kx) + B\cos(kx)$.

1. Boundary condition $\psi(0) = 0 \implies B = 0$.
2. Boundary condition $\psi(L) = 0 \implies A\sin(kL) = 0 \implies k_n L = n\pi$ (where $n = 1, 2, 3, \dots$ is the quantum number and $k_n$ is the quantized wavenumber).

For the $n^{\text{th}}$ state, the quantized energy $E_n$ and normalized eigenfunction $\psi_n(x)$ are:
$$k_n = \frac{n\pi}{L} \implies E_n = \frac{\hbar^2 k_n^2}{2m} = \frac{n^2 \pi^2 \hbar^2}{2mL^2} = \frac{n^2 h^2}{8mL^2}$$
Normalizing $\int_0^L |\psi_n|^2 dx = 1 \implies A = \sqrt{\frac{2}{L}}$:
$$\psi_n(x) = \sqrt{\frac{2}{L}} \sin\left( \frac{n\pi x}{L} \right)$$

> 🟢 **Zero-Point Energy ($n=1$):**
> $$E_1 = \frac{h^2}{8mL^2} \neq 0$$
> A particle in a box cannot have zero energy, because zero energy implies exact zero momentum ($\Delta p = 0$), violating the Heisenberg uncertainty principle!

---

### 2. Quantum Tunneling & 1D Harmonic Oscillator
- **Barrier Penetration:** Particle of energy $E < V_0$ penetrating a rectangular barrier of width $a$ exhibits decaying wavefunction $\psi(x) \sim e^{-\alpha x}$, giving tunneling transmission probability $T$:
  $$T \approx e^{-2\alpha a} \quad \text{where } \alpha = \frac{\sqrt{2m(V_0 - E)}}{\hbar} \text{ is the spatial decay constant}$$
- **1D Quantum Harmonic Oscillator:** Parabolic potential $V(x) = \frac{1}{2}m\omega^2 x^2$:
  $$E_n = \left(n + \frac{1}{2}\right)\hbar\omega \quad (n = 0, 1, 2...)$$
  Zero-point energy $E_0 = \frac{1}{2}\hbar\omega$; energy levels are strictly equidistant with spacing $\Delta E = \hbar\omega = h\nu$ (where $\nu = \omega/(2\pi)$ is the classical oscillation frequency).

---

<example level="easy" title="Easy: Zero-Point Energy of an Electron in a 1D Box">
**Question:**
Calculate the ground-state ($n = 1$) zero-point energy in $\text{eV}$ of an electron confined to a 1D infinite potential well of width $L = 1.0\text{ \AA}$ ($1.0 \times 10^{-10}\text{ m}$). ($h = 6.626 \times 10^{-34}\text{ J}\cdot\text{s}$, $m_e = 9.11 \times 10^{-31}\text{ kg}$, $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$.)

**Step-by-Step Solution:**
1. Use the 1D infinite well energy formula for $n = 1$:
   $$E_1 = \frac{h^2}{8 m_e L^2}$$
2. Substitute the values:
   $$E_1 = \frac{(6.626 \times 10^{-34})^2}{8 \times 9.11 \times 10^{-31} \times (1.0 \times 10^{-10})^2} = \frac{4.3904 \times 10^{-67}}{7.288 \times 10^{-50}} \approx 6.024 \times 10^{-18}\text{ J}$$
3. Convert from Joules to electron-volts:
   $$E_1 = \frac{6.024 \times 10^{-18}}{1.6 \times 10^{-19}} \approx 37.65\text{ eV}$$

<div class="example-answer-box">
🎯 **Verified Result:** $E_1 \approx 37.65\text{ eV}$
</div>
</example>

<example level="medium" title="Medium: Probability Density Integration in a 1D Well">
**Question:**
A particle is in the first excited state ($n = 2$) of a 1D infinite potential well of width $L$ ($0 \le x \le L$). Calculate the probability of finding the particle in the interval $0 \le x \le L/4$.

**Step-by-Step Solution:**
1. For $n = 2$, the normalized eigenfunction is:
   $$\psi_2(x) = \sqrt{\frac{2}{L}} \sin\left(\frac{2\pi x}{L}\right)$$
2. Integrate $|\psi_2(x)|^2$ from $0$ to $L/4$:
   $$P = \int_0^{L/4} \frac{2}{L}\sin^2\left(\frac{2\pi x}{L}\right) dx = \frac{1}{L}\int_0^{L/4} \left[1 - \cos\left(\frac{4\pi x}{L}\right)\right] dx$$
3. Evaluate the antiderivative:
   $$P = \frac{1}{L}\left[ x - \frac{L}{4\pi}\sin\left(\frac{4\pi x}{L}\right) \right]_0^{L/4} = \frac{1}{L}\left[\frac{L}{4} - \frac{L}{4\pi}\sin(\pi) - 0\right] = \frac{1}{4} = 0.25$$

<div class="example-answer-box">
🎯 **Verified Result:** $P = 0.25$ ($25\%$)
</div>
</example>

<example level="hard" title="Hard: Quantum Tunneling Transmission Probability">
**Question:**
An electron with kinetic energy $E = 2.0\text{ eV}$ is incident on a rectangular potential barrier of height $V_0 = 5.0\text{ eV}$ and width $a = 0.5\text{ nm}$. Estimate the tunneling transmission probability $T \approx e^{-2\alpha a}$. ($m_e = 9.11 \times 10^{-31}\text{ kg}$, $\hbar = 1.054 \times 10^{-34}\text{ J}\cdot\text{s}$, $1\text{ eV} = 1.6 \times 10^{-19}\text{ J}$.)

**Step-by-Step Solution:**
1. Compute the barrier energy deficit $V_0 - E$ in Joules:
   $$V_0 - E = (5.0 - 2.0)\text{ eV} = 3.0 \times 1.6 \times 10^{-19}\text{ J} = 4.8 \times 10^{-19}\text{ J}$$
2. Calculate the decay constant $\alpha$:
   $$\alpha = \frac{\sqrt{2m_e(V_0 - E)}}{\hbar} = \frac{\sqrt{2 \times 9.11 \times 10^{-31} \times 4.8 \times 10^{-19}}}{1.054 \times 10^{-34}} = \frac{9.352 \times 10^{-25}}{1.054 \times 10^{-34}} \approx 8.873 \times 10^9\text{ m}^{-1}$$
3. Compute the exponent $2\alpha a$ with $a = 0.5 \times 10^{-9}\text{ m}$:
   $$2\alpha a = 2 \times (8.873 \times 10^9) \times (0.5 \times 10^{-9}) = 8.873$$
4. Estimate the transmission probability:
   $$T \approx e^{-8.873} \approx 1.40 \times 10^{-4}$$

<div class="example-answer-box">
🎯 **Verified Result:** $T \approx 1.40 \times 10^{-4}$ ($0.014\%$)
</div>
</example>