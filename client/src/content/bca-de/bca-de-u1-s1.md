# Number Systems, Base Conversions & Binary Codes
> 🟢 **BCA UNIT–I • SECTION 1** | **Syllabus:** Decimal, Binary, Octal, Hexadecimal Numbers, their addition, subtraction and multiplication, Base conversions, Number code: 8421, BCD, X-3, Grey (Gray), ASCII, EBCDIC.

---

## 1. Positional Number Systems (Radix $2, 8, 10, 16$)
- Every positional system represents numbers as sums of digits multiplied by powers of its **Base / Radix ($r$)** relative to the radix point, where $d_i$ = digit at position $i$ ($i \ge 0$ left of the radix point, $i < 0$ right of it) and $n$ = number of integer digits ($\sum_i$ = sum over all digit positions):
  $$(d_{n-1}\dots d_1 d_0 . d_{-1} d_{-2})_r = \sum_{i} d_i \cdot r^i$$

| Number System | Base ($r$) | Valid Digits / Symbols | Typical Role in Digital Computing |
| :--- | :--- | :--- | :--- |
| **Binary** | $2$ | `0, 1` (bits) | Native hardware voltage states (`LOW` = 0, `HIGH` = 1) |
| **Octal** | $8$ | `0, 1, 2, 3, 4, 5, 6, 7` | Groups **3 binary bits** (`000`–`111`); Unix `chmod` permissions |
| **Decimal** | $10$ | `0`–`9` | Everyday human arithmetic & display |
| **Hexadecimal** | $16$ | `0`–`9`, `A`(10), `B`(11), `C`(12), `D`(13), `E`(14), `F`(15) | Groups **4 binary bits (nibble)** (`0000`–`1111`); **RAM** (Random Access Memory) addresses, **MAC** (Media Access Control) addresses, **RGB** (Red-Green-Blue) colors |

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 BASE CONVERSION HIGHWAY &amp; BIT-GROUPING SHORTCUTS</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 175" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="175" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="24" y="34" width="150" height="106" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="99" y="60" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="800">Decimal (Base 10)</text>
      <text x="99" y="84" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Int: Divide by r (Rem ↑)</text>
      <text x="99" y="102" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Frac: Multiply by r (Int ↓)</text>
      <text x="99" y="124" text-anchor="middle" fill="#f59e0b" font-size="9" font-weight="700">Positional Sum → Dec</text>

      <line x1="176" y1="87" x2="232" y2="87" stroke="#38bdf8" stroke-width="2.5"/>
      <polygon points="228,81 240,87 228,93" fill="#38bdf8"/>

      <rect x="242" y="34" width="156" height="106" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="320" y="60" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Binary (Base 2)</text>
      <text x="320" y="84" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Central Bit Bridge</text>
      <text x="320" y="102" text-anchor="middle" fill="#67e8f9" font-size="9.5">0 / 1 Voltage States</text>
      <text x="320" y="124" text-anchor="middle" fill="#38bdf8" font-size="9" font-weight="700">Weights: 8, 4, 2, 1</text>

      <line x1="400" y1="62" x2="480" y2="52" stroke="#22c55e" stroke-width="2.2"/>
      <polygon points="476,47 487,51 477,58" fill="#22c55e"/>
      <text x="440" y="45" text-anchor="middle" fill="#86efac" font-size="9" font-weight="700">3 Bits</text>

      <line x1="400" y1="112" x2="480" y2="122" stroke="#a855f7" stroke-width="2.2"/>
      <polygon points="477,116 487,123 476,127" fill="#a855f7"/>
      <text x="440" y="136" text-anchor="middle" fill="#d8b4fe" font-size="9" font-weight="700">4 Bits</text>

      <rect x="490" y="22" width="224" height="58" rx="9" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="602" y="46" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">Octal (Base 8)</text>
      <text x="602" y="64" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Group 3 bits left/right of point</text>

      <rect x="490" y="96" width="224" height="58" rx="9" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="602" y="120" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="800">Hexadecimal (Base 16)</text>
      <text x="602" y="138" text-anchor="middle" fill="#cbd5e1" font-size="9.5">Group 4 bits (A=10 ... F=15)</text>
    </svg>
  </div>
</div>

---

