> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

### 9.4 Squirrel-Cage vs. Slip-Ring 3-Phase Induction Motor Comparison

| Feature | Squirrel-Cage 3-Phase IM | Slip-Ring (Wound-Rotor) 3-Phase IM |
| :--- | :--- | :--- |
| **Rotor Construction** | Shorted skewed copper or aluminum bars | 3-phase insulated winding + 3 slip rings |
| **External Rotor Resistance** | Cannot be added | Easily added via slip rings & carbon brushes |
| **Starting Torque** | Moderate ($\approx 1.5\times$ full-load torque) | Very high ($\approx 2.5\times$ full-load torque) |
| **Cost & Maintenance** | Low cost, practically maintenance-free | Higher cost; brush wear requires periodic upkeep |
| **Typical Applications** | Pumps, fans, blowers, lathes, conveyors | Heavy cranes, hoists, elevators, crushers |

---

### 10. Single-Phase Induction Motor: Principle, Construction, and Working

#### 10.1 Why a Single-Phase Induction Motor Is NOT Self-Starting

- **Double-Field Revolving Theory (Exam Favorite):**
  1. **Pulsating Stator Field:** A single-phase AC stator winding creates a pulsating (standing) magnetic field $\Phi = \Phi_m \cos(\omega t)$ (where $\Phi_m$ = peak flux and $\omega = 2\pi f$ = angular frequency) that grows and reverses along one fixed axis — it does NOT rotate.
  2. **Two Counter-Rotating Components:** Mathematically, a pulsating field resolves into two equal rotating fields, each of amplitude $\frac{\Phi_m}{2}$, rotating in opposite directions at $+N_s$ (Forward) and $-N_s$ (Backward), where $N_s$ is synchronous speed.
  3. **Zero Net Torque at Standstill:** At standstill ($N = 0$, slip $s = 1$), Forward Torque ($T_f$) and Backward Torque ($T_b$) are equal in magnitude and opposite in direction $\implies T_{\text{net}} = T_f - T_b = 0$. The rotor merely hums and refuses to turn.
  4. **Running Condition:** If given an initial mechanical kick in either direction, forward slip decreases ($s < 1$) while backward slip increases ($2 - s$), making $T_f > T_b$ so net torque accelerates the rotor to normal speed.

#### 10.2 Construction & Split-Phase Self-Starting Principle

- **Construction:** Uses a rugged Squirrel-Cage Rotor inside a slotted laminated stator housing **two stator windings** placed $90^\circ$ electrical degrees apart in space:
  1. **Main (Running) Winding:** Thick wire, low resistance ($R$), high inductance ($L$) — main winding current $I_m$ lags supply voltage $V$ strongly.
  2. **Auxiliary (Starting) Winding:** Connected in parallel with the main winding; uses higher resistance or a series starting capacitor ($C$) so auxiliary current $I_a$ is phase-shifted $30^\circ - 90^\circ$ ahead of $I_m$.
- **Artificial 2-Phase Rotating Magnetic Field (RMF):** Because $I_m$ and $I_a$ are displaced $90^\circ$ in space and phase-shifted in time, they generate a net rotating magnetic field that starts the rotor automatically.
- **Role of Centrifugal Switch ($SW$):** Once the rotor reaches $75\% - 80\%$ of rated speed, a spring-loaded centrifugal switch disconnects the auxiliary winding (in Split-Phase and Capacitor-Start motors) so the motor runs efficiently on the main winding alone.
- **Four Standard Commercial Types:**
  - **Split-Phase (Resistance-Start):** Thin high-resistance auxiliary coil ($\alpha \approx 30^\circ$ phase split between $I_a$ and $I_m$); low cost, modest starting torque (small pumps, grinders).
  - **Capacitor-Start IM:** Electrolytic capacitor in series with auxiliary coil ($\alpha \approx 80^\circ - 90^\circ$); very high starting torque (refrigerators, air compressors).
  - **Permanent-Split Capacitor (PSC):** Oil-filled capacitor stays permanently in circuit (no centrifugal switch $\to$ silent, reliable $\to$ ceiling fans & air blowers).
  - **Shaded-Pole Motor:** Copper shading ring on salient poles; ultra-cheap, tiny starting torque (hair dryers, small desk fans, electric clocks).

