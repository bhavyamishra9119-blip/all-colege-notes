> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 1.7 Header Files (`#include`) & Type Promotion

- **Two Forms of `#include` Directive:**
  1. **Angle Brackets (`#include <filename.h>`):** Used for standard library headers (e.g., `<stdio.h>`). Searches standard compiler include folders only.
  2. **Double Quotes (`#include "filename.h"`):** Used for user-created headers (e.g., `"myutils.h"`). Searches the current project folder first, then falls back to system folders.
- **Why Header Files Are Essential:**
  - **Type Safety:** Lets the compiler verify function parameter types and return types before linking.
  - **Modularity & Reuse:** Write declarations once in `.h`, include anywhere.
  - **Interface Separation:** Keeps `.h` declarations separate from compiled library code linked by the linker.

```mermaid
flowchart LR
    T1["char / short"] --> T2["int"] --> T3["unsigned"] --> T4["long"] --> T5["float"] --> T6["double"] --> T7["long double"]

    style T1 fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style T2 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style T3 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style T4 fill:#d1fae5,stroke:#059669,color:#064e3b
    style T5 fill:#fef3c7,stroke:#d97706,color:#78350f
    style T6 fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    style T7 fill:#fee2e2,stroke:#dc2626,color:#991b1b
```

```mermaid
flowchart LR
    Src["program.c"] --> PP["Preprocessor (#include, #define)"]
    Hdr["stdio.h / math.h"] --> PP
    PP --> Exp["Expanded program.i"] --> Comp["Compiler & Assembler"] --> Link["Linker -> .exe / a.out"]

    style Src fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style Hdr fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style PP fill:#fef3c7,stroke:#d97706,color:#78350f
    style Exp fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style Comp fill:#dcfce7,stroke:#16a34a,color:#14532d
    style Link fill:#ffe4e6,stroke:#e11d48,color:#881337
```

**Table 8: Standard C Header Files Frequently Tested in University Exams**

| Header File | Full Name / Purpose | Key Functions / Macros Provided |
| :--- | :--- | :--- |
| **`<stdio.h>`** | Standard Input / Output | `printf()`, `scanf()`, `getchar()`, `putchar()`, `puts()`, `EOF` (End Of File) |
| **`<math.h>`** | Mathematical Functions | `sqrt()`, `pow()`, `fabs()`, `ceil()`, `floor()`, `sin()`, `cos()`, `log()` |
| **`<stdlib.h>`** | Standard General Utilities | `abs()`, `exit()`, `rand()`, `srand()`, `atoi()`, `EXIT_SUCCESS` (`0`) |
| **`<ctype.h>`** | Character Testing & Case | `isalpha()`, `isdigit()`, `isspace()`, `toupper()`, `tolower()` |
| **`<string.h>`** | String Handling Operations | `strlen()`, `strcpy()`, `strcmp()`, `strcat()` |
| **`<limits.h>`** | Integer Data Type Limits | `INT_MAX`, `INT_MIN` (min `int`), `CHAR_BIT`, `UINT_MAX`, `SHRT_MAX` |
| **`<float.h>`** | Floating-Point Type Limits | `FLT_MAX`, `FLT_MIN`, `DBL_MAX` (max `double`), `FLT_DIG` |
| **`<stdbool.h>`** | Boolean Support (C99+) | `bool`, `true` (`1`), `false` (`0`) |

---

### 2. Decision Control Structure

- **Definition:** Normally, C runs statements top to bottom one after another. Decision (branching/selection) statements evaluate a condition to pick which block runs next.
- **Truth Rule in C:** Zero (`0`) means **False**; any non-zero value (`1`, `-5`, `3.14`) means **True**.

#### 2.1 Simple `if` Statement (One-Way Selection)

- **Working Principle:** Tests the condition inside `()`. If True (non-zero), runs the `if` block; if False (`0`), skips it and moves to the next statement.
- **Braces Rule:** Braces `{ }` are optional for 1 statement, mandatory for multiple statements—always use braces to prevent logic bugs.

```c
if (condition) {
    // statements executed ONLY when condition is True
}
```

> 📝 **Worked Example (Applying Discount):**

```c
#include <stdio.h>

int main(void) {
    float bill = 1500.0f;
    if (bill >= 1000.0f) {
        bill = bill - (bill * 0.10f);  // 10% discount applied
    }
    printf("Final Bill = %.2f\n", bill); // Output: Final Bill = 1350.00
    return 0;
}
```

#### 2.2 `if-else` Statement (Two-Way Selection)

- **Working Principle:** Evaluates the condition: if True, runs the `if` block and skips `else`; if False, skips `if` and runs `else`. Exactly one block always runs.

```c
if (condition) {
    // True block
} else {
    // False block
}
```

