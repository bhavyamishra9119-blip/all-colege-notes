> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 7.2 Recursion vs. Iteration Comparison

| Feature | Recursion | Iteration (Loops) |
| :--- | :--- | :--- |
| **Termination Condition** | Base Case (`if` check) | Loop condition becomes False |
| **Memory Usage** | High — pushes a new Stack Frame per call ($O(n)$) | Low — fixed local variables ($O(1)$) |
| **Execution Speed** | Slower (function-call push/pop overhead) | Faster (no call-stack overhead) |
| **Failure Mode** | Stack Overflow crash if base case missing | Infinite loop (hangs without stack crash) |
| **Best Used For** | Trees, Tower of Hanoi, DFS (Depth-First Search), Divide & Conquer | Simple linear counting and array loops |

```interactive_lab
{"type":"algo_memory_lab","preset":"recursion_stack","title":"Interactive Lab: Recursion Call Stack Winding & Unwinding"}
```

---

### 8. Macros (`#define` Preprocessor Directives)

#### 8.1 What Is a Macro in C?

- **Definition:** A Macro is a named code fragment created with `#define`. Before compilation begins, the C Preprocessor performs literal text find-and-replace everywhere the macro name appears.
- **Syntax Rule:** Never end `#define` with a semicolon `;` — otherwise the `;` gets pasted into expressions and breaks syntax!

#### 8.2 Three Standard Categories of Macros

1. **Object-Like Macros (Symbolic Constants):**
   - Example: `#define PI 3.14159` and `#define MAX_SIZE 100` — makes constants easy to read and update in one place.
2. **Function-Like Macros (Parameterized Macros):**
   - Example: `#define SQUARE(x) ((x) * (x))` and `#define MAX(a, b) (((a) > (b)) ? (a) : (b))`.
   - **The Parentheses Trap (Classic Exam Question!):**
     - **WRONG:** `#define SQ(x) x * x` $\to$ `SQ(1 + 2)` expands blindly to `1 + 2 * 1 + 2 = 5`!
     - **RIGHT:** `#define SQ(x) ((x) * (x))` $\to$ `SQ(1 + 2)` expands safely to `((1 + 2) * (1 + 2)) = 9`!
   - **Side-Effect Warning:** Never pass `++` or `--` into a macro — `SQ(i++)` expands to `((i++) * (i++))`, evaluating `i++` twice!
3. **Predefined Standard C Macros:**
   - Supplied automatically by the compiler for debugging/logging: `__FILE__` (filename), `__LINE__` (line number), `__DATE__`, and `__TIME__`.

```mermaid
flowchart LR
    Src["Source (.c) with #define PI"] --> PP["Preprocessor: Expands Macros (Text Replace)"] --> Comp["Compiler: Checks Types"] --> Link["Linker -> .exe (Machine Binary)"]

    style Src fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style PP fill:#fef3c7,stroke:#d97706,color:#78350f
    style Comp fill:#dcfce7,stroke:#16a34a,color:#14532d
    style Link fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

- **Key Fact:** Macros are pure text substitution—zero call overhead, zero type checking!

**Macro (`#define`) vs. Function — Side-by-Side Comparison:**

| Feature | Macro (`#define`) | Function |
| :--- | :--- | :--- |
| **Processing Stage** | Preprocessor (before compilation) | Compiler & Runtime Call Stack |
| **Execution Speed** | Faster (expanded inline; zero call overhead) | Slightly slower (stack push/pop overhead) |
| **Compiled Code Size** | Larger (body duplicated at every use) | Smaller (body stored once in memory) |
| **Type Checking** | None (works on any type; error-prone) | Strict compiler type validation |
| **Debugging & Recursion** | Hard to debug; cannot be recursive | Easy to step through; supports recursion |

---

## PART III: MODULAR PROGRAMMING & PROCEDURE-BASED DESIGN

### 9. Concept of Modularity, Functions & Procedure-Based Design

