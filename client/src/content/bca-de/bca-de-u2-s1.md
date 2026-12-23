# Logic Gates, Universal Gates & Arithmetic Circuits (Half/Full Adder & Subtractor)
> 🟡 **BCA UNIT–II • SECTION 1** | **Syllabus:** OR, AND, NOT, NAND, NOR, XOR and XNOR gates, gate circuits, Half Adder, Half subtractor, Full Adder, Full subtractor.

---

## 1. The 7 Logic Gates (Basic, Universal & Derived)
- Notation: $A, B$ = binary input bits (`0` or `1`), $Y$ = gate output bit, $\cdot$ = logical AND, $+$ = logical OR, $\overline{A}$ = logical NOT (complement of $A$), $\oplus$ = Exclusive-OR (**XOR**), and **IC** = Integrated Circuit.

| Gate | Symbol / Boolean Eq | Truth Condition | IC Number (74xx) | Key Classification |
| :--- | :--- | :--- | :--- | :--- |
| **AND** | $Y = A \cdot B$ | `1` ONLY when ALL inputs are `1` | `7408` | Basic Gate |
| **OR** | $Y = A + B$ | `1` when AT LEAST ONE input is `1` | `7432` | Basic Gate |
| **NOT** | $Y = \overline{A}$ | Inverts input (`0 → 1`, `1 → 0`) | `7404` | Basic Gate (Inverter) |
| **NAND (NOT-AND)** | $Y = \overline{A \cdot B}$ | `0` ONLY when ALL inputs are `1` | `7400` | **Universal Gate** |
| **NOR (NOT-OR)** | $Y = \overline{A + B}$ | `1` ONLY when ALL inputs are `0` | `7402` | **Universal Gate** |
| **XOR (Exclusive-OR)** | $Y = A \oplus B = \overline{A}B + A\overline{B}$ | `1` when inputs **DIFFER** (`0,1` or `1,0`) | `7486` | Arithmetic / Parity Gate |
| **XNOR (Exclusive-NOR)** | $Y = \overline{A \oplus B} = AB + \overline{A}\,\overline{B}$ | `1` when inputs are **EQUAL** (`0,0` or `1,1`) | `74266` | Equality / Comparator Gate |

- **Why NAND and NOR are Universal Gates:** Any Boolean circuit (`NOT`, `AND`, `OR`, `XOR`) can be constructed **purely using only NAND gates** (or purely using only NOR gates), simplifying mass IC fabrication!
  - `NOT` with NAND: tie both inputs $\to \overline{A \cdot A} = \overline{A}$.
  - `AND` with NAND: NAND followed by NAND-NOT (`2` NANDs).
  - `OR` with NAND: invert $A$ and $B$ first, then NAND (`3` NANDs via De Morgan: $\overline{\overline{A}\cdot\overline{B}} = A+B$).

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 COMBINATIONAL ARITHMETIC BUILDING BLOCKS (HALF/FULL ADDER &amp; SUBTRACTOR)</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="185" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="103" y="48" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">Half Adder (HA)</text>
      <text x="103" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Inputs: A, B (2 bits)</text>
      <text x="103" y="94" text-anchor="middle" fill="#67e8f9" font-size="9.5">Sum S = A ⊕ B</text>
      <text x="103" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5">Carry C = A · B</text>
      <text x="103" y="138" text-anchor="middle" fill="#22c55e" font-size="9" font-weight="700">1 XOR + 1 AND Gate</text>

      <rect x="198" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="281" y="48" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Full Adder (FA)</text>
      <text x="281" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Inputs: A, B, Cin (3 bits)</text>
      <text x="281" y="94" text-anchor="middle" fill="#67e8f9" font-size="9.5">S = A ⊕ B ⊕ Cin</text>
      <text x="281" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5">Cout = AB + Cin(A ⊕ B)</text>
      <text x="281" y="138" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">2 Half Adders + 1 OR</text>

      <rect x="376" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="459" y="48" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="800">Half Subtractor (HS)</text>
      <text x="459" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Inputs: A, B (A − B)</text>
      <text x="459" y="94" text-anchor="middle" fill="#67e8f9" font-size="9.5">Diff D = A ⊕ B</text>
      <text x="459" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5">Borrow Bo = A' · B</text>
      <text x="459" y="138" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">1 XOR + 1 NOT + 1 AND</text>

      <rect x="554" y="24" width="166" height="136" rx="10" fill="#0f172a" stroke="#ec4899" stroke-width="2"/>
      <text x="637" y="48" text-anchor="middle" fill="#f9a8d4" font-size="11.5" font-weight="800">Full Subtractor (FS)</text>
      <text x="637" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Inputs: A, B, Bin</text>
      <text x="637" y="94" text-anchor="middle" fill="#67e8f9" font-size="9.5">D = A ⊕ B ⊕ Bin</text>
      <text x="637" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5">Bout = A'B + Bin(A ⊕ B)'</text>
      <text x="637" y="138" text-anchor="middle" fill="#ec4899" font-size="9" font-weight="700">2 Half Sub + 1 OR</text>
    </svg>
  </div>
