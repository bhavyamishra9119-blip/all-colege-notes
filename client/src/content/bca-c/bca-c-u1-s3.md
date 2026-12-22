# Core Programming Concepts (Storage Classes, Tokens, Operators, Type Conversion & Headers)
> 🟢 **BCA UNIT–I • SECTION 3** | **Syllabus:** Storage Classes, Keywords, Identifiers, Data types, Constants, Variables, Operators, Expressions, Precedence and associativity, Type conversion (implicit and explicit), Use of header files.

---

## 1. Keywords, Identifiers, Data Types, Constants & Variables
- **Keywords:** $32$ ANSI C reserved words with fixed compiler meaning (`int`, `float`, `if`, `else`, `while`, `return`, `static`, `struct`, `typedef`, etc.). Cannot be used as variable names.
- **Identifiers:** User-defined names for variables, arrays, and functions.
  - Rules: Must begin with a letter (`A-Z`, `a-z`) or underscore (`_`), contain only letters/digits/underscore, case-sensitive, no spaces or keywords.
- **Primitive Data Types (Typical 64-bit / GCC Sizes):**

| Data Type | Size | Format Specifier | Range / Precision |
| :--- | :--- | :--- | :--- |
| `char` | $1$ Byte | `%c` | $-128$ to $+127$ (1 ASCII — American Standard Code for Information Interchange — character) |
| `int` | $4$ Bytes | `%d` | $-2,147,483,648$ to $+2,147,483,647$ |
| `float` | $4$ Bytes | `%f` | $6$–$7$ decimal digits precision |
| `double` | $8$ Bytes | `%lf` | $15$ decimal digits precision |
| `void` | $0$ Bytes | N/A | Represents absence of type / value |

- **Constants vs Variables:**
  - **Variable:** A named memory location whose value can change during execution (`int score = 80;`).
  - **Constant:** Fixed value during execution — defined via `const float TAX = 0.18f;` or `#define MAX 100`.

---

## 2. Storage Classes in C (`auto`, `register`, `static`, `extern`)

| Storage Class | Keyword | Memory Location | Default Value | Scope | Lifetime |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Automatic** | `auto` (default) | **Stack** | Garbage | Local to block `{ ... }` | Until block exits |
| **Register** | `register` | **CPU (Central Processing Unit) Register** | Garbage | Local to block `{ ... }` | Until block exits |
| **Static (Local)** | `static` | **Data / BSS** | **Zero (`0`)** | Local to block | **Entire program** |
| **External** | `extern` | **Data / BSS** | **Zero (`0`)** | **Global (all files)** | **Entire program** |

---

## 3. Operators, Expressions, Precedence & Associativity
- **Operator Categories:** Arithmetic (`+ - * / %`), Relational (`< <= > >= == !=`), Logical (`&& || !`), Assignment (`= += -= *= /=`), Increment/Decrement (`++ --`), Bitwise (`& | ^ ~ << >>`), Ternary (`cond ? a : b`), Special (`sizeof`, `&`, `*`).
- **Master Precedence Order (Highest $\to$ Lowest):**
  1. `()` `[]` `->` `.` (Left $\to$ Right)
  2. Unary `++` `--` `!` `~` `(type)` `*` `&` `sizeof` (Right $\to$ Left)
  3. Multiplicative `*` `/` `%` (Left $\to$ Right)
  4. Additive `+` `-` (Left $\to$ Right)
  5. Relational `<` `<=` `>` `>=` then Equality `==` `!=` (Left $\to$ Right)
  6. Logical AND `&&` then Logical OR `||` (Left $\to$ Right)
  7. Ternary `? :` then Assignment `=` `+=` `-=` (Right $\to$ Left)
  8. Comma `,` (Left $\to$ Right)

---

## 4. Type Conversion (Implicit vs Explicit) & Header Files
- **Implicit Type Conversion (Type Promotion):** Performed automatically by the compiler from lower rank to higher rank without losing precision:
  `char / short` $\to$ `int` $\to$ `unsigned int` $\to$ `long` $\to$ `float` $\to$ `double` $\to$ `long double`.
- **Explicit Type Conversion (Typecasting):** Manually forced by the programmer using `(target_type) expression` (e.g., `float res = (float)a / b;`).
- **Header Files:** Contain function prototypes, macros, and type declarations included before compilation:
  - `<stdio.h>` (`printf`, `scanf`), `<stdlib.h>` (Standard Library: `malloc`, `exit`), `<math.h>` (`sqrt`, `pow`), `<string.h>` (String handling: `strlen`, `strcpy`), `<ctype.h>` (Character classification/conversion: `isalpha`, `toupper`).

---

### 📝 Graded Worked Examples (Unit I — Section 3)

<example level="easy" title="Easy: Implicit vs Explicit Type Conversion">
**Question:**
Evaluate `int a = 7, b = 2; float r1 = a / b; float r2 = (float)a / b;` and explain the difference.

**Step-by-Step Solution:**
1. For `r1 = a / b`: Both operands are `int`, so integer division gives `3`, which is then promoted to `3.00`.
2. For `r2 = (float)a / b`: Explicit cast converts `a` to `7.0f`, forcing implicit promotion of `b` to `2.0f`, producing **`3.50`**.

<div class="example-answer-box">
🎯 **Verified Result:** `r1 = 3.00` (truncation loss) while `r2 = 3.50` (exact floating quotient).
</div>
</example>

<example level="medium" title="Medium: Expression Evaluation Using Precedence &amp; Pre/Post Increment">
**Question:**
Given `int x = 5, y = 2;`, evaluate result variable $z$ in:
$$z = ++x * y-- + 10 / 3 - 1$$

**Step-by-Step Solution:**
1. Unary `++x` makes `x = 6`; post-decrement `y--` uses `y = 2` (then `y` becomes `1`).
2. Multiplication & Division (Left $\to$ Right): $6 \times 2 = 12$ and integer division $10 / 3 = 3$.
3. Addition & Subtraction (Left $\to$ Right): $12 + 3 - 1 = 14$.

<div class="example-answer-box">
🎯 **Verified Result:** **`z = 14`**, **`x = 6`**, and **`y = 1`**.
</div>
</example>

<example level="hard" title="Hard: Tracing static vs auto Storage Classes Across Calls">
**Question:**
Predict the exact output of calling `counter()` three times when `a` is `auto` and `s` is `static`:
```c
#include <stdio.h>
void counter() {
    auto int a = 0;
    static int s = 0;
    a++; s++;
    printf("a=%d, s=%d\n", a, s);
}
int main() { counter(); counter(); counter(); return 0; }
```

**Step-by-Step Solution:**
1. **Call 1:** `a` is created fresh (`0 -> 1`); `s` is initialized once (`0 -> 1`). Prints `a=1, s=1`.
2. **Call 2:** `a` is recreated (`0 -> 1`); `s` retains previous value (`1 -> 2`). Prints `a=1, s=2`.
3. **Call 3:** `a` resets again (`0 -> 1`); `s` increments to `3`. Prints `a=1, s=3`.

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`a=1, s=1`**, **`a=1, s=2`**, and **`a=1, s=3`**.
</div>
</example>
