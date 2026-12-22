### 1. Physical Meaning of Wave Function $\psi$

The wave function $\psi(\vec{r},t)$ (a function of 3D position vector $\vec{r}$ and time $t$) is a complex probability amplitude. Max Born formulated its statistical interpretation for the probability density $P(\vec{r},t)$ inside an infinitesimal volume element $dV$ (where $\psi^*$ is the complex conjugate of $\psi$):
$$P(\vec{r},t) dV = |\psi(\vec{r},t)|^2 dV = \psi^* \psi \, dV$$

#### Well-Behaved Wave Function Conditions:
1. $\psi$ must be **finite and continuous** everywhere.
2. $\psi$ must be **single-valued** at all spatial coordinates.
3. The spatial gradient $\frac{\partial\psi}{\partial x}$ must be continuous across boundaries.
4. $\psi$ must be **square-integrable (normalizable)**:
   $$\int_{-\infty}^{+\infty} |\psi|^2 dV = 1$$

---

### 2. Quantum Operators & Expectation Values

Here a caret ($\hat{\ }$) denotes a quantum operator, angle brackets ($\langle \ \rangle$) denote an expectation (mean) value, $i = \sqrt{-1}$ is the imaginary unit, $\nabla^2$ is the Laplacian operator, and $V$ is the potential energy:

| Observable | Quantum Operator | Expectation Value Formula |
| :--- | :--- | :--- |
| **Position $x$** | $\hat{x} = x$ | $\langle x \rangle = \int \psi^* x \psi \, dx$ |
| **Momentum $p_x$** | $\hat{p}_x = -i\hbar \frac{\partial}{\partial x}$ | $\langle p_x \rangle = \int \psi^* \left(-i\hbar \frac{\partial}{\partial x}\right) \psi \, dx$ |
| **Energy $E$** | $\hat{E} = i\hbar \frac{\partial}{\partial t}$ | $\langle E \rangle = \int \psi^* \left(i\hbar \frac{\partial}{\partial t}\right) \psi \, dx$ |
| **Hamiltonian $H$** | $\hat{H} = -\frac{\hbar^2}{2m}\nabla^2 + V$ | $\langle H \rangle = \int \psi^* \hat{H} \psi \, dV$

---

<example level="easy" title="Easy: Normalizing a 1D Sine Wave Function">
**Question:**
A particle is confined to the region $0 \le x \le L$ with wave function $\psi(x) = A \sin\left(\frac{\pi x}{L}\right)$ for $0 \le x \le L$ and $\psi(x) = 0$ elsewhere. Find the positive normalization constant $A$.

**Step-by-Step Solution:**
1. Apply the normalization condition $\int_{-\infty}^{+\infty} |\psi(x)|^2 dx = 1$:
   $$\int_0^L A^2 \sin^2\left(\frac{\pi x}{L}\right) dx = 1$$
2. Use the identity $\sin^2\theta = \frac{1 - \cos(2\theta)}{2}$:
   $$A^2 \int_0^L \frac{1 - \cos(2\pi x / L)}{2} dx = \frac{A^2}{2}\left[ x - \frac{L}{2\pi}\sin\left(\frac{2\pi x}{L}\right) \right]_0^L = \frac{A^2 L}{2} = 1$$
3. Solve for $A > 0$:
   $$A = \sqrt{\frac{2}{L}}$$

<div class="example-answer-box">
🎯 **Verified Result:** $A = \sqrt{\frac{2}{L}}$
</div>
</example>

<example level="medium" title="Medium: Expectation Value of Position">
**Question:**
A particle has the normalized wave function $\psi(x) = \sqrt{2a}\,e^{-ax}$ for $x \ge 0$ (and $\psi(x) = 0$ for $x < 0$), where $a > 0$ is a constant. Calculate the expectation value of position $\langle x \rangle$.

**Step-by-Step Solution:**
1. Write the expectation value integral:
   $$\langle x \rangle = \int_{-\infty}^{+\infty} \psi^*(x)\, x\, \psi(x)\, dx = \int_0^\infty 2a\, x\, e^{-2ax}\, dx$$
2. Use the standard gamma integral $\int_0^\infty x e^{-kx} dx = \frac{1}{k^2}$ with $k = 2a$:
   $$\langle x \rangle = 2a \cdot \frac{1}{(2a)^2} = \frac{2a}{4a^2} = \frac{1}{2a}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\langle x \rangle = \frac{1}{2a}$
</div>
</example>

<example level="hard" title="Hard: Eigenvalues of Momentum and Kinetic Energy Operators">
**Question:**
Show that the plane-wave function $\psi(x) = A e^{ikx}$ is simultaneously an eigenfunction of the momentum operator $\hat{p}_x = -i\hbar \frac{\partial}{\partial x}$ and the kinetic energy operator $\hat{T} = -\frac{\hbar^2}{2m}\frac{\partial^2}{\partial x^2}$, and determine both eigenvalues.

**Step-by-Step Solution:**
1. **Apply the momentum operator $\hat{p}_x$:**
   $$\hat{p}_x \psi(x) = -i\hbar \frac{\partial}{\partial x}\left(A e^{ikx}\right) = -i\hbar (ik) A e^{ikx} = (-i^2)\hbar k \psi(x) = \hbar k\,\psi(x)$$
   Since $\hat{p}_x \psi = (\text{constant})\psi$, $\psi$ is an eigenfunction of $\hat{p}_x$ with eigenvalue $p = \hbar k$.
2. **Apply the kinetic energy operator $\hat{T}$:**
   $$\hat{T} \psi(x) = -\frac{\hbar^2}{2m} \frac{\partial^2}{\partial x^2}\left(A e^{ikx}\right) = -\frac{\hbar^2}{2m} (ik)^2 A e^{ikx} = \frac{\hbar^2 k^2}{2m}\,\psi(x)$$
   Thus $\psi$ is also an eigenfunction of $\hat{T}$ with eigenvalue $E_k = \frac{\hbar^2 k^2}{2m}$.

<div class="example-answer-box">
🎯 **Verified Result:** Momentum eigenvalue $p = \hbar k$ and kinetic energy eigenvalue $E_k = \frac{\hbar^2 k^2}{2m}$
</div>
</example>