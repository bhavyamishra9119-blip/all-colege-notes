### 12-Point Comparative Matrix: Schottky vs. Frenkel Defects

| # | Dimension | Schottky Defect | Frenkel Defect |
| :--- | :--- | :--- | :--- |
| **1** | **Fundamental Mechanism** | **Pair Vacancy:** Equal number of cations and anions missing from normal lattice sites. | **Dislocation:** An ion (usually smaller cation) is displaced to an interstitial site. |
| **2** | **Stoichiometry** | Crystal remains strictly stoichiometric and electrically neutral. | Crystal remains strictly stoichiometric and electrically neutral. |
| **3** | **Ion Radius Ratio** | Occurs when cation radius ($r_+$) and anion radius ($r_-$) are of **comparable size** ($r_+ / r_- \approx 1$). | Occurs when there is a **large size difference** ($r_+ \ll r_-$). |
| **4** | **Coordination Number** | Favored in crystals with **high coordination number** ($CN = 6$ or $8$). | Favored in crystals with **low coordination number** ($CN = 4$). |
| **5** | **Effect on Density** | Lattice mass decreases for constant volume $\implies$ **Density decreases**. | No ions exit the crystal lattice $\implies$ **Density remains unchanged**. |
| **6** | **Dielectric Constant**| Negligible effect on dielectric permittivity. | **Dielectric constant increases** due to charge crowding at interstitials. |
| **7** | **Lattice Strain** | Minimal localized strain relaxations. | Causes high internal localized lattice strain. |
| **8** | **Equilibrium Concentration** | $n_s \approx N \exp\left( -\frac{E_s}{2k_B T} \right)$ | $n_f \approx \sqrt{N N_i} \exp\left( -\frac{E_f}{2k_B T} \right)$ |
| **9** | **Transport Mechanism** | Vacancy hopping conductivity. | Interstitial ionic diffusion conductivity. |
| **10** | **Entropy Contribution**| Increases configurational pair entropy. | Increases vacancy-interstitial entropy. |
| **11** | **Representative Crystals** | **NaCl, KCl, KBr, CsCl** | **AgCl, AgI, ZnS** |
| **12** | **Unique Dual-Defect Crystal** | **Silver Bromide ($\text{AgBr}$)** exhibits Schottky pair vacancies at high temperatures. | **Silver Bromide ($\text{AgBr}$)** also exhibits Frenkel $\text{Ag}^+$ interstitials (both defects coexist)! |

*Note on Row 8 symbols:* $n_s$ and $n_f$ are the equilibrium Schottky and Frenkel defect concentrations, $N$ and $N_i$ are the densities of normal lattice sites and interstitial sites, $E_s$ and $E_f$ are the defect formation energies, $k_B$ is Boltzmann's constant, and $T$ is absolute temperature.

---

<example level="easy" title="Easy: Physical Impact of Schottky Pair Vacancies">
**Question:**
In an $\text{NaCl}$ crystal, $10^{16}$ Schottky pair defects are formed per $\text{m}^3$ without changing the crystal's macroscopic volume. State the effect on (a) electrical neutrality, (b) stoichiometry, and (c) mass density.

**Step-by-Step Solution:**
1. **(a) Electrical neutrality:** Preserved, because each Schottky defect removes one $\text{Na}^+$ cation and one $\text{Cl}^-$ anion together.
2. **(b) Stoichiometry:** Preserved, because the $1:1$ cation-to-anion ratio remains unchanged.
3. **(c) Mass density:** **Decreases**, because mass is lost from the lattice while the volume remains constant.

<div class="example-answer-box">
🎯 **Verified Result:** Neutrality and stoichiometry are preserved; mass density decreases.
</div>
</example>

<example level="medium" title="Medium: Equilibrium Concentration of Schottky Defects">
**Question:**
A crystal has $N = 2.0 \times 10^{28}\text{ lattice sites/m}^3$ and a Schottky pair formation energy $E_s = 2.0\text{ eV}$. Calculate the equilibrium concentration of Schottky defects $n_s$ at $T = 1000\text{ K}$. ($k_B = 8.617 \times 10^{-5}\text{ eV/K}$.)

**Step-by-Step Solution:**
1. Compute the exponent $\frac{E_s}{2k_B T}$:
   $$\frac{E_s}{2k_B T} = \frac{2.0}{2 \times 8.617 \times 10^{-5} \times 1000} = \frac{1.0}{0.08617} \approx 11.605$$
2. Substitute into $n_s \approx N \exp\left(-\frac{E_s}{2k_B T}\right)$:
   $$n_s \approx 2.0 \times 10^{28} \times e^{-11.605} \approx 2.0 \times 10^{28} \times 9.12 \times 10^{-6} \approx 1.82 \times 10^{23}\text{ m}^{-3}$$

<div class="example-answer-box">
🎯 **Verified Result:** $n_s \approx 1.82 \times 10^{23}\text{ m}^{-3}$
</div>
</example>

<example level="hard" title="Hard: Determining Frenkel Formation Energy from Temperature Ratio">
**Question:**
In an ionic crystal, the equilibrium concentration of Frenkel defects at $T_2 = 800\text{ K}$ is $e^{10}$ times greater than its concentration at $T_1 = 400\text{ K}$. Calculate the Frenkel defect formation energy $E_f$ in $\text{eV}$. ($k_B = 8.617 \times 10^{-5}\text{ eV/K}$.)

**Step-by-Step Solution:**
1. Using $n_f \approx \sqrt{N N_i}\exp\left(-\frac{E_f}{2k_B T}\right)$, the pre-exponential factor cancels in the ratio:
   $$\frac{n_f(T_2)}{n_f(T_1)} = \exp\left[\frac{E_f}{2k_B}\left(\frac{1}{T_1} - \frac{1}{T_2}\right)\right] = e^{10}$$
2. Equate the exponents:
   $$\frac{E_f}{2k_B}\left(\frac{1}{400} - \frac{1}{800}\right) = 10 \implies \frac{E_f}{2k_B}\left(\frac{1}{800}\right) = 10$$
3. Solve for $E_f$:
   $$E_f = 16000\,k_B = 16000 \times 8.617 \times 10^{-5} \approx 1.379\text{ eV}$$

<div class="example-answer-box">
🎯 **Verified Result:** $E_f \approx 1.379\text{ eV}$
</div>
</example>