> 🟢 **EXAM WEIGHTAGE:** 22 - 26 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 8.2 K-Map Simplification Rules (Continued) & 3-Variable Example

5. **Step 5 — Overlapping Is Allowed (Redundancy Is Not):** A `1` may be shared by two or more groups if that makes a group larger, but never add a redundant group whose every `1` is already covered by other groups.
6. **Step 6 — Read Out Each Simplified Term:** For each loop, drop any variable that changes between `0` and `1` inside the loop, and keep only variables that stay constant ($1 \to A$, $0 \to \bar{A}$). OR all group terms together.
- **Worked 3-Variable K-Map Example:** Minimize $F(A, B, C) = \Sigma m(0, 2, 4, 5, 6)$
  - **Plot `1`s:** Row $A = 0$ has `1` at $m_0(00), m_2(10)$; Row $A = 1$ has `1` at $m_4(00), m_5(01), m_6(10)$.
  - **Group 1 (Wrap-Around Quad: $\{m_0, m_2, m_4, m_6\}$):** Leftmost column ($BC = 00$) wraps to rightmost column ($BC = 10$) $\to A$ changes, $B$ changes, only $C = 0$ stays constant $\implies \text{Term 1} = \bar{C}$.
  - **Group 2 (Overlapping Pair: $\{m_4, m_5\}$):** Needed to cover $m_5 \to A = 1, B = 0$ stay constant, $C$ changes $\implies \text{Term 2} = A \cdot \bar{B}$.
  - **Minimized Result:** $F(A, B, C) = \bar{C} + A \cdot \bar{B}$.

---

#### 8.3 Don’t Care Conditions ($d$ or $X$) & 4-Variable K-Map Simplification

- **What Is a Don’t Care Condition?** An input combination whose output can safely be either `0` or `1` — either because that input state can never physically occur (e.g., invalid **BCD** codes `1010–1111`) or because the system ignores the output in that state.
- **Notation:** Marked as $X$ (or $d$) inside the K-Map and written as $F = \Sigma m(\dots) + d(\dots)$.
- **Two Golden Rules for Using Don’t Care ($X$) Cells:**
  1. Include an $X$ as `1` **ONLY** when it expands a group of real `1`s into a larger power-of-2 loop (e.g., turning a Pair into a Quad or a Quad into an Octet).
  2. **NEVER** form a group consisting solely of $X$s — any leftover $X$ that does not help cover a real `1` is simply treated as `0` and ignored.
- **Worked 4-Variable K-Map Problem with Don’t Care:** Minimize $F(A, B, C, D) = \Sigma m(0, 2, 4, 6, 8, 10, 15) + d(5, 11, 12, 14)$
  - **Group 1 (Wrap-Around Octet — Col $CD = 00$ + Col $CD = 10$):** Combines real `1`s $\{0, 2, 4, 6, 8, 10\}$ with Don’t Cares $\{12, 14\} \to A, B, C$ all vary, only $D = 0$ stays fixed $\implies \text{Term 1} = \bar{D}$.
  - **Group 2 (Bottom-Right Quad — $\{m_{15}, m_{14}(X), m_{11}(X), m_{10}\}$):** Covers remaining $m_{15}$ using Don’t Cares $\{11, 14\}$ and overlapping $m_{10} \to A = 1, C = 1$ stay fixed, $B, D$ vary $\implies \text{Term 2} = A \cdot C$.
  - **Ignored Don’t Care:** Cell $d(5)$ does not help enlarge any group of `1`s, so it is safely treated as `0`.
  - **Final Minimized Expression:** $F(A, B, C, D) = \bar{D} + A \cdot C$ (only 3 gates instead of 7!).

