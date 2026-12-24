> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 3.5 Jump Statements: `goto` Deep-Exit & Control Transfer Comparison

- **Valid Engineering Use Case (Breaking Out of Deeply Nested Loops):**

```c
for (int i = 1; i <= 5; i++) {
    for (int j = 1; j <= 5; j++) {
        if (i * j == 12) {
            printf("Found pair: (%d, %d)\n", i, j);
            goto exit_all;   // Exits BOTH inner and outer loops at once
        }
    }
}
exit_all:
printf("Search terminated.\n");
```

```mermaid
flowchart LR
    subgraph BRK["(A) break Statement"]
        B1["Statements Before"] --> B2{"if (c) break;"}
        B2 -->|True| B4["Exit Loop!"]
        B2 -->|False| B3["Remaining Body"] --> B1
    end

    subgraph CNT["(B) continue Statement"]
        C1["Update / Cond"] --> C2["Statements Before"] --> C3{"if (c) continue;"}
        C3 -->|True Skip Rest| C1
        C3 -->|False| C4["Remaining Body"] --> C1
    end

    subgraph GTO["(C) goto Statement"]
        G1["goto end; (Forward)"] -->|Skips Code| G2["end: stmt;"]
        G3["top: stmt;"] --> G4["goto top; (Backward)"] --> G3
    end

    style B2 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style B4 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C3 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style C1 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style G1 fill:#fef3c7,stroke:#d97706,color:#78350f
    style G2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style G3 fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style G4 fill:#fef3c7,stroke:#d97706,color:#78350f
```

**Table 13: Comparison Matrix — `break` vs. `continue` vs. `goto`**

| Feature | `break` | `continue` | `goto` |
| :--- | :--- | :--- | :--- |
| **Primary Effect** | Terminates enclosing loop or `switch` | Skips current pass; starts next pass | Jumps unconditionally to a label |
| **Valid Contexts** | `for`, `while`, `do-while`, `switch` | `for`, `while`, `do-while` ONLY | Anywhere within the same function |
| **Nested Loop Effect** | Exits innermost loop only | Continues innermost loop only | Can exit multiple nested loops at once |
| **Requires Label?** | No | No | Yes (`label_name:`) |
| **Code Quality** | Clean, structured, recommended | Clean when careful with `while` updates | Discouraged except multi-level cleanup |

---

### 4. High-Yield Quick-Revision Cheat Sheet

#### 4.1 Essential Formulas, Bit-Ranges & Core Rules

