> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 1.9 Debugging, Testing & Error Categories

- **Four Categories of Programming Errors:**
  1. **Syntax Errors (Compile-Time):** Violations of C grammar rules (e.g., missing semicolon `;`, misspelled `pritnf`, unmatched braces `{}`). Caught immediately by the compiler.
  2. **Linker Errors:** The compiler accepts the syntax, but the linker cannot find a referenced function definition (e.g., writing `Main()` instead of `main()`, or omitting the `-lm` math library flag for `<math.h>` on Linux GCC [GNU Compiler Collection]).
  3. **Runtime Errors (Execution-Time):** Program compiles cleanly but crashes while running (e.g., dividing by zero `10 / 0`, out-of-bounds memory access, or stack overflow from infinite recursion).
  4. **Logical (Semantic) Errors:** Hardest to spot—the program runs without crashing but outputs the wrong answer due to flawed logic (e.g., writing `area = r * r;` without `3.14159`, or using `<` instead of `<=`).
- **Core Testing Strategies:**
  - **Black-Box Testing (Functional):** Tests outputs against requirements without inspecting internal code. Includes *Equivalence Partitioning* and *Boundary Value Analysis* (testing edge inputs like `0`, `-1`, `MAX` [maximum limit], empty input).
  - **White-Box Testing (Structural):** Inspects internal code paths to verify every `if`/`else` branch and loop runs (statement & branch coverage).
  - **Bottom-Up Testing Levels:** Unit Testing (single functions) $\to$ Integration Testing (connected modules) $\to$ System Testing (whole app) $\to$ Acceptance Testing (end-user check).
- **Core Debugging Techniques:**
  - **Trace / Print Debugging:** Placing temporary `printf()` statements at checkpoints to inspect variable values.
  - **Interactive Debugger:** Using tools like GDB (GNU Debugger) or VS Code (Visual Studio Code) to set breakpoints, step line-by-line (Step Over / Step Into), and watch live memory.
  - **Backtracking & Binary Search Debugging:** Tracing backward from wrong output or commenting out code halves to isolate the faulty line quickly.

#### 1.10 Introduction to Time and Space Complexity

- **Why Measure Complexity?** Real clock time depends on CPU (Central Processing Unit) speed, compiler settings, and OS (Operating System) load. Complexity measures how resource usage grows with input size $n$, independent of hardware.
- **Time Complexity $T(n)$:** Counts the elementary operations an algorithm executes as input size $n$ grows.
- **Space Complexity $S(n)$:** Total memory used during execution: $S(n) = \text{Fixed Part (code, constants)} + \text{Variable / Auxiliary Space (dynamic arrays, recursion stack)}$.
- **Three Asymptotic Notations (for large input size $n$ and positive constant $c$):**
  1. **Big-O Notation — $O(g(n))$ [Upper Bound / Worst Case]:** Guarantees the algorithm never takes more than $c \cdot g(n)$ steps for large $n$. Most widely used in exams and industry.
  2. **Big-Omega Notation — $\Omega(g(n))$ [Lower Bound / Best Case]:** Minimum steps needed under the luckiest input (e.g., finding a key at index `0` in Linear Search takes $\Omega(1)$).
  3. **Big-Theta Notation — $\Theta(g(n))$ [Tight Bound / Exact Order]:** Used when best-case and worst-case bounds grow at the exact same rate.
- **Asymptotic Growth Order (Fastest $\to$ Slowest):**
  $$O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)$$

**Standard Big-O Complexity Classes (Drop Constants & Lower-Order Terms):**