#### 9.1 Starting From Scratch: What Is Modular Programming?

- **Definition:** Modular Programming breaks a large, complex program into small, independent, reusable sub-programs called **Modules** (implemented in C as functions and separate `.h` / `.c` files).
- **Divide & Conquer:** Instead of dumping 2,000 lines inside one giant `main()` (Monolithic Programming), each sub-task lives in its own focused function that can be written, tested, and debugged alone.

#### 9.2 Two Golden Quality Metrics of Modularity

1. **High Cohesion (STRONGLY DESIRED):** Measures how tightly focused the tasks inside a single module are. A high-cohesion function does ONE clear job (e.g., `calculateGrade()` only computes a grade—it does not read files or print menus).
2. **Low / Loose Coupling (STRONGLY DESIRED):** Measures how independent modules are from each other's internals. Achieved by passing explicit parameters and returning values cleanly instead of sharing global variables.

- **Exam Golden Rule of Modular Design:** Aim for **HIGH COHESION** inside each module and **LOW COUPLING** between modules!

#### 9.3 Top-Down vs. Bottom-Up Design & Procedure-Based Design in C

- **Top-Down Design (Stepwise Refinement — Classic C Approach):** Starts with the main goal (`main()`) and breaks it down into smaller sub-functions until every leaf function is simple to code.
- **Bottom-Up Design:** Builds and tests small reusable utility functions first (e.g., `sort()`, `validateInput()`), then combines them into larger parent modules.
- **Procedure-Based (Structured) Design in C:**
  - **Clean Coordinator Pattern:** `main()` acts like an executive outline calling well-named procedures (`inputMarks()` $\to$ `computeAverage()` $\to$ `sortRankList()` $\to$ `printReport()`).
- **Multi-File Modular Structure in Larger C Projects:**
  - **Header File (`math_utils.h`):** Public interface holding prototypes, macros, and `extern` declarations.
  - **Implementation File (`math_utils.c`):** Private function definitions and `static` helper functions.
  - **Driver File (`main.c`):** Includes `"math_utils.h"` and runs the program.
- **Five Major Advantages of Modular Programming:**
  1. **Code Reusability:** Write and test a function once, reuse it anywhere.
  2. **Easier Debugging & Testing:** Bugs stay trapped inside one small function.
  3. **Parallel Teamwork:** Different developers can build separate modules at the same time.
  4. **Better Readability & Maintenance:** Changing one rule only edits one module.
  5. **Information Hiding:** Callers only care about inputs/outputs, not internal details.

---

#### 💻 Working C Code Example: Recursion — Stack Unwinding & Fibonacci Sequence

```c
#include <stdio.h>

int fib(int n) {
    if (n <= 1) return n; // Base case
    return fib(n - 1) + fib(n - 2); // Recursive step
}

int main(void) {
    printf("First 7 Fibonacci Numbers: ");
    for (int i = 0; i < 7; i++) {
        printf("%d ", fib(i));
    }
    printf("\n");
    return 0;
}
```

**Console Output:**
```text
First 7 Fibonacci Numbers: 0 1 1 2 3 5 8
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Base Case Mandatory:** Every recursive function needs at least one non-recursive base case.
> - **Call Stack Frames:** Each recursive call allocates a fresh stack frame on the Call Stack.

> ⚠️ **MISTAKES TO AVOID:**
> - **Infinite Recursion:** Omitting the base case crashes the program with a Stack Overflow.
> - **Naive Fibonacci Cost:** Unmemoized tree recursion takes exponential $O(2^n)$ time (work doubles per step of $n$).

---

<example level="easy" title="Easy: Parameterized Macro MAX(a, b) with Proper Parentheses">
**Question:**
Write a C program defining a safe parameterized macro `#define MAX(a, b) (((a) > (b)) ? (a) : (b))` and test it on expressions `(3 + 5)` and `(2 * 6)`.