## 2. Base Conversions & Arithmetic Rules
1. **Any Base ($r$) $\to$ Decimal:** Multiply each digit by $r^i$ and sum (e.g., $(1011.1)_2 = 8 + 0 + 2 + 1 + 0.5 = 11.5_{10}$).
2. **Decimal $\to$ Base ($r$):**
   - **Integer part:** Repeatedly divide by $r$ and read remainders **Bottom-to-Top**.
   - **Fractional part:** Repeatedly multiply fraction by $r$ and read carried integers **Top-to-Bottom**.
3. **Direct Binary $\leftrightarrow$ Octal / Hex:**
   - **Binary $\to$ Octal:** Pad & group in **3s** (`000`–`111`). Example: `110101₂` $\to$ `110 101` = `65₈`.
   - **Binary $\to$ Hex:** Pad & group in **4s** (`0000`–`1111`). Example: `110101₂` $\to$ `0011 0101` = `35₁₆`.
   - **Octal $\leftrightarrow$ Hex:** Convert **via Binary** (Octal $\to$ 3-bit Binary $\to$ 4-bit Hex).
4. **Addition, Subtraction & Multiplication in Binary / Octal / Hex:**
   - Whenever a column sum $\ge r$, write $(\text{sum} - r)$ and carry `1` to the next column (e.g., Binary `1+1 = 0` carry `1`; Octal `6+5 = 11 = 3` carry `1`; Hex `B(11)+7 = 18 = 2` carry `1`).
   - Whenever borrowing during subtraction in Base $r$, add **`+r`** to the borrowing digit (Decimal `+10`, Binary `+2`, Octal `+8`, Hex `+16`).

---

## 3. Digital & Alphanumeric Number Codes (`8421`, `BCD`, `Excess-3`, `Gray`, `ASCII`, `EBCDIC`)

