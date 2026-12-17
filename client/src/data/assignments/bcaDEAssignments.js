const bcaDEAssignments = {
  "bca-de-u1-s1": [
    {
      id: "bca-de-u1-s1-q1",
      level: "easy",
      marks: "2M",
      q: "State the radix (base) and valid digit symbols of **Binary**, **Octal**, **Decimal**, and **Hexadecimal** systems.",
      ans: "1. **Binary (Base 2):** `0, 1`.\n2. **Octal (Base 8):** `0` to `7` (3 bits per digit).\n3. **Decimal (Base 10):** `0` to `9`.\n4. **Hexadecimal (Base 16):** `0–9` and `A(10)–F(15)` (4 bits per digit)."
    },
    {
      id: "bca-de-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Convert binary `11010110₂` directly into **Octal** and **Hexadecimal**.",
      ans: "1. **Octal (group 3 bits right-to-left):** `011 010 110` $\\implies$ **`326₈`**.\n2. **Hexadecimal (group 4 bits right-to-left):** `1101 0110` $\\implies$ `13, 6` $\\implies$ **`D6₁₆`**."
    },
    {
      id: "bca-de-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Encode decimal `38₁₀` into **8421 BCD** and **Excess-3 (X-3)** code.",
      ans: "1. **8421 BCD:** `3`=`0011`, `8`=`1000` $\\implies$ **`0011 1000`**.\n2. **Excess-3 (`+3` to each digit):** `3+3=6` (`0110`), `8+3=11` (`1011`) $\\implies$ **`0110 1011`**."
    },
    {
      id: "bca-de-u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Compare **ASCII** vs **EBCDIC** alphanumeric character codes.",
      ans: "1. **ASCII:** 7-bit (128 chars) / 8-bit universal standard used by PCs, C compilers & Web (`'A'=65`, `'0'=48`).\n2. **EBCDIC:** 8-bit Extended BCD Interchange Code (256 chars) developed by IBM for Mainframe systems."
    },
    {
      id: "bca-de-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Convert $(43.375)_{10}$ into **Binary**, **Octal**, and **Hexadecimal**.",
      ans: "1. **Integer `43`:** $32 + 8 + 2 + 1 = \\mathbf{101011_2}$.\n2. **Fraction `0.375`:** `0.375×2 = 0.75 (0)`, `0.75×2 = 1.5 (1)`, `0.5×2 = 1.0 (1)` $\\implies \\mathbf{.011_2}$.\n3. **Combined Binary:** **`101011.011₂`** $\\implies$ **Octal:** `101 011 . 011` = **`53.3₈`** $\\implies$ **Hex:** `0010 1011 . 0110` = **`2B.6₁₆`**."
    },
    {
      id: "bca-de-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Why is **Gray Code** called a **unit-distance code**, and convert binary `1010₂` to **Gray Code**?",
      ans: "1. **Unit-Distance:** Consecutive Gray code numbers differ in **exactly 1 bit**, avoiding race/transition glitches in optical encoders and K-Maps.\n2. **Conversion (`1010` $\\to$ Gray):** $G_3 = 1$, $G_2 = 1 \\oplus 0 = 1$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 0 = 1$ $\\implies$ **`1111_G`**."
    },
    {
      id: "bca-de-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Perform direct **Octal Addition** $(657)_8 + (245)_8$ and **Hex Multiplication** $(1\text{A})_{16} \\times (3)_{16}$.",
      ans: "1. **Octal Addition:** $7+5=12$ (`4` carry `1`); $1+5+4=10$ (`2` carry `1`); $1+6+2=9$ (`1` carry `1`) $\\implies$ **`1124₈`**.\n2. **Hex Multiplication (`1A × 3`):** $3 \\times A(10) = 30 = 16 + 14$ (`E` carry `1`); $3 \\times 1 + 1 = 4$ $\\implies$ **`4E₁₆`** ($26 \\times 3 = 78 = 4 \\times 16 + 14$)."
    },
    {
      id: "bca-de-u1-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Convert Gray Code `11010_G` back into **Binary**, then compute its **Decimal** value.",
      ans: "1. **Rule ($B_i = B_{i+1} \\oplus G_i$):** Keep MSB $B_4 = G_4 = 1$.\n2. $B_3 = 1 \\oplus 1 = 0$; $B_2 = 0 \\oplus 0 = 0$; $B_1 = 0 \\oplus 1 = 1$; $B_0 = 1 \\oplus 0 = 1$.\n3. **Binary:** **`10011₂`** = $16 + 2 + 1$ = **`19₁₀`**."
    },
    {
      id: "bca-de-u1-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Explain **Self-Complementing property** of **Excess-3 Code** using decimal digits `2` and `7`.",
      ans: "1. `2` + `7` = `9` (9's complement pair!).\n2. `2` in X-3 (`2+3=5`) is **`0101`**.\n3. `7` in X-3 (`7+3=10`) is **`1010`** — the exact bitwise **1's complement** of `0101`! This lets hardware build decimal 9's complements by simply inverting bits."
    },
    {
      id: "bca-de-u1-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Subtract $(541)_8 - (267)_8$ directly in **Octal** and verify by converting both numbers to **Decimal**.",
      ans: "1. **Units:** $1 < 7 \\implies$ borrow `8` from `4` (leaving `3`): $(1 + 8) - 7 = \\mathbf{2}$.\n2. **Eights:** $3 < 6 \\implies$ borrow `8` from `5` (leaving `4`): $(3 + 8) - 6 = \\mathbf{5}$.\n3. **Sixty-fours:** $4 - 2 = \\mathbf{2} \\implies$ **`252₈`**.\n4. **Decimal Check:** $353 - 183 = 170_{10} = 2(64) + 5(8) + 2 = 252_8$."
    }
  ],

  "bca-de-u1-s2": [
    {
      id: "bca-de-u1-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Find the **1's Complement** and **2's Complement** of 6-bit binary `101100`.",
      ans: "1. **1's Complement (flip every bit):** **`010011`**.\n2. **2's Complement (1's Comp + 1):** $010011 + 1$ = **`010100`**."
    },
    {
      id: "bca-de-u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Compute the **9's Complement** and **10's Complement** of decimal `470`.",
      ans: "1. **9's Complement ($999 - 470$):** **`529`**.\n2. **10's Complement ($529 + 1$):** **`530`**."
    },
    {
      id: "bca-de-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Why do modern CPUs prefer **2's Complement** over **1's Complement**?",
      ans: "1. **Unique Zero:** 2's Complement has only **one representation of zero (`0000`)**, whereas 1's Complement suffers from `+0` (`0000`) and `-0` (`1111`).\n2. **No End-Around Carry:** Hardware simply discards any overflow carry bit cleanly."
    },
    {
      id: "bca-de-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Add two unsigned binary numbers: `11011₂ + 10110₂`.",
      ans: "1. Bit-by-bit from right: `1+0=1`, `1+1=0 (c=1)`, `1+0+1=0 (c=1)`, `1+1+0=0 (c=1)`, `1+1+1=1 (c=1)`.\n**Final Answer:** **`110001₂`** ($27 + 22 = 49_{10}$)."
    },
    {
      id: "bca-de-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Subtract `10110₂ - 01101₂` using **(a) 1's Complement** and **(b) 2's Complement**.",
      ans: "1. **1's Comp of `01101` = `10010`:** $10110 + 10010 = \\mathbf{1}\\,01000$. Add end-around carry `1` $\\implies$ **`+01001₂`** ($22 - 13 = +9$).\n2. **2's Comp of `01101` = `10011`:** $10110 + 10011 = \\mathbf{1}\\,01001$. Discard end carry $\\implies$ **`+01001₂`**."
    },
    {
      id: "bca-de-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Perform `01010₂ - 10101₂` ($10 - 21$) using **5-bit 2's Complement** showing the negative result.",
      ans: "1. **2's Comp of `10101`:** `01010 + 1 = 01011`.\n2. **Add:** $01010 + 01011 = 10101$ (**End Carry = 0** $\\implies$ Negative!).\n3. **Take 2's Comp of `10101` with minus sign:** `01010 + 1` = **`-01011₂`** (`-11₁₀`)."
    },
    {
      id: "bca-de-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Perform `245 - 618` using **Decimal 9's Complement** arithmetic.",
      ans: "1. 9's comp of $618 = 999 - 618 = 381$.\n2. Add: $245 + 381 = 626$ (**No Carry** $\\implies$ Negative!).\n3. Take 9's comp of $626$: $999 - 626 = 373 \\implies$ **`-373`**."
    },
    {
      id: "bca-de-u1-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Multiply `1101₂ × 1011₂` ($13 \\times 11$) step-by-step using partial products and verify in Decimal.",
      ans: "1. Bit 0 (`1`): `0001101`.\n2. Bit 1 (`1`, shift 1): `0011010`.\n3. Bit 2 (`0`, shift 2): `0000000`.\n4. Bit 3 (`1`, shift 3): `1101000`.\n5. Sum: `0001101 + 0011010 = 0100111`; `+ 1101000` = **`10001111₂`** ($143_{10}$)."
    },
    {
      id: "bca-de-u1-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Divide binary `111010₂ ÷ 110₂` ($58 \\div 6$) using binary long division.",
      ans: "1. `111 >= 110` $\\implies$ Quotient **`1`**, Rem `001`.\n2. Bring down `0` (`10 < 110`) $\\implies$ **`0`**.\n3. Bring down `1` (`101 < 110`) $\\implies$ **`0`**.\n4. Bring down `0` (`1010 >= 110`) $\\implies$ **`1`**, Rem `1010 - 110` = **`100₂`**.\n**Final Answer:** Quotient = **`1001₂` (`9`)**, Remainder = **`100₂` (`4`)**."
    },
    {
      id: "bca-de-u1-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Compute `714 - 389` using **Decimal 10's Complement** and show every carry step.",
      ans: "1. 9's comp of `389` = `610` $\\implies$ 10's comp = `611`.\n2. Add: $714 + 611 = \\mathbf{1}\\,325$ (End Carry = `1`).\n3. **10's Comp Rule:** Discard end carry `1` $\\implies$ **`+325`**."
    }
  ],

  "bca-de-u1-s3": [
    {
      id: "bca-de-u1-s3-q1",
      level: "easy",
      marks: "2M",
      q: "State **De Morgan's Two Theorems** in Boolean equation form.",
      ans: "1. **Theorem 1 (NOR Equivalent):** $\\overline{A + B} = \\overline{A} \\cdot \\overline{B}$.\n2. **Theorem 2 (NAND Equivalent):** $\\overline{A \\cdot B} = \\overline{A} + \\overline{B}$."
    },
    {
      id: "bca-de-u1-s3-q2",
      level: "easy",
      marks: "2M",
      q: "State the **Duality Principle** and find the **Dual** of $A + \\overline{A}B = A + B$.",
      ans: "1. **Principle:** Swap **`+` $\\leftrightarrow$ `·`** and **`0` $\\leftrightarrow$ `1`** across a valid identity.\n2. **Dual:** $A \\cdot (\\overline{A} + B) = A \\cdot B$."
    },
    {
      id: "bca-de-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Simplify using basic Boolean laws: **(a)** $A + 1$, **(b)** $A \\cdot \\overline{A}$, **(c)** $A + AB$, **(d)** $(A')'$.",
      ans: "1. $A + 1 = \\mathbf{1}$ (Dominance Law).\n2. $A \\cdot \\overline{A} = \\mathbf{0}$ (Complement Law).\n3. $A + AB = \\mathbf{A}$ (Absorption Law).\n4. $\\overline{(\\overline{A})} = \\mathbf{A}$ (Involution)."
    },
    {
      id: "bca-de-u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What does **Second Distributive Law** ($A + BC = (A+B)(A+C)$) allow us to do?",
      ans: "1. Unlike standard algebra, Boolean OR distributes over AND.\n2. It cleanly converts **SOP terms (`A + BC`) into POS factors (`(A+B)(A+C)`)** and proves redundancy $A + \\overline{A}B = A + B$."
    },
    {
      id: "bca-de-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Verify **De Morgan's First Law** ($\overline{A+B} = \overline{A}\cdot\overline{B}$) using a full 4-row Truth Table.",
      ans: "1. Row `(0,0)`: $\\overline{0+0} = 1$ and $1 \\cdot 1 = 1$.\n2. Row `(0,1)`: $\\overline{0+1} = 0$ and $1 \\cdot 0 = 0$.\n3. Row `(1,0)`: $\\overline{1+0} = 0$ and $0 \\cdot 1 = 0$.\n4. Row `(1,1)`: $\\overline{1+1} = 0$ and $0 \\cdot 0 = 0$ (all rows match identically!)."
    },
    {
      id: "bca-de-u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Simplify algebraically: $F = (A + B)(A + \\overline{B})(\\overline{A} + B)$.",
      ans: "1. Pair first two factors via Distributive Dual: $(A + B)(A + \\overline{B}) = A + (B\\cdot\\overline{B}) = A + 0 = A$.\n2. Multiply remaining factor: $F = A(\\overline{A} + B) = A\\overline{A} + AB = 0 + AB$.\n**Final Answer:** $F = \\mathbf{AB}$."
    },
    {
      id: "bca-de-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Apply De Morgan's Theorems to expand $\\overline{(A\\overline{B} + \\overline{C}D)}$ into POS form.",
      ans: "1. Break outer sum bar: $\\overline{(A\\overline{B})} \\cdot \\overline{(\\overline{C}D)}$.\n2. Break inner product bars: $(\\overline{A} + \\overline{\\overline{B}}) \\cdot (\\overline{\\overline{C}} + \\overline{D})$.\n3. Cancel double bars: **$\\mathbf{(\\overline{A} + B)(C + \\overline{D})}$**."
    },
    {
      id: "bca-de-u1-s3-q8",
      level: "hard",
      marks: "5M",
      q: "Prove the **Consensus Theorem**: $AB + \\overline{A}C + BC = AB + \\overline{A}C$.",
      ans: "1. Insert Identity $(A + \\overline{A}) = 1$ on $BC$: $AB + \\overline{A}C + BC(A + \\overline{A})$.\n2. Expand: $AB + \\overline{A}C + ABC + \\overline{A}BC$.\n3. Factor $AB$ and $\\overline{A}C$: $AB(1 + C) + \\overline{A}C(1 + B)$.\n4. Since $1 + C = 1$ and $1 + B = 1$: **`AB + A'C`**. (Proved!)"
    },
    {
      id: "bca-de-u1-s3-q9",
      level: "hard",
      marks: "5M",
      q: "Minimize $Y = ABC + \\overline{A}BC + AB\\overline{C} + \\overline{A}B\\overline{C} + ABC$ using Boolean laws only.",
      ans: "1. Remove duplicate $ABC$: $ABC + \\overline{A}BC + AB\\overline{C} + \\overline{A}B\\overline{C}$.\n2. Factor $BC$ and $B\\overline{C}$: $BC(A + \\overline{A}) + B\\overline{C}(A + \\overline{A}) = BC + B\\overline{C}$.\n3. Factor $B$: $B(C + \\overline{C}) = B \\cdot 1$ = **`B`**."
    },
    {
      id: "bca-de-u1-s3-q10",
      level: "hard",
      marks: "5M",
      q: "Complement the Boolean expression $F = (A + \\overline{B})(C + D)$ twice (Complement vs Dual) and contrast their results.",
      ans: "1. **Complement ($\\overline{F}$):** Apply De Morgan ($+ \\leftrightarrow \\cdot$ AND invert every literal) $\\implies \\overline{F} = \\overline{A}B + \\overline{C}\\overline{D}$.\n2. **Dual ($F^D$):** Swap $+ \\leftrightarrow \\cdot$ ONLY (keep variables unflipped!) $\\implies F^D = A\\overline{B} + CD$."
    }
  ],

  "bca-de-u2-s1": [
    {
      id: "bca-de-u2-s1-q1",
      level: "easy",
      marks: "2M",
      q: "List the 2 **Universal Gates** and explain why they are called universal.",
      ans: "1. **NAND** (`7400`) and **NOR** (`7402`).\n2. Because **any Boolean function** or basic gate (`NOT`, `AND`, `OR`, `XOR`) can be constructed exclusively from NANDs alone or NORs alone."
    },
    {
      id: "bca-de-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Compare **XOR** vs **XNOR** logic gates with their Boolean equations.",
      ans: "1. **XOR (`A ⊕ B = A'B + AB'`):** Outputs `1` when inputs are **unequal** (`0,1` or `1,0`).\n2. **XNOR (`(A ⊕ B)' = AB + A'B'`):** Outputs `1` when inputs are **equal** (`0,0` or `1,1`, Equality Comparator)."
    },
    {
      id: "bca-de-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Write the **Sum / Difference** and **Carry / Borrow** equations for **Half Adder** and **Half Subtractor**.",
      ans: "1. **Half Adder:** Sum $S = A \\oplus B$, Carry $C = A \\cdot B$.\n2. **Half Subtractor ($A - B$):** Difference $D = A \\oplus B$, Borrow $B_{\\text{out}} = \\overline{A} \\cdot B$."
    },
    {
      id: "bca-de-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Why can a **Half Adder** NOT be used in the upper bit positions of a multi-bit binary adder?",
      ans: "1. Because a Half Adder has only **2 inputs ($A, B$)** and **cannot accept Carry-In ($C_{\\text{in}}$)** generated by the previous less-significant bit.\n2. Upper bits require a **3-input Full Adder** ($A, B, C_{\\text{in}}$)."
    },
    {
      id: "bca-de-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Show how **NOR Gates alone** implement **NOT**, **OR**, and **AND** gates with exact gate counts.",
      ans: "1. **`NOT` (1 NOR):** Tie inputs together: $\\overline{A+A} = \\overline{A}$.\n2. **`OR` (2 NORs):** Invert NOR(`A, B`) with a NOR-NOT: $\\overline{\\overline{A+B}} = A + B$.\n3. **`AND` (3 NORs):** Invert $A$ and $B$ separately via NOR, then NOR them: $\\overline{\\overline{A}+\\overline{B}} = A \\cdot B$."
    },
    {
      id: "bca-de-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Write the complete 8-row **Full Adder Truth Table** and Boolean equations for $S$ and $C_{\\text{out}}$.",
      ans: "1. **Equations:** $S = A \\oplus B \\oplus C_{\\text{in}}$; $C_{\\text{out}} = AB + BC_{\\text{in}} + AC_{\\text{in}}$.\n2. **Sum $S=1$ rows (odd 1s):** Minterms $\\sum m(1, 2, 4, 7)$.\n3. **Carry $C_{\\text{out}}=1$ rows (two+ 1s):** Minterms $\\sum m(3, 5, 6, 7)$."
    },
    {
      id: "bca-de-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Construct a **Full Adder** from **two Half Adders + one OR gate** (`logic gate circuit`).",
      ans: "1. **HA1** takes $A, B \\implies S_1 = A \\oplus B$, $C_1 = AB$.\n2. **HA2** takes $S_1, C_{\\text{in}} \\implies S = A \\oplus B \\oplus C_{\\text{in}}$, $C_2 = (A \\oplus B)C_{\\text{in}}$.\n3. **OR Gate** combines $C_1 + C_2 = AB + C_{\\text{in}}(A \\oplus B) = C_{\\text{out}}$."
    },
    {
      id: "bca-de-u2-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Build a **Full Subtractor** from **two Half Subtractors + one OR gate** and state the minterms of $D$ and $B_{\\text{out}}$.",
      ans: "1. **HS1** ($A - B$): $D_1 = A \\oplus B$, $B_1 = \\overline{A}B$.\n2. **HS2** ($D_1 - B_{\\text{in}}$): $D = A \\oplus B \\oplus B_{\\text{in}}$ ($\sum m(1, 2, 4, 7)$), $B_2 = \\overline{(A \\oplus B)} B_{\\text{in}}$.\n3. **OR Gate:** $B_{\\text{out}} = B_1 + B_2 = \\overline{A}B + \\overline{A}B_{\\text{in}} + BB_{\\text{in}}$ ($\sum m(1, 2, 3, 7)$)."
    },
    {
      id: "bca-de-u2-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Design a **2-input XOR Gate** using **4 NAND gates** and prove its equation via De Morgan.",
      ans: "1. $G_1 = \\overline{AB}$.\n2. $G_2 = \\overline{A \\cdot G_1} = \\overline{A\\overline{B}}$, and $G_3 = \\overline{B \\cdot G_1} = \\overline{\\overline{A}B}$.\n3. $Y = \\overline{G_2 \\cdot G_3} = A\\overline{B} + \\overline{A}B = \\mathbf{A \\oplus B}$ (4 NANDs total!)."
    },
    {
      id: "bca-de-u2-s1-q10",
      level: "hard",
      marks: "5M",
      q: "How does **XNOR / XOR** build a **4-bit Odd/Even Parity Generator & Binary Subtractor control**?",
      ans: "1. **Parity Checker:** Cascading 4 XOR gates ($P = D_3 \\oplus D_2 \\oplus D_1 \\oplus D_0$) outputs `1` iff an odd number of bits are `1` (Even-Parity bit).\n2. **Controlled Inverter (`B ⊕ M`):** When Mode `M=0`, $B \\oplus 0 = B$ (Addition); when `M=1`, $B \\oplus 1 = \\overline{B}$ and Carry-In = `1`, performing **2's Complement Subtraction** (`A + B' + 1`)."
    }
  ],

  "bca-de-u2-s2": [
    {
      id: "bca-de-u2-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Differentiate **SOP (Sum of Products)** vs **POS (Product of Sums)** with one algebraic example each.",
      ans: "1. **SOP (`AND-OR`):** Logical OR of product terms, e.g., $F = AB + \\overline{B}C$ (uses **Minterms $m_i$** where $F=1$).\n2. **POS (`OR-AND`):** Logical AND of sum terms, e.g., $F = (A+B)(\\overline{B}+C)$ (uses **Maxterms $M_i$** where $F=0$)."
    },
    {
      id: "bca-de-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "What is **Canonical Form**, and how do **Minterm $m_5$** vs **Maxterm $M_5$** look for variables $(A, B, C)$?",
      ans: "1. **Canonical Form:** Every term contains ALL variables in true or complemented form.\n2. **Index `5 = 101₂`:** **Minterm $m_5$** (`1` normal, `0` bar) = **$A\\overline{B}C$**; **Maxterm $M_5$** (`0` normal, `1` bar) = **$\\overline{A} + B + \\overline{C}$**."
    },
    {
      id: "bca-de-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Why do **Karnaugh Maps (K-Maps)** order rows/columns as `00, 01, 11, 10` instead of binary `00, 01, 10, 11`?",
      ans: "1. K-Maps use **Gray Code ordering** so every adjacent cell—including top/bottom & left/right wrap-around edges—differs in **only 1 variable**.\n2. That single changing variable ($X + \\overline{X} = 1$) cancels cleanly whenever cells are paired."
    },
    {
      id: "bca-de-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "What is a **Don't Care Condition (`d` / `×`)** in K-Map simplification?",
      ans: "1. An input combination that never happens (like `1010–1111` in BCD) or whose output doesn't matter.\n2. We include `d` as **`1`** ONLY when it helps form a **larger power-of-2 loop**, never forming an all-`d` group."
    },
    {
      id: "bca-de-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Express the 3-variable Truth Table with `F = 1` at rows `(0, 2, 5, 7)` in **(a) Canonical SOP** and **(b) Canonical POS**.",
      ans: "1. **Canonical SOP:** $F(A,B,C) = \\sum m(0, 2, 5, 7) = \\overline{A}\\overline{B}\\overline{C} + \\overline{A}B\\overline{C} + A\\overline{B}C + ABC$.\n2. **Canonical POS (zero rows):** $F(A,B,C) = \\prod M(1, 3, 4, 6) = (A+B+\\overline{C})(A+\\overline{B}+\\overline{C})(\\overline{A}+B+C)(\\overline{A}+\\overline{B}+C)$."
    },
    {
      id: "bca-de-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Simplify $F(A, B, C, D) = \\sum m(0, 1, 2, 3, 8, 9, 10, 11)$ using a 4-variable **Karnaugh Map**.",
      ans: "1. Top row (`AB=00`) gives minterms `0, 1, 3, 2` (all 1s) and Bottom row (`AB=10`) gives `8, 9, 11, 10` (all 1s).\n2. Wrap-around Top+Bottom rows forms an **Octet (8-cell loop)**.\n3. Both $A$ and $C, D$ change; only **$B=0$** stays constant $\\implies$ **$F = \\mathbf{\\overline{B}}$**."
    },
    {
      id: "bca-de-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Simplify the 3-variable **K-Map** $F(A, B, C) = \\sum m(0, 2, 4, 5, 6)$.",
      ans: "1. **Wrap Quad (`m0, m2, m4, m6`):** Columns `00` and `10` across both $A$ rows $\\implies \\mathbf{\\overline{C}}$.\n2. **Pair (`m4, m5`):** Row $A=1$, columns `00, 01` ($B=0$) $\\implies \\mathbf{A\\overline{B}}$.\n**Final Answer:** $F = \\mathbf{\\overline{C} + A\\overline{B}}$."
    },
    {
      id: "bca-de-u2-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Simplify $F(A, B, C, D) = \\sum m(1, 3, 5, 7, 9) + \\sum d(6, 12, 13)$ using a **K-Map with Don't Care conditions**.",
      ans: "1. **Quad (`m1, m3, m5, m7`):** Rows `00, 01` ($A=0$) and Columns `01, 11` ($D=1$) $\\implies \\mathbf{\\overline{A}D}$.\n2. **Quad (`m1, m5, m13×, m9`):** Column `01` ($C=0, D=1$) across all 4 rows using Don't Care `m13` $\\implies \\mathbf{\\overline{C}D}$.\n3. Ignore unused `d(6, 12)`. **Final Answer:** $F = \\mathbf{\\overline{A}D + \\overline{C}D}$."
    },
    {
      id: "bca-de-u2-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Obtain minimum **POS expression** via K-Map for $F(A, B, C, D) = \\prod M(0, 1, 4, 5, 10, 11, 14, 15)$.",
      ans: "1. Place **`0`s** at `(0, 1, 4, 5, 10, 11, 14, 15)`.\n2. **Quad 1 (`0, 1, 4, 5`):** $A=0, C=0 \\implies$ sum factor **$(A + C)$**.\n3. **Quad 2 (`10, 11, 14, 15`):** $A=1, C=1 \\implies$ sum factor **$(\\overline{A} + \\overline{C})$**.\n**Final Answer:** $F = \\mathbf{(A + C)(\\overline{A} + \\overline{C})}$ (`A ⊕ C`)."
    },
    {
      id: "bca-de-u2-s2-q10",
      level: "hard",
      marks: "5M",
      q: "How many literals does an **Octet**, **Quad**, and **Pair** eliminate in a 4-variable **K-Map**?",
      ans: "1. **Pair (2 cells = $2^1$):** Eliminates **1 variable** (leaves 3 literals).\n2. **Quad (4 cells = $2^2$):** Eliminates **2 variables** (leaves 2 literals).\n3. **Octet (8 cells = $2^3$):** Eliminates **3 variables** (leaves 1 literal)."
    }
  ],

  "bca-de-u3-s1": [
    {
      id: "bca-de-u3-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Define **Multiplexer (`2ⁿ:1`)** vs **De-Multiplexer (`1:2ⁿ`)** and state how many select lines an **8:1 MUX** uses.",
      ans: "1. **MUX:** Selects 1 out of $2^n$ inputs onto 1 output line (`Many-to-One`). **8:1 MUX** uses **$n = 3$ select lines** ($2^3 = 8$).\n2. **DEMUX:** Routes 1 input onto 1 of $2^n$ output lines (`One-to-Many`)."
    },
    {
      id: "bca-de-u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Compare a **Binary Decoder (`n → 2ⁿ`)** vs a **Binary Encoder (`2ⁿ → n`)**.",
      ans: "1. **Decoder:** Expands an $n$-bit coded input into $2^n$ mutually exclusive lines (`3-to-8`).\n2. **Encoder:** Compresses $2^n$ input switches into an $n$-bit binary code (`8-to-3`)."
    },
    {
      id: "bca-de-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "What are the input/output counts of a **BCD-to-Decimal Decoder** vs a **Decimal-to-BCD Encoder**?",
      ans: "1. **BCD-to-Decimal Decoder (`7442`):** **4 BCD inputs** $\\to$ **10 Decimal outputs** (`0–9`).\n2. **Decimal-to-BCD Encoder (`74147`):** **10 Decimal switches** (`0–9`) $\\to$ **4 BCD outputs**."
    },
    {
      id: "bca-de-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Define **Fan-In**, **Fan-Out**, and **Propagation Delay ($t_p$)** of a digital IC.",
      ans: "1. **Fan-In:** Max inputs a gate accepts.\n2. **Fan-Out:** Max identical gate loads 1 output can drive safely.\n3. **Propagation Delay:** Time taken for output to respond after an input transition (`(t_PHL + t_PLH)/2`)."
    },
    {
      id: "bca-de-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Write the Boolean equation of a **4:1 Multiplexer** and verify how a **1:4 DEMUX** acts as a **2-to-4 Decoder**.",
      ans: "1. **4:1 MUX:** $Y = \\overline{S_1}\\overline{S_0}I_0 + \\overline{S_1}S_0I_1 + S_1\\overline{S_0}I_2 + S_1S_0I_3$.\n2. **DEMUX as Decoder:** Setting Data input $D = 1$ permanently activates only the single minterm output selected by $(S_1, S_0)$ (`Y_k = m_k`), behaving identically to an Enable-controlled 2-to-4 Decoder."
    },
    {
      id: "bca-de-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Design a **Decimal-to-BCD (`10-to-4`) Encoder** Boolean equations for $Y_3, Y_2, Y_1, Y_0$ from keypad lines $D_0\\dots D_9$.",
      ans: "1. $Y_3 = D_8 + D_9$ (MSB `8` weight active for 8, 9).\n2. $Y_2 = D_4 + D_5 + D_6 + D_7$.\n3. $Y_1 = D_2 + D_3 + D_6 + D_7$.\n4. $Y_0 = D_1 + D_3 + D_5 + D_7 + D_9$ (needs only 4 multi-input OR gates!)."
    },
    {
      id: "bca-de-u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Explain why a **Priority Encoder** is used over a simple Binary Encoder in real microprocessor interrupt controllers.",
      ans: "1. **Simple Encoder Flaw:** Pressing two keys (`D3` and `D4`) simultaneously ORs codes into garbage `7` (`0111`).\n2. **Priority Encoder Fix:** Assigns fixed priority (`D_9 > ... > D_0`), cleanly outputting the binary code of the **highest-priority active line** plus a Valid (`V`) flag."
    },
    {
      id: "bca-de-u3-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Implement a **Full Adder** ($S, C_{\\text{out}}$) using a **3-to-8 Decoder** (`74138`) and two **OR gates**.",
      ans: "1. Connect inputs $A, B, C_{\\text{in}}$ to the 3 Decoder select pins, producing minterms $m_0 \\dots m_7$.\n2. **Sum OR Gate:** $S = \\sum m(1, 2, 4, 7) \\implies$ OR pins $m_1, m_2, m_4, m_7$.\n3. **Carry OR Gate:** $C_{\\text{out}} = \\sum m(3, 5, 6, 7) \\implies$ OR pins $m_3, m_5, m_6, m_7$."
    },
    {
      id: "bca-de-u3-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Compare **TTL vs CMOS Digital IC Families** across Power Dissipation, Noise Margin, Fan-Out, and Figure of Merit (SPP).",
      ans: "1. **Power Dissipation:** TTL draws `~10 mW`; CMOS draws **`< 0.01 mW` static** (ideal for batteries & CPUs).\n2. **Fan-Out:** TTL `~10` gates vs CMOS `50+` gates.\n3. **Noise Margin:** TTL `~0.4 V` vs CMOS `~1.5 V` (`30% VDD`).\n4. **Figure of Merit (`t_p × P_D`):** Smaller picojoule (**pJ**) value means faster speed per milliwatt consumed."
    },
    {
      id: "bca-de-u3-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Implement $F(A, B, C) = \\sum m(0, 2, 5, 7)$ using a **4:1 Multiplexer** with $S_1=A, S_0=B$.",
      ans: "1. $AB=00$ ($m_0=1, m_1=0$) $\\implies I_0 = \\mathbf{\\overline{C}}$.\n2. $AB=01$ ($m_2=1, m_3=0$) $\\implies I_1 = \\mathbf{\\overline{C}}$.\n3. $AB=10$ ($m_4=0, m_5=1$) $\\implies I_2 = \\mathbf{C}$.\n4. $AB=11$ ($m_6=0, m_7=1$) $\\implies I_3 = \\mathbf{C}$."
    }
  ],

  "bca-de-u3-s2": [
    {
      id: "bca-de-u3-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Distinguish between a **Latch** and a **Flip-Flop** based on clock triggering.",
      ans: "1. **Latch (`RS Latch`):** **Level-triggered** — output responds continuously whenever Enable/Clock level is HIGH (or LOW).\n2. **Flip-Flop (`D`, `T`, `JK`):** **Edge-triggered** — updates stored state strictly on the rising (`↑`) or falling (`↓`) edge of `CLK`."
    },
    {
      id: "bca-de-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Write the Truth Table and forbidden state of an **Active-High NOR RS Latch**.",
      ans: "1. `S=0, R=0`: **Hold ($Q_n$)**; `S=0, R=1`: **Reset (`0`)**; `S=1, R=0`: **Set (`1`)**.\n2. **Forbidden State (`S=1, R=1`):** Forces both outputs $Q = \\overline{Q} = 0$, breaking complement invariant."
    },
    {
      id: "bca-de-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Write the characteristic equations $Q_{n+1}$ of **D Flip-Flop**, **T Flip-Flop**, and **JK Flip-Flop**.",
      ans: "1. **D Flip-Flop:** $Q_{n+1} = D$ (data storage).\n2. **T Flip-Flop:** $Q_{n+1} = T \\oplus Q_n$ (toggles when `T=1`).\n3. **JK Flip-Flop:** $Q_{n+1} = J\\overline{Q_n} + \\overline{K}Q_n$ (`J=1, K=1` toggles!)."
    },
    {
      id: "bca-de-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Define **Period ($T$)**, **Frequency ($f$)**, and **Duty Cycle** of a Clock Waveform.",
      ans: "1. **Period $T = T_{\\text{on}} + T_{\\text{off}}$** (one full cycle time); **Frequency $f = 1 / T$** (cycles/sec, Hz).\n2. **Duty Cycle:** Percentage of period spent HIGH: $(T_{\\text{on}} / T) \\times 100\\%$."
    },
    {
      id: "bca-de-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "How does a **D Flip-Flop** eliminate the `1,1` forbidden state of an **RS Flip-Flop**, and how does **JK** improve RS?",
      ans: "1. **D Flip-Flop Fix:** Inserts a **NOT gate** (`R = S'`) so `S` and `R` are always complements (`0,1` or `1,0`) — `1,1` can never occur.\n2. **JK Flip-Flop Improvement:** Adds cross-feedback ($Q$ to $K$-AND, $\\overline{Q}$ to $J$-AND), turning `J=1, K=1` from an invalid state into a clean **Toggle ($\\overline{Q_n}$)** state."
    },
    {
      id: "bca-de-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "A clock has $T_{\\text{on}} = 20\\text{ ns}$ and $T_{\\text{off}} = 30\\text{ ns}$. Find **Period ($T$)**, **Frequency ($f$)**, and **Duty Cycle**.",
      ans: "1. $T = 20 + 30 = \\mathbf{50\\text{ ns}}$.\n2. $f = 1 / (50 \\times 10^{-9}) = \\mathbf{20\\text{ MHz}}$.\n3. **Duty Cycle:** $(20 / 50) \\times 100\\% = \\mathbf{40\\%}$."
    },
    {
      id: "bca-de-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Explain **Setup Time ($t_{su}$)** and **Hold Time ($t_h$)** in edge-triggered Flip-Flop timing.",
      ans: "1. **Setup Time ($t_{su}$):** Minimum duration input (`D/J/K`) must stay stable **BEFORE** the active clock edge arrives.\n2. **Hold Time ($t_h$):** Minimum duration input must stay stable **AFTER** the active clock edge passes so no metastability occurs."
    },
    {
      id: "bca-de-u3-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Explain the **Race-Around Condition** in a level-triggered **JK Flip-Flop** and how **JK Master-Slave** solves it cleanly.",
      ans: "1. **Race-Around Cause:** When $J=K=1$ during a HIGH clock longer than FF delay ($T_{\\text{on}} > t_p$), $Q$ keeps toggling `0 → 1 → 0 → 1...` repeatedly inside one pulse.\n2. **Master–Slave Fix:** Cascaded **Master (enabled when `CLK=1`)** captures inputs while **Slave (enabled when `CLK=0`)** stays isolated. On falling edge `1 → 0`, Master freezes and Slave updates $Q$ **exactly once per clock cycle**."
    },
    {
      id: "bca-de-u3-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Show exact conversions: **(a) D Flip-Flop $\\to$ T Flip-Flop**, and **(b) T Flip-Flop $\\to$ D Flip-Flop**.",
      ans: "1. **D $\\to$ T FF:** Connect an **XOR gate** to $D$: $D = T \\oplus Q_n$ (when `T=0`, $D=Q_n$ Holds; when `T=1`, $D=\\overline{Q_n}$ Toggles).\n2. **T $\\to$ D FF:** Connect an **XOR gate** to $T$: $T = D \\oplus Q_n$ (toggles iff target $D \\neq Q_n$)."
    },
    {
      id: "bca-de-u3-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Write the **4 Excitation Tables** ($Q_n \\to Q_{n+1}$) for **SR, JK, D, and T Flip-Flops**.",
      ans: "1. **D FF:** `0→0: 0`, `0→1: 1`, `1→0: 0`, `1→1: 1` ($D = Q_{n+1}$).\n2. **T FF:** `0→0: 0`, `0→1: 1`, `1→0: 1`, `1→1: 0` ($T = Q_n \\oplus Q_{n+1}$).\n3. **JK FF:** `0→0: 0,X`, `0→1: 1,X`, `1→0: X,1`, `1→1: X,0`.\n4. **SR FF:** `0→0: 0,X`, `0→1: 1,0`, `1→0: 0,1`, `1→1: X,0`."
    }
  ],

  "bca-de-u4-s1": [
    {
      id: "bca-de-u4-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Expand **SISO**, **SIPO**, **PISO**, and **PIPO** shift registers and state which one is fastest.",
      ans: "1. **SISO:** Serial-In Serial-Out | **SIPO:** Serial-In Parallel-Out.\n2. **PISO:** Parallel-In Serial-Out | **PIPO:** Parallel-In Parallel-Out (**Fastest: 1 clock cycle** load + read)."
    },
    {
      id: "bca-de-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Which flip-flop is standard inside **Shift Registers** and how are stages connected?",
      ans: "1. **D Flip-Flops** sharing a common Clock (`CLK`) and Clear (`CLR`).\n2. Output $Q_i$ of stage $i$ wires straight to data input $D_{i+1}$ of the next flip-flop (`Shift Right`)."
    },
    {
      id: "bca-de-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "State how many clocks are needed to load AND output an **8-bit word** in **SISO** vs **PIPO**.",
      ans: "1. **SISO ($n$ load $+ (n-1)$ shift out):** $8 + 7 = \\mathbf{15\\text{ clocks}}$.\n2. **PIPO:** **1 clock cycle**."
    },
    {
      id: "bca-de-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Give one practical application each for **SIPO** and **PISO** shift registers.",
      ans: "1. **SIPO (`74164`):** Converting incoming serial UART/USB/LED-strip bits into an 8-bit parallel byte.\n2. **PISO (`74165`):** Converting parallel keyboard/sensor bytes into a 1-wire serial stream for transmission."
    },
    {
      id: "bca-de-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Trace a 4-bit **SISO / SIPO Shift Register** (`Q_A Q_B Q_C Q_D`, initially `0000`) when serial bits `1, 0, 1, 1` arrive sequentially into $D_A$.",
      ans: "1. **Clock 1 (in `1`):** `1 0 0 0`.\n2. **Clock 2 (in `0`):** `0 1 0 0`.\n3. **Clock 3 (in `1`):** `1 0 1 0`.\n4. **Clock 4 (in `1`):** `1 1 0 1`."
    },
    {
      id: "bca-de-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Explain how the **`SHIFT / LOAD'` control line** operates inside a **PISO Shift Register**.",
      ans: "1. When `SHIFT / LOAD' = 0`: Parallel MUX gates enable $P_0 \\dots P_{n-1}$, loading all $n$ bits in **1 clock edge**.\n2. When `SHIFT / LOAD' = 1`: Gates route $Q_{i-1} \\to D_i$, shifting stored bits out serially 1 bit per clock over the next $(n-1)$ clocks."
    },
    {
      id: "bca-de-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "How do **Shift Left** and **Shift Right** operations on an unsigned binary register act as arithmetic?",
      ans: "1. **Shift Left by 1 bit (`0` in LSB):** Multiplies the unsigned number by **$2$** (`0011 (3) → 0110 (6)`).\n2. **Shift Right by 1 bit (`0` in MSB):** Divides the unsigned number by **$2$** (`0110 (6) → 0011 (3)`)."
    },
    {
      id: "bca-de-u4-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Compare **SISO, SIPO, PISO, and PIPO** across Input Pins, Output Pins, Load Clocks, Output Retrieval Clocks, and IC Examples.",
      ans: "1. **SISO:** 1 In, 1 Out | $n$ load + $(n-1)$ shift ($2n-1$ total).\n2. **SIPO:** 1 In, $n$ Out | $n$ clocks load, simultaneous parallel read (`74164`).\n3. **PISO:** $n$ In, 1 Out | $1$ load + $(n-1)$ shift (`74165`).\n4. **PIPO:** $n$ In, $n$ Out | $1$ clock load & read (`74175`)."
    },
    {
      id: "bca-de-u4-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Calculate total signal delay of an **8-bit SISO Time Delay Line** running at **$4\\text{ MHz}$**.",
      ans: "1. Clock Period: $T = 1 / (4 \\times 10^6) = 0.25\\,\\mu\\text{s} = 250\\text{ ns}$.\n2. Delay through $n = 8$ flip-flops: $\\Delta t = n \\cdot T = 8 \\times 250\\text{ ns}$ = **`2,000 ns` (`2 µs`)**."
    },
    {
      id: "bca-de-u4-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Explain the 4 modes selected by `(S1, S0)` on a **Universal Bidirectional Shift Register (IC 74194)**.",
      ans: "1. `00`: **Hold** (no change across clock edges).\n2. `01`: **Shift Right** (data enters $SR$, moves $Q_A \\to Q_D$).\n3. `10`: **Shift Left** (data enters $SL$, moves $Q_D \\to Q_A$).\n4. `11`: **Parallel Load** (loads $P_A \\dots P_D$ simultaneously on clock edge)."
    }
  ],

  "bca-de-u4-s2": [
    {
      id: "bca-de-u4-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Compare **Asynchronous (Ripple) Counter** vs **Synchronous Counter** clock wiring.",
      ans: "1. **Asynchronous (Ripple):** External clock drives ONLY the first FF ($Q_0$); each subsequent FF is clocked by the prior FF output.\n2. **Synchronous:** A **single common clock** drives ALL Flip-Flops simultaneously."
    },
    {
      id: "bca-de-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "How many Flip-Flops are needed for **(a) MOD-16**, **(b) MOD-10 (Decade)**, and **(c) MOD-6** counters?",
      ans: "1. Formula $2^n \\ge N$: **MOD-16** $\\implies 4$ FFs ($2^4=16$).\n2. **MOD-10** $\\implies 4$ FFs ($2^3=8 < 10$, $2^4=16$).\n3. **MOD-6** $\\implies 3$ FFs ($2^3=8 \\ge 6$)."
    },
    {
      id: "bca-de-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Differentiate **Up-Counter** vs **Down-Counter** wiring in a Negative-Edge Ripple Counter.",
      ans: "1. **Up-Counter (`0 → 7`):** Feed normal **$Q$** output into the next FF clock pin.\n2. **Down-Counter (`7 → 0`):** Feed inverted **$\\overline{Q}$** output into the next FF clock pin."
    },
    {
      id: "bca-de-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Compare **Ring Counter** vs **Johnson Counter** feedback connection and total states for $n$ Flip-Flops.",
      ans: "1. **Ring Counter:** Feeds normal **$Q_{\\text{last}} \\to D_0$**; gives **MOD-$n$** states (`4` FFs = `4` states).\n2. **Johnson (Twisted Ring):** Feeds inverted **$\\overline{Q_{\\text{last}}} \\to D_0$**; gives **MOD-$2n$** states (`4` FFs = `8` states)."
    },
    {
      id: "bca-de-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Design a **MOD-6 Ripple Counter** (`000` to `101`) using 3 Negative-Edge JK Flip-Flops with `CLR'`.",
      ans: "1. **Count States:** `000`–`101` (`0`–`5`); first invalid reset state is $6_{10} = \\mathbf{110_2}$ ($Q_2=1, Q_1=1, Q_0=0$).\n2. **NAND Reset Gate:** Wire **$Q_2$ and $Q_1$** into a 2-input **NAND gate**, and connect its output $\\overline{Q_2 Q_1}$ to every FF's Active-Low `CLR'` pin.\n3. When `110` transiently triggers, `CLR'` resets counter immediately to `000`."
    },
    {
      id: "bca-de-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "List all **8 states** of a **4-bit Johnson Counter** starting cleanly from `0000`.",
      ans: "1. Start: **`0000`** ($\\overline{Q_0}=1$ feeds MSB).\n2. Step 1–4 (fills with 1s): **`1000`**, **`1100`**, **`1110`**, **`1111`** ($\\overline{Q_0}$ now becomes `0`!).\n3. Step 5–7 (fills with 0s): **`0111`**, **`0011`**, **`0001`** $\\to$ repeats **`0000`** (8 states = $2n$)."
    },
    {
      id: "bca-de-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "If a **$60\\text{ kHz}$** clock feeds a cascaded **MOD-5** counter followed by a **MOD-6** counter, find the final output frequency.",
      ans: "1. Overall Modulus = $\\text{MOD-}5 \\times \\text{MOD-}6 = \\mathbf{\\text{MOD-}30}$.\n2. Final Frequency: $f_{\\text{out}} = \\frac{60\\text{ kHz}}{30}$ = **`2 kHz`**."
    },
    {
      id: "bca-de-u4-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Explain **Cumulative Ripple Propagation Delay** in a 4-bit Asynchronous Counter (`t_p = 25 ns` per FF) and compute its maximum clock frequency.",
      ans: "1. **Ripple Delay:** On transition `0111 → 1000`, all 4 FFs toggle sequentially like dominoes: total delay = $n \\cdot t_p = 4 \\times 25\\text{ ns} = \\mathbf{100\\text{ ns}}$ (producing brief decoding glitches).\n2. **Max Clock Frequency:** $T_{\\min} \\ge n \\cdot t_p = 100\\text{ ns} \\implies f_{\\max} = \\frac{1}{100 \\times 10^{-9}}$ = **`10 MHz`** (Synchronous allows $1/25\\text{ ns} = 40\\text{ MHz}$!)."
    },
    {
      id: "bca-de-u4-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Write the **Up/Down Control Gate Logic** connecting Flip-Flop $Q_0, \\overline{Q_0}$ to $CLK_1$ via mode selector $M$ (`M=1` Up, `M=0` Down).",
      ans: "1. Use two AND gates + one OR gate feeding $CLK_1$.\n2. Enable `Q_0` when `M=1` (`M · Q_0`) and enable `Q'_0` when `M=0` (`M' · Q'_0`).\n3. Equation: **$CLK_1 = M \\cdot Q_0 + \\overline{M} \\cdot \\overline{Q_0}$** (switch `M=1` counts UP; `M=0` counts DOWN)."
    },
    {
      id: "bca-de-u4-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Design a **2-bit Synchronous Up-Counter** (`00 → 01 → 10 → 11 → 00`) using **JK Flip-Flops** (`Q_1 Q_0`).",
      ans: "1. **LSB $Q_0$ toggles on every clock:** Connect **$J_0 = K_0 = 1$**.\n2. **MSB $Q_1$ toggles ONLY when $Q_0 = 1$:** Connect **$J_1 = K_1 = Q_0$**.\n3. Wire the **same common `CLK`** to both JK Flip-Flops simultaneously!"
    }
  ]
};

export default bcaDEAssignments;