- **Integer Bit Ranges ($n$ bits):** Unsigned = $0$ to $2^n - 1$; Signed (2's complement) = $-2^{n-1}$ to $+(2^{n-1} - 1)$.
- **Key ASCII Anchors:** `'0' = 48` (`'0'`–`'9'`: `48–57`), `'A' = 65` (`'A'`–`'Z'`: `65–90`), `'a' = 97` (`'a'`–`'z'`: `97–122`), space `' ' = 32`, null `'\0' = 0`. Difference: `'a' - 'A' = 32`.
- **Bitwise Shortcuts:** `~x = -(x + 1)`; `x << n = x * 2^n`; `x >> n = floor(x / 2^n)`; Odd check: `(x & 1) == 1`.
- **Precedence Ladder (Top $\to$ Bottom):** Postfix/`()` $\to$ Unary (R $\to$ L) $\to$ Mul/Div/Mod $\to$ Add/Sub $\to$ Shift $\to$ Relational $\to$ Equality $\to$ Bitwise (`&`, `^`, `|`) $\to$ Logical (`&&`, `||`) $\to$ Ternary (R $\to$ L) $\to$ Assignment (R $\to$ L) $\to$ Comma.
- **Type Promotion Ladder:** `char`/`short` $\to$ `int` $\to$ `unsigned` $\to$ `long` $\to$ `float` $\to$ `double` $\to$ `long double`.
- **Header File Syntax:** `#include <stdio.h>` (standard library, NO semicolon) vs. `#include "custom.h"` (local user header).
- **Loop Minimum Executions:** `for = 0`, `while = 0`, `do-while = 1`.

**Table 14: Top 10 University Exam Traps & Common Mistakes to Avoid**

| # | Common Mistake / Exam Trap | Why It Fails / Actual C Behavior | Correct Approach |
| :---: | :--- | :--- | :--- |
| **1** | `if (x = 5)` instead of `if (x == 5)` | Assigns `5` to `x`; non-zero makes condition ALWAYS True | Use `==` for comparison: `if (x == 5)` |
| **2** | `float r = 5 / 2;` expecting `2.5` | Both operands are `int` $\to$ integer division gives `2` | Cast one operand: `(float)5 / 2` or `5.0 / 2` |
| **3** | `float x = 5.5 % 2;` | Compile error: `%` modulus is illegal on floats | Use `%` only on integers (or `fmod()` in `<math.h>`) |
| **4** | `if (a > b); { ... }` or `while (i < 5);` | Stray `;` creates an empty body or infinite loop | Never put `;` after `if`, `for`, or entry `while` |
| **5** | Forgetting `;` in `do { ... } while (cond)` | Syntax error; `do-while` requires a trailing semicolon | Always end with `} while (cond);` |
| **6** | Missing `break;` inside `switch` cases | Causes unintended fall-through into later cases | End every independent case with `break;` |
| **7** | `switch (floatVar)` or `case x:` | Compile error: `switch` needs `int`/`char` constants | Use `if-else-if` for floats, ranges, or variables |
| **8** | `if (10 < x < 20)` for range check | Evaluates L $\to$ R: `(10 < x)` is `0` or `1`, always `< 20` | Use logical AND: `if (x > 10 && x < 20)` |
| **9** | `continue` placed before `i++` in `while` | Jumps to condition without updating `i` $\to$ infinite loop | Update `i++` before `continue`, or use `for` |
| **10** | Dangling `else` without braces | `else` pairs with nearest inner `if`, ignoring indent | Always wrap nested `if-else` in `{ }` |

- **Exam Presentation Checklist (Full-Marks Strategy):**
  - **Theory Questions (5–10 Marks):** Always include (1) Definition, (2) Standard C Syntax, (3) Numbered Working Steps, (4) Clean Flowchart (diamonds for decisions, rectangles for processes), and (5) Short traced C program with output.
  - **Output / Trace Questions:** Build a column-wise dry-run table tracking every variable per pass, double-check precedence/associativity, and watch for integer division, short-circuiting, and fall-through traps.

---

#### 💻 Working C Code Example: Unconditional Jumps — `break`, `continue` & `return`

```c
#include <stdio.h>

int main(void) {
    printf("Loop demonstrating continue (skips 3) and break (stops at 7):\n");
    for (int i = 1; i <= 10; i++) {
        if (i == 3) {
            printf("  (Skip 3)\n");
            continue; // Skips printing 3
        }
        if (i == 7) {
            printf("  (Break at 7)\n");
            break;    // Terminates loop early
        }
        printf("  Value: %d\n", i);
    }
    return 0;
}
```

**Console Output:**
```text
Loop demonstrating continue (skips 3) and break (stops at 7):
  Value: 1
  Value: 2
  (Skip 3)
  Value: 4
  Value: 5
  Value: 6
  (Break at 7)
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Innermost Scope:** `break` exits only the innermost enclosing loop or `switch`.
> - **Iteration Skip:** `continue` skips the rest of the current pass and jumps to the next iteration.

> âš ï¸ **MISTAKES TO AVOID:**
> - **`continue` in `while`:** Using `continue` before updating the counter causes an infinite loop.
> - **Abusing `goto`:** Overusing `goto` creates hard-to-follow spaghetti control flow.

---

<example level="easy" title="Easy: Fixing the Chained Relational Trap (10 < x < 20)">
**Question:**
In C, `if (10 < x < 20)` is a classic exam trap. Show what it evaluates to when `x = 5`, and write a C program comparing it with the correct logical AND expression `if (x > 10 && x < 20)`.

**Step-by-Step Solution:**
1. Relational operators associate Left-to-Right: `10 < x < 20` is parsed as `(10 < x) < 20`.
2. When `x = 5`: `(10 < 5)` evaluates to `0`, and `0 < 20` evaluates to `1` (True!) — even though `5` is NOT between 10 and 20!
3. Using `x > 10 && x < 20`: `5 > 10` is `0` (False), so the condition correctly evaluates to `0` (False).

```c
#include <stdio.h>

int main(void) {
    int x = 5;
    printf("Buggy  (10 < x < 20)     = %d\n", 10 < x < 20);
    printf("Correct (x > 10 && x < 20) = %d\n", (x > 10 && x < 20));
    return 0;
}
```

**Expected Output:**
```text
Buggy  (10 < x < 20)     = 1
Correct (x > 10 && x < 20) = 0
```

<div class="example-answer-box">
🎯 **Verified Result:** `10 < x < 20` falsely returns `1` for `x = 5`, while `x > 10 && x < 20` returns `0`.
</div>
</example>

<example level="medium" title="Medium: Safe continue in a while Loop vs. for Loop">
**Question:**
Write a C program that prints odd numbers from `1` to `7` using a `while` loop with `continue`, ensuring the loop counter is incremented **before** `continue` so no infinite loop occurs.

**Step-by-Step Solution:**
1. In a `while` loop, `continue` jumps directly to the condition `while (i < 7)`, skipping anything below it.
2. Increment `i++` at the top of the loop body (`i` goes `1..7`).
3. If `i % 2 == 0`, execute `continue;` to skip printing even numbers (`2, 4, 6`).

```c
#include <stdio.h>

int main(void) {
    int i = 0;
    while (i < 7) {
        i++;
        if (i % 2 == 0) continue;
        printf("%d ", i);
    }
    printf("\n");
    return 0;
}
```

**Expected Output:**
```text
1 3 5 7 
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints `1 3 5 7` cleanly without hanging.
</div>
</example>

<example level="hard" title="Hard: Breaking Out of Nested Loops Using goto vs. Flag">
**Question:**
Write a C program that searches a $3 \times 3$ matrix `mat` for the first pair `(i, j)` whose product `mat[i][j] == 14`, and exits both loops immediately using a forward `goto exit_search;`.

**Step-by-Step Solution:**
1. `break;` inside the inner loop would only exit the `j` loop, leaving the outer `i` loop running.
2. A forward `goto exit_search;` cleanly jumps out of both nested loops as soon as `(i=1, j=2)` (`mat[1][2] == 14`) is found.

```c
#include <stdio.h>

int main(void) {
    int mat[3][3] = {
        {2, 4, 6},
        {8, 10, 14},
        {16, 18, 20}
    };
    int found_i = -1, found_j = -1;

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3; j++) {
            if (mat[i][j] == 14) {
                found_i = i;
                found_j = j;
                goto exit_search;
            }
        }
    }

exit_search:
    printf("Found 14 at row=%d, col=%d\n", found_i, found_j);
    return 0;
}
```

**Expected Output:**
```text
Found 14 at row=1, col=2
```

<div class="example-answer-box">
🎯 **Verified Result:** `Found 14 at row=1, col=2`
</div>
</example>
