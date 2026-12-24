> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 1.3 Variable Naming Rules (Continued)

- **5. No Reserved Keywords:** A variable name can NEVER be one of C's 32 standard keywords (such as `int`, `if`, `else`, `for`, `while`, `switch`, `return`, `break`, `float`, `void`).

#### 1.4 Operators and Expressions

- **Operator & Operand:** An *operator* is a symbol telling the compiler to perform a math, comparison, logic, or bit operation; the values it acts on are called *operands*.
- **Expression:** A valid combination of operands (constants, variables) and operators that produces one resulting value (e.g., `a + b * 2`, `x >= 18`).
- **Classification by Operand Count (Arity):**
  - **Unary Operators:** Act on 1 operand (`-x`, `++a`, `--b`, `!flag`, `~n`, `sizeof(x)`).
  - **Binary Operators:** Act on 2 operands (`a + b`, `x == y`, `p && q`, `m & n`).
  - **Ternary Operator:** Acts on 3 operands—C has only one: `condition ? expr1 : expr2`.

**Table 4: Complete Classification of Operators in C**

| Operator Category | Operators | Key Functional Rules & Behavior |
| :--- | :--- | :--- |
| **1. Arithmetic** | `+`, `-`, `*`, `/`, `%` | Integer division truncates (`7 / 2 == 3`). Modulus `%` gives remainder and works ONLY on integers (`7.5 % 2` is invalid). |
| **2. Relational** | `<`, `<=`, `>`, `>=`, `==`, `!=` | Compares two values and returns `1` (True) or `0` (False). Never confuse `==` (compare) with `=` (assign). |
| **3. Logical** | `&&` (AND), `\|\|` (OR), `!` (NOT) | Any non-zero value is True; `0` is False. Always returns `1` or `0` using short-circuit evaluation. |
| **4. Assignment** | `=`, `+=`, `-=`, `*=`, `/=`, `%=` | Stores right-hand value into left-hand variable. `a *= b + 2` means `a = a * (b + 2)`. |
| **5. Increment / Decrement** | `++` (add 1), `--` (sub 1) | Prefix (`++a`): update first, then use. Postfix (`a++`): use current value first, then update. |
| **6. Conditional (Ternary)** | `expr1 ? expr2 : expr3` | Compact `if-else`: if `expr1` is non-zero, returns `expr2`; else returns `expr3`. |
| **7. Bitwise** | `&`, `\|`, `^`, `~`, `<<`, `>>` | Operates on individual bits of integers (`int`, `char`) only—illegal on `float` or `double`. |
| **8. Special** | `sizeof`, `,` (comma) | `sizeof` returns byte size at compile time; comma evaluates L $\to$ R and returns rightmost result. |

- **Short-Circuit Evaluation in Logical Operators:**
  - **In `A && B`:** If `A` is `0` (False), `B` is skipped because the result is guaranteed to be `0`.
  - **In `A || B`:** If `A` is non-zero (True), `B` is skipped because the result is guaranteed to be `1`.
  - **Exam Example:** `int a = 0, b = 5; int r = (a && ++b);` $\to$ `a` is `0`, so `++b` is skipped; final state is `r = 0`, `b = 5` (unchanged!).
- **Prefix vs. Postfix Worked Trace (`int a = 5, b, c;`):**
  1. `b = a++;` $\to$ assigns `5` to `b`, then increments `a` to `6`. State: `b = 5, a = 6`.
  2. `c = ++a;` $\to$ increments `a` to `7` first, then assigns `7` to `c`. State: `c = 7, a = 7`.
- **Undefined Behavior Warning:** Never modify the same variable twice in one expression without a sequence point (e.g., `a++ + ++a`); its output is undefined across compilers.
- **Bitwise Shift Formulas (for non-negative integer $x$ shifted by $n$ bit positions):**
  - **Left Shift (`x << n`):** Shifts bits left by $n$, filling right with `0`. Equals $x \times 2^n$.
  - **Right Shift (`x >> n`):** Shifts bits right by $n$, dropping rightmost bits. Equals $\lfloor x / 2^n \rfloor$ (floor rounds down to nearest integer).