<div class="pdf-svg-card">
<svg viewBox="0 0 740 240" xmlns="http://www.w3.org/2000/svg">
  <rect width="740" height="240" rx="10" fill="#f8fafc"/>
  <!-- Left Panel: 4-Variable K-Map -->
  <rect x="16" y="14" width="356" height="212" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="194" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">F = Σm(0,2,4,6,8,10,15) + d(5,11,12,14)</text>
  <!-- Headers -->
  <text x="72" y="56" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1e40af">AB \ CD</text>
  <text x="114" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#2563eb">00</text>
  <text x="176" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#475569">01</text>
  <text x="238" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#475569">11</text>
  <text x="300" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#2563eb">10</text>
  <text x="72" y="86" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#475569">00</text>
  <text x="72" y="122" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#475569">01</text>
  <text x="72" y="158" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#475569">11</text>
  <text x="72" y="194" text-anchor="end" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#475569">10</text>
  <!-- Grid cells: x=83..331 (4*62=248), y=64..208 (4*36=144) -->
  <!-- Row 00: 1, 0, 0, 1 -->
  <rect x="83" y="64" width="62" height="36" fill="#eff6ff" stroke="#cbd5e1"/><text x="114" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
  <rect x="145" y="64" width="62" height="36" fill="#ffffff" stroke="#cbd5e1"/><text x="176" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">0</text>
  <rect x="207" y="64" width="62" height="36" fill="#ffffff" stroke="#cbd5e1"/><text x="238" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">0</text>
  <rect x="269" y="64" width="62" height="36" fill="#eff6ff" stroke="#cbd5e1"/><text x="300" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
  <!-- Row 01: 1, X(m5 ignored), 0, 1 -->
  <rect x="83" y="100" width="62" height="36" fill="#eff6ff" stroke="#cbd5e1"/><text x="114" y="123" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
  <rect x="145" y="100" width="62" height="36" fill="#fef2f2" stroke="#fca5a5"/><text x="176" y="123" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#dc2626">X</text>
  <rect x="207" y="100" width="62" height="36" fill="#ffffff" stroke="#cbd5e1"/><text x="238" y="123" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">0</text>
  <rect x="269" y="100" width="62" height="36" fill="#eff6ff" stroke="#cbd5e1"/><text x="300" y="123" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
  <!-- Row 11: X(12), 0, 1(15), X(14) -->
  <rect x="83" y="136" width="62" height="36" fill="#eff6ff" stroke="#cbd5e1"/><text x="114" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#2563eb">X</text>
  <rect x="145" y="136" width="62" height="36" fill="#ffffff" stroke="#cbd5e1"/><text x="176" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">0</text>
  <rect x="207" y="136" width="62" height="36" fill="#ecfdf5" stroke="#cbd5e1"/><text x="238" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">1</text>
  <rect x="269" y="136" width="62" height="36" fill="#ecfdf5" stroke="#cbd5e1"/><text x="300" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">X</text>
  <!-- Row 10: 1(8), 0, X(11), 1(10) -->
  <rect x="83" y="172" width="62" height="36" fill="#eff6ff" stroke="#cbd5e1"/><text x="114" y="195" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
  <rect x="145" y="172" width="62" height="36" fill="#ffffff" stroke="#cbd5e1"/><text x="176" y="195" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" fill="#94a3b8">0</text>
  <rect x="207" y="172" width="62" height="36" fill="#ecfdf5" stroke="#cbd5e1"/><text x="238" y="195" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#15803d">X</text>
  <rect x="269" y="172" width="62" height="36" fill="#ecfdf5" stroke="#cbd5e1"/><text x="300" y="195" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#1d4ed8">1</text>
  <!-- Blue Wrap Octet outlines on Col 00 & Col 10 -->
  <path d="M 140 68 L 88 68 L 88 204 L 140 204" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <path d="M 274 68 L 326 68 L 326 204 L 274 204" fill="none" stroke="#2563eb" stroke-width="2.4"/>
  <path d="M 114 209 Q 207 224 300 209" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4 3"/>
  <!-- Green 2x2 Quad outline {15, 14, 11, 10} -->
  <rect x="212" y="140" width="112" height="62" rx="8" fill="none" stroke="#16a34a" stroke-width="2.4"/>

  <!-- Right Panel: Grouping Summary & Minimized Circuit -->
  <rect x="388" y="14" width="336" height="212" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="556" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">Grouping Summary &amp; Final Circuit</text>
  <!-- Legend Pills -->
  <rect x="404" y="46" width="304" height="58" rx="6" fill="#f8fafc" stroke="#e2e8f0"/>
  <text x="416" y="63" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1d4ed8">• Blue Octet (Wrap CD=00, 10): D′</text>
  <text x="416" y="79" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">• Green Quad {10, 11, 14, 15}: A · C</text>
  <text x="416" y="95" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">• Red X at m<tspan dy="2" font-size="7">5</tspan><tspan dy="-2">: Ignored (= 0)</tspan></text>
  <!-- Logic Circuit -->
  <text x="416" y="130" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">D</text>
  <line x1="430" y1="126" x2="466" y2="126" stroke="#2563eb" stroke-width="2"/>
  <polygon points="466,116 466,136 488,126" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
  <circle cx="492" cy="126" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
  <polyline points="496,126 550,126 550,138 574,138" fill="none" stroke="#2563eb" stroke-width="2"/>
  <text x="524" y="120" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#1d4ed8">D′</text>
  <text x="416" y="160" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">A</text>
  <text x="416" y="182" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">C</text>
  <line x1="430" y1="156" x2="478" y2="156" stroke="#16a34a" stroke-width="2"/>
  <line x1="430" y1="178" x2="478" y2="178" stroke="#16a34a" stroke-width="2"/>
  <path d="M 478 148 L 502 148 A 18 18 0 0 1 502 184 L 478 184 Z" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
  <text x="496" y="170" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#14532d">AND</text>
  <polyline points="520,166 550,166 550,154 574,154" fill="none" stroke="#16a34a" stroke-width="2"/>
  <path d="M 568 128 Q 582 146 568 164 L 594 164 Q 618 146 594 128 Z" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
  <text x="590" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#9a3412">OR</text>
  <line x1="608" y1="146" x2="634" y2="146" stroke="#0f172a" stroke-width="2.2"/>
  <text x="642" y="150" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#0f172a">F</text>
  <rect x="424" y="194" width="264" height="22" rx="5" fill="#ecfdf5" stroke="#16a34a"/>
  <text x="556" y="209" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">Minimized: F = D′ + A · C</text>
