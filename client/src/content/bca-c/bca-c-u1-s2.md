# Introduction to C Programming (History, Structure, Memory Layout & I/O)
> 🟢 **BCA UNIT–I • SECTION 2** | **Syllabus:** Features and applications of C, Origin of C at Bell Labs, Relationship with B and BCPL languages, Structure of a C program, Syntax and Semantics, Memory layout of a C program, Input/Output functions, Indentation and comments.

---

## 1. Origin of C & Relationship with BCPL and B
- **Timeline at Bell Laboratories (USA):**
  1. **1960 (ALGOL — Algorithmic Language):** Introduced block-structured programming concepts (`{ ... }`).
  2. **1967 (BCPL — Basic Combined Programming Language):** Designed by **Martin Richards** primarily for writing system software and compilers (typeless).
  3. **1970 (B Language):** Created by **Ken Thompson** at Bell Labs as a simplified version of BCPL to build the early **UNIX** operating system on the PDP-7 (Programmed Data Processor-7) minicomputer.
  4. **1972 (C Language):** Developed by **Dennis Ritchie** at **AT&T (American Telephone and Telegraph) Bell Labs** on the PDP-11 minicomputer. Added **data types** (`int`, `char`, `float`), **structures**, and **rich operators** to B, creating a portable systems programming language used to rewrite UNIX itself!
- **Why C Influenced Modern Languages:** C++, Java, C#, Python (CPython — the reference C implementation of Python), and Go all inherit C's `{ ... }` block syntax, control statements, operators, and data types.

---

## 2. Key Features & Applications of C
- **Features:**
  - **Mid-Level Language:** Combines high-level portability/structured loops with low-level pointer/bitwise hardware control.
  - **Fast & Portable:** Compiles directly to native machine code (`gcc` — GNU Compiler Collection) and runs across Windows, Linux, and microcontrollers.
  - **Rich Standard Library & Modularity:** Functions organized in reusable modules and standard headers (`<stdio.h>` for Standard Input/Output, `<math.h>` for Standard Mathematics).
  - **Structured Programming:** Breaks problems cleanly into functions without spaghetti jumps.
- **Applications:** Operating System kernels (Linux, Windows core, macOS), Embedded systems & Internet of Things (IoT) firmware, Compilers/Interpreters, Database engines (MySQL, PostgreSQL), and Game engines.

---

## 3. Structure of a C Program & Syntax vs Semantics
Every standard C program consists of **6 ordered sections**:
1. **Documentation Section (Comments):** `/* Author, Purpose */` or `// Single line`
2. **Link / Preprocessor Section:** `#include <stdio.h>`
3. **Definition Section:** `#define PI 3.14159`
4. **Global Declaration Section:** Global variables & function prototypes
5. **`main()` Function Section:** Execution entry point (`int main(void) { ... }`), containing local declarations + executable statements + `return 0;`
6. **Subprogram Section:** User-defined helper functions

- **Syntax vs Semantics:**
  - **Syntax** refers to the **grammatical structure** of C code (missing `;`, unmatched braces `{}`). Violating syntax stops compilation.
  - **Semantics** refers to the **meaning and logical validity** of statements (dividing by zero, assigning an out-of-range value, integer division `5 / 2 == 2` instead of `2.5`).

---

## 4. Memory Layout of a Running C Program
A running C program divides **RAM (Random Access Memory)** into five segments: **Text/Code**, **Initialized Data**, **BSS (Block Started by Symbol — uninitialized globals/statics)**, **Heap**, and **Stack**.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 RAM MEMORY SEGMENTS OF A C PROGRAM</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 700 145" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="145" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="24" y="34" width="122" height="72" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="85" y="62" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">1. Text / Code</text>
      <text x="85" y="82" text-anchor="middle" fill="#94a3b8" font-size="9.5">Compiled Instructions</text>

      <rect x="158" y="34" width="128" height="72" rx="6" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="222" y="62" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">2. Initialized Data</text>
      <text x="222" y="82" text-anchor="middle" fill="#94a3b8" font-size="9.5">int g = 10; static</text>

      <rect x="298" y="34" width="118" height="72" rx="6" fill="#0f172a" stroke="#ec4899" stroke-width="2"/>
      <text x="357" y="62" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="700">3. BSS Segment</text>
      <text x="357" y="82" text-anchor="middle" fill="#94a3b8" font-size="9.5">Uninitialized globals (0)</text>

      <rect x="428" y="34" width="122" height="72" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="489" y="62" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">4. Heap ↑</text>
      <text x="489" y="82" text-anchor="middle" fill="#94a3b8" font-size="9.5">malloc / calloc</text>

      <rect x="562" y="34" width="114" height="72" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="619" y="62" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">5. Stack ↓</text>
      <text x="619" y="82" text-anchor="middle" fill="#94a3b8" font-size="9.5">Local vars &amp; calls</text>
    </svg>
  </div>