**Step-by-Step Solution:**
1. Wrapping both individual arguments `(a)`, `(b)` and the entire macro expression in parentheses prevents operator-precedence bugs.
2. `MAX(3 + 5, 2 * 6)` compares `8 > 12` $\to$ returns `12`.

```c
#include <stdio.h>
#define MAX(a, b) (((a) > (b)) ? (a) : (b))

int main(void) {
    int ans = MAX(3 + 5, 2 * 6);
    printf("MAX(3 + 5, 2 * 6) = %d\n", ans);
    return 0;
}
```

**Expected Output:**
```text
MAX(3 + 5, 2 * 6) = 12
```

<div class="example-answer-box">
🎯 **Verified Result:** `MAX(3 + 5, 2 * 6) = 12`
</div>
</example>

<example level="medium" title="Medium: Macro Side-Effect Trap (SQ(nextVal()) vs. Normal Function)">
**Question:**
Demonstrate the macro side-effect trap where `#define SQ(x) ((x) * (x))` evaluates its argument **twice**, whereas a regular C function `int sq(int x)` evaluates its argument **once**, using a counter function `nextVal()` returning `10`, `11`, `12`.

**Step-by-Step Solution:**
1. `SQ(nextVal())` expands to `((nextVal()) * (nextVal()))` $\to$ calls `nextVal()` **twice** (`10 * 11 = 110`).
2. `sq(nextVal())` evaluates the argument **once** (`12`) $\to$ `12 * 12 = 144`.

```c
#include <stdio.h>
#define SQ(x) ((x) * (x))

int sq(int x) {
    return x * x;
}

int nextVal(void) {
    static int v = 9;
    return ++v;
}

int main(void) {
    int r1 = SQ(nextVal()); // Calls nextVal() TWICE: 10 * 11 = 110
    int r2 = sq(nextVal()); // Calls nextVal() ONCE:  12 * 12 = 144
    printf("Macro SQ(nextVal()) = %d\n", r1);
    printf("Func  sq(nextVal()) = %d\n", r2);
    return 0;
}
```

**Expected Output:**
```text
Macro SQ(nextVal()) = 110
Func  sq(nextVal()) = 144
```

<div class="example-answer-box">
🎯 **Verified Result:** Macro evaluates `nextVal()` twice (`10 * 11 = 110`), while the function evaluates it once (`12 * 12 = 144`).
</div>
</example>

<example level="hard" title="Hard: Modular Top-Down Design (High Cohesion, Low Coupling)">
**Question:**
Refactor a monolithic marks-processing task into 3 **high-cohesion, low-coupling** C functions:
1. `float calcAverage(const int m[], int n)`
2. `char assignGrade(float avg)`
3. `void printReport(float avg, char grade)`
Run it on `int marks[] = {80, 90, 85, 85};`.

**Step-by-Step Solution:**
1. Each function has a single responsibility (High Cohesion) and communicates only via parameters/return values without global variables (Low Coupling).
2. Average = $(80 + 90 + 85 + 85) / 4 = 340 / 4 = 85.00$.
3. Grade for `85.00` ($\ge 80$) is `'A'`.

```c
#include <stdio.h>

float calcAverage(const int m[], int n) {
    int sum = 0;
    for (int i = 0; i < n; i++) sum += m[i];
    return (float)sum / n;
}

char assignGrade(float avg) {
    if (avg >= 90.0f) return 'O';
    if (avg >= 80.0f) return 'A';
    if (avg >= 60.0f) return 'B';
    return 'C';
}

void printReport(float avg, char grade) {
    printf("Average = %.2f | Grade = %c\n", avg, grade);
}

int main(void) {
    int marks[] = {80, 90, 85, 85};
    float avg = calcAverage(marks, 4);
    char grade = assignGrade(avg);
    printReport(avg, grade);
    return 0;
}
```

**Expected Output:**
```text
Average = 85.00 | Grade = A
```

<div class="example-answer-box">
🎯 **Verified Result:** `Average = 85.00 | Grade = A` with zero global state.
</div>
</example>
