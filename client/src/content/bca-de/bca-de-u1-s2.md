# Basic Computer Arithmetic (Complement Subtraction, Binary Multiplication & Division)
> 🟢 **BCA UNIT–I • SECTION 2** | **Syllabus:** Addition, Complement subtraction (Base's / r's and (Base−1)'s / (r−1)'s complements: 1's, 2's, 9's, 10's), Binary Operations (multiplication and division).

---

## 1. Complement Systems (`(r−1)'s` vs. `r's` Complement)
- Digital hardware avoids building separate subtractor circuits by converting $A - B$ (where $A$ = minuend and $B$ = subtrahend) into **Addition using Complements** (`A + Complement(B)`).
- For any Base $r$ and an $n$-digit number $N$:
  1. **Diminished Radix Complement (`(Base − 1)'s` Complement):**
     $$(r - 1)\text{'s Comp}(N) = (r^n - 1) - N$$
     - **Binary (`1's` Complement):** Simply invert every bit (`0 → 1`, `1 → 0`).
     - **Decimal (`9's` Complement):** Subtract each digit from `9`.
  2. **Radix Complement (`Base's` / `r's` Complement):**
     $$r\text{'s Comp}(N) = r^n - N = [(r - 1)\text{'s Comp}(N)] + 1$$
     - **Binary (`2's` Complement):** Invert all bits (`1's Comp`) and **add `1`** (or keep right-most `1` & all trailing `0`s unchanged, flip everything left of it!).
     - **Decimal (`10's` Complement):** `9's Complement + 1`.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 COMPLEMENT SUBTRACTION DECISION WORKFLOW (A − B)</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 165" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="165" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="24" width="214" height="116" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="127" y="48" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Step 1: Compute A − B</text>
      <text x="127" y="72" text-anchor="middle" fill="#cbd5e1" font-size="9.8">Take n-bit r's or (r−1)'s</text>
      <text x="127" y="90" text-anchor="middle" fill="#cbd5e1" font-size="9.8">complement of B and ADD to A</text>
      <text x="127" y="114" text-anchor="middle" fill="#67e8f9" font-size="9.5" font-weight="700">Check End-Around Carry</text>

      <rect x="260" y="24" width="222" height="116" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="371" y="48" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">If Carry = 1 (A ≥ B)</text>
      <text x="371" y="74" text-anchor="middle" fill="#cbd5e1" font-size="9.8">• r's (2's / 10's): DISCARD carry</text>
      <text x="371" y="94" text-anchor="middle" fill="#cbd5e1" font-size="9.8">• (r−1)'s (1's / 9's): ADD carry</text>
      <text x="371" y="116" text-anchor="middle" fill="#22c55e" font-size="9.5" font-weight="700">Result is POSITIVE (+)</text>

      <rect x="506" y="24" width="214" height="116" rx="10" fill="#0f172a" stroke="#f43f5e" stroke-width="2"/>
      <text x="613" y="48" text-anchor="middle" fill="#fda4af" font-size="11.5" font-weight="800">If Carry = 0 (A &lt; B)</text>
      <text x="613" y="74" text-anchor="middle" fill="#cbd5e1" font-size="9.8">Take the same complement</text>
      <text x="613" y="94" text-anchor="middle" fill="#cbd5e1" font-size="9.8">of the summed result again</text>
      <text x="613" y="116" text-anchor="middle" fill="#f43f5e" font-size="9.5" font-weight="700">Result is NEGATIVE (−)</text>
    </svg>
  </div>
</div>

---

## 2. Subtraction Rules Using `r's` (2's / 10's) vs. `(r−1)'s` (1's / 9's) Complements