</div>

---

## 5. Standard Input/Output (I/O) Functions, Indentation & Comments
- **Formatted I/O (`<stdio.h>`):**
  - `printf("format", args...)`: Writes formatted output (`%d` int, `%f` float, `%.2f` 2 decimals, `%c` char, `%s` string).
  - `scanf("format", &var)`: Reads formatted input from keyboard (must pass `&` address for scalar variables, except string char arrays).
- **Unformatted I/O:** `getchar()`, `putchar()`, `fgets()` (safe string line input), `puts()`.
- **Indentation & Comments:**
  - Consistent 4-space indentation inside `{ ... }` blocks makes nested conditions and loops readable.
  - **Single-line comment:** `// Explains one statement`
  - **Multi-line comment:** `/* Explains function header or module */`

---

### 📝 Graded Worked Examples (Unit I — Section 2)

<example level="easy" title="Easy: Structure of a Cleanly Indented C Program with I/O">
**Question:**
Write a C program demonstrating documentation comments, preprocessor directive, formatted I/O (`printf`/`scanf`), and proper indentation to compute the area of a circle.

**Step-by-Step Solution:**
1. Include `<stdio.h>` and define constant `PI`.
2. Read radius `r` via `scanf("%f", &r);` and print formatted output to 2 decimal places (`%.2f`).

```c
/* Program: Area of Circle with Clean Structure */
#include <stdio.h>
#define PI 3.14159f

int main() {
    float r = 5.0f;
    float area = PI * r * r; // Area = pi * r^2
    printf("Radius = %.2f, Area = %.2f\n", r, area);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Output is **`Radius = 5.00, Area = 78.54`**.
</div>
</example>

<example level="medium" title="Medium: Syntax Error vs Semantic Error Identification">
**Question:**
Spot the syntax and semantic defects in: `int a = 5, b = 2; float avg = a / b; printf("%d", avg)`

**Step-by-Step Solution:**
1. **Syntax Error:** Missing semicolon `;` at the end of `printf(...)`.
2. **Semantic Errors:**
   - `a / b` performs **integer division** (`5 / 2 = 2`, losing `.5`) before assigning to `avg`. Fix: `(float)a / b`.
   - Wrong format specifier `%d` used for a `float` variable. Fix: use `%f` (`%.2f`).

<div class="example-answer-box">
🎯 **Verified Result:** Corrected statement prints **`2.50`** instead of garbage / compile failure.
</div>
</example>

<example level="hard" title="Hard: Mapping Variables to C Memory Layout Segments">
**Question:**
For `int g1 = 100; int g2; int main() { int loc = 5; int *p = malloc(16); return 0; }`, identify the exact RAM segment of every item (`main()`, `g1`, `g2`, `loc`, `*p`).

**Step-by-Step Solution:**
1. `main()` machine code $\to$ **Text / Code Segment** (Read-Only).
2. `g1 = 100` $\to$ **Initialized Data Segment**.
3. `g2` (uninitialized global) $\to$ **BSS Segment** (auto-zeroed).
4. `loc` & pointer variable `p` $\to$ **Stack Frame** of `main()`.
5. 16 bytes returned by `malloc(16)` $\to$ **Heap Segment**.

<div class="example-answer-box">
🎯 **Verified Result:** All 5 symbols accurately mapped across Text, Data, BSS, Heap, and Stack.
</div>
</example>