</div>

---

## 2. Half Adder vs. Full Adder Truth Tables & Equations
- **Half Adder:** Adds 2 single bits $A, B$ to produce Sum ($S$) and Carry ($C$); cannot accept a carry-in from a lower column!
  - $S = A \oplus B$, $C = A \cdot B$.
- **Full Adder:** Adds 3 bits ($A, B$, and Carry-In $C_{\text{in}}$ from a lower stage) to produce Sum ($S$) and Carry-Out ($C_{\text{out}}$ to the next stage), built from **2 Half Adders + 1 OR gate**:
  - $S = A \oplus B \oplus C_{\text{in}}$
  - $C_{\text{out}} = AB + C_{\text{in}}(A \oplus B) = AB + BC_{\text{in}} + AC_{\text{in}}$

| $A$ | $B$ | $C_{\text{in}}$ | Full Adder Sum ($S$) | Full Adder Carry ($C_{\text{out}}$) |
| :---: | :---: | :---: | :---: | :---: |
| `0` | `0` | `0` | `0` | `0` |
| `0` | `0` | `1` | `1` | `0` |
| `0` | `1` | `0` | `1` | `0` |
| `0` | `1` | `1` | `0` | `1` |
| `1` | `0` | `0` | `1` | `0` |
| `1` | `0` | `1` | `0` | `1` |
| `1` | `1` | `0` | `0` | `1` |
| `1` | `1` | `1` | `1` | `1` |

---

## 3. Half Subtractor vs. Full Subtractor Equations
- **Half Subtractor ($A - B$):**
  - Difference $D = A \oplus B$, Borrow $B_{\text{out}} = \overline{A} \cdot B$ (`1` only when $A=0, B=1$).
- **Full Subtractor ($A - B - B_{\text{in}}$, where $B_{\text{in}}$ = Borrow-In bit from a lower stage):**
  - Difference $D = A \oplus B \oplus B_{\text{in}}$
  - Borrow-Out $B_{\text{out}} = \overline{A}B + B_{\text{in}}\overline{(A \oplus B)} = \overline{A}B + \overline{A}B_{\text{in}} + B B_{\text{in}}$.

---

### 🎓 Graded Worked Examples (Unit II — Section 1)

<example level="easy" title="Easy: Implementing NOT, AND & OR Using Only NAND Gates">
**Question:**
Show how to build **(a) NOT**, **(b) AND**, and **(c) OR** gates using only 2-input **NAND** gates (`Universal Gate`), stating exact gate counts.

**Step-by-Step Solution:**
1. **`NOT` Gate (1 NAND):** Connect both inputs to $A$: $\overline{A \cdot A} = \overline{A}$.
2. **`AND` Gate (2 NANDs):** Feed NAND(`A, B`) into a NAND-NOT inverter: $\overline{\overline{A \cdot B}} = A \cdot B$.
3. **`OR` Gate (3 NANDs):** Invert $A$ (1 NAND) and $B$ (1 NAND), then feed $\overline{A}, \overline{B}$ into a 3rd NAND: $\overline{\overline{A}\cdot\overline{B}} = A + B$ (De Morgan!).
</example>

<example level="medium" title="Medium: Building XOR Gate Using Minimum NAND Gates (4 NANDs)">
**Question:**
Construct a 2-input **XOR Gate** ($Y = A \oplus B = \overline{A}B + A\overline{B}$) using exactly **4 NAND gates** and verify all 4 input combinations.