> 📝 **Worked Example (Even or Odd Check):**

```c
#include <stdio.h>

int main(void) {
    int n;
    printf("Enter an integer: ");
    scanf("%d", &n);
    if (n % 2 == 0) {
        printf("%d is Even\n", n);
    } else {
        printf("%d is Odd\n", n);
    }
    return 0;
}
```

- **Dry Run:** For `n = 17` $\to$ `17 % 2` is `1` $\to$ `1 == 0` is False (`0`) $\to$ runs `else` $\to$ prints `17 is Odd`.

#### 2.3 `if-else-if` Ladder (Multi-Way Selection)

- **Working Principle:** Chooses among three or more mutually exclusive conditions tested from top to bottom. As soon as the first True condition matches, its block runs and the rest of the ladder is skipped. If none match, the optional final `else` runs.

```c
if (condition_1) {
    // Block 1
} else if (condition_2) {
    // Block 2
} else if (condition_3) {
    // Block 3
} else {
    // Default block (if all above conditions are False)
}
```

> 📝 **Worked Example (B.Tech Grade Classification):**

```c
#include <stdio.h>

int main(void) {
    int marks = 76;
    if (marks >= 90) {
        printf("Grade: A+\n");
    } else if (marks >= 75) {
        printf("Grade: A\n");
    } else if (marks >= 60) {
        printf("Grade: B\n");
    } else if (marks >= 40) {
        printf("Grade: C (Pass)\n");
    } else {
        printf("Grade: F (Fail)\n");
    }
    return 0;
}
```

- **Dry Run:** For `marks = 76` $\to$ `76 >= 90` is False $\to$ checks `76 >= 75` (True) $\to$ prints `Grade: A` and skips all remaining branches.

```mermaid
flowchart TD
    subgraph A["(A) Simple if"]
        A1{"Cond ?"} -->|True| A2["if Body"] --> A3["Next Stmt"]
        A1 -->|False| A3
    end

    subgraph B["(B) if-else"]
        B1{"Cond ?"} -->|True| B2["if Body"] --> B4["Next Stmt"]
        B1 -->|False| B3["else Body"] --> B4
    end

    subgraph C["(C) if-else-if Ladder"]
        C1{"Cond 1 ?"} -->|True| C2["Block 1"] --> C6["Next Stmt"]
        C1 -->|False| C3{"Cond 2 ?"}
        C3 -->|True| C4["Block 2"] --> C6
        C3 -->|False| C5["else Block"] --> C6
    end

    style A1 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style B1 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style C1 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style C3 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style A2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style B2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style C2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style C4 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style B3 fill:#fef3c7,stroke:#d97706,color:#78350f
    style C5 fill:#fef3c7,stroke:#d97706,color:#78350f
    style A3 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style B4 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C6 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
```

#### 2.4 `switch` Statement (Multi-Way Constant Dispatch)

- **Working Principle:** Evaluates a single integer or character expression once and jumps directly to the matching compile-time constant `case` label, executing until a `break;` or closing `}` is reached.

---

#### 💻 Working C Code Example: Decision Making — Nested `if-else` & Conditional Operator

```c
#include <stdio.h>

int main(void) {
    int score = 85;
    char grade;

    if (score >= 90) grade = 'A';
    else if (score >= 80) grade = 'B';
    else if (score >= 70) grade = 'C';
    else if (score >= 60) grade = 'D';
    else grade = 'F';

    // Ternary operator
    const char *status = (score >= 60) ? "PASS" : "FAIL";

    printf("Score: %d -> Grade: %c | Result: %s\n", score, grade, status);
    return 0;
}
```

**Console Output:**
```text
Score: 85 -> Grade: B | Result: PASS
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Dangling-`else` Rule:** An `else` always pairs with the closest unmatched preceding `if`.
> - **Ternary Operator:** `?:` is the only three-operand operator in C.

> âš ï¸ **MISTAKES TO AVOID:**
> - **Unbraced Nesting:** Omitting `{ }` in nested `if-else` leads to dangling-`else` logic bugs.
> - **Assignment in Condition:** Writing `if (x = 5)` assigns `5` (always True) instead of checking `if (x == 5)`.

---

<example level="easy" title="Easy: Using <ctype.h> & Simple if for Character Classification">
**Question:**
Write a C program using `<ctype.h>` (`isalpha`, `isdigit`, `toupper`) and `if-else` statements to classify the characters `'a'`, `'7'`, and `'#'`.

**Step-by-Step Solution:**
1. Include `<ctype.h>` for standard character functions.
2. For `'a'`: `isalpha('a')` is non-zero (True) $\to$ convert with `toupper('a') = 'A'`.
3. For `'7'`: `isdigit('7')` is non-zero (True) $\to$ print Digit.
4. For `'#'`: neither alpha nor digit $\to$ print Special Symbol.

```c
#include <stdio.h>
#include <ctype.h>