| Method | When End Carry = `1` (`A ≥ B`) | When End Carry = `0` (`A < B`) | Hardware Advantage |
| :--- | :--- | :--- | :--- |
| **`2's` / `10's` (`r's`) Complement** | **Discard the end carry**; remaining $n$ digits give exact `+` answer | **No carry:** Take `r's` complement of sum and prefix **`−` sign** | **Single `+0` zero representation!** Preferred in all modern **CPUs** (Central Processing Units) |
| **`1's` / `9's` (`(r−1)'s`) Complement** | **End-Around Carry:** Add carry `1` to **LSB** (Least Significant Bit, rightmost lowest-weight bit) of result (`+` answer) | **No carry:** Take `(r-1)'s` complement of sum and prefix **`−` sign** | Has two zeros (`0000` and `1111` in 4-bit 1's comp) |

---

## 3. Binary Multiplication & Binary Division
- **Binary Addition Truth Rules:**
  - $0 + 0 = 0$, $0 + 1 = 1$, $1 + 0 = 1$, $1 + 1 = \mathbf{0}$ (**Carry `1`**), $1 + 1 + 1 = \mathbf{1}$ (**Carry `1`**).
- **Binary Multiplication Rules (Shift-and-Add):**
  - $0 \times 0 = 0$, $0 \times 1 = 0$, $1 \times 0 = 0$, $1 \times 1 = 1$.
  - For each bit of the Multiplier from right to left: if bit is `1`, write Multiplicand shifted left by that bit's position; if `0`, write zeros; then sum all partial products.
- **Binary Division Rules (Long Shift-and-Subtract):**
  - Scan Dividend bits from left (MSB) to right.
  - Whenever current partial dividend $\ge \text{Divisor}$, write **`1`** in Quotient and subtract Divisor (`2's comp` or direct borrow); otherwise write **`0`** and bring down the next dividend bit.

---

### 🎓 Graded Worked Examples (Unit I — Section 2)

<example level="easy" title="Easy: Binary Subtraction Using 1's Complement (Both Positive & Negative Cases)">
**Question:**
Subtract using **5-bit 1's Complement**: (a) $21 - 12$ (`10101 - 01100`), and (b) $12 - 21$ (`01100 - 10101`).

**Step-by-Step Solution:**
1. **(a) $10101 - 01100$:**
   - 1's Complement of $B = 01100$ is `10011`.
   - Add: $10101 + 10011 = \mathbf{1}\,01000$ (End-Around Carry = `1`).
   - Add carry `1` to LSB: $01000 + 1 = \mathbf{+01001_2} = +9_{10}$.
2. **(b) $01100 - 10101$:**
   - 1's Complement of $B = 10101$ is `01010`.
   - Add: $01100 + 01010 = 10110$ (**No Carry = 0** $\implies$ Negative!).
   - Take 1's Complement of `10110` $\to$ **`-01001₂` (`-9₁₀`)**.
</example>

<example level="medium" title="Medium: Decimal 10's & Binary 2's Complement Subtraction">
**Question:**
Compute **(a)** $325 - 782$ using **10's Complement**, and **(b)** $11010 - 10011$ using **2's Complement**.

**Step-by-Step Solution:**
1. **(a) $325 - 782$ (3 digits, 10's Comp):**
   - 9's comp of $782 = 999 - 782 = 217 \implies$ 10's comp $= 217 + 1 = 218$.
   - Add: $325 + 218 = 543$ (**No Carry** $\implies$ Negative result!).
   - Take 10's comp of $543$: $(999 - 543) + 1 = 456 + 1 = 457 \implies \mathbf{-457}$.
2. **(b) $11010 - 10011$ (5-bit 2's Comp):**
   - 1's comp of `10011` is `01100` $\implies$ 2's comp $= 01100 + 1 = 01101$.
   - Add: $11010 + 01101 = \mathbf{1}\,00111$.
   - Carry = `1`: Discard carry $\implies \mathbf{+00111_2 = +7_{10}}$.
</example>

<example level="hard" title="Hard: Step-by-Step Binary Multiplication & Binary Division Verification">
**Question:**
Compute **(a)** $1011_2 \times 1101_2$ ($11 \times 13$) and **(b)** Divide $110101_2 \div 101_2$ ($53 \div 5$) showing Quotient and Remainder.

**Step-by-Step Solution:**
1. **Binary Multiplication (`1011 × 1101`):**
   - Bit 0 (`1`): `0001011` ($11 \times 1$)
   - Bit 1 (`0`): `0000000` (shifted 1)
   - Bit 2 (`1`): `0101100` ($11 \times 4 = 44$)
   - Bit 3 (`1`): `1011000` ($11 \times 8 = 88$)
   - Sum Partial Products: `0001011 + 0101100 = 0110111`; `+ 1011000 =` **`10001111₂`** ($143_{10}$).
2. **Binary Division (`110101 ÷ 101`):**
   - First 3 bits `110 >= 101`: Quotient bit **`1`**, Remainder `110 - 101 = 1`.
   - Bring down `1` $\to$ `11 < 101`: Quotient bit **`0`**.
   - Bring down `0` $\to$ `110 >= 101`: Quotient bit **`1`**, Remainder `110 - 101 = 1`.
   - Bring down `1` $\to$ `11 < 101`: Quotient bit **`0`**, final Remainder = **`11₂` ($3_{10}$)**.
   - **Final Answer:** Quotient = **`1010₂` ($10_{10}$)**, Remainder = **`11₂` ($3_{10}$)** ($5 \times 10 + 3 = 53$).
</example>