</svg>
<div class="pdf-figure-caption">Figure 8: Solved 4-Variable K-Map with Don’t Care Conditions (X) and Resulting Minimized Gate Circuit</div>
</div>

---

### 9. Industrial Use of Logic Circuits

#### 9.1 Why Industries Rely on Digital Logic Circuits

- **Deterministic Safety:** Logic gates evaluate sensor conditions instantaneously (nanosecond response) with zero human hesitation.
- **High Noise Immunity:** Binary HIGH/LOW signals resist electromagnetic interference generated by heavy industrial motors and welding equipment.
- **Low Cost & Easy Expansion:** Combinational gate networks and **PLCs** (Programmable Logic Controllers) replace bulky electromechanical relay racks.

#### 9.2 Five Major Real-World Industrial Applications

1. **Machine Safety Interlock Systems (AND + NOT Logic):**
   - A heavy hydraulic press or **CNC** (Computer Numerical Control) cutter starts ($M = 1$) **ONLY IF** the protective safety guard is closed ($G = 1$), both two-hand start buttons are pressed ($S = 1$), AND the emergency-stop button is NOT pressed ($E = 0 \implies \bar{E} = 1$).
   - **Boolean Logic:** $M = G \cdot S \cdot \bar{E}$ — instantly halts the machine if any safety condition fails.
2. **Plant Fault Detection & Alarm Annunciators (OR / NAND Logic):**
   - In a chemical plant or power transformer, an alarm siren sounds ($A = 1$) whenever over-temperature ($T = 1$) OR over-pressure ($P = 1$) OR low coolant level ($L = 1$) is triggered.
   - **Boolean Logic:** $A = T + P + L$ (or $A = E + T$ for Emergency-Stop + Over-Temp fault).
3. **Automated Tank Liquid-Level & Boiler Control (SOP/K-Map Logic):**
   - Level, temperature, and flow sensors output binary `0/1` signals into a K-Map minimized combinational logic circuit that automatically turns inlet valves, heaters, or drainage pumps ON/OFF.
4. **Programmable Logic Controllers (PLCs) & Factory Assembly Lines:**
   - Industrial conveyors, robotic sorting arms, bottling lines, and elevator controllers execute Boolean AND/OR/NOT ladder logic inside PLCs to coordinate optical sensors, limit switches, and pneumatic actuators.
5. **Data Integrity (XOR/XNOR) & Fault-Tolerant Majority Voting Systems:**
   - **Error Checking (XOR/XNOR):** Industrial communication buses use XOR/XNOR parity generators and comparators to detect bit errors caused by factory electrical noise.
   - **Triple-Modular Majority Voting (Aerospace / Nuclear Plants):** Three redundant sensors ($A, B, C$) feed the majority logic circuit $Y = A \cdot B + B \cdot C + A \cdot C$ — guaranteeing safe shutdown if any 2 out of 3 sensors agree.