| Complexity Class | Efficiency Rating | Typical Code Pattern / Algorithm |
| :--- | :--- | :--- |
| **$O(1)$** | Constant (Best) | Direct formula or array index access |
| **$O(\log n)$** | Logarithmic (Very Fast) | Binary Search; halving/doubling loops |
| **$O(n)$** | Linear (Good) | Single `for` loop / Linear Search |
| **$O(n \log n)$** | Linearithmic (Fast Sort) | Merge Sort / Quick Sort (average) |
| **$O(n^2)$** | Quadratic (Slow for large $n$) | Nested loops / Bubble Sort |
| **$O(2^n)$** | Exponential (Intractable) | Naive recursive Fibonacci / subsets |

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 ALGORITHM FLOWCHART: FINDING THE LARGEST OF THREE NUMBERS (A, B, C)</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="240" viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="arrowC" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <rect x="330" y="10" width="100" height="30" rx="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="380" y="30" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#1e40af" text-anchor="middle">START</text>
      <line x1="380" y1="40" x2="380" y2="55" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowC)"/>

      <polygon points="310,55 450,55 440,85 300,85" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
      <text x="375" y="73" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#92400e" text-anchor="middle">Read A, B, C</text>
      <line x1="375" y1="85" x2="375" y2="100" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowC)"/>

      <polygon points="375,100 440,125 375,150 310,125" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="375" y="129" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#991b1b" text-anchor="middle">Is A &gt; B ?</text>

      <line x1="310" y1="125" x2="200" y2="125" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowC)"/>
      <text x="260" y="118" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#16a34a">YES</text>
      <polygon points="200,105 260,125 200,145 140,125" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="200" y="129" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#991b1b" text-anchor="middle">Is A &gt; C ?</text>

      <line x1="140" y1="125" x2="90" y2="125" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arrowC)"/>
      <text x="115" y="118" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#16a34a">YES</text>
      <rect x="20" y="110" width="70" height="30" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="55" y="129" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#166534" text-anchor="middle">Print A</text>

      <line x1="440" y1="125" x2="550" y2="125" stroke="#2563eb" stroke-width="2" marker-end="url(#arrowC)"/>
      <text x="490" y="118" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#dc2626">NO</text>
      <polygon points="550,105 610,125 550,145 490,125" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
      <text x="550" y="129" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#991b1b" text-anchor="middle">Is B &gt; C ?</text>

      <line x1="610" y1="125" x2="660" y2="125" stroke="#2563eb" stroke-width="1.5" marker-end="url(#arrowC)"/>
      <text x="635" y="118" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#16a34a">YES</text>
      <rect x="660" y="110" width="70" height="30" rx="3" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="695" y="129" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#166534" text-anchor="middle">Print B</text>

      <rect x="330" y="195" width="100" height="30" rx="15" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="380" y="215" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#1e40af" text-anchor="middle">STOP</text>
      <line x1="55" y1="140" x2="55" y2="210" stroke="#64748b" stroke-width="1.5"/>
      <line x1="55" y1="210" x2="330" y2="210" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrowC)"/>
      <line x1="695" y1="140" x2="695" y2="210" stroke="#64748b" stroke-width="1.5"/>
      <line x1="695" y1="210" x2="430" y2="210" stroke="#64748b" stroke-width="1.5" marker-end="url(#arrowC)"/>
    </svg>
  </div>
</div>

- **Worked Step-by-Step Complexity Derivations:**
  1. **Constant Time $O(1)$:** `int sum = n * (n + 1) / 2;` runs 3 arithmetic steps whether $n = 10$ or $n = 10^9$ $\to$ Time: $O(1)$, Space: $O(1)$.
  2. **Linear Time $O(n)$:** `for (i = 1; i <= n; i++) sum += i;` runs $n$ times; $T(n) = c_1 n + c_2$ (for constants $c_1, c_2$) $\to$ drop constants $\to$ Time: $O(n)$, Space: $O(1)$.
  3. **Logarithmic Time $O(\log_2 n)$:** `for (i = 1; i < n; i = i * 2)` doubles `i` each step; after $k$ steps, $2^k = n \Rightarrow k = \log_2 n$ $\to$ Time: $O(\log n)$.
  4. **Quadratic Time $O(n^2)$:** Nested `for (i=0; i<n; i++) for (j=0; j<n; j++)` runs $n \times n = n^2$ times. Even a triangular loop (`j <= i`) runs $\frac{n(n+1)}{2} = \frac{n^2 + n}{2}$ times, which simplifies to $O(n^2)$.

#### 1.11 Basic Input / Output (I/O) Operations

- **The IPO Model (Input $\to$ Process $\to$ Output):** External data enters via an input device (keyboard/file), the CPU processes it in RAM (Random Access Memory), and results leave via an output device (screen/file).
- **Three Standard I/O Streams in C (Opened Automatically by OS):**
  1. **`stdin` (Standard Input):** Default input stream connected to the keyboard.
  2. **`stdout` (Standard Output):** Default buffered output stream connected to the console screen.
  3. **`stderr` (Standard Error):** Unbuffered output stream reserved for immediate error messages.
- **Key Concept — I/O Buffering:** Keyboard keystrokes sit in a temporary memory area (input buffer) until you press Enter (`\n`). Leftover `\n` characters can accidentally be read by a later `%c` read—fix this by putting a leading space in `scanf(" %c", &ch)`.

#### 1.12 Tracing and Dry Run of Code

- **Definition:** A dry run (manual code tracing) means executing code by hand on paper, line by line, using a trace table to track every variable and condition without running a computer.
- **Why Dry Running Is Critical:** Catches off-by-one loop errors, uninitialized variables, integer division mistakes, and infinite loops early; it is also how you solve "predict the output" exam questions.

> 📝 **Worked Example: Dry Run of a Digit-Sum C Code Snippet (Input: `n = 472`)**

