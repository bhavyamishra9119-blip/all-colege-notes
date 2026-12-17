const bcaCAssignments = {
  "bca-c-u1-s1": [
    {
      id: "bca-c-u1-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Define an **Algorithm** and list any 4 essential properties of a valid algorithm.",
      ans: "**Definition:** An algorithm is a finite, well-defined, step-by-step sequence of unambiguous instructions used to solve a specific problem.\n1. **Input:** Accepts zero or more externally supplied inputs.\n2. **Output:** Produces at least one valid output.\n3. **Definiteness:** Every step must be crystal clear and unambiguous.\n4. **Finiteness:** Must terminate after a finite number of steps."
    },
    {
      id: "bca-c-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Name the ANSI/ISO Flowchart symbols used for **(a) Start/Stop**, **(b) Input/Output**, **(c) Processing**, and **(d) Decision**.",
      ans: "1. **Start / Stop:** Oval (Terminal symbol)\n2. **Input / Output:** Parallelogram\n3. **Processing / Assignment:** Rectangle\n4. **Decision / Branching:** Diamond (with True/False exit branches)"
    },
    {
      id: "bca-c-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "What is **Pseudocode**? Mention two advantages of writing pseudocode before coding in C.",
      ans: "**Pseudocode** is an informal, English-like structured notation used to express algorithm logic without strict C syntax rules like semicolons or braces.\n**Advantage 1:** Easy for programmers and reviewers to read and trace before coding.\n**Advantage 2:** Translates cleanly into C control structures (`if`, `while`, `for`) with fewer logic bugs."
    },
    {
      id: "bca-c-u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Differentiate between **Syntax Error** and **Logical Error** during C testing and debugging.",
      ans: "1. **Syntax Error:** Violation of C grammar rules (e.g., missing `;` or undeclared variable). Caught at **compile time** by the compiler.\n2. **Logical Error:** Program compiles and runs without crashing, but produces **wrong output** due to a flawed formula or condition (e.g., `+` instead of `*`). Detected during **testing/dry-run**."
    },
    {
      id: "bca-c-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Write an **Algorithm** to check whether a given positive integer $N$ is a **Palindrome Number**.",
      ans: "1. **Start** and input integer `N`. Store `temp = N` and `rev = 0`.\n2. **Loop while `N > 0`:** Extract last digit via `rem = N % 10`.\n3. **Accumulate:** Update `rev = rev * 10 + rem`, then shrink `N = N / 10`.\n4. **Decision:** If `temp == rev`, output `Palindrome`; else output `Not Palindrome`. **Stop**."
    },
    {
      id: "bca-c-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Explain **Structured Solution Planning** using the Top-Down (Modular) Design approach.",
      ans: "1. **Understand Problem:** Identify exact inputs, constraints, and expected outputs.\n2. **Top-Down Decomposition:** Break the large task into small modules (`input()`, `process()`, `display()`).\n3. **Restrict Control Flow:** Build every module strictly from **Sequence**, **Selection** (`if`/`switch`), and **Iteration** (`for`/`while`).\n4. **Dry-Run Verification:** Trace variable states on paper before coding in C."
    },
    {
      id: "bca-c-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **Algorithm**, **Flowchart**, and **Pseudocode** on representation, debugging ease, and editability.",
      ans: "1. **Algorithm:** Numbered natural-language steps; clear logic, harder to see complex loop jumps.\n2. **Flowchart:** Standard geometric diagram; best for visualizing decision branches, slow to redraw on edits.\n3. **Pseudocode:** Indented code-like text; fastest to modify and converts 1-to-1 into C."
    },
    {
      id: "bca-c-u1-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Describe three systematic **Debugging Strategies** (Dry-Run Trace Table, `printf` Tracing, and Binary-Split Isolation) in C.",
      ans: "1. **Dry-Run Trace Table:** Execute statements by hand row-by-row for a small test case, tracking every variable to catch off-by-one loop bounds.\n2. **`printf` Tracing:** Print intermediate states (`printf(\"i=%d sum=%d\\n\", i, sum);`) around suspicious loops or branches.\n3. **Binary-Split Isolation:** Temporarily isolate half the functions/blocks to narrow down the exact failing region, then test boundary inputs (`0`, `-1`, `NULL`)."
    },
    {
      id: "bca-c-u1-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Create a **Dry-Run Trace Table** for factorial of $N = 4$ (`fact = 1; for(i = 1; i <= 4; i++) fact *= i;`), and compare **Black-Box vs White-Box Testing**.",
      ans: "1. **Initial & Pass 1:** `fact = 1`; at `i = 1` (`1 <= 4` True) $\\implies$ `fact = 1 * 1 = 1`.\n2. **Pass 2:** `i = 2` (`2 <= 4` True) $\\implies$ `fact = 1 * 2 = 2`.\n3. **Pass 3 & 4:** `i = 3` $\\implies$ `fact = 6`; `i = 4` $\\implies$ `fact = 24`; at `i = 5` loop exits and outputs `24`.\n4. **Black-Box vs White-Box:** **Black-Box Testing** checks expected outputs on normal & boundary inputs without reading code, while **White-Box Testing** exercises every internal `if`/`else` branch and loop path in source code."
    },
    {
      id: "bca-c-u1-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Design an algorithm for solving a **Quadratic Equation** $ax^2 + bx + c = 0$ covering all three discriminant cases.",
      ans: "1. Input `a`, `b`, `c`. If `a == 0`, output \"Not Quadratic\" and Stop.\n2. Compute discriminant: `D = (b * b) - (4 * a * c)`.\n3. **If `D > 0`:** Print real distinct roots `r1 = (-b + sqrt(D)) / (2*a)` and `r2 = (-b - sqrt(D)) / (2*a)`.\n4. **If `D == 0`:** Print real equal roots `r1 = r2 = -b / (2*a)`.\n5. **If `D < 0`:** Print complex conjugate roots `real ± i*imag` where `real = -b / (2*a)` and `imag = sqrt(-D) / (2*a)`."
    }
  ],

  "bca-c-u1-s2": [
    {
      id: "bca-c-u1-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Who invented the **C Language**, in which year, and at which laboratory? Name its two immediate predecessor languages.",
      ans: "1. **Inventor & Lab:** Dennis Ritchie in **1972** at **AT&T Bell Laboratories** (USA).\n2. **Predecessors:** **BCPL** (Martin Richards, 1966) and **B** (Ken Thompson, 1970)."
    },
    {
      id: "bca-c-u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "List any 4 **Features** and 4 real-world **Applications** of the C programming language.",
      ans: "1. **Features:** Middle-level hardware control, fast compiled execution, high portability, and rich operators/pointers.\n2. **Applications:** OS kernels (Unix/Linux), Embedded firmware, Database engines (MySQL/SQLite), and Language Compilers/Interpreters."
    },
    {
      id: "bca-c-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Differentiate between **Formatted** and **Unformatted** Input/Output functions in C with examples.",
      ans: "1. **Formatted I/O (`printf()`, `scanf()`):** Uses format specifiers (`%d`, `%f`, `%c`, `%s`) to parse and format typed data.\n2. **Unformatted I/O (`getchar()`, `putchar()`, `fgets()`, `puts()`):** Reads or writes raw characters or lines directly without format conversion."
    },
    {
      id: "bca-c-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Write the syntax for **Single-line** and **Multi-line Comments** in C, and state why proper **Indentation** matters.",
      ans: "1. **Single-line Comment (C99+):** `// comment text`\n2. **Multi-line Comment:** `/* comment spanning lines */`\n3. **Indentation:** Aligning code blocks (typically 4 spaces inside `{ }`) makes nested branches readable and reduces maintenance bugs without affecting compiled machine code."
    },
    {
      id: "bca-c-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the complete **Structure of a C Program** (all 6 standard sections).",
      ans: "1. **Documentation Section:** Comments stating author, title, and purpose.\n2. **Link Section:** `#include <stdio.h>` includes standard declarations.\n3. **Definition Section:** `#define MAX 100` defines symbolic macro constants.\n4. **Global Declaration Section:** Global variables and user-defined function prototypes.\n5. **`main()` Function:** Mandatory entry point (`int main(void)`) with declarations & executable statements returning `0`.\n6. **Subprogram Section:** Implementations of helper functions called by `main()`."
    },
    {
      id: "bca-c-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Differentiate between **Syntax** and **Semantics** in C with concrete examples.",
      ans: "1. **Syntax (Grammar Rules):** Governs valid arrangement of tokens. Missing a semicolon in `int x = 10` is a **Syntax Error** rejected by the compiler.\n2. **Semantics (Runtime Meaning):** Governs what valid statements actually compute. Writing `int avg = a + b / 2;` is valid syntax, but **semantically wrong** (needs `(a + b) / 2`), and `5 / 0` causes undefined behavior."
    },
    {
      id: "bca-c-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Explain how **B and BCPL** relate to C and list 3 ways C influenced modern languages (**C++, Java, Python**).",
      ans: "1. **Lineage:** BCPL was typeless word-oriented; Ken Thompson simplified it into B for early Unix; Dennis Ritchie added static types (`int`, `char`, `float`) and pointers to create C.\n2. **Syntax Legacy:** Curly braces `{ }`, `if/else`, `for`, `while`, and `switch` come directly from C into C++, Java, JavaScript, and C#.\n3. **Runtime Foundation:** Python's reference engine (**CPython**) and JVM internals are built in C."
    },
    {
      id: "bca-c-u1-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Sketch and explain the **5-Segment Memory Layout of a C Program** in RAM (`memory layout`).",
      ans: "1. **Text (Code) Segment:** Read-only machine instructions of functions (`main()`, etc.).\n2. **Initialized Data Segment:** Global and `static` variables explicitly initialized to non-zero values (`int g = 5;`).\n3. **BSS (Uninitialized Data) Segment:** Global and `static` variables uninitialized or `0`-initialized (auto-zeroed by OS).\n4. **Heap Segment:** Dynamic memory allocated via `malloc()`/`calloc()` — grows **upward**.\n5. **Stack Segment:** Local (`auto`) variables, parameters, and return addresses per function call — grows **downward**."
    },
    {
      id: "bca-c-u1-s2-q9",
      level: "hard",
      marks: "5M",
      q: "What happens if `scanf(\"%d\", x);` omits `&`, and why must `scanf(\" %c\", &ch);` use a leading space after numeric input?",
      ans: "1. **Missing `&`:** `scanf` expects an `int *` memory address; passing uninitialized value `x` instead of `&x` treats garbage as an address and triggers a **Segmentation Fault / Crash**.\n2. **Leading Space for `%c`:** Reading `%d` leaves `'\\n'` in the input buffer `stdin`. Writing `scanf(\" %c\", &ch)` skips any whitespace/newlines before reading the character."
    },
    {
      id: "bca-c-u1-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Trace which **RAM Memory Segment** holds each variable: `int g = 10; int u; int main() { static int s = 2; int a = 3; int *p = malloc(4); }`",
      ans: "1. `g = 10`: **Initialized Data Segment** (initialized global).\n2. `u`: **BSS Segment** (uninitialized global, auto-zeroed).\n3. `s = 2`: **Initialized Data Segment** (`static` local persists for full run).\n4. `a = 3` and pointer `p`: **Stack Segment** (local to `main()`'s frame).\n5. Allocated `4` bytes pointed to by `p`: **Heap Segment**."
    }
  ],

  "bca-c-u1-s3": [
    {
      id: "bca-c-u1-s3-q1",
      level: "easy",
      marks: "2M",
      q: "List the **4 Storage Classes** in C along with their default initial values.",
      ans: "1. `auto`: Default **Garbage**, stored on Stack (block scope).\n2. `register`: Default **Garbage**, CPU register hint (no `&`).\n3. `static`: Default **`0`**, stored in Data/BSS, preserves value between calls.\n4. `extern`: Default **`0`**, links global variable across source files."
    },
    {
      id: "bca-c-u1-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between **Keywords** and **Identifiers** in C, giving 3 rules for naming valid identifiers.",
      ans: "1. **Keywords vs Identifiers:** 32 keywords (`int`, `return`, `while`, `sizeof`, `static`) have fixed compiler meaning; identifiers are user-chosen variable/function names.\n2. **Rule 1:** Must start with a letter (`A-Z`, `a-z`) or underscore (`_`).\n3. **Rule 2 & 3:** Remaining characters can include digits (`0-9`), names are case-sensitive, no spaces, and cannot match a keyword."
    },
    {
      id: "bca-c-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "List the 4 basic **Data Types** in C (`char`, `int`, `float`, `double`) with typical sizes and `printf` format specifiers.",
      ans: "1. `char`: **1 byte**, format `%c`.\n2. `int`: **4 bytes** (typical 32/64-bit), format `%d`.\n3. `float`: **4 bytes** (~6 decimal digits precision), format `%f`.\n4. `double`: **8 bytes** (~15 decimal digits precision), format `%lf`."
    },
    {
      id: "bca-c-u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Compare the two ways to define **Constants** in C: `#define` vs `const`.",
      ans: "1. `#define PI 3.14` is a **preprocessor macro** performing text replacement before compilation with no memory address or type check.\n2. `const float PI = 3.14f;` creates a **typed read-only variable** enforcing scope and compiler type safety."
    },
    {
      id: "bca-c-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Explain **Operator Precedence** and **Associativity** in C, then evaluate `int x = 10 + 20 * 3 / 2 - 4;` step-by-step.",
      ans: "1. **Precedence vs Associativity:** Precedence decides which operator binds first (`*`, `/` before `+`, `-`); Associativity breaks equal-precedence ties (`*`, `/` Left-to-Right; `=` Right-to-Left).\n2. `20 * 3 = 60`, then `60 / 2 = 30` (Left-to-Right).\n3. `10 + 30 = 40`, then `40 - 4 = 36`.\n**Final Answer:** `x = 36`."
    },
    {
      id: "bca-c-u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **Implicit Type Conversion** vs **Explicit Type Casting** in C. Why does `(float)5 / 2` differ from `(float)(5 / 2)`?",
      ans: "1. **Implicit Conversion:** Compiler automatically promotes smaller types (`int` $\\to$ `float` $\\to$ `double`) in mixed expressions.\n2. **Explicit Type Casting:** Programmer forces conversion via `(float)expr`.\n3. `(float)5 / 2` converts `5` first (`5.0f / 2` = **`2.500000`**), whereas `(float)(5 / 2)` executes integer division `5 / 2 = 2` first and casts to **`2.000000`**."
    },
    {
      id: "bca-c-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "What is the role of **Header Files** (`<stdio.h>`, `<math.h>`, `<stdlib.h>`) in C, and how do `#include <...>` vs `#include \"...\"` differ?",
      ans: "1. **Role:** Header files supply **function prototypes, constants, and struct/type definitions** so the compiler can validate arguments and return types.\n2. `#include <stdio.h>` searches **standard system compiler include paths** first.\n3. `#include \"myheader.h\"` searches the **current project folder** first before system paths."
    },
    {
      id: "bca-c-u1-s3-q8",
      level: "hard",
      marks: "5M",
      q: "Predict the exact output of calling `counter()` 3 times if it uses `static int count = 0; count++; printf(\"%d \", count);` vs `auto int count = 0;`.",
      ans: "1. **With `static int count = 0;`:** Initialized **only once** in Data/BSS RAM; value stays alive between function calls $\\implies$ prints **`1 2 3`**.\n2. **With `auto int count = 0;`:** Re-created fresh on the **Stack** at every entry and destroyed on return $\\implies$ prints **`1 1 1`**."
    },
    {
      id: "bca-c-u1-s3-q9",
      level: "hard",
      marks: "5M",
      q: "Evaluate step-by-step: `int a = 5, b = 3, c; c = a > b && b != 0 ? (a += 2) : (b *= 2);` and give final `a, b, c`.",
      ans: "1. Precedence: relational `>` and `!=` evaluate before logical `&&` and ternary `?:`.\n2. `a > b` (`5 > 3` = `1`) and `b != 0` (`3 != 0` = `1`), so `1 && 1` = **`1`** (True).\n3. Ternary executes ONLY the True branch `(a += 2)` (`a` becomes `7`; `(b *= 2)` is skipped).\n**Final Answer:** `a = 7`, `b = 3`, `c = 7`."
    },
    {
      id: "bca-c-u1-s3-q10",
      level: "hard",
      marks: "5M",
      q: "Why is `&r` on a `register int r;` a compile error in C, whereas `&s` on a `static int s;` is always valid?",
      ans: "1. **`register int r;`:** Requests storing `r` directly inside a **CPU register**, which has **no RAM memory address**; hence C forbids taking `&r`.\n2. **`static int s;`:** Lives at a fixed address in **Data/BSS RAM** throughout program execution, so `&s` is always valid."
    }
  ],

  "bca-c-u2-s1": [
    {
      id: "bca-c-u2-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Write the syntax of **`if`**, **`if-else`**, and **`if-else-if` ladder** in C.",
      ans: "1. **`if`:** `if (cond) { /* runs if true */ }`\n2. **`if-else`:** `if (cond) { /* true branch */ } else { /* false branch */ }`\n3. **`if-else-if` ladder:** `if (c1) { ... } else if (c2) { ... } else { /* default */ }`"
    },
    {
      id: "bca-c-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Why is **`break`** required at the end of each `case` inside a `switch` statement?",
      ans: "1. `switch` jumps directly to the matching `case` entry label and executes sequentially downward.\n2. Without `break;`, control **falls through** into the following `case` statements even though their labels did not match."
    },
    {
      id: "bca-c-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Which data types are allowed inside **`switch(expr)`** in C, and which types cause a compile error?",
      ans: "1. **Allowed Types:** Integral types only — `int`, `char`, `short`, `long`, and `enum`.\n2. **Illegal Types:** Floating-point (`float`, `double`) and strings (`char[]`) produce compile errors."
    },
    {
      id: "bca-c-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "How does C evaluate integer `0`, negative values (e.g. `-3`), and positive values inside `if (x)`?",
      ans: "1. `0` evaluates to **False** (the `if` body is skipped).\n2. **Any non-zero integer**—including negative values like `-3`—evaluates to **True** in C."
    },
    {
      id: "bca-c-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Write the **Nested `if-else`** decision logic in C to find the largest among three integers `a`, `b`, and `c`.",
      ans: "1. Outer `if (a >= b)` compares the first two numbers.\n2. Inside True branch: `if (a >= c) printf(\"%d\", a); else printf(\"%d\", c);`.\n3. Inside Outer `else`: `if (b >= c) printf(\"%d\", b); else printf(\"%d\", c);`."
    },
    {
      id: "bca-c-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Explain the **Dangling `else` Problem** in nested `if` statements and show how `{ }` braces resolve it.",
      ans: "1. In `if (a > 0) if (b > 0) x = 1; else x = 2;` (no braces), C pairs `else` with the **nearest unmatched inner `if`** (`if (b > 0)`), not the outer `if`.\n2. **Fix:** Wrap the outer `if` block explicitly in braces: `if (a > 0) { if (b > 0) x = 1; } else { x = 2; }`."
    },
    {
      id: "bca-c-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **`if-else-if` ladder** vs **`switch-case`** across 4 criteria.",
      ans: "1. **Condition Flexibility:** `if-else-if` supports ranges (`m >= 90`), floats, and `&&`/`||`; `switch` checks only `int`/`char` equality.\n2. **Execution:** `switch` uses a fast jump table when dense; `if-else-if` checks conditions top-to-bottom.\n3. **Fall-through:** Only exists in `switch` (when `break` is omitted).\n4. **Labels:** `switch` requires compile-time constants (`case 1:`), not runtime variables."
    },
    {
      id: "bca-c-u2-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Combine **`switch`** with **nested `if`** to implement a Menu-Driven Calculator (`+`, `-`, `*`, `/`) that safely catches division by zero.",
      ans: "1. Read `a`, operator `op`, and `b`, then branch on `switch (op)`.\n2. Write `case '+': printf(\"%.2f\", a + b); break;` (similarly for `'-'` and `'*'`).\n3. Inside `case '/':`, nest `if (b != 0) printf(\"%.2f\", a / b); else printf(\"Error: Divide by zero\"); break;`.\n4. Add `default: printf(\"Invalid operator\");` for safety."
    },
    {
      id: "bca-c-u2-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Trace the output when `k = 2` executes `switch(k) { case 1: printf(\"A\"); case 2: printf(\"B\"); case 3: printf(\"C\"); break; default: printf(\"D\"); }`.",
      ans: "1. `k == 2` jumps straight into `case 2:` and prints `B`.\n2. Because `case 2:` has NO `break;`, execution falls through into `case 3:` and prints `C`.\n3. `break;` in `case 3:` exits the `switch` before `default:`.\n**Final Answer:** `BC`"
    },
    {
      id: "bca-c-u2-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Write a combined decision condition in C to test whether `year` `y` is a **Leap Year**, tracing `2000` and `1900`.",
      ans: "1. Condition: `if ((y % 400 == 0) || (y % 4 == 0 && y % 100 != 0))`.\n2. For `y = 2000`: `2000 % 400 == 0` is **True** $\\implies$ **Leap Year**.\n3. For `y = 1900`: `1900 % 400 != 0` and `1900 % 100 == 0` $\\implies$ **Not a Leap Year**."
    }
  ],

  "bca-c-u2-s2": [
    {
      id: "bca-c-u2-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Distinguish between **Entry-Controlled Loops** and **Exit-Controlled Loops** in C.",
      ans: "1. **Entry-Controlled (`for`, `while`):** Condition is checked **before** entering the loop body (minimum iterations = **0**).\n2. **Exit-Controlled (`do-while`):** Loop body executes **once first**, then checks condition (minimum iterations = **1**, ends with `;`)."
    },
    {
      id: "bca-c-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "State the 3 clauses in `for(init; cond; update)` and trace their exact execution order across iteration 1 and iteration 2.",
      ans: "1. **Three Clauses:** Initialization (`init`), Test Condition (`cond`), and Update (`update`).\n2. **Iteration 1:** `init` (once) $\\to$ `cond` (if True) $\\to$ Loop Body $\\to$ `update`.\n3. **Iteration 2+:** `cond` $\\to$ Loop Body $\\to$ `update` until `cond` becomes False."
    },
    {
      id: "bca-c-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Compare **`break`** vs **`continue`** inside a loop.",
      ans: "1. **`break`:** Immediately exits the innermost enclosing loop completely.\n2. **`continue`:** Skips the remaining statements in the current iteration and jumps straight to the next cycle's `update`/condition check."
    },
    {
      id: "bca-c-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "What is **`goto`** in C, when is it acceptable, and why is it usually avoided?",
      ans: "1. **`goto label;`** performs an unconditional jump to a named `label:` in the same function.\n2. **Acceptable Use:** Exiting multiple deeply **nested loops** at once or jumping to a unified error-cleanup block.\n3. **Why Avoided:** Arbitrary backward/forward jumps create tangled \"spaghetti code\"."
    },
    {
      id: "bca-c-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Rewrite `for (int i = 1; i <= 5; i++) printf(\"%d \", i);` as both a **`while`** loop and a **`do-while`** loop.",
      ans: "1. **`while` Loop:** `int i = 1; while (i <= 5) { printf(\"%d \", i); i++; }`.\n2. **`do-while` Loop:** `int i = 1; do { printf(\"%d \", i); i++; } while (i <= 5);` (note trailing semicolon!)."
    },
    {
      id: "bca-c-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Write **Nested Loop** logic in C to print a 4-row left-aligned star triangle (`*`, `* *`, `* * *`, `* * * *`).",
      ans: "1. Outer loop controls rows: `for (int i = 1; i <= 4; i++) { ... printf(\"\\n\"); }`.\n2. Inner loop prints `i` stars per row: `for (int j = 1; j <= i; j++) printf(\"* \");`.\n3. For `i = 1..4`, rows print 1, 2, 3, and 4 stars respectively."
    },
    {
      id: "bca-c-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Explain the infinite-loop trap with **`continue`** inside a `while` loop compared to a `for` loop.",
      ans: "1. In a `for` loop, `continue` still executes the loop's `i++` update step.\n2. In a `while` loop, `continue` jumps straight to `while(cond)`—bypassing `i++` if `i++` is written at the bottom—creating an **infinite loop**!\n3. **Fix:** Always increment `i++` **before** calling `continue;` inside a `while` loop."
    },
    {
      id: "bca-c-u2-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Trace exact output: `int i = 1; for (; i <= 5; i++) { if (i == 2) continue; if (i == 4) break; printf(\"%d \", i); } printf(\"End=%d\", i);`",
      ans: "1. `i = 1`: prints `1 `.\n2. `i = 2`: hits `continue`, skips `printf`, increments `i` to `3`.\n3. `i = 3`: prints `3 `.\n4. `i = 4`: hits `break`, immediately exits loop with `i` still `4`.\n**Final Answer:** `1 3 End=4`"
    },
    {
      id: "bca-c-u2-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Write a C primality check for integer `n` using an early **`break`** up to $\\sqrt{n}$ (`i * i <= n`).",
      ans: "1. Initialize flag `int isPrime = (n > 1);` (handles `n <= 1` cleanly).\n2. Loop `for (int i = 2; i * i <= n; i++)` testing divisors from `2` up to $\\sqrt{n}$.\n3. Inside loop: `if (n % i == 0) { isPrime = 0; break; }`.\n4. Print `Prime` if `isPrime` stays `1`, else `Not Prime`."
    },
    {
      id: "bca-c-u2-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Show how `goto` cleanly breaks out of a 2D nested matrix search as soon as target `key` is found.",
      ans: "1. Nested loop checks `mat[i][j] == key`.\n2. On match: print coordinates and execute `goto found;` (jumps out of BOTH `j` and `i` loops immediately).\n3. After nested loops: `printf(\"Not found\"); return 0;` followed by label `found: printf(\"Done\");`."
    }
  ],

  "bca-c-u2-s3": [
    {
      id: "bca-c-u2-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Differentiate between **Library Functions** and **User-Defined Functions** in C.",
      ans: "1. **Library Functions:** Pre-compiled standard functions declared in headers (e.g., `printf()` in `<stdio.h>`, `sqrt()` in `<math.h>`).\n2. **User-Defined Functions:** Custom functions written by the programmer to decompose complex problems (e.g., `int fact(int n)`)."
    },
    {
      id: "bca-c-u2-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Write the 3 stages of using a function in C: **Declaration (Prototype)**, **Call**, and **Definition**.",
      ans: "1. **Prototype:** `int add(int a, int b);` (placed before `main` for compiler type checking).\n2. **Function Call:** `int res = add(4, 6);` (invoked from `main`).\n3. **Definition:** `int add(int a, int b) { return a + b; }` (actual executable body)."
    },
    {
      id: "bca-c-u2-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Define **Actual Parameters** vs **Formal Parameters** in C.",
      ans: "1. **Actual Parameters:** Expressions/variables passed inside the function **call** (e.g., `x, y` in `sum(x, y)`).\n2. **Formal Parameters:** Local variables listed in the function **definition header** receiving those values (e.g., `int a, int b`)."
    },
    {
      id: "bca-c-u2-s3-q4",
      level: "easy",
      marks: "2M",
      q: "State the **two mandatory components** of any terminating **Recursive Function**.",
      ans: "1. **Base Case:** Stopping condition that returns a result directly without another self-call (prevents infinite recursion & stack overflow).\n2. **Recursive Case:** Self-call on a smaller subproblem converging toward the base case."
    },
    {
      id: "bca-c-u2-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Call by Value** vs **Call by Reference** in C using swapping of two integers.",
      ans: "1. **Call by Value:** Passes independent value copies (`void swap(int a, int b)`); swapping `a, b` leaves caller's original `x, y` untouched.\n2. **Call by Reference (Pointers):** Passes addresses `swap(&x, &y)` to `void swap(int *a, int *b)`; swapping via dereference `*a` and `*b` permanently swaps caller's `x` and `y`."
    },
    {
      id: "bca-c-u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Write a **Recursive Function** `int fact(int n)` and trace the **Stack Frames** for `fact(4)`.",
      ans: "1. **Function:** `int fact(int n) { if (n <= 1) return 1; return n * fact(n - 1); }`.\n2. **Winding (Stack Push):** `fact(4)` waits on `fact(3)`, which waits on `fact(2)`, which calls `fact(1)`.\n3. **Unwinding (Stack Pop):** `fact(1)=1` $\\to$ `fact(2)=2*1=2` $\\to$ `fact(3)=3*2=6` $\\to$ `fact(4)=4*6=24`.\n**Final Answer:** `24`"
    },
    {
      id: "bca-c-u2-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **Functions** vs **Macros** (`#define`) in C across 4 parameters.",
      ans: "1. **Processing Stage:** Macro expands textually in Preprocessing; Function compiles once and runs via Stack calls.\n2. **Speed vs Size:** Macro avoids call overhead (faster) but increases code size at multiple calls; Function shares one body.\n3. **Type Safety:** Functions strictly check parameter types; Macros perform blind text replacement.\n4. **Recursion:** Supported by Functions, impossible in Macros."
    },
    {
      id: "bca-c-u2-s3-q8",
      level: "hard",
      marks: "5M",
      q: "Trace the **Recursion Tree** for `fib(4)` (`fib(0)=0, fib(1)=1, fib(n)=fib(n-1)+fib(n-2)`) and count total function calls.",
      ans: "1. `fib(4)` branches into `fib(3) + fib(2)`.\n2. `fib(3)` branches into `fib(2) + fib(1)`, while each `fib(2)` branches into `fib(1) + fib(0)`.\n3. **Call Count:** `fib(4)`(1) + `fib(3)`(1) + `fib(2)`(2) + `fib(1)`(3) + `fib(0)`(2) = **9 calls**.\n**Final Answer:** `fib(4) = 3` (9 total calls)."
    },
    {
      id: "bca-c-u2-s3-q9",
      level: "hard",
      marks: "5M",
      q: "Why does `#define SQ(x) x * x` fail for `SQ(3 + 2)`, how do parentheses fix it, and why does `SQ(i++)` still misbehave?",
      ans: "1. **Unparenthesized Trap:** `SQ(3 + 2)` expands to `3 + 2 * 3 + 2 = 3 + 6 + 2 = 11` instead of `25`.\n2. **Parenthesis Fix:** `#define SQ(x) ((x) * (x))` yields `((3 + 2) * (3 + 2)) = 25`.\n3. **Side-Effect Bug:** `SQ(i++)` expands to `((i++) * (i++))`, evaluating & incrementing `i` **twice** (undefined behavior), unlike a true C function."
    },
    {
      id: "bca-c-u2-s3-q10",
      level: "hard",
      marks: "5M",
      q: "Write Euclid's recursive `int gcd(int a, int b)` function and trace `gcd(48, 18)`.",
      ans: "1. **Code:** `int gcd(int a, int b) { if (b == 0) return a; return gcd(b, a % b); }`.\n2. **Call 1:** `gcd(48, 18)` $\\to$ `48 % 18 = 12` $\\to$ calls `gcd(18, 12)`.\n3. **Call 2 & 3:** `gcd(18, 12)` $\\to$ `gcd(12, 6)` $\\to$ `gcd(6, 0)` hits base case.\n**Final Answer:** `6`"
    }
  ],

  "bca-c-u3-s1": [
    {
      id: "bca-c-u3-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Define a **1D Array** in C and show partial initialization of a 5-element integer array.",
      ans: "1. **Definition:** A contiguous fixed-size collection of same-type elements indexed from `0` to `size - 1`.\n2. **Example:** `int arr[5] = {10, 20};` assigns `arr[0]=10`, `arr[1]=20`, and auto-zeroes `arr[2]=arr[3]=arr[4]=0`."
    },
    {
      id: "bca-c-u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "If **1D array** `int a[6]` begins at base address `1000` (`sizeof(int) = 4`), compute the address of `a[4]`.",
      ans: "1. Use 1D address formula: $\\text{Addr}(a[i]) = \\text{Base} + i \\times w$.\n2. Substitute $\\text{Base} = 1000, i = 4, w = 4$: $1000 + 4 \\times 4 = 1016$.\n**Final Answer:** `1016`"
    },
    {
      id: "bca-c-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "State the prerequisite for **Binary Search** and compare its worst-case complexity against **Linear Search**.",
      ans: "1. **Prerequisite:** Binary Search strictly requires the input array to be **sorted**.\n2. **Complexity:** Linear Search is $O(n)$ (scans sequentially), whereas Binary Search is $O(\\log_2 n)$ (halves the interval each step)."
    },
    {
      id: "bca-c-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "How are **2D Arrays** like `int mat[3][4];` laid out in RAM by C?",
      ans: "1. C stores 2D arrays strictly in **Row-Major Order**.\n2. Memory stores Row 0 (`mat[0][0..3]`), then Row 1 (`mat[1][0..3]`), then Row 2 (`mat[2][0..3]`) contiguously."
    },
    {
      id: "bca-c-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the array **Insertion Operation**: inserting `val` at 0-based index `pos` into `arr` of size `n`.",
      ans: "1. Shift elements right from the back so nothing is overwritten: `for (int i = n; i > pos; i--) arr[i] = arr[i - 1];`.\n2. Insert target value at the freed slot: `arr[pos] = val;`.\n3. Increment element count: `n++;`."
    },
    {
      id: "bca-c-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Perform **Bubble Sort** step-by-step on `[25, 10, 30, 5]` in ascending order.",
      ans: "1. **Pass 1:** Swap `(25,10)` $\\to$ `[10, 25, 30, 5]`; `(25,30)` OK; swap `(30,5)` $\\to$ `[10, 25, 5, 30]`.\n2. **Pass 2:** `(10,25)` OK; swap `(25,5)` $\\to$ `[10, 5, 25, 30]`.\n3. **Pass 3:** Swap `(10,5)` $\\to$ `[5, 10, 25, 30]`.\n**Final Answer:** `[5, 10, 25, 30]`"
    },
    {
      id: "bca-c-u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Trace **Binary Search** for `key = 34` in `{5, 12, 19, 27, 34, 48, 60}` showing `low`, `high`, and `mid`.",
      ans: "1. **Step 1:** `low = 0, high = 6` $\\implies$ `mid = 3` (`arr[3] = 27 < 34`) $\\implies$ `low = 4`.\n2. **Step 2:** `low = 4, high = 6` $\\implies$ `mid = 5` (`arr[5] = 48 > 34`) $\\implies$ `high = 4`.\n3. **Step 3:** `low = 4, high = 4` $\\implies$ `mid = 4` (`arr[4] = 34 == 34`).\n**Final Answer:** Found at index `4`."
    },
    {
      id: "bca-c-u3-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Given **2D array** `int M[4][5]` starting at `2000` (`sizeof(int) = 4`), find the Row-Major byte address of `M[2][3]`.",
      ans: "1. Row-Major formula for `M[R][C]`: $\\text{Addr}(M[i][j]) = \\text{Base} + (i \\times C + j) \\times w$.\n2. Plug in $\\text{Base} = 2000, C = 5, i = 2, j = 3, w = 4$: $2000 + (2 \\times 5 + 3) \\times 4$.\n3. Compute $2000 + 13 \\times 4 = 2000 + 52$.\n**Final Answer:** `2052`"
    },
    {
      id: "bca-c-u3-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Explain the 3 nested loops for **Matrix Multiplication** `C[r1][c2] = A[r1][c1] * B[r2][c2]` (`c1 == r2`).",
      ans: "1. Compatibility check: ensure columns of `A` equal rows of `B` (`c1 == r2`).\n2. Outer two loops select output cell `C[i][j]` (`0 <= i < r1`, `0 <= j < c2`) and initialize `C[i][j] = 0`.\n3. Innermost dot-product loop `for (int k = 0; k < c1; k++) C[i][j] += A[i][k] * B[k][j];`."
    },
    {
      id: "bca-c-u3-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Sort `[29, 10, 14, 37, 13]` using **Selection Sort** and compare its swap count vs Bubble Sort.",
      ans: "1. **Pass 1:** Minimum is `10` $\\to$ swap with `29` $\\to$ `[10, 29, 14, 37, 13]`.\n2. **Pass 2:** Minimum in `[1..4]` is `13` $\\to$ swap with `29` $\\to$ `[10, 13, 14, 37, 29]`.\n3. **Pass 3 & 4:** `14` stays in place; swap `29` with `37` $\\to$ `[10, 13, 14, 29, 37]`.\n4. Selection Sort performs at most **$O(n)$ swaps** (1 per pass), vs up to $O(n^2)$ swaps in Bubble Sort."
    }
  ],

  "bca-c-u3-s2": [
    {
      id: "bca-c-u3-s2-q1",
      level: "easy",
      marks: "2M",
      q: "How is a **String** stored in C, and what is the ASCII value and role of `'\\0'`?",
      ans: "1. A C string is a 1D `char` array terminated by the **Null Character `'\\0'`** (ASCII `0`).\n2. Functions like `printf(\"%s\")`, `strlen()`, and `strcpy()` scan characters until encountering `'\\0'`."
    },
    {
      id: "bca-c-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Compute the minimum char array size for `\"MMDU BCA\"`, and compare `sizeof(s)` vs `strlen(s)` for `char s[20] = \"Hello\";`.",
      ans: "1. `\"MMDU BCA\"` has 8 characters + 1 `'\\0'` = **9 bytes** minimum.\n2. For `char s[20] = \"Hello\";`: `strlen(s)` = **5** (excludes `'\\0'`), whereas `sizeof(s)` = **20** (total reserved buffer size)."
    },
    {
      id: "bca-c-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "State the purpose of 4 standard **`<string.h>`** functions: `strlen`, `strcpy`, `strcat`, and `strcmp`.",
      ans: "1. `strlen(s)`: Returns character count before `'\\0'`.\n2. `strcpy(dest, src)`: Copies `src` including `'\\0'` into `dest`.\n3. `strcat(dest, src)`: Appends `src` onto the end of `dest`.\n4. `strcmp(s1, s2)`: Returns `0` if equal, `< 0` if `s1 < s2`, `> 0` if `s1 > s2`."
    },
    {
      id: "bca-c-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Why should `fgets(s, sizeof(s), stdin)` replace both `gets(s)` and `scanf(\"%s\", s)`?",
      ans: "1. `scanf(\"%s\", s)` stops at the first whitespace/space, truncating multi-word input.\n2. `gets(s)` lacks bounds checking and risks buffer overflow (removed in C11).\n3. `fgets()` safely reads spaces up to `sizeof(s) - 1` characters."
    },
    {
      id: "bca-c-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Mutable Char Array (`char s[] = \"BCA\";`)** vs **String Literal Pointer (`char *p = \"BCA\";`)**.",
      ans: "1. `char s[] = \"BCA\";` allocates a **modifiable** Stack copy (`s[0] = 'M'` is valid), but array name `s` cannot be reassigned.\n2. `char *p = \"BCA\";` points to **Read-Only memory** (`*p = 'M'` crashes / undefined behavior), though `p = \"C\";` can reassign `p`."
    },
    {
      id: "bca-c-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "How does `strcmp(\"Apple\", \"Apricot\")` compute its return sign?",
      ans: "1. `strcmp` compares ASCII codes character-by-character left to right.\n2. Index 0 (`'A' == 'A'`) and Index 1 (`'p' == 'p'`) match.\n3. At Index 2: `'p'` (ASCII `112`) vs `'r'` (ASCII `114`) yields `112 - 114 < 0` $\\implies$ returns a **negative integer** (`\"Apple\" < \"Apricot\"`)."
    },
    {
      id: "bca-c-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Write the manual algorithm for **in-place String Reversal** `myReverse(char s[])` without `<string.h>`.",
      ans: "1. Find length: `int len = 0; while (s[len] != '\\0') len++;`.\n2. Use two-pointer swap loop: `for (int i = 0, j = len - 1; i < j; i++, j--)`.\n3. Swap `char tmp = s[i]; s[i] = s[j]; s[j] = tmp;` until `i >= j`."
    },
    {
      id: "bca-c-u3-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Implement manual **String Concatenation** `myStrcat(char dest[], const char src[])` without `<string.h>`.",
      ans: "1. Advance `i` to the end of `dest`: `int i = 0, j = 0; while (dest[i] != '\\0') i++;`.\n2. Copy characters from `src`: `while (src[j] != '\\0') dest[i++] = src[j++];`.\n3. Append terminating null byte: `dest[i] = '\\0';`."
    },
    {
      id: "bca-c-u3-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Compare storing 5 names in a **2D array (`char names[5][20]`)** vs an **Array of Pointers (`char *names[5]`)**.",
      ans: "1. **2D Array (`char names[5][20]`):** Reserves fixed $5 \\times 20 = 100$ bytes in contiguous rows; easy to edit characters, wastes padding on short names.\n2. **Array of Pointers (`char *names[5]`):** Stores 5 pointers to exact-length literals; eliminates ragged padding and lets sorting swap pointers in $O(1)$ without copying strings."
    },
    {
      id: "bca-c-u3-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Write the loop logic to count **vowels, consonants, digits, and spaces** in `char line[100]`.",
      ans: "1. Loop `for (int i = 0; line[i] != '\\0'; i++)` inspecting `ch = line[i]`.\n2. Normalize uppercase letters: `if (ch >= 'A' && ch <= 'Z') ch += 32;`.\n3. Increment `v++` for `'a','e','i','o','u'`, `else if (ch >= 'a' && ch <= 'z') c++`, `else if (ch >= '0' && ch <= '9') d++`, `else if (ch == ' ') sp++`."
    }
  ],

  "bca-c-u3-s3": [
    {
      id: "bca-c-u3-s3-q1",
      level: "easy",
      marks: "2M",
      q: "What is the **C Preprocessor**, which character starts every directive, and do directives end with `;`?",
      ans: "1. The **C Preprocessor (`cpp`)** performs textual transformations (`#include`, `#define`, `#if`) **before** compilation.\n2. Every directive begins with **`#`** (not a C statement) and must **NOT** end with `;`."
    },
    {
      id: "bca-c-u3-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Compare `#include <file.h>` vs `#include \"file.h\"` in **File Inclusion**.",
      ans: "1. **`#include <file.h>`:** Searches standard system/compiler header directories first.\n2. **`#include \"file.h\"`:** Searches the local project source directory first before falling back to system directories."
    },
    {
      id: "bca-c-u3-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Write one **Object-like Macro** for `PI` and one **Macro with Arguments** `MAX(a, b)`.",
      ans: "1. **Object-like Macro:** `#define PI 3.14159`\n2. **Macro with Arguments:** `#define MAX(a, b) (((a) > (b)) ? (a) : (b))`"
    },
    {
      id: "bca-c-u3-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What does **`#undef`** do, and name 3 **Predefined Standard Macros** in C?",
      ans: "1. **`#undef NAME`** deletes an existing macro definition so it can be cleanly redefined or disabled.\n2. **Predefined Macros:** `__LINE__` (line integer), `__FILE__` (file name string), `__DATE__`, and `__TIME__`."
    },
    {
      id: "bca-c-u3-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Explain **Header Guards** (`#ifndef` / `#define` / `#endif`) and why multi-file C projects require them.",
      ans: "1. **Problem:** If two modules both include `student.h`, duplicate `struct` definitions fail compilation.\n2. **Guard Pattern:** `#ifndef STUDENT_H`, `#define STUDENT_H`, header declarations, `#endif`.\n3. First inclusion defines `STUDENT_H`; every subsequent inclusion skips the body automatically."
    },
    {
      id: "bca-c-u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Compare preprocessing results of `#define MUL(a, b) a * b` vs `#define MUL(a, b) ((a) * (b))` on `MUL(2 + 3, 4 + 1)`.",
      ans: "1. **Unparenthesized:** `MUL(2 + 3, 4 + 1)` expands textually to `2 + 3 * 4 + 1` = `2 + 12 + 1` = **`15`** (wrong!).\n2. **Parenthesized:** `((2 + 3) * (4 + 1))` = `5 * 5` = **`25`** (correct)."
    },
    {
      id: "bca-c-u3-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Why does adding a space between the macro name and `(` in `#define SUM (a, b) ((a)+(b))` cause compilation errors?",
      ans: "1. `#define SUM (a, b) ...` makes `SUM` an **object-like macro** whose replacement text literally begins with `(a, b)`.\n2. Calling `SUM(3, 4)` leaves leftover tokens and undeclared `a, b` errors.\n3. **Rule:** Never leave whitespace between the macro identifier and `(`."
    },
    {
      id: "bca-c-u3-s3-q8",
      level: "hard",
      marks: "5M",
      q: "Why should multi-statement macros like `SWAP(T, a, b)` use **`do { ... } while(0)`** instead of plain `{ ... }`?",
      ans: "1. Define `#define SWAP(T, a, b) do { T _t = (a); (a) = (b); (b) = _t; } while (0)`.\n2. With plain `{ ... }`, writing `if (ok) SWAP(int, x, y); else z = 0;` causes a syntax error because the `;` after `}` prematurely closes the `if` before `else`.\n3. `do { ... } while (0)` cleanly consumes the trailing semicolon and executes exactly once."
    },
    {
      id: "bca-c-u3-s3-q9",
      level: "hard",
      marks: "5M",
      q: "Trace all 4 C compilation pipeline stages from `app.c` to executable.",
      ans: "1. **Preprocessor (`cpp`):** Strips comments and expands `#include`/`#define` $\\to$ `app.i`.\n2. **Compiler (`cc1`):** Checks syntax/semantics and lowers C to assembly $\\to$ `app.s`.\n3. **Assembler (`as`):** Converts assembly to binary object file $\\to$ `app.o`.\n4. **Linker (`ld`):** Connects external library calls (`printf`) and outputs the executable."
    },
    {
      id: "bca-c-u3-s3-q10",
      level: "hard",
      marks: "5M",
      q: "Write conditional compilation directives (`#if` / `#else` / `#endif`) so `DBG(msg)` compiles away completely in Release builds.",
      ans: "1. `#define DEBUG 1` enables diagnostic tracing.\n2. `#if DEBUG == 1` defines `#define DBG(msg) printf(\"[%s:%d] %s\\n\", __FILE__, __LINE__, msg)`.\n3. `#else` defines `#define DBG(msg) ((void)0)` followed by `#endif` so `DEBUG 0` adds zero runtime cost."
    }
  ],

  "bca-c-u4-s1": [
    {
      id: "bca-c-u4-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Define a **Pointer** in C and distinguish `&` (Address-of) vs `*` (Dereference).",
      ans: "1. **Pointer:** Variable storing the RAM address of another object (e.g. `int *p = &x;`).\n2. **`&x`:** Returns the memory address of `x`.\n3. **`*p`:** Accesses or modifies the value stored at the address inside `p`."
    },
    {
      id: "bca-c-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Using **Pointer Arithmetic**, if `int *p = (int *)2000;` (`sizeof(int) = 4`), find `p + 3` and `(p + 3) - p`.",
      ans: "1. Pointer addition scales by `sizeof(base_type)`: `p + 3` = `2000 + 3 * 4` = **`2012`**.\n2. Pointer subtraction returns element count: `(p + 3) - p` = `(2012 - 2000) / 4` = **`3`** elements."
    },
    {
      id: "bca-c-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Differentiate between a **NULL Pointer** and a **Wild Pointer**.",
      ans: "1. **NULL Pointer (`int *p = NULL;`):** Explicitly zero-initialized to point nowhere valid; safely testable via `if (p != NULL)`.\n2. **Wild Pointer (`int *p;` uninitialized):** Holds a random garbage address; dereferencing it causes undefined crashes."
    },
    {
      id: "bca-c-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "What is a **Void Pointer (`void *`)** and why can you not dereference `*vp` directly without typecasting?",
      ans: "1. **`void *` (Generic Pointer):** Can store the address of any data type (`int`, `float`, `struct`).\n2. **No Target Size:** The compiler doesn't know how many bytes to read or scale, so you must cast first—e.g. `*(int *)vp`."
    },
    {
      id: "bca-c-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Explain **Dangling Pointers** with two real causes and their standard fixes.",
      ans: "1. **Cause 1 (After `free`):** `free(p);` returns memory to Heap while `p` still holds the old address $\\implies$ **Fix:** immediately set `p = NULL;`.\n2. **Cause 2 (Returning Local Stack Address):** Returning `&local` points into a popped Stack frame $\\implies$ **Fix:** return `malloc()` heap memory or `static` storage instead."
    },
    {
      id: "bca-c-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **Near, Far, and Huge Pointers** in 16-bit segmented memory architecture.",
      ans: "1. **Near Pointer (2 bytes):** Stores 16-bit offset only within current 64 KB segment.\n2. **Far Pointer (4 bytes, Segment:Offset):** Reaches up to 1 MB RAM across segments; un-normalized, so equal physical addresses may fail `==`.\n3. **Huge Pointer (4 bytes):** Normalized representation enabling clean arithmetic across 64 KB segment boundaries."
    },
    {
      id: "bca-c-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Write syntax for a **Function Pointer** and show how `int (*fp)(int, int) = add;` invokes `add(10, 20)`.",
      ans: "1. Declare target function: `int add(int a, int b) { return a + b; }`.\n2. Declare & bind pointer: `int (*fp)(int, int) = add;` (note parentheses around `*fp`).\n3. Invoke via `int s = fp(10, 20);` (or `(*fp)(10, 20)`), returning `30`."
    },
    {
      id: "bca-c-u4-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Distinguish **Array of Pointers (`int *p[3]`)**, **Pointer to an Array (`int (*p)[3]`)**, and **Double Pointer (`int **pp`)**.",
      ans: "1. **`int *p[3]` (Array of Pointers):** 3 separate `int *` pointers in an array (because `[]` binds tighter than `*`).\n2. **`int (*p)[3]` (Pointer to Array):** 1 pointer addressing an entire 3-int row (`p + 1` jumps 12 bytes, used for 2D arrays).\n3. **`int **pp` (Double Pointer):** Stores the address of an `int *` pointer (`**pp` dereferences twice to read/write the `int`)."
    },
    {
      id: "bca-c-u4-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Compare **Functions Returning Pointers** (`int* f()`) when returning `&localAuto` vs `&localStatic` vs `malloc()`.",
      ans: "1. **Returning `&localAuto`:** Stack frame vanishes upon `return` $\\implies$ invalid **Dangling Pointer**.\n2. **Returning `&localStatic`:** Safe! `static` stays in persistent Data/BSS RAM after return.\n3. **Returning `malloc()`:** Safe! Heap memory stays alive until caller explicitly calls `free()`."
    },
    {
      id: "bca-c-u4-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Analyze **Pointers & Storage Classes** for `auto`, `static`, `register`, and `extern`.",
      ans: "1. **`static`:** `static` hides the variable's *name* outside its block/file, NOT its RAM lifetime—passing `&s` allows reading/writing via `*p` anywhere.\n2. **`register`:** `&regVar` is illegal (CPU registers lack RAM addresses).\n3. **`extern` & `auto`:** `extern` globals have permanent addresses across files; `auto` addresses are valid only while that Stack frame is active."
    }
  ],

  "bca-c-u4-s2": [
    {
      id: "bca-c-u4-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Define a `struct Student` (`roll`, `name[30]`, `cgpa`) and compare dot (`.`) vs arrow (`->`) member operators.",
      ans: "1. **Definition:** `struct Student { int roll; char name[30]; float cgpa; };`.\n2. **Dot Operator (`.`):** Accesses fields on a direct struct variable (`s.roll`, `s.cgpa`).\n3. **Arrow Operator (`->`):** Accesses fields through a struct pointer `p = &s;` (`p->roll`, equivalent to `(*p).roll`)."
    },
    {
      id: "bca-c-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Why does `struct { char a; int b; }` typically take **8 bytes** instead of 5 bytes?",
      ans: "1. Due to **Structure Padding (Alignment)**: 4-byte `int b` prefers a multiple-of-4 address.\n2. The compiler inserts **3 padding bytes** between `char a` (1 byte) and `int b` (4 bytes), totaling `1 + 3 + 4 = 8` bytes."
    },
    {
      id: "bca-c-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "What is a **Union** in C, and what is `sizeof(union U)` for `union U { char c; int i; double d; };`?",
      ans: "1. A **Union** overlays all its members onto the **same shared RAM offset**—only one member is active at a time.\n2. Its total size equals its **largest member**: `sizeof(double)` = **8 bytes**."
    },
    {
      id: "bca-c-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Show how to declare an **Array of Structures** for 50 students and update the 3rd student's marks.",
      ans: "1. Declaration: `struct Student cls[50];`.\n2. Access 3rd student (0-based index `2`): `cls[2].marks = 88.5f;`."
    },
    {
      id: "bca-c-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Structures (`struct`)** vs **Unions (`union`)** across 4 clear criteria.",
      ans: "1. **Memory Allocation:** `struct` gives separate RAM per field ($\\ge \\sum$ sizes); `union` shares one block ($\\max$ member size).\n2. **Simultaneous Storage:** All `struct` fields stay valid together; only ONE `union` member is valid at a time.\n3. **Initialization:** `struct` can initialize all fields `{1, 9.2f}`; `union` initializes only its **first** member.\n4. **Use Case:** Records (Student/Book) vs memory-saving variant fields / register overlays."
    },
    {
      id: "bca-c-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Explain **Nested Structures** (`struct Date` inside `struct Employee`) and show how to access joining year `y`.",
      ans: "1. Define inner struct first: `struct Date { int d, m, y; };`.\n2. Embed inside outer struct: `struct Employee { int id; struct Date doj; };`.\n3. Access using chained dot operators: `e.doj.y = 2026;` (or `p->doj.y` via pointer)."
    },
    {
      id: "bca-c-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Why is **Pointer-Based Structure Handling** (`void update(struct Student *p)`) preferred when passing structs to functions?",
      ans: "1. **Zero-Copy Speed:** Passing a large struct by value copies every member/array onto the Stack; passing `*p` copies only one pointer (4 or 8 bytes).\n2. **Direct Mutation:** Writing `p->cgpa = 9.5f;` updates the caller's original struct directly without returning a whole copy."
    },
    {
      id: "bca-c-u4-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Trace `union Data { int x; float y; char ch; } d; d.x = 65; printf(\"%c \", d.ch); d.y = 3.5f; printf(\"%d\", d.x);`.",
      ans: "1. `d.x = 65` puts `65` (`'A'`) in the lowest byte (little-endian), so printing `d.ch` outputs **`A`**.\n2. Assigning `d.y = 3.5f` overwrites those exact shared 4 bytes with IEEE-754 float bits.\n3. Printing `d.x` afterwards outputs corrupted integer bits (garbage instead of `65`), proving mutual exclusion."
    },
    {
      id: "bca-c-u4-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Explain **Pointer-Based Array of Structures** traversal to find the highest-scoring student among `n` students.",
      ans: "1. Initialize `struct Student *top = &arr[0];`.\n2. Traverse with pointer arithmetic: `for (struct Student *p = arr + 1; p < arr + n; p++)`.\n3. Compare & update: `if (p->marks > top->marks) top = p;`, then print `top->name` and `top->marks`."
    },
    {
      id: "bca-c-u4-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Compare `void display(const struct Emp *e)` vs `void edit(struct Emp *e)`. What protection does `const` give?",
      ans: "1. Both avoid costly by-value struct copying by passing only an 8-byte address.\n2. Adding `const` before `struct Emp *e` makes `e->salary = 0;` a **compile-time error** inside `display()`, enforcing read-only safety."
    }
  ],

  "bca-c-u4-s3": [
    {
      id: "bca-c-u4-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Which header declares `malloc`, `calloc`, `realloc`, and `free`, and which RAM segment manages them?",
      ans: "1. **Header File:** **`<stdlib.h>`**.\n2. **RAM Segment:** The **Heap Segment** (runtime dynamic memory pool growing upward)."
    },
    {
      id: "bca-c-u4-s3-q2",
      level: "easy",
      marks: "2M",
      q: "What does `malloc()` return on **(a) Success** vs **(b) Allocation Failure**?",
      ans: "1. **Success:** Returns a generic **`void *` pointer** to the base address of the newly reserved Heap block.\n2. **Failure (Out of Memory):** Returns **`NULL`**, so always verify `if (p == NULL)` immediately."
    },
    {
      id: "bca-c-u4-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Write the syntax to dynamically allocate `n` integers with `malloc` and `calloc`, then free them safely.",
      ans: "1. **`malloc`:** `int *a = (int *)malloc(n * sizeof(int));` (uninitialized bytes).\n2. **`calloc`:** `int *b = (int *)calloc(n, sizeof(int));` (zero-initialized bytes).\n3. **Cleanup:** `free(a); a = NULL; free(b); b = NULL;`."
    },
    {
      id: "bca-c-u4-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Why use **Dynamic Memory Allocation (DMA)** instead of fixed static arrays when input size `n` varies at runtime?",
      ans: "1. Fixed arrays waste unused memory for small inputs and overflow/crash on larger inputs.\n2. DMA allocates the exact `n * sizeof(type)` bytes at runtime and supports live resizing via `realloc()`."
    },
    {
      id: "bca-c-u4-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **`malloc()`** vs **`calloc()`** across 4 criteria.",
      ans: "1. **Parameters:** `malloc(bytes)` takes **1 argument**; `calloc(count, elemSize)` takes **2 arguments**.\n2. **Initial Values:** `malloc` leaves **garbage** data; `calloc` **zeros** every allocated byte.\n3. **Performance:** `malloc` is slightly faster (skips zero-fill pass).\n4. **Overflow Check:** `calloc` guards against `count * elemSize` integer multiplication overflow."
    },
    {
      id: "bca-c-u4-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Explain how **`realloc(ptr, newSize)`** expands memory and why assigning straight into `ptr = realloc(ptr, ...)` is unsafe.",
      ans: "1. **In-Place Growth:** If adjacent Heap space is free, `realloc` extends `ptr` at the same address.\n2. **Relocation:** Otherwise it allocates a new `newSize` block, copies existing bytes, frees the old block, and returns the new pointer.\n3. **Safety Rule:** Assign `tmp = realloc(p, newSize);` first! Assigning directly to `p` overwrites `p` with `NULL` on failure, leaking the old block."
    },
    {
      id: "bca-c-u4-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Distinguish **(a) Memory Leak** vs **(b) Double Free** in Heap memory management.",
      ans: "1. **Memory Leak:** Losing all pointer references to an active `malloc` block (e.g. reassigning `p = malloc(...)` before calling `free(p)`), leaving RAM trapped until process exit.\n2. **Double Free:** Calling `free(p);` twice on the same non-NULL address, corrupting allocator metadata (`p = NULL;` stops this cleanly)."
    },
    {
      id: "bca-c-u4-s3-q8",
      level: "hard",
      marks: "5M",
      q: "Write the safe workflow for resizing a dynamic array from `3` ints to `6` ints with `realloc()`.",
      ans: "1. Allocate initially: `int *arr = malloc(3 * sizeof(int));` and verify `arr != NULL`.\n2. Resize via temp pointer: `int *tmp = realloc(arr, 6 * sizeof(int));`.\n3. Handle error safely: `if (tmp == NULL) { free(arr); return 1; }` else commit `arr = tmp;`.\n4. Populate indices `3..5`, then finish with `free(arr); arr = NULL;`."
    },
    {
      id: "bca-c-u4-s3-q9",
      level: "hard",
      marks: "5M",
      q: "How do you allocate and properly `free()` a dynamic **2D Matrix (`rows x cols`)** using `int **mat`?",
      ans: "1. Allocate row pointer array: `int **mat = malloc(rows * sizeof(int *));`.\n2. Allocate each row: `for (int i = 0; i < rows; i++) mat[i] = calloc(cols, sizeof(int));`.\n3. Free in **strict reverse order**: `for (int i = 0; i < rows; i++) free(mat[i]);` THEN `free(mat); mat = NULL;`."
    },
    {
      id: "bca-c-u4-s3-q10",
      level: "hard",
      marks: "5M",
      q: "List 5 **Memory Management Best Practices** in C and explain why `free(p); p = NULL;` is mandatory.",
      ans: "1. Always check `if (p == NULL)` after every `malloc`/`calloc`/`realloc`.\n2. Compute sizes dynamically via `sizeof(*p)` (`malloc(n * sizeof(*p))`).\n3. Always `free()` every Heap allocation exactly once on all exit paths.\n4. Always use a temporary pointer `tmp` with `realloc()`.\n5. Immediately set **`p = NULL;` after `free(p)`**—eliminating **Dangling Pointers** and making any accidental duplicate `free(NULL)` a harmless no-op."
    }
  ]
};

export default bcaCAssignments;
