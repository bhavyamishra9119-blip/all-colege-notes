### Unit II Overview: Electrostatics, Magnetostatics & EM Waves

```mermaid
flowchart LR
  U2["Unit II: EM Theory & Waves"]
  T1["1. Static Fields & Potentials"]
  T2["2. Maxwell's 4 Equations"]
  T3["3. Free-Space EM Waves"]
  T4["4. Conductors & Poynting"]

  U2 --> T1
  U2 --> T2
  U2 --> T3
  U2 --> T4

  S1a["Gauss Div & Curl of E"]
  S1b["Poisson & Laplace Eqns"]
  S1c["Vector Potential A & Gauge"]
  T1 --> S1a
  T1 --> S1b
  T1 --> S1c

  S2a["Continuity & Ampere Fix"]
  S2b["Displacement Current Jd"]
  S2c["4 Differential Equations"]
  T2 --> S2a
  T2 --> S2b
  T2 --> S2c

  S3a["Wave Equation Derivation"]
  S3b["Speed of Light c"]
  S3c["Transverse E-B & Impedance"]
  T3 --> S3a
  T3 --> S3b
  T3 --> S3c

  S4a["Attenuation & Skin Depth"]
  S4b["Poynting Vector S = E x H"]
  S4c["EM Energy Flow Theorem"]
  T4 --> S4a
  T4 --> S4b
  T4 --> S4c

  style U2 fill:#0f172a,stroke:#475569,color:#f8fafc,stroke-width:2.5px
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

### 1. Electrostatics: Div, Curl & Scalar Potential

- **Gauss's Law (Divergence of $\vec{E}$):** Net outward flux of the electric field vector $\vec{E}$ through any closed Gaussian surface $S$ is proportional to the total enclosed charge $Q_{\text{enc}}$ (where $\nabla$ is the del/nabla differential operator, $\nabla \cdot$ denotes divergence, $\rho$ is the volume charge density, $\varepsilon_0$ is the permittivity of free space, and $d\vec{A}$ is the outward differential area vector):
  $$\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0} \quad \Longleftrightarrow \quad \oint_S \vec{E} \cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}$$
- **Conservative Nature (Curl of $\vec{E}$):** Electrostatic fields are conservative (their curl $\nabla \times \vec{E}$ vanishes), meaning work done along any closed circuit is zero and $\vec{E}$ equals the negative gradient ($-\nabla V$) of the electrostatic scalar potential $V$:
  $$\nabla \times \vec{E} = 0 \implies \vec{E} = -\nabla V$$
- **Poisson's and Laplace's Equations:** Substituting $\vec{E} = -\nabla V$ into Gauss's Law (where $\nabla^2 = \nabla \cdot \nabla$ is the Laplacian operator):
  $$\nabla \cdot (-\nabla V) = \frac{\rho}{\varepsilon_0} \implies \nabla^2 V = -\frac{\rho}{\varepsilon_0} \quad \text{[Poisson's Equation]}$$
  In charge-free space ($\rho = 0$), this simplifies to **Laplace's Equation**:
  $$\nabla^2 V = 0$$

---

### 2. Magnetostatics: Div, Curl & Vector Potential A

- **Gauss's Law for Magnetism:** Magnetic monopoles do not exist; lines of the magnetic flux density vector $\vec{B}$ form unbroken continuous loops:
  $$\nabla \cdot \vec{B} = 0 \quad \Longleftrightarrow \quad \oint_S \vec{B} \cdot d\vec{A} = 0$$
- **Ampere's Circuital Law (Static):** Where $\mu_0$ is the permeability of free space, $\vec{J}$ is the electric volume current density, and $I_{\text{enc}}$ is the steady current enclosed by a closed Amperian loop $C$ with differential line element $d\vec{l}$:
  $$\nabla \times \vec{B} = \mu_0 \vec{J} \quad \Longleftrightarrow \quad \oint_C \vec{B} \cdot d\vec{l} = \mu_0 I_{\text{enc}}$$
- **Magnetic Vector Potential A:** Since $\nabla \cdot \vec{B} = 0$, by vector identity the divergence of any curl is zero, allowing us to define $\vec{A}$:
  $$\vec{B} = \nabla \times \vec{A}$$
  Imposing the **Coulomb Gauge condition** ($\nabla \cdot \vec{A} = 0$), Ampere's Law becomes:
  $$\nabla \times (\nabla \times \vec{A}) = \nabla(\nabla \cdot \vec{A}) - \nabla^2 \vec{A} = -\nabla^2 \vec{A} = \mu_0 \vec{J} \implies \nabla^2 \vec{A} = -\mu_0 \vec{J}$$

---

<example level="easy" title="Easy: Electric Field from Scalar Potential">
**Question:**
An electrostatic scalar potential in a region is given by $V(x,y,z) = 3x^2 - 2y^2 + z^2\text{ V}$. Find the electric field $\vec{E}$ at the point $(1, 2, -1)$ and determine whether the region is charge-free.

**Step-by-Step Solution:**
1. Compute $\vec{E} = -\nabla V$ (with Cartesian unit vectors $\hat{i}, \hat{j}, \hat{k}$ along $x, y, z$):
   $$\vec{E} = -\left(\frac{\partial V}{\partial x}\hat{i} + \frac{\partial V}{\partial y}\hat{j} + \frac{\partial V}{\partial z}\hat{k}\right) = -(6x\hat{i} - 4y\hat{j} + 2z\hat{k})$$
2. Evaluate at $(1, 2, -1)$:
   $$\vec{E}(1,2,-1) = -\big(6(1)\hat{i} - 4(2)\hat{j} + 2(-1)\hat{k}\big) = -6\hat{i} + 8\hat{j} + 2\hat{k}\text{ V/m}$$
3. Check Laplace's equation ($\nabla^2 V = 0$):
   $$\nabla^2 V = \frac{\partial^2 V}{\partial x^2} + \frac{\partial^2 V}{\partial y^2} + \frac{\partial^2 V}{\partial z^2} = 6 - 4 + 2 = 4 \neq 0$$
   Since $\nabla^2 V \neq 0$, the region is **not** charge-free ($\rho = -4\varepsilon_0$).

<div class="example-answer-box">
🎯 **Verified Result:** $\vec{E} = -6\hat{i} + 8\hat{j} + 2\hat{k}\text{ V/m}$; region is not charge-free ($\nabla^2 V = 4 \neq 0$)
</div>
</example>

<example level="medium" title="Medium: Magnetic Flux Density from Vector Potential">
**Question:**
A magnetic vector potential is given by $\vec{A} = (2x^2 y)\hat{i} + (3yz^2)\hat{j} - (4xz)\hat{k}\text{ Wb/m}$. Calculate the magnetic flux density $\vec{B}$ at the point $(1, 1, 1)$.

**Step-by-Step Solution:**
1. Use $\vec{B} = \nabla \times \vec{A}$:
   $$B_x = \frac{\partial A_z}{\partial y} - \frac{\partial A_y}{\partial z} = 0 - 6yz = -6yz$$
   $$B_y = \frac{\partial A_x}{\partial z} - \frac{\partial A_z}{\partial x} = 0 - (-4z) = 4z$$
   $$B_z = \frac{\partial A_y}{\partial x} - \frac{\partial A_x}{\partial y} = 0 - 2x^2 = -2x^2$$
2. Evaluate at $(1, 1, 1)$:
   $$\vec{B}(1,1,1) = -6(1)(1)\hat{i} + 4(1)\hat{j} - 2(1)^2\hat{k} = -6\hat{i} + 4\hat{j} - 2\hat{k}\text{ T}$$

<div class="example-answer-box">
🎯 **Verified Result:** $\vec{B} = -6\hat{i} + 4\hat{j} - 2\hat{k}\text{ T}$
</div>
</example>

<example level="hard" title="Hard: Solving 1D Poisson's Equation Between Parallel Plates">
**Question:**
Two infinite parallel conducting plates are located at $x = 0$ (held at $V = 0\text{ V}$) and $x = 0.02\text{ m}$ (held at $V = 100\text{ V}$). The space between them contains a uniform volume charge density $\rho = 8.854 \times 10^{-8}\text{ C/m}^3$. Using Poisson's equation, find the potential $V(x)$ and electric field $\vec{E}(x)$ between the plates. ($\varepsilon_0 = 8.854 \times 10^{-12}\text{ F/m}$.)

**Step-by-Step Solution:**
1. In 1D, Poisson's equation reduces to:
   $$\frac{d^2 V}{dx^2} = -\frac{\rho}{\varepsilon_0} = -\frac{8.854 \times 10^{-8}}{8.854 \times 10^{-12}} = -10^4\text{ V/m}^2$$
2. Integrate twice with respect to $x$ (introducing integration constants $C_1$ and $C_2$):
   $$\frac{dV}{dx} = -10^4 x + C_1 \implies V(x) = -5000 x^2 + C_1 x + C_2$$
3. Apply boundary conditions:
   - At $x = 0$: $V(0) = 0 \implies C_2 = 0$.
   - At $x = 0.02\text{ m}$: $V(0.02) = -5000(0.02)^2 + 0.02 C_1 = 100 \implies -2 + 0.02 C_1 = 100 \implies C_1 = \frac{102}{0.02} = 5100\text{ V/m}$.
4. Thus $V(x) = -5000 x^2 + 5100 x\text{ V}$, and the electric field is:
   $$\vec{E}(x) = -\frac{dV}{dx}\hat{i} = (10000 x - 5100)\hat{i}\text{ V/m}$$

<div class="example-answer-box">
🎯 **Verified Result:** $V(x) = -5000 x^2 + 5100 x\text{ V}$ and $\vec{E}(x) = (10000 x - 5100)\hat{i}\text{ V/m}$
</div>
</example>