```c
int n = 472, sum = 0, d;
while (n > 0) {
    d = n % 10;       // Extract rightmost digit
    sum = sum + d;    // Add digit to accumulator
    n = n / 10;       // Drop rightmost digit (integer division)
}
printf("Sum = %d", sum);
```

**Table 4: Manual Trace Table (Dry Run) for `n = 472`**

| Iteration | Condition (`n > 0`) | `d = n % 10` | `sum = sum + d` | `n = n / 10` |
| :--- | :--- | :--- | :--- | :--- |
| **Initial** | — | garbage | `0` | `472` |
| **Pass 1** | `472 > 0` (True) | `2` | `0 + 2 = 2` | `47` |
| **Pass 2** | `47 > 0` (True) | `7` | `2 + 7 = 9` | `4` |
| **Pass 3** | `4 > 0` (True) | `4` | `9 + 4 = 13` | `0` |
| **Pass 4** | `0 > 0` (False) | Loop ends | Output: `Sum = 13` | `0` |

---

### 2. Introduction to C Programming

#### 2.1 Computer Languages (Low-Level & High-Level)

- **Programming Language:** A formal system of vocabulary and grammar rules used to write instructions a computer can execute.
- **1. Low-Level Languages (Hardware-Oriented):** Close to CPU hardware; very fast, but hard for humans to write and tied to one specific CPU family (not portable):
  - **Machine Language (1st Generation — 1GL):** Pure binary strings of `0`s and `1`s (e.g., `10110000 01100001`). Runs directly on the CPU with no translator, but is extremely hard to read or debug.
  - **Assembly Language (2nd Generation — 2GL):** Uses short text abbreviations called *mnemonics* (e.g., `MOV AX, 5; ADD AX, BX`, where `MOV`/`ADD` are opcodes and `AX`/`BX` are CPU registers). Needs an **Assembler** to translate into machine code.
- **2. High-Level Languages (3rd Generation — 3GL, Problem-Oriented):** Written in human-readable English keywords and math notation (e.g., C, C++, Java, Python). Portable across different CPUs, easy to maintain, and translated by a **Compiler** or **Interpreter**.
- **Why C Is Called a "Middle-Level Language":** C combines high-level structured blocks (functions, loops, data types) with low-level hardware access (bitwise operators, direct memory addresses via pointers).

**Table 5: Comparison Matrix — Machine vs. Assembly vs. High-Level Language**

| Feature | Machine Language (1GL) | Assembly Language (2GL) | High-Level Language (3GL) |
| :--- | :--- | :--- | :--- |
| **Code Format** | Binary digits (`0`s and `1`s) | Symbolic mnemonics (`MOV`, `ADD`) | English keywords & math |
| **Translator Needed** | None (native to CPU) | Assembler | Compiler or Interpreter |
| **Portability** | Zero (CPU-specific) | Zero (CPU-specific) | High (portable across systems) |
| **Execution Speed** | Fastest possible | Very fast | Fast (compiled) to moderate (interpreted) |
| **Ease of Debugging** | Extremely difficult | Difficult | Easy and programmer-friendly |

---

#### 💻 Working C Code Example: Time Complexity Demonstration: Linear Search vs. Constant Access

```c
#include <stdio.h>

int linear_search(int arr[], int n, int key) {
    for (int i = 0; i < n; i++) {
        if (arr[i] == key) return i; // O(n) worst case
    }
    return -1;
}

int main(void) {
    int data[] = {12, 34, 54, 2, 93, 77};
    int n = sizeof(data) / sizeof(data[0]);
    int key = 93;

    int idx = linear_search(data, n, key);
    if (idx != -1)
        printf("Key %d found at index %d (Linear Time O(n))\n", key, idx);
    else
        printf("Key %d not found.\n", key);

    return 0;
}
```

**Console Output:**
```text
Key 93 found at index 4 (Linear Time O(n))
```

- **Walkthrough & Execution Notes:** Linear traversal checks up to $n$ elements in the worst case ($O(n)$ time) using $O(1)$ extra memory.

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Asymptotic Upper Bound:** Big-O notation $O(\cdot)$ describes how operation count grows as input size $n$ increases.
> - **Standard Ranking:** $O(1) < O(\log n) < O(n) < O(n \log n) < O(n^2) < O(2^n)$.

> ⚠️ **MISTAKES TO AVOID:**
> - **Clock Time vs. Big-O:** Never confuse Big-O (operation count growth) with wall-clock seconds.
> - **Hardware Fallacy:** Faster CPUs reduce runtime in seconds, but never change an algorithm's Big-O class.

---

<example level="easy" title="Easy: Fixing a Logical Error in Average Calculation">
**Question:**
The following C snippet compiles without warnings, but produces a wrong result due to a logical error: `int a = 10, b = 20; float avg = a + b / 2;`. Identify the logical error, fix it, and show the corrected output.

