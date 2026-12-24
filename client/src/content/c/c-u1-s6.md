> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 2.8 Indentation and Comments (Quick Review)

- **Indentation:** Leading spaces (typically 4 spaces) or tabs at the start of lines to clearly show nested blocks (`main()`, `if`, `else`, loops).
- **Compiler vs. Human Role:** C is free-form—the compiler ignores whitespace outside strings—but clean indentation prevents dangling-`else` misunderstandings and keeps code readable.
- **Standard Style (K&R [Kernighan & Ritchie] / Allman):** Indent every level inside `{ ... }` consistently by 4 spaces and align closing braces cleanly.
- **Comments:** Non-executable notes stripped by the preprocessor/compiler (zero memory, zero runtime overhead):
  1. **Single-Line Comment (C99+):** Starts with `//` and extends to the end of the line (e.g., `// Convert Celsius to Fahrenheit`).
  2. **Multi-Line Block Comment (ANSI C89+):** Enclosed in `/* ... */`; never nest `/* ... */` inside another `/* ... */`, because the first `*/` closes the whole comment!

> 📝 **Worked Example: Clean Indentation & Proper Commenting Style in C**

```c
/* Program: Compute Simple Interest
   Author: B.Tech Unit-I Lab */
#include <stdio.h>

int main(void) {
    float p = 1000.0f, r = 5.0f, t = 2.0f, si;
    si = (p * r * t) / 100.0f;      // Formula: SI = (P * R * T) / 100
    if (si > 0) {
        printf("Simple Interest = %.2f\n", si);
    }
    return 0;                       // Return 0 indicates successful execution
}
```

---

### 3. High-Yield Quick-Revision Cheat Sheet

#### 3.1 Essential Rules, Formulas & Fast-Recall Summary

- **5 Algorithm Properties (F-D-I-O-E):** Finiteness, Definiteness, Input ($\ge 0$), Output ($\ge 1$), Effectiveness.
- **3 Universal Logic Structures:** Sequence (top-down), Selection (branching), Iteration (looping).
- **De Morgan's Laws:** `!(A && B) == (!A || !B)` and `!(A || B) == (!A && !B)`.
- **Big-O Growth Order:** $O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n) < O(n!)$. Drop constants and lower terms (e.g., $3n^2 + 7n + 20 \to O(n^2)$).
- **5 Memory Segments (Low $\to$ High RAM):** Text/Code (instructions) $\to$ Initialized Data (globals/statics $\ne 0$) $\to$ BSS (globals/statics $= 0$) $\to$ Heap $\uparrow$ (`malloc`) $\to$ $\downarrow$ Stack (locals & calls).
- **Translators Quick Key:** Assembler (Assembly $\to$ Machine); Compiler (Whole HLL $\to$ Object/Exe, fast run); Interpreter (Line-by-line HLL, stops at 1st error).
- **C History Anchor:** Created by Dennis Ritchie at Bell Labs in 1972; middle-level, case-sensitive, free-form, compiled language with 32 ANSI keywords.

**Table 9: Top 10 Unit-I University Exam Traps & Common Mistakes to Avoid**

| # | Common Mistake / Exam Trap | Why It Is Wrong | Correct Approach |
| :---: | :--- | :--- | :--- |
| **1** | Omitting `&` in `scanf("%d", n);` | `scanf` reads garbage as an address $\to$ crash | Always pass address: `scanf("%d", &n);` |
| **2** | Nesting block comments `/* a /* b */ c */` | First `*/` ends the comment $\to$ syntax error on `c */` | Never nest `/* */`; use `//` inside blocks |
| **3** | Confusing Syntax and Logical errors | Compiler catches Syntax ONLY; Logic errors still compile | Grammar error = Syntax; wrong output = Logical |
| **4** | Thinking indentation controls C execution | C is free-form; braces `{ }`, not spaces, define scope | Use both clean indentation AND braces `{ }` |
| **5** | Semicolon after `#include <stdio.h>;` | Preprocessor directives are not C statements | Write `#include <stdio.h>` with no `;` |
| **6** | Using rectangles for I/O in flowcharts | Rectangles are strictly for Processing | Use Parallelogram for Read/Print, Diamond for decisions |
| **7** | Saying `n(n+1)/2` is $O(n)$ | Expanding gives $(n^2 + n)/2$; dominant term is $n^2$ | Triangular nested loops run in $O(n^2)$ |
| **8** | Mixing up Stack and Heap storage | Locals live on Stack (auto-freed); `malloc` uses Heap | Stack = Local/Calls $\downarrow$, Heap = Dynamic $\uparrow$ |
| **9** | Using `scanf("%s", str)` for sentences | `%s` stops at the very first space/whitespace | Use `fgets(str, sizeof(str), stdin)` for multi-word lines |
| **10** | Writing `void main()` in standard exams | ISO C mandates `int main(void)` returning `0` | Always write `int main(void) { ... return 0; }` |

- **Exam Presentation Checklist (Unit-I Full-Marks Strategy):**
  - **Algorithm / Flowchart Questions:** Pair every flowchart with numbered steps, label `Yes`/`No` on diamonds, and draw explicit `Start` and `Stop` ovals.
  - **Architecture & Theory Questions:** For Memory Layout, Structure of a C Program, or Compiler vs. Interpreter, draw the labeled diagram first before listing bullet points.
  - **Complexity & Dry-Run Questions:** Show the loop-count sum before simplifying to Big-O, and present a neat column-wise trace table for every dry run.

---

#### 💻 Working C Code Example: Step-by-Step Tracing & Dry-Run Variable Table

