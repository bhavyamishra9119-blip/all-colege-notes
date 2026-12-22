### 1. Inconsistency of Ampere's Law & Continuity Equation

The **Equation of Continuity** expresses conservation of electric charge over time $t$:
$$\nabla \cdot \vec{J} + \frac{\partial\rho}{\partial t} = 0$$
Taking the divergence of static Ampere's Law ($\nabla \times \vec{B} = \mu_0 \vec{J}$):
$$\nabla \cdot (\nabla \times \vec{B}) = \mu_0 (\nabla \cdot \vec{J})$$
Since divergence of any curl is identically zero ($\nabla \cdot (\nabla \times \vec{B}) \equiv 0$), static Ampere's Law demands $\nabla \cdot \vec{J} = 0$. This violates charge conservation whenever charge density varies with time ($\partial\rho/\partial t \neq 0$, such as during charging of a capacitor!).

---

### 2. Maxwell's Displacement Current Modification

Maxwell eliminated this contradiction by replacing $\rho$ using Gauss's Law ($\rho = \varepsilon_0 \nabla \cdot \vec{E}$):
$$\nabla \cdot \vec{J} + \frac{\partial}{\partial t}(\varepsilon_0 \nabla \cdot \vec{E}) = 0 \implies \nabla \cdot \left[ \vec{J} + \varepsilon_0 \frac{\partial\vec{E}}{\partial t} \right] = 0$$
Thus, total current density consists of conduction current $\vec{J}$ plus **Displacement Current Density $\vec{J}_d$** (where $\vec{D} = \varepsilon_0 \vec{E}$ in vacuum is the electric displacement vector):
$$\vec{J}_d = \frac{\partial \vec{D}}{\partial t} = \varepsilon_0 \frac{\partial \vec{E}}{\partial t}$$

---

### 3. Maxwell's 4 Equations Matrix

| Law | Differential Form | Integral Form | Physical Significance |
| :--- | :--- | :--- | :--- |
| **Gauss (E)** | $\nabla \cdot \vec{E} = \frac{\rho}{\varepsilon_0}$ | $\oint \vec{E} \cdot d\vec{A} = \frac{Q_{\text{enc}}}{\varepsilon_0}$ | Charges produce electric divergence. |
| **Gauss (B)** | $\nabla \cdot \vec{B} = 0$ | $\oint \vec{B} \cdot d\vec{A} = 0$ | Non-existence of isolated magnetic monopoles. |
| **Faraday** | $\nabla \times \vec{E} = -\frac{\partial\vec{B}}{\partial t}$ | $\oint \vec{E} \cdot d\vec{l} = -\frac{d}{dt} \int \vec{B} \cdot d\vec{A}$ | Changing magnetic field induces circular electric field. |
| **Ampere-Maxwell** | $\nabla \times \vec{B} = \mu_0 \vec{J} + \mu_0\varepsilon_0 \frac{\partial\vec{E}}{\partial t}$ | $\oint \vec{B} \cdot d\vec{l} = \mu_0 I_c + \mu_0\varepsilon_0 \frac{d}{dt} \int \vec{E} \cdot d\vec{A}$ | Conduction current ($I_c$) + displacement current generate magnetic fields. |

---

<example level="easy" title="Easy: Displacement Current in a Charging Capacitor">
**Question:**
A parallel-plate capacitor with plate area $A = 0.02\text{ m}^2$ is being charged such that the electric field between the plates increases at a uniform rate $\frac{dE}{dt} = 5.0 \times 10^{11}\text{ V/(m}\cdot\text{s)}$. Calculate the displacement current $I_d$ between the plates. ($\varepsilon_0 = 8.854 \times 10^{-12}\text{ F/m}$.)

**Step-by-Step Solution:**
1. Displacement current density is:
   $$J_d = \varepsilon_0 \frac{dE}{dt} = 8.854 \times 10^{-12} \times 5.0 \times 10^{11} = 4.427\text{ A/m}^2$$
2. Total displacement current across area $A = 0.02\text{ m}^2$:
   $$I_d = J_d A = 4.427 \times 0.02 = 0.08854\text{ A} = 88.54\text{ mA}$$

<div class="example-answer-box">
🎯 **Verified Result:** $I_d = 88.54\text{ mA}$
</div>
</example>

<example level="medium" title="Medium: Magnetic Field Inside a Circular Capacitor">
**Question:**
A circular parallel-plate capacitor of plate radius $R = 0.1\text{ m}$ carries a conduction current $I_c = 2.0\text{ A}$ in its connecting wires at a given instant. Using the Ampere-Maxwell law, find the magnitude of the induced magnetic field $B$ at a radial distance $r = 0.05\text{ m}$ inside the gap between the plates.

**Step-by-Step Solution:**
1. Inside the air gap, conduction current is zero, and total displacement current equals $I_c = 2.0\text{ A}$, distributed uniformly over the plate area $\pi R^2$.
2. The displacement current enclosed within a circular Amperian loop of radius $r = 0.05\text{ m}$ is:
   $$I_{d,\text{enc}} = I_d \left(\frac{r}{R}\right)^2 = 2.0 \times \left(\frac{0.05}{0.1}\right)^2 = 2.0 \times 0.25 = 0.5\text{ A}$$
3. Apply the integral Ampere-Maxwell law:
   $$B(2\pi r) = \mu_0 I_{d,\text{enc}} \implies B = \frac{4\pi \times 10^{-7} \times 0.5}{2\pi \times 0.05} = 2.0 \times 10^{-6}\text{ T} = 2.0\text{ }\mu\text{T}$$

<div class="example-answer-box">
🎯 **Verified Result:** $B = 2.0\text{ }\mu\text{T}$
</div>
</example>

<example level="hard" title="Hard: Conduction vs. Displacement Current in a Lossy Dielectric">
**Question:**
A lossy dielectric medium has relative permittivity $\varepsilon_r = 4$ ($\varepsilon = 4\varepsilon_0$) and conductivity $\sigma = 0.02\text{ S/m}$. An alternating electric field $E(t) = 100 \sin(\omega t)\text{ V/m}$ (with amplitude $E_0 = 100\text{ V/m}$ and angular frequency $\omega = 2\pi f$) is applied at frequency $f = 1.0\text{ MHz}$. Calculate the amplitudes of the conduction current density $J_{c,\max}$, displacement current density $J_{d,\max}$, and their ratio $J_{c,\max} / J_{d,\max}$.

**Step-by-Step Solution:**
1. **Conduction current density amplitude:**
   $$J_{c,\max} = \sigma E_0 = 0.02 \times 100 = 2.0\text{ A/m}^2$$
2. **Displacement current density amplitude** ($\omega = 2\pi f = 2\pi \times 10^6\text{ rad/s}$):
   $$J_{d,\max} = \varepsilon \omega E_0 = (4 \times 8.854 \times 10^{-12}) \times (2\pi \times 10^6) \times 100 \approx 0.02225\text{ A/m}^2$$
3. **Ratio of amplitudes:**
   $$\frac{J_{c,\max}}{J_{d,\max}} = \frac{\sigma}{\omega \varepsilon} = \frac{2.0}{0.02225} \approx 89.88$$
   Because $\sigma \gg \omega\varepsilon$, the medium behaves primarily as a conductor at $1.0\text{ MHz}$.

<div class="example-answer-box">
🎯 **Verified Result:** $J_{c,\max} = 2.0\text{ A/m}^2$, $J_{d,\max} \approx 0.02225\text{ A/m}^2$, and $J_{c,\max}/J_{d,\max} \approx 89.88$
</div>
</example>