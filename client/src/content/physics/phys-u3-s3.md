### 1. 1D Time-Dependent Schrödinger Equation (TDSE)

A free particle propagating along $+x$ is represented by plane wave:
$$\psi(x,t) = A e^{i(kx - \omega t)} = A e^{i(px - Et)/\hbar}$$
- Differentiating with respect to $t$: $\frac{\partial\psi}{\partial t} = -\frac{iE}{\hbar}\psi \implies E\psi = i\hbar \frac{\partial\psi}{\partial t}$
- Differentiating twice with respect to $x$: $\frac{\partial^2\psi}{\partial x^2} = -\frac{p^2}{\hbar^2}\psi \implies p^2\psi = -\hbar^2 \frac{\partial^2\psi}{\partial x^2}$

Total classical energy $E = \frac{p^2}{2m} + V(x,t)$. Operating on $\psi$:
$$i\hbar \frac{\partial\psi}{\partial t} = -\frac{\hbar^2}{2m}\frac{\partial^2\psi}{\partial x^2} + V(x,t)\psi \quad \Longleftrightarrow \quad i\hbar \frac{\partial\psi}{\partial t} = \hat{H}\psi$$

---

### 2. 1D Time-Independent Schrödinger Equation (TISE)

Using separation of variables $\psi(x,t) = \phi(x) e^{-iEt/\hbar}$ (where $\phi(x)$ is the purely spatial, time-independent wave function):
$$i\hbar \left(-\frac{iE}{\hbar}\right) \phi e^{-iEt/\hbar} = \left[ -\frac{\hbar^2}{2m}\frac{d^2\phi}{dx^2} + V(x)\phi \right] e^{-iEt/\hbar}$$
$$\frac{d^2\phi}{dx^2} + \frac{2m}{\hbar^2}[E - V(x)]\phi = 0$$

---

<example level="easy" title="Easy: Linear Momentum from a Free-Particle Wave Function">
**Question:**
A free particle propagating along $+x$ is described by $\psi(x,t) = A e^{i(kx - \omega t)}$ with wavenumber $k = 2.0 \times 10^{10}\text{ m}^{-1}$. Using the quantum momentum operator, calculate the particle's linear momentum $p$. ($\hbar = 1.054 \times 10^{-34}\text{ J}\cdot\text{s}$.)

**Step-by-Step Solution:**
1. Apply $\hat{p}_x = -i\hbar \frac{\partial}{\partial x}$ to $\psi(x,t)$:
   $$p\psi = -i\hbar(ik)\psi = \hbar k \psi \implies p = \hbar k$$
2. Substitute $\hbar = 1.054 \times 10^{-34}\text{ J}\cdot\text{s}$ and $k = 2.0 \times 10^{10}\text{ m}^{-1}$:
   $$p = (1.054 \times 10^{-34})(2.0 \times 10^{10}) = 2.108 \times 10^{-24}\text{ kg}\cdot\text{m/s}$$

<div class="example-answer-box">
🎯 **Verified Result:** $p = 2.108 \times 10^{-24}\text{ kg}\cdot\text{m/s}$
</div>
</example>

<example level="medium" title="Medium: General Solution of TISE in a Constant Potential">
**Question:**
A particle of mass $m$ and total energy $E$ moves in a 1D region of constant potential energy $V(x) = V_0$, where $E > V_0$. Write the 1D Time-Independent Schrödinger Equation (TISE) and obtain its general spatial solution $\phi(x)$.

**Step-by-Step Solution:**
1. Substitute $V(x) = V_0$ into the 1D TISE:
   $$\frac{d^2\phi}{dx^2} + \frac{2m}{\hbar^2}(E - V_0)\phi = 0$$
2. Define the real positive constant $k = \frac{\sqrt{2m(E - V_0)}}{\hbar}$ so the ordinary differential equation (ODE) becomes:
   $$\frac{d^2\phi}{dx^2} + k^2\phi = 0$$
3. The general solution is a linear combination of complex exponentials (representing counter-propagating waves, with arbitrary constants $A, B$ or $C, D$):
   $$\phi(x) = A e^{ikx} + B e^{-ikx}$$
   (or equivalently $C\sin(kx) + D\cos(kx)$).

<div class="example-answer-box">
🎯 **Verified Result:** $\phi(x) = A e^{ikx} + B e^{-ikx}$ where $k = \frac{\sqrt{2m(E - V_0)}}{\hbar}$
</div>
</example>

<example level="hard" title="Hard: Reconstructing Potential and Energy from a Stationary State">
**Question:**
A particle of mass $m$ has a stationary-state spatial wave function $\phi(x) = C x e^{-ax^2}$ ($a > 0$) in a potential $V(x)$ satisfying $V(0) = 0$. Using the 1D TISE, find the potential energy function $V(x)$ and the total energy $E$ of the particle.

**Step-by-Step Solution:**
1. Differentiate $\phi(x) = C x e^{-ax^2}$ twice with respect to $x$:
   $$\frac{d\phi}{dx} = C(1 - 2ax^2)e^{-ax^2}$$
   $$\frac{d^2\phi}{dx^2} = C\big[-4ax - 2ax(1 - 2ax^2)\big]e^{-ax^2} = C(4a^2 x^3 - 6ax)e^{-ax^2} = (4a^2 x^2 - 6a)\phi(x)$$
2. Rearrange the 1D TISE as $V(x) - E = \frac{\hbar^2}{2m} \frac{1}{\phi}\frac{d^2\phi}{dx^2}$:
   $$V(x) - E = \frac{\hbar^2}{2m}(4a^2 x^2 - 6a) = \frac{2\hbar^2 a^2}{m} x^2 - \frac{3\hbar^2 a}{m}$$
3. Apply $V(0) = 0$ by setting $x = 0$:
   $$0 - E = -\frac{3\hbar^2 a}{m} \implies E = \frac{3\hbar^2 a}{m}$$
4. Therefore, the potential is:
   $$V(x) = \frac{2\hbar^2 a^2}{m} x^2$$
   (This corresponds to the $n = 1$ first excited state of a 1D harmonic oscillator with $\omega = \frac{2\hbar a}{m}$ and $E_1 = \frac{3}{2}\hbar\omega$.)

<div class="example-answer-box">
🎯 **Verified Result:** $V(x) = \frac{2\hbar^2 a^2}{m} x^2$ and $E = \frac{3\hbar^2 a}{m}$
</div>
</example>