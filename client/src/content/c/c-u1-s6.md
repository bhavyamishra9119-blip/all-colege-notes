> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum


#### 2.8 Indentation and Comments

- **Indentation:** 
- **Definition:** The systematic use of leading spaces (typically 4 spaces) or tabs at the beginning
of lines to visually represent block hierarchy (statements inside main(), if, else, or loops).
- **Compiler vs. Human Role:** C is a free-form language—the compiler ignores indentation and
extra whitespace outside strings. However, proper indentation is essential for readability,
preventing logical errors (like misreading dangling-else pairing), and maintaining team
codebases.
Standard Style (K&R / Allman): Indent every level inside curly braces { ... } consistently
by 4 spaces and align closing braces with the opening header.
- **Comments:** 
- **Definition:** Non-executable explanatory annotations embedded inside source code to
document program logic, formulas, or assumptions. Stripped completely by the
preprocessor/compiler—they consume zero memory and add zero runtime overhead.

- **1. Single-Line Comment (C99+):** Starts with // and extends to the end of the current line

(e.g., // Convert Celsius to Fahrenheit).

2. **Multi-Line (Block) Comment (ANSI C89+):** Starts with /* and ends with */; can span one or many lines.
Critical Exam Rule (No Nesting of Block Comments): C does NOT allow nesting /* ...
*/ inside another /* ... */. Writing /* outer /* inner */ still outer */ causes a
compile error because the first */ immediately closes the entire comment!

> 📝 **Worked Example: Clean Indentation & Proper Commenting Style in C**

/* Program: Compute Simple Interest
- **Author:** B.Tech Unit-I Lab */
#include <stdio.h>
int main() {
float p = 1000.0f, r = 5.0f, t = 2.0f, si;
si = (p * r * t) / 100.0f;      // Formula: SI = (P * R * T) / 100
if (si > 0) {
printf("Simple Interest = %.2f\n", si);
}
return 0;                       // Return 0 indicates successful execution
}
- **Unit-I:** Programming Fundamentals & Problem Solving • Computational & Problem Solving in C


### 3. High-Yield Quick-Revision Cheat Sheet


#### 3.1 Essential Rules, Formulas & Fast-Recall Summary

- **5 Algorithm Properties (F-D-I-O-E):** Finiteness, Definiteness, Input (≥ 0), Output (≥ 1),
Effectiveness.
- **3 Universal Logic Structures:** Sequence (top-down), Selection (branching), Iteration (looping).
- **De Morgan's Laws:** !(A && B) == (!A || !B) and !(A || B) == (!A && !B).
- **Big-O Growth Order:** O(1) < O(log n) < O(n) < O(n log n) < O(n2) < O(2n) < O(n!).
Always drop leading constants and lower-order terms (e.g., 3n2 + 7n + 20 → O(n2)).
- **5 Memory Segments (Low → High RAM):** Text/Code (instructions) → Initialized Data
(global/static ≠ 0) → BSS (global/static = 0) → Heap ↑ (malloc) → ↓ Stack (local vars & calls).
- **Translators Quick Key:** Assembler (Assembly → Machine); Compiler (Whole HLL →
Object/Exe, fast run); Interpreter (Line-by-line HLL → Direct execution, stops at 1st error).
- **C History Anchor:** Created by Dennis Ritchie at Bell Labs in 1972; middle-level, case-sensitive,
free-form, compiled language with 32 ANSI keywords.

> 📊 **Table 9: Top 10 Unit-I University Exam Traps & Common Mistakes to Avoid**

#
Common Mistake / Exam
Trap Why It Is Wrong Correct Approach
1 Omitting & in
scanf("%d", n);
scanf receives garbage value
instead of address → runtime crash!
- **Always pass address:** 
scanf("%d", &n);
2 Nesting block comments /*
a /* b */ c */
First */ prematurely terminates
comment → syntax error on c */.
Never nest /* */; use //
inside blocks if needed.
3 Confusing Syntax and
Logical errors
Compiler catches syntax errors ONLY;
logical errors still produce an
executable.
Identify grammar errors as Syntax;
wrong output as Logical.
4 Thinking indentation affects C
execution
C is free-form; braces { }—not
spaces—define code blocks.
Use both proper indentation AND
explicit braces { }.
5 Putting a semicolon after
#include <stdio.h>;
Preprocessor directives are NOT C
statements; trailing ; causes errors.
Write #include <stdio.h>
with no semicolon.
6 Drawing rectangles for
Input/Output in flowcharts
Rectangles represent Processing only;
I/O requires a slanted shape.
Use a Parallelogram for
Read/Print and Diamond for
decisions.
7 Saying n(n+1)/2 has time
complexity O(n)
Expanding gives (n2 + n)/2;
dominant term is n2!
Triangular nested loops always
run in O(n2).
8 Mixing up Stack and Heap
storage
Local variables live on Stack (auto-
freed); malloc lives on Heap
(manual).
- **Remember:** Stack = Local/Calls
↓, Heap = Dynamic ↑.
- **Unit-I:** Programming Fundamentals & Problem Solving • Computational & Problem Solving in C

#
Common Mistake / Exam
Trap Why It Is Wrong Correct Approach
9 Claiming scanf("%s",
str) reads full sentences
%s stops reading at the very first
whitespace/space character.
Use fgets(str,
sizeof(str), stdin) for
multi-word lines.
10 Writing void main() in
standard exams
ISO C standard mandates int
main(void) returning 0 to OS.
Always write int main() {
... return 0; }.
Exam Presentation Checklist (Unit-I Full-Marks Strategy)
Algorithm / Flowchart Questions: Always pair every flowchart with numbered algorithm steps, label
Yes/No on every decision diamond, and include explicit Start and Stop ovals.
- **Architecture & Theory Questions:** For Memory Layout, Structure of a C Program, or Compiler vs.
Interpreter, always draw the labeled vertical/block diagram first—examiners award immediate
structural credit before reading the bullet points.
- **Complexity & Dry-Run Questions:** Show the exact loop-count equation before simplifying to Big-O,
and use a neat column-wise trace table for every dry run.
- **Unit-I:** Programming Fundamentals & Problem Solving • Computational & Problem Solving in C

---

#### 💻 Working C Code Example: Step-by-Step Tracing & Dry-Run Variable Table

```c
#include <stdio.h>

int main() {
    int n = 5;
    long long fact = 1;

    printf("Dry-Run Trace for Factorial(%d):
", n);
    for (int i = 1; i <= n; i++) {
        fact *= i;
        printf("  Iteration %d: i = %d, fact = %lld
", i, i, fact);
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

**Walkthrough & Execution Notes:**
Manual dry-run tracking confirms loop invariants and termination state.

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **Dry runs catch off-by-one boundary errors (< vs <=) prior to machine compilation.**
- **Tracing tables must include loop counter, condition outcome, and all updated accumulators.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Failure to initialize accumulator variables (e.g. sum=0, fact=1).**
- **Incrementing loop counters inside the body when already specified in the for header.**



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