```c
#include <stdio.h>

int main(void) {
    int n = 5;
    long long fact = 1;

    printf("Dry-Run Trace for Factorial(%d):\n", n);
    for (int i = 1; i <= n; i++) {
        fact *= i;
        printf("  Iteration %d: i = %d, fact = %lld\n", i, i, fact);
    }

    printf("Final Result: %d! = %lld\n", n, fact); // %lld prints a long long integer
    return 0;
}
```

**Console Output:**
```text
Dry-Run Trace for Factorial(5):
  Iteration 1: i = 1, fact = 1
  Iteration 2: i = 2, fact = 2
  Iteration 3: i = 3, fact = 6
  Iteration 4: i = 4, fact = 24
  Iteration 5: i = 5, fact = 120
Final Result: 5! = 120
```

- **Walkthrough & Execution Notes:** Manual dry-run tables confirm loop invariants, accumulator updates, and exact exit values.

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Catch Off-by-One Bugs:** Dry runs expose `<` vs. `<=` boundary errors before compiling.
> - **Trace Columns:** Always track loop counter, condition outcome, and every updated accumulator.

> ⚠️ **MISTAKES TO AVOID:**
> - **Uninitialized Accumulators:** Forgetting `sum = 0` or `fact = 1` leaves garbage values in memory.
> - **Double Increment:** Never increment the `for` loop counter inside the body when the `for` header already updates it.

---

<example level="easy" title="Easy: Proper Block Comments vs. Nested Comment Trap">
**Question:**
Show how to safely comment out a block of C code that already contains `//` single-line comments without triggering the nested `/* ... */` compile error, and print the remaining active computation.

**Step-by-Step Solution:**
1. Nesting `/* outer /* inner */ */` fails in C because the first `*/` closes the entire comment.
2. Using `//` for inner annotations inside a `/* ... */` block (or `#if 0 ... #endif` for disabling code blocks) is 100% valid in C.
3. Active code computes `int res = 15 * 4;`, printing `60`.

```c
#include <stdio.h>

int main(void) {
    /* Valid block comment:
       // Single-line comment inside block comment is completely safe!
    */
#if 0
    /* Even nested block comments are safely ignored inside #if 0 */
    int unused = 999;
#endif
    int res = 15 * 4;
    printf("Result = %d\n", res);
    return 0;
}
```

**Expected Output:**
```text
Result = 60
```

<div class="example-answer-box">
🎯 **Verified Result:** `Result = 60` (zero comment syntax errors).
</div>
</example>

<example level="medium" title="Medium: Dry-Run Trace of Fibonacci Sequence (First 6 Terms)">
**Question:**
Write a C program that prints the first 6 Fibonacci terms (`0, 1, 1, 2, 3, 5`) and trace each iteration's `(i, a, b, next)` values.

**Step-by-Step Solution:**
1. Initialize `a = 0, b = 1`.
2. Iteration 1: print `0`, `next = 0 + 1 = 1`, `a = 1`, `b = 1`.
3. Iteration 2: print `1`, `next = 1 + 1 = 2`, `a = 1`, `b = 2`.
4. Iteration 3: print `1`, `next = 1 + 2 = 3`, `a = 2`, `b = 3`.
5. Iteration 4: print `2`, `next = 2 + 3 = 5`, `a = 3`, `b = 5`.
6. Iteration 5: print `3`, `next = 3 + 5 = 8`, `a = 5`, `b = 8`.
7. Iteration 6: print `5`, `next = 5 + 8 = 13`, `a = 8`, `b = 13`.

```c
#include <stdio.h>

int main(void) {
    int n = 6, a = 0, b = 1;
    for (int i = 1; i <= n; i++) {
        int next = a + b;
        printf("Step %d: term=%d (next=%d)\n", i, a, next);
        a = b;
        b = next;
    }
    return 0;
}
```

**Expected Output:**
```text
Step 1: term=0 (next=1)
Step 2: term=1 (next=2)
Step 3: term=1 (next=3)
Step 4: term=2 (next=5)
Step 5: term=3 (next=8)
Step 6: term=5 (next=13)
```

<div class="example-answer-box">
🎯 **Verified Result:** First 6 Fibonacci terms are `0, 1, 1, 2, 3, 5`.
</div>
</example>

<example level="hard" title="Hard: Fixing the Dangling-Else Indentation Trap">
**Question:**
In C, indentation does not define block scope. Predict the deceptive output of an unbraced nested `if-if-else` when `x = 5, y = 10`, and write a C program comparing the unbraced (dangling-else) behavior against the properly braced version.

**Step-by-Step Solution:**
1. In `if (x > 10) if (y > 5) A; else B;`, C always pairs `else B;` with the **nearest** unmatched `if (y > 5)`, regardless of indentation.
2. Since `x = 5` makes `x > 10` False, the inner `if (y > 5)` and its `else B;` are both skipped! Nothing prints in the unbraced case.
3. Adding explicit braces `{ if (y > 5) ... } else { ... }` pairs `else` with the outer `if (x > 10)`, so the `else` branch executes.

```c
#include <stdio.h>

int main(void) {
    int x = 5, y = 10;

    printf("Unbraced: ");
    if (x > 10)
        if (y > 5)
            printf("A");
    else
        printf("B"); // Actually pairs with inner if (y > 5)!
    printf("(done)\n");

    printf("Braced:   ");
    if (x > 10) {
        if (y > 5)
            printf("A");
    } else {
        printf("B"); // Properly pairs with outer if (x > 10)
    }
    printf("(done)\n");

    return 0;
}
```

**Expected Output:**
```text
Unbraced: (done)
Braced:   B(done)
```

<div class="example-answer-box">
🎯 **Verified Result:** Unbraced prints `(done)` because `else` binds to `if (y > 5)`; braced prints `B(done)`.
</div>
</example>