| Code Name | Classification | Key Rule / Weighting & Purpose | Example (`5₁₀` / `'A'`) |
| :--- | :--- | :--- | :--- |
| **8421 BCD** (**Binary-Coded Decimal**) | **Weighted** ($8, 4, 2, 1$) | Encodes each decimal digit `0–9` into 4 binary bits (`1010`–`1111` invalid!) | `25₁₀` $\to$ `0010 0101` |
| **Excess-3 (X-3)** | **Unweighted, Self-Complementing** | Add **`3` (`0011`)** to every decimal digit, then convert to 4-bit binary (simplifies 9's complement!) | `5₁₀` $\to$ `5+3=8` $\to$ `1000` |
| **Gray (Grey) Code** | **Unweighted, Unit-Distance** | Adjacent numbers differ in **only 1 bit** $\implies$ prevents glitch errors in optical shaft encoders & **K-Maps** (Karnaugh Maps) | `3₁₀` (`010`) $\to$ `4₁₀` (`110`, 1-bit flip!) |
| **ASCII** (**American Standard Code for Information Interchange**) | **Alphanumeric** (7-bit / 8-bit) | Standard keyboard/PC character encoding (`'A'=65`, `'a'=97`, `'0'=48`) | `'A'` $\to$ `65₁₀` = `1000001₂` (`41₁₆`) |
| **EBCDIC** | **Alphanumeric** (8-bit) | **Extended BCD Interchange Code** (256 chars) developed by **IBM** for Mainframes | `'A'` $\to$ `193₁₀` (`C1₁₆`) |

### Binary ↔ Gray Code Conversion Formula
- Here $B_n \dots B_0$ = Binary bits and $G_n \dots G_0$ = Gray code bits (from leftmost **MSB** = Most Significant Bit at index $n$ down to rightmost bit at index $0$), and **XOR** ($\oplus$, Exclusive-OR) outputs `1` when two bits differ and `0` when they match:
- **Binary ($B_n \dots B_0$) $\to$ Gray ($G_n \dots G_0$):** Keep MSB $G_n = B_n$, then XOR adjacent bits: $G_i = B_{i+1} \oplus B_i$.
- **Gray ($G_n \dots G_0$) $\to$ Binary ($B_n \dots B_0$):** Keep MSB $B_n = G_n$, then XOR running Binary with next Gray bit: $B_i = B_{i+1} \oplus G_i$.

---

### 🎓 Graded Worked Examples (Unit I — Section 1)

<example level="easy" title="Easy: Decimal-Fraction Conversion & Binary-to-Octal/Hex Shortcut">
**Question:**
Convert $(25.625)_{10}$ to **Binary**, and then express that binary result directly in **Octal** and **Hexadecimal**.

**Step-by-Step Solution:**
1. **Integer Part ($25_{10} \to \text{Binary}$):**
   - $25 / 2 = 12$ rem **1**, $12 / 2 = 6$ rem **0**, $6 / 2 = 3$ rem **0**, $3 / 2 = 1$ rem **1**, $1 / 2 = 0$ rem **1**.
   - Read bottom-up: $(11001)_2$.
2. **Fractional Part ($0.625_{10} \to \text{Binary}$):**
   - $0.625 \times 2 = 1.25 \implies$ int **1**; $0.25 \times 2 = 0.50 \implies$ int **0**; $0.50 \times 2 = 1.00 \implies$ int **1**.
   - Read top-down: $(.101)_2$.
   - Combined Binary: **$(11001.101)_2$**.
3. **Direct Octal (3-bit groups):** Pad left with zero $\to$ `011 001 . 101` = **$(31.5)_8$**.
4. **Direct Hexadecimal (4-bit groups):** Pad $\to$ `0001 1001 . 1010` = **$(19.\text{A})_{16}$**.
</example>

<example level="medium" title="Medium: Arithmetic in Binary, Octal & Hexadecimal">
**Question:**
Perform the following operations directly in their own number bases:
(a) Add $(746)_8 + (357)_8$, and (b) Subtract $(4\text{A}3)_{16} - (1\text{C}8)_{16}$.

**Step-by-Step Solution:**
1. **Octal Addition (`746 + 357` base 8):**
   - Units: $6 + 7 = 13 = 8 + 5 \implies$ write **5**, carry **1**.
   - Eights: $1 + 4 + 5 = 10 = 8 + 2 \implies$ write **2**, carry **1**.
   - Sixty-fours: $1 + 7 + 3 = 11 = 8 + 3 \implies$ write **3**, carry **1**.
   - Sum = **$(1325)_8$**.
2. **Hex Subtraction (`4A3 - 1C8` base 16):**
   - Units: $3 < 8 \implies$ borrow `1` (`+16`) from `A(10)` making it `9`: $(3 + 16) - 8 = 11$ (**`B`**).
   - Sixteens: $9 < C(12) \implies$ borrow `1` (`+16`) from `4` making it `3`: $(9 + 16) - 12 = 13$ (**`D`**).
   - 256s: $3 - 1 = 2$.
   - Difference = **$(2\text{DB})_{16}$**.
</example>

<example level="hard" title="Hard: Encoding Decimal 49 in 8421 BCD, Excess-3 & Converting Binary to Gray">
**Question:**
Encode decimal $49_{10}$ into **(a) 8421 BCD** and **(b) Excess-3 (X-3)**, then convert binary $(10110)_2$ into **Gray Code** and verify back to Binary.

**Step-by-Step Solution:**
1. **8421 BCD of $49_{10}$:** Encode digit `4` (`0100`) and `9` (`1001`) $\implies$ **`0100 1001` (BCD)**.
2. **Excess-3 of $49_{10}$:** Add `3` to each digit (`4+3=7` and `9+3=12`):
   - `7` $\to$ `0111`, `12` $\to$ `1100` $\implies$ **`0111 1100` (X-3)**.
3. **Binary `10110` $\to$ Gray:**
   - $G_4 = B_4 = \mathbf{1}$
   - $G_3 = 1 \oplus 0 = \mathbf{1}$, $G_2 = 0 \oplus 1 = \mathbf{1}$, $G_1 = 1 \oplus 1 = \mathbf{0}$, $G_0 = 1 \oplus 0 = \mathbf{1}$.
   - Gray Code = **$(11101)_G$**.
4. **Verify Gray `11101` $\to$ Binary:** $B_4 = 1$, $B_3 = 1 \oplus 1 = 0$, $B_2 = 0 \oplus 1 = 1$, $B_1 = 1 \oplus 0 = 1$, $B_0 = 1 \oplus 1 = 0$ $\implies$ **`10110`** (Matches!).
</example>