- **Worked Bitwise Numerical (8-bit `a = 12` [$00001100_2$] and `b = 10` [$00001010_2$], subscript $2$ = binary):**
  1. **Bitwise AND (`a & b`):** `00001100 & 00001010` = `00001000` = `8` (`1` only if both bits are `1`).
  2. **Bitwise OR (`a | b`):** `00001100 | 00001010` = `00001110` = `14` (`1` if either bit is `1`).
  3. **Bitwise XOR (`a ^ b`):** `00001100 ^ 00001010` = `00000110` = `6` (`1` if bits differ).
  4. **Bitwise NOT (`~a`):** Flips all bits (1's complement). For signed 2's complement: `~x = -(x + 1)` $\to$ `~12 = -13`.
  5. **Left Shift (`a << 2`):** `00110000` = $12 \times 2^2 = 48$.
  6. **Right Shift (`a >> 1`):** `00000110` = $\lfloor 12 / 2^1 \rfloor = 6$.
- **Ternary & Comma Examples:**
  - `max = (a > b) ? a : b;` stores the larger of `a` and `b` in `max`.
  - `int x = (a = 3, b = 4, a + b);` sets `a = 3`, `b = 4`, and stores `7` in `x`.

**Table 5: Truth Table for Logical (`&&`, `||`, `!`) and Bitwise (`&`, `|`, `^`) Operations**

| $A$ | $B$ | `A && B` / `A & B` | `A \|\| B` / `A \| B` | `A ^ B` (Bitwise XOR) | `!A` (Logical NOT) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| `0` | `0` | `0` | `0` | `0` | `1` |
| `0` | `1` | `0` | `1` | `1` | `1` |
| `1` | `0` | `0` | `1` | `1` | `0` |
| `1` | `1` | `1` | `1` | `0` | `0` |

#### 1.5 Operator Precedence and Associativity

- **Precedence (Priority):** Decides which operator runs first when different operators appear together (e.g., `2 + 3 * 4` evaluates `*` first $\to$ `2 + 12 = 14`, NOT `20`).
- **Associativity (Tie-Breaking Direction):** Decides evaluation order—Left-to-Right (L $\to$ R) or Right-to-Left (R $\to$ L)—when operators share the same precedence (e.g., `20 / 5 * 2` associates L $\to$ R $\to$ `(20 / 5) * 2 = 8`, NOT `2`).
- **Right-to-Left Shortcut:** Almost all binary operators go Left-to-Right; ONLY three groups go Right-to-Left: (1) **Unary**, (2) **Ternary `?:`**, and (3) **Assignment** (`=`, `+=`, enabling chained `a = b = c = 0;`).

**Table 6: Complete C Operator Precedence and Associativity Master Table (Highest to Lowest)**

| Rank | Category | Operators | Associativity |
| :---: | :--- | :--- | :--- |
| **1 (Highest)** | Postfix / Grouping | `()` `[]` `->` `.` `a++` `a--` | Left to Right (L $\to$ R) |
| **2** | Unary | `+` `-` `!` `~` `++a` `--a` `(type)` `sizeof` | Right to Left (R $\to$ L) |
| **3** | Multiplicative | `*` `/` `%` | Left to Right (L $\to$ R) |
| **4** | Additive | `+` `-` | Left to Right (L $\to$ R) |
| **5** | Bitwise Shift | `<<` `>>` | Left to Right (L $\to$ R) |
| **6** | Relational | `<` `<=` `>` `>=` | Left to Right (L $\to$ R) |
| **7** | Equality | `==` `!=` | Left to Right (L $\to$ R) |
| **8** | Bitwise AND | `&` | Left to Right (L $\to$ R) |
| **9** | Bitwise XOR | `^` | Left to Right (L $\to$ R) |
| **10** | Bitwise OR | `\|` | Left to Right (L $\to$ R) |
| **11** | Logical AND | `&&` | Left to Right (L $\to$ R) |
| **12** | Logical OR | `\|\|` | Left to Right (L $\to$ R) |
| **13** | Conditional (Ternary) | `?:` | Right to Left (R $\to$ L) |
| **14** | Assignment | `=` `+=` `-=` `*=` `/=` `%=` `&=` `\|=` `^=` `<<=` `>>=` | Right to Left (R $\to$ L) |
| **15 (Lowest)** | Comma | `,` | Left to Right (L $\to$ R) |

- **Worked Numerical 1 (Arithmetic):** Evaluate `res = 10 + 20 * 3 - 8 / 4 % 3`
  1. **Rank 3 (`*`, `/`, `%`, L $\to$ R):** `20 * 3 = 60` $\to$ `10 + 60 - 8 / 4 % 3`.
  2. **Next Rank 3 (L $\to$ R):** `8 / 4 = 2` $\to$ `10 + 60 - 2 % 3`.
  3. **Next Rank 3 (L $\to$ R):** `2 % 3 = 2` $\to$ `10 + 60 - 2`.
  4. **Rank 4 (`+`, `-`, L $\to$ R):** `10 + 60 = 70`, then `70 - 2 = 68`.
  5. **Rank 14 (`=`):** Final `res = 68`.
- **Worked Numerical 2 (Mixed Relational & Logical):** Given `x = 5, y = 10, z = 15`, evaluate `ans = x < y && y == z || x + y == z`
  1. **Rank 4 (`+`):** `x + y = 15` $\to$ `5 < 10 && 10 == 15 || 15 == 15`.
  2. **Rank 6 (`<`):** `5 < 10 = 1` $\to$ `1 && 10 == 15 || 15 == 15`.
  3. **Rank 7 (`==`, L $\to$ R):** `10 == 15` is `0`, `15 == 15` is `1` $\to$ `1 && 0 || 1`.
  4. **Rank 11 (`&&` beats `||`):** `1 && 0 = 0` $\to$ `0 || 1`.
  5. **Rank 12 (`||`):** `0 || 1 = 1` $\to$ Final `ans = 1` (True).

#### 1.6 Type Conversion (Implicit and Explicit)

- **Definition:** Converting a value from one data type to another so mixed-type expressions or assignments evaluate cleanly on the CPU (Central Processing Unit).
- **1. Implicit Type Conversion (Automatic Promotion / Coercion):**
  - **Integer Promotion Rule:** Any type smaller than `int` (`char`, `short`) is automatically promoted to `int` before arithmetic.
  - **Usual Arithmetic Conversion Ladder (Widening):** Lower types upgrade to match the higher type: `char`/`short` $\to$ `int` $\to$ `unsigned int` $\to$ `long` $\to$ `unsigned long` $\to$ `long long` $\to$ `float` $\to$ `double` $\to$ `long double`.
  - **Assignment Conversion (May Narrow):** In `lhs = rhs;` (`lhs` = left-hand variable, `rhs` = right-hand expression), `rhs` converts to `lhs`'s type—storing a `float` into an `int` truncates decimals (`int x = 9.87;` stores `9`, NOT `10`).
- **2. Explicit Type Conversion (Type Casting):**
  - **Syntax:** `(target_data_type) expression` — unary cast operator (Rank 2, R $\to$ L).
  - **Primary Use Case:** Preventing integer division truncation when computing averages or percentages.

> 📝 **Worked Example: Solving Integer Division Truncation via Explicit Type Casting**

```c
int sum = 7, count = 2;
float avg1 = sum / count;          // int / int = 3 (truncated!), stored as 3.000000
float avg2 = (float)sum / count;   // sum cast to 7.0f; count promoted to 2.0f -> 3.500000
float avg3 = (float)(sum / count); // WRONG: (7 / 2) = 3 first, then cast -> 3.000000
```

**Table 7: Comparison Matrix — Implicit vs. Explicit Type Conversion**

| Feature | Implicit Type Conversion | Explicit Type Conversion (Type Casting) |
| :--- | :--- | :--- |
| **Performed By** | C compiler automatically | Programmer manually in code |
| **Syntax / Operator** | No special operator needed | Unary cast: `(type) expression` |
| **Direction** | Lower $\to$ higher in expressions (widening) | Any compatible direction (widening or narrowing) |
| **Data Loss Risk** | None in expressions; possible in narrowing assignment | Possible when narrowing (e.g., `(int)5.9` $\to$ `5`) |
| **Example** | `int a = 5; float b = 2.5f; float c = a + b;` | `int a = 5, b = 2; float r = (float)a / b;` |

#### 1.7 Header Files in C

- **Definition:** A `.h` file containing function prototypes, macros, constants, and type definitions shared across C files.
- **How `#include` Works:** During preprocessing, `#include` copies and pastes the entire `.h` file into your source before compiling. Because it is a preprocessor directive, NEVER end `#include` with a semicolon `;`.

---

#### 💻 Working C Code Example: Arithmetic, Relational & Bitwise Operator Precedence

```c
#include <stdio.h>

int main(void) {
    int a = 12, b = 5; // 12 = 1100_2, 5 = 0101_2
    printf("Arithmetic: a + b = %d, a %% b = %d\n", a + b, a % b);
    printf("Bitwise AND (a & b): %d (0100_2)\n", a & b);
    printf("Bitwise OR  (a | b): %d (1101_2)\n", a | b);
    printf("Bitwise XOR (a ^ b): %d (1001_2)\n", a ^ b);
    printf("Shift Left  (a << 1): %d (multiply by 2)\n", a << 1);
    printf("Shift Right (a >> 1): %d (divide by 2)\n", a >> 1);
    return 0;
}
```

**Console Output:**
```text
Arithmetic: a + b = 17, a % b = 2
Bitwise AND (a & b): 4 (0100_2)
Bitwise OR  (a | b): 13 (1101_2)
Bitwise XOR (a ^ b): 9 (1001_2)
Shift Left  (a << 1): 24 (multiply by 2)
Shift Right (a >> 1): 6 (divide by 2)
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Left Shift Math:** `x << k` (shifting by $k$ bits) computes $x \times 2^k$.
> - **Evaluation Rule:** Logical operators (`&&`, `||`) short-circuit; bitwise operators (`&`, `|`) always evaluate both sides.

> ⚠️ **MISTAKES TO AVOID:**
> - **Modulus on Floats:** `%` works ONLY on integers; `5.5 % 2` fails compilation.
> - **Bitwise vs. Logical:** Never confuse bitwise `&` (bit-by-bit) with logical `&&` (True/False).

---

<example level="easy" title="Easy: Short-Circuit Evaluation in Logical AND / OR">
**Question:**
Predict the exact values of `r1`, `r2`, `a`, and `b` after executing:
`int a = 0, b = 5; int r1 = (a && ++b); int r2 = (b || ++a);`
Verify with a C program.

**Step-by-Step Solution:**
1. In `r1 = (a && ++b)`: `a` is `0` (False), so `&&` short-circuits and `++b` is **never executed**. Thus `r1 = 0`, `b` stays `5`.
2. In `r2 = (b || ++a)`: `b` is `5` (True), so `||` short-circuits and `++a` is **never executed**. Thus `r2 = 1`, `a` stays `0`.

```c
#include <stdio.h>

int main(void) {
    int a = 0, b = 5;
    int r1 = (a && ++b);
    int r2 = (b || ++a);

    printf("r1 = %d, r2 = %d, a = %d, b = %d\n", r1, r2, a, b);
    return 0;
}
```

**Expected Output:**
```text
r1 = 0, r2 = 1, a = 0, b = 5
```

<div class="example-answer-box">
🎯 **Verified Result:** `r1 = 0, r2 = 1, a = 0, b = 5` (both increments were skipped by short-circuiting).
</div>
</example>

<example level="medium" title="Medium: Operator Precedence & Explicit Type Casting">
**Question:**
Evaluate `int res = 10 + 20 * 3 - 8 / 4 % 3;` and compare `float f1 = 7 / 2;` vs `float f2 = (float)7 / 2;` in a C program.

**Step-by-Step Solution:**
1. In `10 + 20 * 3 - 8 / 4 % 3`, `*`, `/`, `%` have equal precedence (L $\to$ R):
   - `20 * 3 = 60`
   - `8 / 4 = 2`
   - `2 % 3 = 2`
2. Then `+` and `-` (L $\to$ R): `10 + 60 - 2 = 68`.
3. `7 / 2` performs integer division (`3`), stored as `3.00`, whereas `(float)7 / 2` performs float division (`3.50`).

```c
#include <stdio.h>

int main(void) {
    int res = 10 + 20 * 3 - 8 / 4 % 3;
    float f1 = 7 / 2;
    float f2 = (float)7 / 2;

    printf("res = %d\n", res);
    printf("f1 = %.2f, f2 = %.2f\n", f1, f2);
    return 0;
}
```

**Expected Output:**
```text
res = 68
f1 = 3.00, f2 = 3.50
```

<div class="example-answer-box">
🎯 **Verified Result:** `res = 68`, `f1 = 3.00`, and `f2 = 3.50`.
</div>
</example>

<example level="hard" title="Hard: Bitwise Odd/Even Check & XOR Swap Without Temporary Variable">
**Question:**
Write a C program that checks if `n = 27` is odd using bitwise AND (`& 1`), swaps `x = 12` and `y = 25` using bitwise XOR (`^`) without a temporary variable, and computes `~12`.

**Step-by-Step Solution:**
1. `27 & 1`: binary `11011 & 00001 = 1` (True $\to$ Odd).
2. XOR Swap (`x = 12, y = 25`, where $\oplus$ denotes bitwise XOR):
   - `x = x ^ y` ($12 \oplus 25 = 21$)
   - `y = x ^ y` ($21 \oplus 25 = 12$)
   - `x = x ^ y` ($21 \oplus 12 = 25$)
3. Bitwise NOT: `~12 = -(12 + 1) = -13`.

```c
#include <stdio.h>

int main(void) {
    int n = 27;
    printf("%d is %s\n", n, (n & 1) ? "Odd" : "Even");

    int x = 12, y = 25;
    x = x ^ y;
    y = x ^ y;
    x = x ^ y;
    printf("After XOR swap: x = %d, y = %d\n", x, y);
    printf("~12 = %d\n", ~12);
    return 0;
}
```

**Expected Output:**
```text
27 is Odd
After XOR swap: x = 25, y = 12
~12 = -13
```

<div class="example-answer-box">
🎯 **Verified Result:** `27 is Odd`, `x = 25, y = 12`, and `~12 = -13`.
</div>
</example>
