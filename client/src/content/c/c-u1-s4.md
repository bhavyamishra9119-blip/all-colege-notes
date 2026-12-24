> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 2.2 Translators (Compiler, Interpreter, Assembler)

- **Language Translator:** System software that converts human-written source code (Assembly or High-Level Language) into binary machine instructions the CPU can execute.
- **Three Major Types of Translators:**
  1. **Assembler:** Translates Assembly language mnemonics (1-to-1 instruction mapping) directly into binary machine code.
  2. **Compiler:** Translates the entire high-level program at once into a standalone machine-code executable (e.g., GCC [GNU Compiler Collection] for C, G++ [GNU C++ Compiler] for C++). Reports all syntax errors together after scanning; runs fast afterward without needing the compiler again.
  3. **Interpreter:** Translates and executes high-level code line by line without creating a standalone executable (e.g., Python, early BASIC [Beginner's All-purpose Symbolic Instruction Code]). Stops immediately at the first error; easy to debug, but slower at runtime because translation repeats on every run.

```mermaid
flowchart LR
    subgraph Comp["1. Compiler Workflow (C via GCC)"]
        CS["Source (prog.c)"] --> CC["Compiler"] --> CO["Object (.obj)"] --> CL["Linker"] --> CE["Executable (.exe)"]
    end

    subgraph Interp["2. Interpreter Workflow (Python)"]
        IS["HLL Source (1 line/step)"] --> II["Interpreter (No .exe saved)"] --> IO["Immediate Output"]
    end

    subgraph Asm["3. Assembler Workflow"]
        AS["Assembly (MOV, ADD)"] --> AA["Assembler (1-to-1 Map)"] --> AO["Machine Code (010110...)"]
    end

    style CS fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style CC fill:#fef3c7,stroke:#d97706,color:#78350f
    style CO fill:#dcfce7,stroke:#16a34a,color:#14532d
    style CL fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style CE fill:#ffe4e6,stroke:#e11d48,color:#881337
    style IS fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style II fill:#fef3c7,stroke:#d97706,color:#78350f
    style IO fill:#dcfce7,stroke:#16a34a,color:#14532d
    style AS fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style AA fill:#fef3c7,stroke:#d97706,color:#78350f
    style AO fill:#dcfce7,stroke:#16a34a,color:#14532d
```

**Table 6: Exam Comparison Matrix — Compiler vs. Interpreter vs. Assembler**

| Parameter | Compiler | Interpreter | Assembler |
| :--- | :--- | :--- | :--- |
| **Input Source** | High-Level Language (C, C++) | High-Level Language (Python, JS [JavaScript]) | Assembly Language (Mnemonics) |
| **Translation Unit** | Entire program at once | One statement/line at a time | Whole assembly file (1-to-1) |
| **Object File Generated** | Yes (`.obj` / `.o` / `.exe`) | No intermediate file saved | Yes (binary machine object file) |
| **Error Reporting** | Lists all syntax errors together | Stops at the first error line | Reports mnemonic/syntax errors |
| **Execution Speed** | Very fast (compiled binary) | Slower (re-translates every run) | Fastest (direct CPU instructions) |

#### 2.3 Features and Applications of C

- **Origin:** Developed by Dennis Ritchie at AT&T Bell Laboratories in 1972 (evolving from BCPL [Basic Combined Programming Language] and B) to build the UNIX Operating System; standardized by ANSI (American National Standards Institute — C89/C90) and ISO (International Organization for Standardization — C99, C11, C17, C23).
- **Key Features of C:**
  1. **Simple & Compact Core:** Just 32 standard ANSI keywords make C easy to learn yet highly expressive.
  2. **Structured & Modular:** Splits programs cleanly into reusable functions and control blocks (`if`, `for`, `while`).
  3. **Middle-Level Power:** Combines high-level abstractions with low-level pointer arithmetic and direct bit control.
  4. **High Execution Speed:** Compiles directly to native machine code with virtually zero runtime overhead.
  5. **Portability:** Standard C code recompiles across Windows, Linux, macOS, and microcontrollers with minimal edits.
  6. **Rich Standard Library & Extensibility:** Includes built-in headers (`<stdio.h>`, `<math.h>`, `<string.h>`) and allows custom libraries.
  7. **Direct Memory Management:** Supports pointers and dynamic heap allocation (`malloc`, `free`).
- **Major Real-World Applications of C:**
  - **Operating System Kernels:** Core layers of Linux, Windows, macOS, and UNIX are written in C.
  - **Embedded Systems & IoT (Internet of Things):** Firmware inside cars, medical devices, routers, and appliances.
  - **Compilers, Interpreters & Tools:** CPython (Python's reference C runtime), Git, and major compiler backends.
  - **Database Engines:** High-speed storage engines like MySQL, PostgreSQL, Oracle, and SQLite.
  - **Device Drivers & Graphics:** Hardware drivers, game engines, and scientific simulations.

#### 2.4 Structure of a C Program

- **Six Standard Sections of a Complete C Program (Top to Bottom):**
  1. **Documentation Section:** Optional comments stating program title, author, date, and purpose (`/* ... */`).
  2. **Link (Preprocessor Include) Section:** Attaches header files via `#include <stdio.h>` so library functions like `printf` are declared.
  3. **Definition Section:** Defines symbolic constants and macros via `#define PI 3.14159` (no trailing semicolon).
  4. **Global Declaration Section:** Declares global variables (shared across all functions) and user-defined function prototypes.
  5. **`main()` Function Section (Mandatory):** Every executable C program MUST have exactly one `main()`—the entry point containing local declarations and executable statements (`return 0;`).
  6. **Subprogram Section (Optional):** Definitions of user-defined helper functions called from `main()`.

```mermaid
flowchart TD
    S1["1. Documentation Section: /* Program Title */"]
    S2["2. Link Section: #include <stdio.h>"]
    S3["3. Definition Section: #define PI 3.14159"]
    S4["4. Global Declaration: float calcArea(float r);"]
    S5["5. main() [Mandatory]: Local Declarations + Logic"]
    S6["6. Subprogram Section: float calcArea(float r) { ... }"]

    S1 --> S2 --> S3 --> S4 --> S5 --> S6

    style S1 fill:#f1f5f9,stroke:#64748b,color:#0f172a
    style S2 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style S3 fill:#fef3c7,stroke:#d97706,color:#78350f
    style S4 fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style S5 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style S6 fill:#ffe4e6,stroke:#e11d48,color:#881337
```

```c
/* Program: Area of a Circle */
#include <stdio.h>
#define PI 3.14159

float calcArea(float r); // Function Prototype

int main(void) {
    float r = 5.0f;
    printf("%.2f\n", calcArea(r));
    return 0;
}

float calcArea(float r) {
    return PI * r * r;
}
```

#### 2.5 Syntax and Semantics

- **Syntax (Grammatical Form):** The strict grammar rules governing how valid C tokens, punctuation, and blocks must be written. Breaking syntax causes a compile-time error.
- **Semantics (Logical Meaning):** The actual meaning and runtime behavior of a syntactically valid statement. Code can have 100% valid syntax yet produce absurd or buggy results.

**Table 7: Syntax vs. Semantics — Side-by-Side Comparison**

| Criterion | Syntax | Semantics |
| :--- | :--- | :--- |
| **Core Question** | "Is this written in valid C grammar?" | "What does this code actually mean/do?" |
| **Detected By** | Compiler automatically during compilation | Programmer via testing, dry runs, or runtime checks |
| **English Analogy** | "Cat the mat on sat." (Broken grammar) | "The square circle drank green music." (Valid grammar, absurd meaning) |

---

#### 💻 Working C Code Example: Six-Section Standard C Program Structure

```c
/* Program: Circle Area Using 6-Section Structure */
#include <stdio.h>   // 2. Link Section (Pre-processor Directive)
#define PI 3.14159   // 3. Definition Section (Macro)

float global_area;   // 4. Global Declaration Section
float calculate_area(float radius); // Function Prototype

int main(void) {     // 5. Main Function Section
    float r = 5.0f;  // Local Declaration
    global_area = calculate_area(r); // Execution
    printf("Radius = %.2f, Calculated Circle Area = %.2f\n", r, global_area);
    return 0;
}

float calculate_area(float radius) { // 6. Sub-program / User Function Section
    return PI * radius * radius;
}
```

**Console Output:**
```text
Radius = 5.00, Calculated Circle Area = 78.54
```

- **Walkthrough & Execution Notes:** Demonstrates preprocessor `#include`/`#define`, global declarations, the `main()` entry point, and subprogram linkage.

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Compilation Pipeline:** Preprocessor (`.i`) $\to$ Compiler (`.s`) $\to$ Assembler (`.o`) $\to$ Linker (`.exe`).
> - **Case Sensitivity:** C is strictly case-sensitive (`main` is mandatory; `Main` triggers an unresolved external linker error).

> ⚠️ **MISTAKES TO AVOID:**
> - **Trailing Semicolon on `#define`:** Writing `#define PI 3.14;` injects an unintended semicolon into expressions.
> - **Missing Prototypes:** Calling a user function before declaring its prototype causes implicit type warnings or errors.

---

<example level="easy" title="Easy: Complete 6-Section C Program for Temperature Conversion">
**Question:**
Write a well-structured C program following the 6-section standard layout (Documentation, Link, Definition, Global Declaration/Prototype, `main()`, Subprogram) to convert `37.0` °C (degrees Celsius) to Fahrenheit using $F = C \times \frac{9}{5} + 32$ (where $F$ is temperature in Fahrenheit and $C$ is temperature in Celsius).

**Step-by-Step Solution:**
1. Use `#define SCALE (9.0f / 5.0f)` and `#define OFFSET 32.0f` in the Definition section (no trailing semicolons).
2. Declare prototype `float toFahrenheit(float c);` before `main()`.
3. Compute `37.0 * 1.8 + 32.0 = 66.6 + 32.0 = 98.60`.

```c
/* Program: Celsius to Fahrenheit Converter */
#include <stdio.h>
#define SCALE (9.0f / 5.0f)
#define OFFSET 32.0f

float toFahrenheit(float c);

int main(void) {
    float celsius = 37.0f;
    printf("%.1f C = %.2f F\n", celsius, toFahrenheit(celsius));
    return 0;
}

float toFahrenheit(float c) {
    return (c * SCALE) + OFFSET;
}
```

**Expected Output:**
```text
37.0 C = 98.60 F
```

<div class="example-answer-box">
🎯 **Verified Result:** `37.0 C = 98.60 F`
</div>
</example>

<example level="medium" title="Medium: Macro Semicolon Trap & Parenthesis Precedence">
**Question:**
Explain why `#define SQUARE(x) x * x` produces a semantic bug for `SQUARE(3 + 2)`, and write a C program showing both the buggy expansion and the corrected macro `#define SAFE_SQ(x) ((x) * (x))`.

**Step-by-Step Solution:**
1. The preprocessor performs literal text substitution before compilation.
2. `SQUARE(3 + 2)` expands to `3 + 2 * 3 + 2` = `3 + 6 + 2` = `11` (wrong!).
3. `SAFE_SQ(3 + 2)` expands to `((3 + 2) * (3 + 2))` = `5 * 5` = `25` (correct!).

```c
#include <stdio.h>
#define SQUARE(x) x * x
#define SAFE_SQ(x) ((x) * (x))

int main(void) {
    printf("Buggy SQUARE(3 + 2)  = %d\n", SQUARE(3 + 2));
    printf("Safe  SAFE_SQ(3 + 2) = %d\n", SAFE_SQ(3 + 2));
    return 0;
}
```

**Expected Output:**
```text
Buggy SQUARE(3 + 2)  = 11
Safe  SAFE_SQ(3 + 2) = 25
```

<div class="example-answer-box">
🎯 **Verified Result:** `SQUARE(3 + 2)` evaluates to `11` due to missing parentheses, while `SAFE_SQ(3 + 2)` evaluates to `25`.
</div>
</example>

<example level="hard" title="Hard: Syntax vs. Semantics & Compilation Stage Diagnostics">
**Question:**
Classify each of the following 3 C defects by its exact compilation/execution stage (**Preprocessor**, **Compiler Syntax**, **Linker**, or **Semantic/Runtime**) and write a valid C program demonstrating safe handling of the semantic case:
1. `#include <stdio.h>;`
2. `int Main(void) { return 0; }` (with no `main`)
3. `int avg = (10 + 20) / 0;`

**Step-by-Step Solution:**
1. `#include <stdio.h>;` $\to$ **Compiler Syntax Error** (the trailing `;` remains after preprocessing as an extra empty statement outside a function or invalid token).
2. `int Main(void)` $\to$ **Linker Error** (`ld`, the Unix/GNU linker program, cannot find the mandatory entry point `main`).
3. `(10 + 20) / 0` $\to$ **Semantic / Runtime Error** (valid C grammar, but division by zero is undefined behavior). Guarding with `if (divisor != 0)` prevents the crash.

```c
#include <stdio.h>

int safeDivide(int num, int den, int *ok) {
    if (den == 0) {
        *ok = 0;
        return 0;
    }
    *ok = 1;
    return num / den;
}

int main(void) {
    int ok, res1, res2;
    res1 = safeDivide(30, 0, &ok);
    printf("30 / 0 -> ok=%d, res=%d\n", ok, res1);
    res2 = safeDivide(30, 5, &ok);
    printf("30 / 5 -> ok=%d, res=%d\n", ok, res2);
    return 0;
}
```

**Expected Output:**
```text
30 / 0 -> ok=0, res=0
30 / 5 -> ok=1, res=6
```

<div class="example-answer-box">
🎯 **Verified Result:** Guarded division safely catches `den == 0` (`ok=0`) and returns `6` for `30 / 5`.
</div>
</example>