**Step-by-Step Solution:**
1. **Logical Error:** Operator precedence evaluates `b / 2` before `+`, computing `10 + 10 = 20` instead of `(10 + 20) / 2 = 15`. Also, integer division truncates fractional parts if `a + b` is odd.
2. **Fix:** Parenthesize `(a + b)` and divide by `2.0f` to force floating-point division.
3. Let `a = 10, b = 21`: buggy code gives `20.00`, fixed code gives `15.50`.

```c
#include <stdio.h>

int main(void) {
    int a = 10, b = 21;
    float buggy_avg = a + b / 2;
    float fixed_avg = (a + b) / 2.0f;

    printf("Buggy Output = %.2f\n", buggy_avg);
    printf("Fixed Output = %.2f\n", fixed_avg);
    return 0;
}
```

**Expected Output:**
```text
Buggy Output = 20.00
Fixed Output = 15.50
```

<div class="example-answer-box">
🎯 **Verified Result:** Parentheses and `2.0f` fix both precedence and integer truncation, yielding `15.50`.
</div>
</example>

<example level="medium" title="Medium: Dry-Run Trace of Digit Reversal">
**Question:**
Perform a dry run and write a C program to reverse the integer `n = 1234`, printing each iteration's state `(d, rev, n)` in a trace-table format.

**Step-by-Step Solution:**
1. Initialize `n = 1234`, `rev = 0`.
2. Pass 1: `d = 4`, `rev = 0*10 + 4 = 4`, `n = 123`.
3. Pass 2: `d = 3`, `rev = 4*10 + 3 = 43`, `n = 12`.
4. Pass 3: `d = 2`, `rev = 43*10 + 2 = 432`, `n = 1`.
5. Pass 4: `d = 1`, `rev = 432*10 + 1 = 4321`, `n = 0`. Loop terminates.

```c
#include <stdio.h>

int main(void) {
    int n = 1234, rev = 0, step = 1;
    while (n > 0) {
        int d = n % 10;
        rev = rev * 10 + d;
        n /= 10;
        printf("Pass %d: d=%d, rev=%d, n=%d\n", step++, d, rev, n);
    }
    printf("Reversed = %d\n", rev);
    return 0;
}
```

**Expected Output:**
```text
Pass 1: d=4, rev=4, n=123
Pass 2: d=3, rev=43, n=12
Pass 3: d=2, rev=432, n=1
Pass 4: d=1, rev=4321, n=0
Reversed = 4321
```

<div class="example-answer-box">
🎯 **Verified Result:** `Reversed = 4321` after 4 iterations ($O(\log_{10} n)$ time, where $\log_{10}$ is the base-10 logarithm).
</div>
</example>

<example level="hard" title="Hard: Operation Counting & Complexity Verification ($O(\log n)$ vs $O(n^2)$)">
**Question:**
Write a C program that empirically counts the exact number of loop iterations executed by:
1. A logarithmic loop `for (i = 1; i < n; i *= 2)` for `n = 64`
2. A triangular nested loop `for (i = 0; i < m; i++) for (j = 0; j <= i; j++)` for `m = 10`
Verify that the counts match $\lceil \log_2 n \rceil$ (where the ceiling operator $\lceil \cdot \rceil$ rounds the base-2 logarithm up to the nearest integer) and $\frac{m(m+1)}{2}$ (where $m$ is the outer loop bound).

**Step-by-Step Solution:**
1. Logarithmic loop with `n = 64`: `i` takes values `1, 2, 4, 8, 16, 32` (6 iterations). Indeed, $\log_2 64 = 6$.
2. Triangular loop with `m = 10`: inner body runs $1 + 2 + \dots + 10 = \frac{10 \times 11}{2} = 55$ times, which is $O(m^2)$.

```c
#include <stdio.h>

int main(void) {
    int n = 64, log_ops = 0;
    for (int i = 1; i < n; i *= 2) {
        log_ops++;
    }

    int m = 10, quad_ops = 0;
    for (int i = 0; i < m; i++) {
        for (int j = 0; j <= i; j++) {
            quad_ops++;
        }
    }

    printf("O(log n) ops for n=%d: %d\n", n, log_ops);
    printf("O(m^2) triangular ops for m=%d: %d\n", m, quad_ops);
    return 0;
}
```

**Expected Output:**
```text
O(log n) ops for n=64: 6
O(m^2) triangular ops for m=10: 55
```

<div class="example-answer-box">
🎯 **Verified Result:** Logarithmic loop executes `6` times ($O(\log n)$) and triangular nested loop executes `55` times ($O(m^2)$).
</div>
</example>