**Step-by-Step Solution:**

<step-diagrams title="4-NAND XOR Gate Construction" badge="4-STEP GATE BUILD">
  <step label="Gate 1" summary="Gate 1 (NAND) takes A, B and produces shared term G1 = (A·B)'">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 1: Shared First NAND Stage G<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> = (A·B)&#x2032;</tspan></text>
      <!-- Inputs A and B -->
      <text x="36" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#2563eb">A</text>
      <text x="36" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#7c3aed">B</text>
      <line x1="50" y1="68" x2="112" y2="68" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="50" y1="132" x2="112" y2="132" stroke="#7c3aed" stroke-width="2.2"/>
      <line x1="112" y1="68" x2="112" y2="92" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="112" y1="132" x2="112" y2="108" stroke="#7c3aed" stroke-width="2.2"/>
      <line x1="112" y1="92" x2="140" y2="92" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="112" y1="108" x2="140" y2="108" stroke="#7c3aed" stroke-width="2.2"/>
      <!-- Active NAND G1 -->
      <path d="M 140 80 L 165 80 A 20 20 0 0 1 165 120 L 140 120 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <circle cx="190" cy="100" r="4.5" fill="#ffffff" stroke="#2563eb" stroke-width="2"/>
      <text x="160" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">G<tspan dy="2.5" font-size="8">1</tspan></text>
      <!-- Output G1 -->
      <line x1="194.5" y1="100" x2="255" y2="100" stroke="#dc2626" stroke-width="2.4"/>
      <rect x="206" y="72" width="84" height="22" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.2"/>
      <text x="248" y="87" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#b91c1c">G<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> = (A·B)&#x2032;</tspan></text>
      <!-- Muted future gates G2, G3, G4 -->
      <path d="M 310 42 L 332 42 A 18 18 0 0 1 332 78 L 310 78 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="354" cy="60" r="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="328" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#94a3b8">G2</text>
      <path d="M 310 122 L 332 122 A 18 18 0 0 1 332 158 L 310 158 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="354" cy="140" r="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="328" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#94a3b8">G3</text>
      <path d="M 445 82 L 467 82 A 18 18 0 0 1 467 118 L 445 118 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="489" cy="100" r="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="463" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#94a3b8">G4</text>
      <text x="405" y="182" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">G1 output feeds both next-stage NAND gates</text>
    </svg>
  </step>
  <step label="Gates 2 &amp; 3" summary="G2 = (A·G1)' = (AB')' and G3 = (B·G1)' = (A'B)' isolate the two half-terms">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 2: Isolate Half-Terms G<tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> &amp; G</tspan><tspan dy="2.5" font-size="8">3</tspan></text>
      <!-- Input rails -->
      <text x="34" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#2563eb">A</text>
      <text x="34" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#7c3aed">B</text>
      <line x1="48" y1="50" x2="292" y2="50" stroke="#2563eb" stroke-width="2.1"/>
      <line x1="48" y1="150" x2="292" y2="150" stroke="#7c3aed" stroke-width="2.1"/>
      <!-- Branch into G1 -->
      <circle cx="88" cy="50" r="3.5" fill="#2563eb"/>
      <circle cx="88" cy="150" r="3.5" fill="#7c3aed"/>
      <polyline points="88,50 88,92 120,92" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="88,150 88,108 120,108" fill="none" stroke="#7c3aed" stroke-width="2"/>
      <!-- G1 -->
      <path d="M 120 80 L 142 80 A 20 20 0 0 1 142 120 L 120 120 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <circle cx="166.5" cy="100" r="4.2" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="138" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1e3a8a">G<tspan dy="2" font-size="7.5">1</tspan></text>
      <!-- G1 split to G2 & G3 -->
      <line x1="171" y1="100" x2="220" y2="100" stroke="#dc2626" stroke-width="2"/>
      <circle cx="220" cy="100" r="3.5" fill="#dc2626"/>
      <polyline points="220,100 220,70 292,70" fill="none" stroke="#dc2626" stroke-width="2"/>
      <polyline points="220,100 220,130 292,130" fill="none" stroke="#dc2626" stroke-width="2"/>
      <!-- G2 -->
      <path d="M 292 42 L 314 42 A 18 18 0 0 1 314 78 L 292 78 Z" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <circle cx="336" cy="60" r="4.2" fill="#ffffff" stroke="#ea580c" stroke-width="1.8"/>
      <text x="310" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#c2410c">G<tspan dy="2" font-size="7.5">2</tspan></text>
      <line x1="340.5" y1="60" x2="400" y2="60" stroke="#ea580c" stroke-width="2.2"/>
      <rect x="352" y="28" width="90" height="22" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.2"/>
      <text x="397" y="43" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">G<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2"> = (A·B&#x2032;)&#x2032;</tspan></text>
      <!-- G3 -->
      <path d="M 292 122 L 314 122 A 18 18 0 0 1 314 158 L 292 158 Z" fill="#f0fdf4" stroke="#16a34a" stroke-width="2.2"/>
      <circle cx="336" cy="140" r="4.2" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
      <text x="310" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">G<tspan dy="2" font-size="7.5">3</tspan></text>
      <line x1="340.5" y1="140" x2="400" y2="140" stroke="#16a34a" stroke-width="2.2"/>
      <rect x="352" y="150" width="90" height="22" rx="6" fill="#f0fdf4" stroke="#16a34a" stroke-width="1.2"/>
      <text x="397" y="165" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">G<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2"> = (A&#x2032;·B)&#x2032;</tspan></text>
      <!-- G4 muted -->
      <path d="M 465 82 L 487 82 A 18 18 0 0 1 487 118 L 465 118 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4 3"/>
      <circle cx="509" cy="100" r="4" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="483" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#94a3b8">G4</text>
    </svg>
  </step>
  <step label="Gate 4 (XOR)" summary="Gate 4 NANDs G2 and G3: ((AB')' · (A'B)')' = AB' + A'B = A ⊕ B">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 3: Final NAND G<tspan dy="2.5" font-size="8">4</tspan><tspan dy="-2.5"> Combines G</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> &amp; G</tspan><tspan dy="2.5" font-size="8">3</tspan><tspan dy="-2.5"> → A ⊕ B</tspan></text>
      <text x="30" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#2563eb">A</text>
      <text x="30" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#7c3aed">B</text>
      <line x1="44" y1="50" x2="262" y2="50" stroke="#2563eb" stroke-width="2"/>
      <line x1="44" y1="150" x2="262" y2="150" stroke="#7c3aed" stroke-width="2"/>
      <circle cx="80" cy="50" r="3.5" fill="#2563eb"/>
      <circle cx="80" cy="150" r="3.5" fill="#7c3aed"/>
      <polyline points="80,50 80,92 108,92" fill="none" stroke="#2563eb" stroke-width="2"/>
      <polyline points="80,150 80,108 108,108" fill="none" stroke="#7c3aed" stroke-width="2"/>
      <!-- G1 -->
      <path d="M 108 80 L 130 80 A 20 20 0 0 1 130 120 L 108 120 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <circle cx="154.5" cy="100" r="4" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="126" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1e3a8a">G<tspan dy="2" font-size="7.5">1</tspan></text>
      <line x1="158.5" y1="100" x2="200" y2="100" stroke="#dc2626" stroke-width="2"/>
      <circle cx="200" cy="100" r="3.5" fill="#dc2626"/>
      <polyline points="200,100 200,70 262,70" fill="none" stroke="#dc2626" stroke-width="2"/>
      <polyline points="200,100 200,130 262,130" fill="none" stroke="#dc2626" stroke-width="2"/>
      <!-- G2 -->
      <path d="M 262 42 L 284 42 A 18 18 0 0 1 284 78 L 262 78 Z" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <circle cx="306" cy="60" r="4" fill="#ffffff" stroke="#ea580c" stroke-width="1.8"/>
      <text x="280" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">G<tspan dy="2" font-size="7.5">2</tspan></text>
      <!-- G3 -->
      <path d="M 262 122 L 284 122 A 18 18 0 0 1 284 158 L 262 158 Z" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
      <circle cx="306" cy="140" r="4" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
      <text x="280" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">G<tspan dy="2" font-size="7.5">3</tspan></text>
      <!-- Wires to G4 -->
      <polyline points="310,60 355,60 355,90 385,90" fill="none" stroke="#ea580c" stroke-width="2.1"/>
      <polyline points="310,140 355,140 355,110 385,110" fill="none" stroke="#16a34a" stroke-width="2.1"/>
      <!-- G4 -->
      <path d="M 385 80 L 408 80 A 20 20 0 0 1 408 120 L 385 120 Z" fill="#ecfdf5" stroke="#059669" stroke-width="2.4"/>
      <circle cx="432.5" cy="100" r="4.5" fill="#ffffff" stroke="#059669" stroke-width="2"/>
      <text x="404" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#065f46">G<tspan dy="2" font-size="7.5">4</tspan></text>
      <!-- Output -->
      <line x1="437" y1="100" x2="466" y2="100" stroke="#059669" stroke-width="2.4"/>
      <rect x="466" y="78" width="100" height="44" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="516" y="97" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">Y = A ⊕ B</text>
      <text x="516" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#15803d">AB&#x2032; + A&#x2032;B</text>
    </svg>
  </step>
  <step label="Truth Check" summary="Verify all 4 input pairs (00→0, 01→1, 10→1, 11→0) across G1, G2, G3, Y">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 4: Gate-by-Gate Truth Verification (4 NANDs Total)</text>
      <rect x="40" y="38" width="500" height="122" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
      <rect x="40" y="38" width="500" height="26" rx="8" fill="#e2e8f0"/>
      <text x="82" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">A</text>
      <text x="148" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#0f172a">B</text>
      <text x="230" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#b91c1c">G<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">=(AB)&#x2032;</tspan></text>
      <text x="322" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#c2410c">G<tspan dy="2" font-size="7.5">2</tspan><tspan dy="-2">=(AG</tspan><tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">)&#x2032;</tspan></text>
      <text x="414" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">G<tspan dy="2" font-size="7.5">3</tspan><tspan dy="-2">=(BG</tspan><tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2">)&#x2032;</tspan></text>
      <text x="500" y="55" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">Y=A⊕B</text>
      <!-- Row 00 -->
      <text x="82" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">0</text>
      <text x="148" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">0</text>
      <text x="230" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">1</text>
      <text x="322" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">1</text>
      <text x="414" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">1</text>
      <text x="500" y="82" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#64748b">0</text>
      <!-- Row 01 -->
      <rect x="42" y="89" width="496" height="23" fill="#ecfdf5"/>
      <text x="82" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">0</text>
      <text x="148" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">1</text>
      <text x="230" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#065f46">1</text>
      <text x="322" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#065f46">1</text>
      <text x="414" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#15803d">0</text>
      <text x="500" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#16a34a">1</text>
      <!-- Row 10 -->
      <rect x="42" y="113" width="496" height="23" fill="#ecfdf5"/>
      <text x="82" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">1</text>
      <text x="148" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#065f46">0</text>
      <text x="230" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#065f46">1</text>
      <text x="322" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#c2410c">0</text>
      <text x="414" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#065f46">1</text>
      <text x="500" y="129" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#16a34a">1</text>
      <!-- Row 11 -->
      <text x="82" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">1</text>
      <text x="148" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">1</text>
      <text x="230" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#b91c1c">0</text>
      <text x="322" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">1</text>
      <text x="414" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">1</text>
      <text x="500" y="152" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#64748b">0</text>
      <rect x="140" y="168" width="300" height="22" rx="6" fill="#eff6ff" stroke="#2563eb"/>
      <text x="290" y="183" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1e3a8a">Minimum Count = 4 NAND Gates (1 × 7400 IC)</text>
    </svg>
  </step>
</step-diagrams>

1. **Gate 1 output:** $G_1 = \overline{A \cdot B}$.
2. **Gate 2 ($G_2$) & Gate 3 ($G_3$):** $G_2 = \overline{A \cdot G_1} = \overline{A} + AB$? Carefully: $G_2 = \overline{A \cdot \overline{AB}} = \overline{A} + AB = \overline{A} + B$? No: by De Morgan $\overline{A \cdot (\overline{A} + \overline{B})} = \overline{A} + AB$! Better written: $A \cdot \overline{AB} = A(\overline{A} + \overline{B}) = A\overline{B}$, so **Gate 2 outputs $G_2 = \overline{A\overline{B}}$**, and **Gate 3 outputs $G_3 = \overline{\overline{A}B}$**.
3. **Gate 4:** NAND(`G2, G3`) $= \overline{\overline{A\overline{B}} \cdot \overline{\overline{A}B}} = A\overline{B} + \overline{A}B = \mathbf{A \oplus B}$.
4. **Gate Count:** Exactly **4 two-input NAND gates**!
</example>

<example level="hard" title="Hard: Proving How Two Half Adders + 1 OR Gate Form a Full Adder">
**Question:**
Derive algebraically how connecting **two Half Adders** (`HA1` and `HA2`) plus one **OR gate** implements a complete **Full Adder ($S, C_{\text{out}}$)**.

**Step-by-Step Solution:**

<step-diagrams title="Full Adder from 2 Half Adders + OR" badge="4-STEP CASCADE">
  <step label="HA1 Stage" summary="HA1 adds A and B → intermediate Sum S1 = A ⊕ B and Carry C1 = A·B">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 1: First Half Adder (HA1) Adds Inputs A &amp; B</text>
      <text x="38" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#2563eb">A</text>
      <text x="38" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#7c3aed">B</text>
      <line x1="52" y1="60" x2="96" y2="60" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="52" y1="100" x2="96" y2="100" stroke="#7c3aed" stroke-width="2.2"/>
      <!-- Active HA1 -->
      <rect x="96" y="42" width="118" height="76" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="155" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#1e3a8a">HA1</text>
      <text x="155" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#2563eb">S<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> = A ⊕ B</tspan></text>
      <text x="155" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#c2410c">C<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> = A·B</tspan></text>
      <!-- Outputs from HA1 -->
      <line x1="214" y1="62" x2="290" y2="62" stroke="#2563eb" stroke-width="2.2"/>
      <text x="252" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1d4ed8">S<tspan dy="2" font-size="7.5">1</tspan></text>
      <polyline points="214,100 245,100 245,152 385,152" fill="none" stroke="#ea580c" stroke-width="2.2"/>
      <text x="315" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#c2410c">C<tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> = A·B</tspan></text>
      <!-- Muted HA2 & OR -->
      <rect x="290" y="42" width="118" height="76" rx="10" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="349" y="84" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#94a3b8">HA2</text>
      <path d="M 455 118 Q 470 140 455 162 Q 492 162 510 140 Q 492 118 455 118 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="480" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#94a3b8">OR</text>
      <text x="290" y="185" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#64748b">HA1 handles A and B; Cin awaits HA2</text>
    </svg>
  </step>
  <step label="HA2 Stage" summary="HA2 adds S1 and Cin → final Sum S = A ⊕ B ⊕ Cin and Carry C2 = (A ⊕ B)·Cin">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 2: Second Half Adder (HA2) Adds S<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> &amp; C</tspan><tspan dy="2.5" font-size="8">in</tspan></text>
      <text x="38" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#2563eb">A</text>
      <text x="38" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#7c3aed">B</text>
      <line x1="50" y1="60" x2="92" y2="60" stroke="#2563eb" stroke-width="2"/>
      <line x1="50" y1="98" x2="92" y2="98" stroke="#7c3aed" stroke-width="2"/>
      <!-- HA1 -->
      <rect x="92" y="42" width="108" height="72" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="146" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">HA1</text>
      <text x="146" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#2563eb">S<tspan dy="2" font-size="7">1</tspan><tspan dy="-2">=A⊕B</tspan></text>
      <!-- S1 to HA2 -->
      <line x1="200" y1="62" x2="275" y2="62" stroke="#2563eb" stroke-width="2.2"/>
      <text x="238" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#1d4ed8">S<tspan dy="2" font-size="7.5">1</tspan></text>
      <!-- Cin to HA2 -->
      <text x="215" y="130" text-anchor="end" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#0d9488">C<tspan dy="2" font-size="7.5">in</tspan></text>
      <polyline points="220,126 248,126 248,98 275,98" fill="none" stroke="#0d9488" stroke-width="2.2"/>
      <!-- C1 wire -->
      <polyline points="200,98 212,98 212,156 445,156" fill="none" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4 2"/>
      <!-- Active HA2 -->
      <rect x="275" y="42" width="122" height="72" rx="10" fill="#faf5ff" stroke="#9333ea" stroke-width="2.4"/>
      <text x="336" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#581c87">HA2</text>
      <text x="336" y="88" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#7e22ce">S = S<tspan dy="2" font-size="7">1</tspan><tspan dy="-2"> ⊕ C</tspan><tspan dy="2" font-size="7">in</tspan></text>
      <text x="336" y="104" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="700" fill="#9333ea">C<tspan dy="2" font-size="7">2</tspan><tspan dy="-2"> = (A⊕B)C</tspan><tspan dy="2" font-size="7">in</tspan></text>
      <!-- Sum S out -->
      <line x1="397" y1="62" x2="440" y2="62" stroke="#16a34a" stroke-width="2.4"/>
      <rect x="440" y="45" width="124" height="34" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="502" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">S = A ⊕ B ⊕ C<tspan dy="2.5" font-size="7.5">in</tspan></text>
      <!-- C2 to muted OR -->
      <polyline points="397,98 422,98 422,128 455,128" fill="none" stroke="#9333ea" stroke-width="2"/>
      <path d="M 450 116 Q 465 142 450 168 Q 490 168 510 142 Q 490 116 450 116 Z" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.6" stroke-dasharray="4 3"/>
      <text x="478" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#94a3b8">OR</text>
    </svg>
  </step>
  <step label="OR Gate" summary="Final OR combines C1 and C2 → Cout = AB + Cin(A ⊕ B)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="22" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 3: Final OR Gate Combines C<tspan dy="2.5" font-size="8">1</tspan><tspan dy="-2.5"> + C</tspan><tspan dy="2.5" font-size="8">2</tspan><tspan dy="-2.5"> → C</tspan><tspan dy="2.5" font-size="8">out</tspan></text>
      <text x="34" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#2563eb">A</text>
      <text x="34" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#7c3aed">B</text>
      <line x1="46" y1="60" x2="82" y2="60" stroke="#2563eb" stroke-width="2"/>
      <line x1="46" y1="96" x2="82" y2="96" stroke="#7c3aed" stroke-width="2"/>
      <rect x="82" y="42" width="94" height="70" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="129" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">HA1</text>
      <text x="129" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" fill="#2563eb">S<tspan dy="2" font-size="7">1</tspan><tspan dy="-2">, C</tspan><tspan dy="2" font-size="7">1</tspan></text>
      <line x1="176" y1="62" x2="246" y2="62" stroke="#2563eb" stroke-width="2"/>
      <text x="210" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#1d4ed8">S<tspan dy="2" font-size="7">1</tspan></text>
      <text x="195" y="128" text-anchor="end" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#0d9488">C<tspan dy="2" font-size="7.5">in</tspan></text>
      <polyline points="200,124 222,124 222,96 246,96" fill="none" stroke="#0d9488" stroke-width="2"/>
      <rect x="246" y="42" width="96" height="70" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>
      <text x="294" y="74" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#581c87">HA2</text>
      <text x="294" y="92" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" fill="#7e22ce">S, C<tspan dy="2" font-size="7">2</tspan></text>
      <line x1="342" y1="62" x2="435" y2="62" stroke="#16a34a" stroke-width="2.2"/>
      <rect x="435" y="46" width="128" height="32" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="499" y="66" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">S = A ⊕ B ⊕ C<tspan dy="2" font-size="7.5">in</tspan></text>
      <!-- C1 and C2 into active OR gate -->
      <polyline points="176,96 188,96 188,158 394,158" fill="none" stroke="#ea580c" stroke-width="2.3"/>
      <text x="295" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#c2410c">C<tspan dy="2" font-size="7">1</tspan><tspan dy="-2"> = AB</tspan></text>
      <polyline points="342,96 364,96 364,132 394,132" fill="none" stroke="#9333ea" stroke-width="2.3"/>
      <text x="364" y="122" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#7e22ce">C<tspan dy="2" font-size="7">2</tspan></text>
      <path d="M 388 120 Q 406 145 388 170 Q 432 170 452 145 Q 432 120 388 120 Z" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <text x="418" y="149" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">OR</text>
      <line x1="452" y1="145" x2="472" y2="145" stroke="#ea580c" stroke-width="2.4"/>
      <rect x="472" y="125" width="96" height="40" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
      <text x="520" y="143" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#9a3412">C<tspan dy="2" font-size="7.5">out</tspan><tspan dy="-2"> = C</tspan><tspan dy="2" font-size="7.5">1</tspan><tspan dy="-2"> + C</tspan><tspan dy="2" font-size="7.5">2</tspan></text>
      <text x="520" y="158" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#c2410c">Full Carry Out</text>
    </svg>
  </step>
  <step label="Boolean Proof" summary="Algebraic collapse: AB + Cin(A'B + AB') = AB + BCin + ACin">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e293b">Step 4: Algebraic Equivalence of Full Adder Carry (C<tspan dy="2.5" font-size="8">out</tspan><tspan dy="-2.5">)</tspan></text>
      <rect x="30" y="38" width="520" height="36" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="290" y="61" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#1e3a8a">1. Expand: C<tspan dy="2" font-size="7.5">out</tspan><tspan dy="-2"> = AB + C</tspan><tspan dy="2" font-size="7.5">in</tspan><tspan dy="-2">(A&#x2032;B + AB&#x2032;) = AB + A&#x2032;BC</tspan><tspan dy="2" font-size="7.5">in</tspan><tspan dy="-2"> + AB&#x2032;C</tspan><tspan dy="2" font-size="7.5">in</tspan></text>
      <rect x="30" y="84" width="520" height="44" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
      <text x="290" y="102" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#581c87">2. Absorption (X + X&#x2032;Y = X + Y): AB + A&#x2032;BC<tspan dy="2" font-size="7.5">in</tspan><tspan dy="-2"> = B(A + A&#x2032;C</tspan><tspan dy="2" font-size="7.5">in</tspan><tspan dy="-2">) = AB + BC</tspan><tspan dy="2" font-size="7.5">in</tspan></text>
      <text x="290" y="120" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" fill="#6b21a8">Similarly with AB + AB&#x2032;C<tspan dy="2" font-size="7.5">in</tspan><tspan dy="-2"> = A(B + B&#x2032;C</tspan><tspan dy="2" font-size="7.5">in</tspan><tspan dy="-2">) = AB + AC</tspan><tspan dy="2" font-size="7.5">in</tspan><tspan dy="-2"> (idempotent AB + AB = AB)</tspan></text>
      <rect x="30" y="138" width="520" height="44" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="290" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">S = A ⊕ B ⊕ C<tspan dy="2" font-size="8">in</tspan><tspan dy="-2">   |   C</tspan><tspan dy="2" font-size="8">out</tspan><tspan dy="-2"> = AB + BC</tspan><tspan dy="2" font-size="8">in</tspan><tspan dy="-2"> + AC</tspan><tspan dy="2" font-size="8">in</tspan></text>
      <text x="290" y="174" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#15803d">2 Half Adders + 1 OR Gate = Complete 3-Bit Full Adder</text>
    </svg>
  </step>
</step-diagrams>

1. **First Half Adder (`HA1` on inputs $A, B$, giving Sum $S_1$ and Carry $C_1$):**
   $$S_1 = A \oplus B, \qquad C_1 = A \cdot B$$
2. **Second Half Adder (`HA2` on inputs $S_1, C_{\text{in}}$, giving Carry $C_2$):**
   $$S = S_1 \oplus C_{\text{in}} = \mathbf{A \oplus B \oplus C_{\text{in}}}$$
   $$C_2 = S_1 \cdot C_{\text{in}} = (A \oplus B)C_{\text{in}}$$
3. **Final OR Gate ($C_{\text{out}} = C_1 + C_2$):**
   $$C_{\text{out}} = AB + C_{\text{in}}(\overline{A}B + A\overline{B}) = AB + \overline{A}BC_{\text{in}} + A\overline{B}C_{\text{in}}$$
   Since $AB + \overline{A}BC_{\text{in}} = B(A + \overline{A}C_{\text{in}}) = B(A + C_{\text{in}}) = AB + BC_{\text{in}}$, similarly simplifying with $A$ gives:
   $$C_{\text{out}} = \mathbf{AB + BC_{\text{in}} + AC_{\text{in}}}$$
</example>


```interactive_lab
{"type":"logic_gate_lab","title":"Interactive Logic Gate & 4-NAND Universal XOR Sandbox","defaultGate":"NAND4_XOR"}
```