<div class="pdf-svg-card">
<svg viewBox="0 0 740 230" xmlns="http://www.w3.org/2000/svg">
  <rect width="740" height="230" rx="10" fill="#f8fafc"/>
  <!-- Panel (a): Double-Field Revolving Torque Curve -->
  <rect x="16" y="16" width="346" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="189" y="36" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">(a) Double-Field Revolving Torque Curve</text>
  <!-- Axes -->
  <line x1="42" y1="116" x2="338" y2="116" stroke="#475569" stroke-width="1.6"/>
  <line x1="189" y1="48" x2="189" y2="184" stroke="#475569" stroke-width="1.6"/>
  <text x="330" y="110" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">+N<tspan dy="2" font-size="7">s</tspan></text>
  <text x="48" y="110" text-anchor="start" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">−N<tspan dy="2" font-size="7">s</tspan></text>
  <text x="196" y="58" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#1e293b">Torque</text>
  <!-- Forward Torque Tf (blue dashed) -->
  <path d="M 58 100 Q 125 94 189 84 Q 260 66 298 84 L 320 116" fill="none" stroke="#2563eb" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="275" y="66" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#2563eb">T<tspan dy="2" font-size="7.5">f</tspan></text>
  <!-- Backward Torque Tb (orange dashed) -->
  <path d="M 58 116 L 80 148 Q 118 166 189 148 Q 253 138 320 132" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="5 3"/>
  <text x="102" y="170" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#ea580c">T<tspan dy="2" font-size="7.5">b</tspan></text>
  <!-- Net Torque Tnet (green solid, passes through (189,116)) -->
  <path d="M 62 118 Q 108 160 189 116 Q 270 72 316 114" fill="none" stroke="#16a34a" stroke-width="2.6"/>
  <text x="296" y="98" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">T<tspan dy="2" font-size="7.5">net</tspan></text>
  <!-- Standstill origin marker -->
  <circle cx="189" cy="116" r="4.5" fill="#dc2626"/>
  <rect x="96" y="186" width="186" height="20" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="189" y="200" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">At N = 0: T<tspan dy="2" font-size="7">net</tspan><tspan dy="-2"> = T</tspan><tspan dy="2" font-size="7">f</tspan><tspan dy="-2"> − T</tspan><tspan dy="2" font-size="7">b</tspan><tspan dy="-2"> = 0</tspan></text>

  <!-- Panel (b): Capacitor-Start 1-Phase IM + Phasor -->
  <rect x="378" y="16" width="346" height="198" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="551" y="36" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">(b) Capacitor-Start 1-Φ IM &amp; Phasor Split</text>
  <!-- AC Supply -->
  <circle cx="412" cy="116" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <text x="412" y="120" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1e3a8a">1-Φ</text>
  <text x="412" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#475569">230 V AC</text>
  <!-- Main Branch (Top) -->
  <polyline points="412,100 412,68 468,68" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="468" y="56" width="76" height="24" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
  <text x="506" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1e3a8a">Main (I<tspan dy="2" font-size="7">m</tspan><tspan dy="-2">)</tspan></text>
  <polyline points="544,68 584,68 584,116" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Aux + C + SW Branch (Bottom) -->
  <polyline points="412,132 412,162 442,162" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <rect x="442" y="150" width="54" height="24" rx="5" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
  <text x="469" y="166" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#14532d">Aux (I<tspan dy="2" font-size="7">a</tspan><tspan dy="-2">)</tspan></text>
  <line x1="496" y1="162" x2="510" y2="162" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Capacitor symbol -->
  <line x1="510" y1="152" x2="510" y2="172" stroke="#ea580c" stroke-width="2.2"/>
  <line x1="517" y1="152" x2="517" y2="172" stroke="#ea580c" stroke-width="2.2"/>
  <text x="513" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#c2410c">C</text>
  <line x1="517" y1="162" x2="536" y2="162" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Switch SW -->
  <line x1="536" y1="162" x2="554" y2="152" stroke="#dc2626" stroke-width="2"/>
  <text x="546" y="177" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#b91c1c">SW</text>
  <polyline points="556,162 584,162 584,116" fill="none" stroke="#0f172a" stroke-width="1.8"/>
  <!-- Rotor Circle in middle -->
  <circle cx="506" cy="114" r="22" fill="#f1f5f9" stroke="#334155" stroke-width="2"/>
  <text x="506" y="118" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">Rotor</text>
  <!-- Phasor inset on right -->
  <rect x="602" y="54" width="110" height="126" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.4"/>
  <text x="657" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#581c87">Phasor Split</text>
  <line x1="620" y1="112" x2="698" y2="112" stroke="#0f172a" stroke-width="2"/>
  <text x="702" y="115" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#0f172a">V</text>
  <line x1="620" y1="112" x2="660" y2="154" stroke="#2563eb" stroke-width="2.2"/>
  <text x="665" y="158" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#2563eb">I<tspan dy="2" font-size="7">m</tspan></text>
  <line x1="620" y1="112" x2="672" y2="86" stroke="#16a34a" stroke-width="2.2"/>
  <text x="676" y="88" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">I<tspan dy="2" font-size="7">a</tspan></text>
  <text x="657" y="173" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#7e22ce">α ≈ 80°–90°</text>
  <text x="551" y="202" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#15803d">SW opens at ~75%–80% speed → High Starting Torque</text>
</svg>
<div class="pdf-figure-caption">Figure 11: Double-Field Revolving Torque Curve and Capacitor-Start Single-Phase Induction Motor</div>
</div>