int main(void) {
    char chars[3] = {'a', '7', '#'};
    for (int i = 0; i < 3; i++) {
        char c = chars[i];
        if (isalpha((unsigned char)c)) {
            printf("'%c' -> Letter (Upper: '%c')\n", c, toupper((unsigned char)c));
        } else if (isdigit((unsigned char)c)) {
            printf("'%c' -> Digit\n", c);
        } else {
            printf("'%c' -> Special Symbol\n", c);
        }
    }
    return 0;
}
```

**Expected Output:**
```text
'a' -> Letter (Upper: 'A')
'7' -> Digit
'#' -> Special Symbol
```

<div class="example-answer-box">
🎯 **Verified Result:** `'a'` $\to$ Letter (`'A'`), `'7'` $\to$ Digit, `'#'` $\to$ Special Symbol.
</div>
</example>

<example level="medium" title="Medium: Electricity Bill Slab Calculation Using if-else-if Ladder">
**Question:**
Compute the electricity bill for `units = 250` using an `if-else-if` ladder:
- First 100 units: â‚¹1.50/unit (Indian Rupees)
- Next 100 units (101–200): ₹2.50/unit
- Above 200 units: â‚¹4.00/unit

**Step-by-Step Solution:**
1. Since `units = 250 > 200`, it enters the `else` branch.
2. First 100 units: $100 \times 1.50 = 150.00$.
3. Next 100 units: $100 \times 2.50 = 250.00$.
4. Remaining 50 units: $50 \times 4.00 = 200.00$.
5. Total bill = $150 + 250 + 200 = 600.00$.

```c
#include <stdio.h>

int main(void) {
    int units = 250;
    double bill = 0.0;

    if (units <= 100) {
        bill = units * 1.50;
    } else if (units <= 200) {
        bill = (100 * 1.50) + (units - 100) * 2.50;
    } else {
        bill = (100 * 1.50) + (100 * 2.50) + (units - 200) * 4.00;
    }

    printf("Units = %d, Total Bill = Rs. %.2lf\n", units, bill);
    return 0;
}
```

**Expected Output:**
```text
Units = 250, Total Bill = Rs. 600.00
```

<div class="example-answer-box">
🎯 **Verified Result:** `Units = 250, Total Bill = Rs. 600.00`
</div>
</example>

<example level="hard" title="Hard: Quadratic Equation Discriminant & Roots (<math.h> + if-else-if)">
**Question:**
Write a C program using `<math.h>` to classify and compute the roots of $ax^2 + bx + c = 0$ (where $a, b, c$ are quadratic coefficients) for `(a=1, b=-5, c=6)` and `(a=1, b=2, c=5)`.

**Step-by-Step Solution:**
1. Discriminant $D = b^2 - 4ac$.
2. Case 1 `(1, -5, 6)`: $D = (-5)^2 - 4(1)(6) = 25 - 24 = 1 > 0$ (Real & Distinct).
   - Roots $r_1 = \frac{5 + 1}{2} = 3.00$, $r_2 = \frac{5 - 1}{2} = 2.00$.
3. Case 2 `(1, 2, 5)`: $D = 4 - 20 = -16 < 0$ (Complex Conjugate, with imaginary unit $i = \sqrt{-1}$).
   - Real part $= \frac{-2}{2} = -1.00$, Imaginary part $= \frac{\sqrt{16}}{2} = 2.00$.

```c
#include <stdio.h>
#include <math.h>

void solveQuadratic(double a, double b, double c) {
    double d = b * b - 4 * a * c;
    if (d > 0) {
        double r1 = (-b + sqrt(d)) / (2 * a);
        double r2 = (-b - sqrt(d)) / (2 * a);
        printf("Real & Distinct: r1 = %.2f, r2 = %.2f\n", r1, r2);
    } else if (d == 0) {
        printf("Real & Equal: r = %.2f\n", -b / (2 * a));
    } else {
        double real = -b / (2 * a);
        double imag = sqrt(-d) / (2 * a);
        printf("Complex: %.2f + %.2fi and %.2f - %.2fi\n", real, imag, real, imag);
    }
}

int main(void) {
    solveQuadratic(1, -5, 6);
    solveQuadratic(1, 2, 5);
    return 0;
}
```

**Expected Output:**
```text
Real & Distinct: r1 = 3.00, r2 = 2.00
Complex: -1.00 + 2.00i and -1.00 - 2.00i
```

<div class="example-answer-box">
🎯 **Verified Result:** Roots are `3.00, 2.00` for $x^2 - 5x + 6 = 0$ and `-1.00 ± 2.00i` for $x^2 + 2x + 5 = 0$.
</div>
</example>