<div class="pdf-svg-card">
<svg viewBox="0 0 740 210" xmlns="http://www.w3.org/2000/svg">
  <rect width="740" height="210" rx="10" fill="#f8fafc"/>
  <!-- Column headers -->
  <rect x="18" y="14" width="186" height="24" rx="5" fill="#eff6ff" stroke="#2563eb"/>
  <text x="111" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1e3a8a">1. Plant Sensors</text>
  <rect x="228" y="14" width="268" height="24" rx="5" fill="#fff7ed" stroke="#ea580c"/>
  <text x="362" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#9a3412">2. Combinational Logic</text>
  <rect x="520" y="14" width="202" height="24" rx="5" fill="#ecfdf5" stroke="#16a34a"/>
  <text x="621" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#14532d">3. Industrial Actuators</text>

  <!-- Sensor labels & wires -->
  <rect x="22" y="48" width="178" height="26" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="111" y="65" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">Guard Closed (G)</text>
  <rect x="22" y="82" width="178" height="26" rx="5" fill="#ffffff" stroke="#cbd5e1"/>
  <text x="111" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#0f172a">Start Button (S)</text>
  <rect x="22" y="122" width="178" height="26" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="111" y="139" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#b91c1c">E-Stop Pressed (E)</text>
  <rect x="22" y="160" width="178" height="26" rx="5" fill="#fef2f2" stroke="#fca5a5"/>
  <text x="111" y="177" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#b91c1c">Over-Temp Fault (T)</text>

  <!-- Wires to AND gate -->
  <polyline points="200,61 320,61 320,76 350,76" fill="none" stroke="#2563eb" stroke-width="2"/>
  <line x1="200" y1="95" x2="350" y2="95" stroke="#2563eb" stroke-width="2"/>
  <!-- E split: top inverted to AND, bottom direct to OR -->
  <line x1="200" y1="135" x2="246" y2="135" stroke="#dc2626" stroke-width="2"/>
  <circle cx="246" cy="135" r="3.5" fill="#dc2626"/>
  <polyline points="246,135 246,112 276,112" fill="none" stroke="#dc2626" stroke-width="2"/>
  <!-- NOT gate on E -->
  <polygon points="276,102 276,122 296,112" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
  <circle cx="300" cy="112" r="3.5" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
  <line x1="304" y1="112" x2="350" y2="112" stroke="#2563eb" stroke-width="2"/>
  <text x="326" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#b91c1c">E′</text>

  <!-- AND Gate -->
  <path d="M 350 68 L 380 68 A 26 26 0 0 1 380 120 L 350 120 Z" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
  <text x="374" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#14532d">AND</text>
  <line x1="406" y1="94" x2="520" y2="94" stroke="#16a34a" stroke-width="2.4"/>
  <text x="462" y="86" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">M = G·S·E′</text>

  <!-- Wires to OR gate -->
  <polyline points="246,135 246,148 354,148" fill="none" stroke="#dc2626" stroke-width="2"/>
  <line x1="200" y1="173" x2="354" y2="173" stroke="#dc2626" stroke-width="2"/>
  <!-- OR Gate -->
  <path d="M 348 138 Q 364 160 348 182 L 380 182 Q 408 160 380 138 Z" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
  <text x="374" y="164" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#9a3412">OR</text>
  <line x1="396" y1="160" x2="520" y2="160" stroke="#dc2626" stroke-width="2.4"/>
  <text x="462" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#b91c1c">A = E + T</text>

  <!-- Actuators -->
  <rect x="520" y="68" width="202" height="46" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
  <text x="621" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#14532d">Machine Motor ON</text>
  <text x="621" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#15803d">(Safe Interlock)</text>
  <rect x="520" y="136" width="202" height="46" rx="7" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
  <text x="621" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#991b1b">Plant Alarm Siren</text>
  <text x="621" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#b91c1c">(Fault Annunciator)</text>
</svg>
<div class="pdf-figure-caption">Figure 9: Practical Industrial Safety Interlock (Motor Run) and Fault Alarm Logic Circuit</div>
</div>

---

### 10. Quick Exam-Revision Summary Table (Unit–4 Cheat Sheet)

| Syllabus Topic | Key Rule / Formula | High-Yield Exam Tip |
| :--- | :--- | :--- |
| **Number Conversions** | **Dec $\to$ Base $r$:** $\div r$ (Int), $\times r$ (Frac); Bin $\leftrightarrow$ Oct (3 bits); Bin $\leftrightarrow$ Hex (4 bits) | Always convert Octal $\leftrightarrow$ Hex via the Binary bridge; pad zeros outward from radix point |
| **BCD & Excess-3** | **8421 BCD:** 4 bits per decimal digit; **XS-3:** $\text{BCD} + 0011$ ($+3$) | BCD sum $> 9$ or carry $\to$ add $0110$ ($+6$); XS-3 is unweighted & self-complementing |
| **Boolean & De Morgan** | $\overline{A + B} = \bar{A}\cdot\bar{B}$ \| $\overline{A \cdot B} = \bar{A} + \bar{B}$ | Remember Boolean-only Distributive Law: $A + B\cdot C = (A+B)(A+C)$ |
| **7 Logic Gates** | **Universal:** NAND, NOR; **XOR:** $A\bar{B} + \bar{A}B$; **XNOR:** $AB + \bar{A}\bar{B}$ | XOR detects inequality (odd 1s); XNOR detects equality |
| **SOP, POS, Canonical** | $\text{SOP} = \Sigma m$ (where $F=1$); $\text{POS} = \Pi M$ (where $F=0$) | In Max-terms ($M_i$), $0 =$ uncomplemented and $1 =$ complemented |
| **K-Maps & Don’t Care** | **Gray order:** `00, 01, 11, 10`; **Group sizes:** `16, 8, 4, 2, 1` | Use $X$ only to enlarge groups of real `1`s; never form an $X$-only group |
| **Industrial Logic** | **Interlock:** $M = G \cdot S \cdot \bar{E}$; **Alarm:** $A = E + T$ | Mention safety interlocks, alarms, PLCs, parity checkers, and majority voting |