#### 10.3 Single-Phase vs. Three-Phase Induction Motor

| Comparison Point | Single-Phase Induction Motor | Three-Phase Induction Motor |
| :--- | :--- | :--- |
| **Supply Required** | 1-Phase AC ($230\text{ V},\; 50\text{ Hz}$) | 3-Phase AC ($415\text{ V},\; 50\text{ Hz}$) |
| **Self-Starting?** | No (needs auxiliary winding / capacitor) | Yes (natural 3-phase RMF) |
| **Power Rating** | Fractional / low power ($< 3\text{ kW}$) | Medium to very high power ($1\text{ kW} - \text{MW}$) |
| **Efficiency & Power Factor** | Lower efficiency & lower power factor | Higher efficiency & better power factor |
| **Typical Usage** | Domestic appliances (fans, fridges, mixers) | Heavy industrial drives (pumps, factories) |

---

### 11. Applications of Transformers and Electrical Machines

| Device / Machine | Key Engineering Characteristic | Major Industrial & Domestic Applications |
| :--- | :--- | :--- |
| **Power & Distribution Transformers** | Steps voltage UP/DOWN at $95\% - 99\%$ efficiency | Long-distance HV grid transmission ($400\text{ kV}$), local substations ($11\text{ kV} \to 415/230\text{ V}$), phone/laptop adapters |
| **Special Transformers (CT, PT, Isolation)** | Current/voltage scaling & galvanic safety | Substation metering & protective relays (**CT** = Current Transformer, **PT** = Potential Transformer), medical isolation, arc welding |
| **DC Shunt Motor** | Nearly constant speed; easy speed control | Lathes, drilling & milling machines, paper mills, wood planers, centrifugal pumps, printing presses |
| **DC Series Motor** | Very high starting torque ($T \propto I_a^2$) | Electric trains & trams, cranes, hoists, elevators, automobile starter motors (never start at no-load!) |
| **DC Compound Motor** | High starting torque + safe no-load speed | Steel rolling mills, heavy stamping/punching presses, shears, large compressors |
| **3-Phase Induction Motor** | Rugged, brushless, self-starting workhorse | Factory pumps, blowers, conveyors, **CNC** (Computer Numerical Control) plants, crushers, hoists (slip-ring type for heavy starts) |
| **1-Phase Induction Motor** | Runs directly on home $230\text{ V}$ single-phase | Ceiling & exhaust fans (PSC), refrigerators & ACs (Cap-Start), washing machines, domestic water pumps, hair dryers (Shaded-Pole) |

---

### 12. Quick Exam-Revision Cheat Sheet (BEEE Unit–2 Master Table)

| Syllabus Topic | Must-Memorize Formula / Fact | High-Yield Exam Tip |
| :--- | :--- | :--- |
| **Magnetic Materials & $B\text{–}H$** | $B = \mu_0 \mu_r H$; Loop Area $\propto$ Hysteresis Loss | Use Soft **CRGO** (Cold-Rolled Grain-Oriented) Silicon Steel for cores; Hard steel for permanent magnets |
| **Transformers** | $E = 4.44 f N \Phi_m$; $K = \frac{N_2}{N_1} = \frac{V_2}{V_1} = \frac{I_1}{I_2}$ | Never works on DC ($\frac{d\Phi}{dt} = 0 \implies$ zero EMF & primary burns out!) |
| **Equivalent Circuit** | Secondary $\to$ Primary: $R_2' = \frac{R_2}{K^2},\; X_2' = \frac{X_2}{K^2}$ | Move shunt branch ($R_0 \parallel X_m$) to left for Approximate Equivalent Circuit |
| **Losses & Max Efficiency** | $P_i = \text{Constant}$; $P_{\text{cu}} \propto x^2$; Max $\eta$ when $P_i = x^2 P_{\text{cu,FL}}$ | Hysteresis cut by Si-Steel; Eddy current cut by thin varnished laminations |
| **OC & SC Tests** | **OC** (LV, rated $V$) $\to P_i, R_0, X_m$; **SC** (HV, $5-10\%$ $V$) $\to P_{\text{cu,FL}}, R_{01}, X_{01}$ | Never mix up which side is open (HV open in OC) or shorted (LV shorted in SC) |
| **DC Motor & Speed Control** | $V = E_b + I_a R_a$; $N \propto \frac{V - I_a R_a}{\Phi}$ | Flux control $\to$ Above base speed; Armature $R$ control $\to$ Below base speed |
| **3-Phase Induction Motor** | $N_s = \frac{120 f}{P}$; $s = \frac{N_s - N}{N_s}$; $f_r = s \cdot f$ | Rotor speed $N$ is always strictly less than $N_s$; swap any 2 phases to reverse |
| **1-Phase Induction Motor** | Double-Field Theory: $T_f = T_b$ at $N = 0 \implies$ Not self-starting | Needs auxiliary winding + capacitor ($90^\circ$ space & phase split) + centrifugal switch |
