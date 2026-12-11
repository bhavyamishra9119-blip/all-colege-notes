export default {
  "c-u1-s1": [
    {
      id: "c-u1-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Classify the following computational problem: 'Given a positive integer $N$, determine whether $N$ is a prime number.'",
      ans: "This is a **Decision Problem** because its output is strictly a binary YES/NO (True/False) answer for the given input instance $N$."
    },
    {
      id: "c-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between a **Well-Defined Problem** and an **Ill-Defined Problem** with one example each.",
      ans: "**1. Well-Defined Problem:** Has an unambiguous initial state, explicit rules, and a verifiable goal state (e.g., Sort an array of $N$ integers in ascending order).\n**2. Ill-Defined Problem:** Has vague goals or incomplete constraints (e.g., 'Make this app user-friendly'); it must first be formalized into measurable criteria before an algorithm can solve it."
    },
    {
      id: "c-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "State the 5 major classes of computational problems based on the nature of their output.",
      ans: "1. **Decision Problem:** Outputs YES/NO (e.g., Is $N$ prime?).\n2. **Search Problem:** Finds at least one valid solution/index (e.g., Find index of key $X$).\n3. **Optimization Problem:** Finds the best (min/max) solution (e.g., Shortest path).\n4. **Counting Problem:** Counts total valid solutions (e.g., Count vowels in a string).\n5. **Function (Computation) Problem:** Computes a unique output $y = f(x)$ (e.g., Factorial $N!$)."
    },
    {
      id: "c-u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "What is the difference between **Deductive Logic** and **Inductive Logic** in computer science?",
      ans: "**Deductive Logic (Top-Down):** Moves from general rules/axioms to a guaranteed specific conclusion (e.g., Rule: All even numbers are divisible by 2; Fact: 14 is even $\\implies$ 14 is divisible by 2). Used in static analysis.\n**Inductive Logic (Bottom-Up):** Observes specific base cases/patterns to generalize a universal rule (e.g., Mathematical Induction to prove loop correctness and recursive formulas)."
    },
    {
      id: "c-u1-s1-q5",
      level: "medium",
      marks: "2M",
      q: "Apply De Morgan's Laws to simplify the C condition `!(age >= 18 && hasID == 1)`.",
      ans: "Using De Morgan's Law $\\neg(P \\land Q) \\equiv (\\neg P) \\lor (\\neg Q)$:\n- $\\neg(\\text{age} \\ge 18)$ becomes `age < 18`\n- $\\neg(\\text{hasID} == 1)$ becomes `hasID != 1`\n**Simplified C Expression:** `(age < 18 || hasID != 1)`."
    },
    {
      id: "c-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Explain **Propositional (Boolean) Logic** vs **Predicate (First-Order) Logic** and how they map to C programming.",
      ans: "**1. Propositional Logic:** Operates on declarative statements that are strictly True (`1`) or False (`0`), combined using AND ($\\land$), OR ($\\lor$), NOT ($\\neg$), Implication ($\\to$). In C, this maps directly to `&&`, `||`, `!` inside `if` and `while` conditions.\n**2. Predicate Logic:** Extends propositional logic with variables, predicates like `IsPrime(x)`, and quantifiers: Universal ($\\forall$, 'for all') and Existential ($\\exists$, 'there exists'). In C, $\\forall$ maps to checking all elements in a loop (e.g., verifying an array is sorted) and $\\exists$ maps to linear search with early `break`."
    },
    {
      id: "c-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Differentiate between **Decidable vs Undecidable** problems and **Tractable vs Intractable** problems.",
      ans: "**Decidable (Solvable) vs Undecidable:** A problem is decidable if an algorithm exists that halts with the correct answer for all valid inputs (e.g., sorting). It is undecidable if no general algorithm can solve it for all inputs (e.g., the Halting Problem).\n**Tractable vs Intractable:** Tractable problems are solvable in polynomial time such as $O(n)$ or $O(n^2)$ (e.g., Binary Search, Bubble Sort). Intractable problems require exponential time such as $O(2^n)$ (e.g., Brute-force Traveling Salesperson Problem), becoming impractical for large $n$."
    },
    {
      id: "c-u1-s1-q8",
      level: "medium",
      marks: "2M",
      q: "Why does C use strict binary logic instead of **Fuzzy Logic**? Give an example of how C evaluates `if (-5)`.",
      ans: "Fuzzy logic allows continuous truth values in $[0.0, 1.0]$, whereas C uses strict binary truth evaluation: `0` is False and **any non-zero value** is True. Therefore, in `if (-5)`, `-5` is non-zero, so C evaluates it as **True (`1`)** and executes the `if` body."
    },
    {
      id: "c-u1-s1-q9",
      level: "hard",
      marks: "4M",
      q: "Construct the truth table for $P \\to Q$ (Implication) and show its logical equivalence using only `&&`, `||`, and `!` in C.",
      ans: "**Truth Table for $P \\to Q$:**\n- $P=0, Q=0 \\implies 1$\n- $P=0, Q=1 \\implies 1$\n- $P=1, Q=0 \\implies 0$\n- $P=1, Q=1 \\implies 1$\n**Equivalence:** $P \\to Q \\equiv (\\neg P) \\lor Q$.\n**In C:** `(!P || Q)` returns `1` for all cases except when `P` is true (`1`) and `Q` is false (`0`)."
    },
    {
      id: "c-u1-s1-q10",
      level: "hard",
      marks: "6M",
      q: "List Donald Knuth's 5 essential characteristics of a valid algorithm and identify which characteristic is violated by: `Step 1: Set x = 1; Step 2: While x > 0, x = x + 1; Step 3: Print x.`",
      ans: "**Knuth's 5 Characteristics:**\n1. **Input:** Accepts $\\ge 0$ externally supplied values.\n2. **Output:** Produces $\\ge 1$ measurable result.\n3. **Definiteness:** Every instruction is unambiguous.\n4. **Finiteness:** Terminates after a finite number of steps.\n5. **Effectiveness:** Every step is basic and feasible in finite time.\n**Violation Analysis:** The given steps violate **Finiteness** (and consequently **Output**), because `x` starts at `1` and increments forever (`x > 0` never becomes false), creating an infinite loop."
    }
  ],

  "c-u1-s2": [
    {
      id: "c-u1-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Which ANSI/ISO flowchart symbol is used for `scanf(\"%d\", &n);` and `printf(\"%d\", sum);`?",
      ans: "The **Parallelogram** (Input/Output symbol) is used for both reading input (`scanf`) and printing output (`printf`)."
    },
    {
      id: "c-u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "State the **Structured Program Theorem (Bohm-Jacopini Principle)**.",
      ans: "The Structured Program Theorem states that any computable algorithm, regardless of complexity, can be constructed using combinations of just **three** fundamental control structures: **1. Sequence** (top-to-bottom), **2. Selection** (branching via `if`/`switch`), and **3. Iteration** (looping via `for`/`while`/`do-while`)."
    },
    {
      id: "c-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "What is **Stepwise Refinement**? Who introduced it?",
      ans: "Introduced by **Niklaus Wirth**, Stepwise Refinement is a top-down problem-solving strategy where a complex problem is initially written as high-level abstract tasks (Level 0) and repeatedly decomposed into smaller, concrete sub-steps (Level 1, Level 2, ...) until every step maps directly to C statements."
    },
    {
      id: "c-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Identify the roles of a **Counter**, **Accumulator**, **Flag**, and **Sentinel Value** in algorithm design.",
      ans: "- **Counter:** Tracks number of occurrences (`count = count + 1`).\n- **Accumulator:** Sums/multiplies values across iterations (`sum = sum + x`).\n- **Flag:** Boolean indicator (`found = 0` or `1`) recording whether an event occurred.\n- **Sentinel Value:** A special marker input (e.g., `-1`) signaling end of input."
    },
    {
      id: "c-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Write a C program to find the largest of three integers `n1 = 45, n2 = 82, n3 = 63` and verify its output.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    int n1 = 45, n2 = 82, n3 = 63, largest;\n    if (n1 >= n2 && n1 >= n3)\n        largest = n1;\n    else if (n2 >= n1 && n2 >= n3)\n        largest = n2;\n    else\n        largest = n3;\n    printf(\"Largest = %d\\n\", largest);\n    return 0;\n}\n```\n**Step-by-step Trace:** `45 >= 82` is False $\\to$ `82 >= 45 && 82 >= 63` is True $\\to$ `largest = 82`.\n**Verified Output:** `Largest = 82`."
    },
    {
      id: "c-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Design a **3-Level Stepwise Refinement** for computing the class average marks of $N$ students.",
      ans: "- **Level 0 (Goal):** Compute and print the average marks of $N$ students.\n- **Level 1 (Major Phases):** (1) Initialize variables & read $N$; (2) Loop $N$ times to accumulate marks; (3) Compute and print average.\n- **Level 2 (Concrete C-ready steps):**\n  1. `Read N; sum = 0; i = 1;`\n  2. `While i <= N: Read m; sum += m; i++;`\n  3. `If N > 0: avg = (float)sum / N; Print avg; Else Print \"Invalid N\";`"
    },
    {
      id: "c-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "State the ISO 5807 rules for drawing a valid **Decision Diamond** and **Connector** in a flowchart.",
      ans: "- **Decision Diamond:** Must have strictly **ONE** entry flowline and **TWO (or THREE)** labeled exit branches (e.g., `Yes`/`No` or `True`/`False`).\n- **Connector (Circle):** Uses matching letters (e.g., `A`, `B`) to join broken flowlines across different parts of a page without crossing lines.\n- **General Flow:** Top-to-bottom and left-to-right; avoid intersecting arrows."
    },
    {
      id: "c-u1-s2-q8",
      level: "medium",
      marks: "2M",
      q: "Distinguish between **Testing** and **Debugging**.",
      ans: "**Testing:** Executing a program with selected normal, boundary, and invalid inputs to verify correctness and expose failures (bugs).\n**Debugging:** The systematic process of locating, diagnosing, and fixing the root cause of a defect once testing reveals a failure."
    },
    {
      id: "c-u1-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Write a C program to compute the sum of the first $N$ natural numbers using a `while` loop, and trace its flowchart steps for $N = 4$.",
      ans: "**Flowchart Steps:** Start (Oval) $\\to$ Read `N` (Parallelogram) $\\to$ `sum = 0; i = 1` (Rectangle) $\\to$ `i <= N?` (Diamond) $\\to$ Yes: `sum += i; i++` (Rectangle, loops back) / No: Print `sum` (Parallelogram) $\\to$ Stop (Oval).\n```c\n#include <stdio.h>\nint main(void) {\n    int n = 4, sum = 0, i = 1;\n    while (i <= n) {\n        sum += i;\n        i++;\n    }\n    printf(\"Sum = %d\\n\", sum);\n    return 0;\n}\n```\n**Trace ($N=4$):** $i=1 \\to \\text{sum}=1$; $i=2 \\to \\text{sum}=3$; $i=3 \\to \\text{sum}=6$; $i=4 \\to \\text{sum}=10$; $i=5$ (False, stop).\n**Verified Output:** `Sum = 10`."
    },
    {
      id: "c-u1-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Write pseudocode to check whether a positive integer $N$ is prime, optimizing the loop bound to $\\sqrt{N}$.",
      ans: "```\nBEGIN\n  READ N\n  IF N <= 1 THEN\n    PRINT \"Not Prime\"\n  ELSE\n    SET isPrime = TRUE\n    FOR i = 2 TO sqrt(N) DO\n      IF (N MOD i) == 0 THEN\n        SET isPrime = FALSE\n        BREAK\n      ENDIF\n    ENDFOR\n    IF isPrime == TRUE THEN PRINT \"Prime\"\n    ELSE PRINT \"Not Prime\"\n    ENDIF\n  ENDIF\nEND\n```\nChecking up to $\\sqrt{N}$ reduces time complexity from $O(N)$ to $O(\\sqrt{N})$ because any factor $> \\sqrt{N}$ must pair with a factor $< \\sqrt{N}$."
    }
  ],

  "c-u1-s3": [
    {
      id: "c-u1-s3-q1",
      level: "easy",
      marks: "1M",
      q: "What are the two mandatory permissions of the **Text (Code) Segment** in process virtual memory?",
      ans: "The Text Segment has **Read / Execute (Read-Only)** permissions so the CPU can fetch and execute machine instructions, while accidental writes cannot corrupt the program code."
    },
    {
      id: "c-u1-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Where are `int g = 5;` and `static int s;` stored in C process virtual memory?",
      ans: "- `int g = 5;` (initialized global) is stored in the **Initialized Data Segment (DS)**.\n- `static int s;` (uninitialized static) is stored in the **BSS (Block Started by Symbol)** segment and automatically zero-initialized (`0`) by the OS loader."
    },
    {
      id: "c-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "List the 4 stages of the C compilation pipeline in exact order along with the file extension produced by each stage.",
      ans: "1. **Preprocessor (`cpp`):** `prog.c` $\\to$ `prog.i` (expanded source)\n2. **Compiler (`cc1`):** `prog.i` $\\to$ `prog.s` (assembly code)\n3. **Assembler (`as`):** `prog.s` $\\to$ `prog.o` / `prog.obj` (relocatable object code)\n4. **Linker (`ld`):** `prog.o` $\\to$ `prog.exe` / `a.out` (executable binary)"
    },
    {
      id: "c-u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What is the return value of `printf()` and `scanf()` in C?",
      ans: "- `printf()` returns the **total number of characters** successfully printed (e.g., `printf(\"Hi\")` returns `2`).\n- `scanf()` returns the **number of input items** successfully matched and assigned (or `EOF` on end-of-input)."
    },
    {
      id: "c-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Differentiate between **Heap** and **Stack** segments in terms of growth direction, management, and contents.",
      ans: "| Feature | Stack Segment | Heap Segment |\n|---|---|---|\n| **Growth Direction** | Downward (High $\\to$ Low addr) | Upward (Low $\\to$ High addr) |\n| **Management** | Automatic (LIFO push/pop) | Manual (`malloc`, `calloc`, `realloc`, `free`) |\n| **Contents** | Local variables, parameters, return addresses | Dynamically allocated memory blocks |"
    },
    {
      id: "c-u1-s3-q6",
      level: "medium",
      marks: "2M",
      q: "Why is `scanf(\" %c\", &ch);` (with a leading space) preferred over `scanf(\"%c\", &ch);` after reading an integer?",
      ans: "After reading an integer, the Enter key (`\\n`) remains in the `stdin` input buffer. Without a leading space, `scanf(\"%c\", &ch)` immediately consumes that leftover `\\n` instead of waiting for the user's character. The leading space instructs `scanf` to skip all whitespace characters."
    },
    {
      id: "c-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Compare `Compiler`, `Interpreter`, and `Assembler` across Input, Object File generation, Error Reporting, and Execution Speed.",
      ans: "- **Compiler (e.g., GCC):** Takes whole HLL file; generates `.o`/`.exe`; reports all syntax errors together; fastest execution.\n- **Interpreter (e.g., Python):** Reads HLL line-by-line; no object file saved; stops at the first error line; slower runtime.\n- **Assembler:** Takes Assembly (`.s`/`.asm`); generates `.o` object file (1-to-1); reports mnemonic errors; direct CPU speed."
    },
    {
      id: "c-u1-s3-q8",
      level: "medium",
      marks: "2M",
      q: "Identify the error in: `int avg = a + b / 2;` vs `int x = 10` (missing `;`). Classify each as Syntax or Semantic.",
      ans: "- `int x = 10` (missing `;`) is a **Syntax Error** (violates C grammar; caught by the compiler).\n- `int avg = a + b / 2;` (missing parentheses around `a + b`) is a **Semantic / Logical Error** (valid C syntax, compiles cleanly, but computes $a + \\frac{b}{2}$ instead of $\\frac{a+b}{2}$)."
    },
    {
      id: "c-u1-s3-q9",
      level: "hard",
      marks: "4M",
      q: "Predict the exact output of the following C code:\n```c\n#include <stdio.h>\nint main(void) {\n    int n = printf(\"C2026\");\n    printf(\" %d\\n\", n);\n    return 0;\n}\n```",
      ans: "**Step-by-step Trace:**\n1. Inner `printf(\"C2026\")` prints `C2026` (5 characters) and returns `5`.\n2. `n` is assigned `5`.\n3. Second `printf(\" %d\\n\", n)` prints ` 5` followed by a newline.\n**Verified Output:** `C2026 5`"
    },
    {
      id: "c-u1-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Draw/describe the complete 5-segment Linux 32-bit virtual memory layout from `0x00000000` to `0xFFFFFFFF` and map each variable of this code to its segment: `int g = 10; int u; int main() { int l = 5; int *p = malloc(4); }`.",
      ans: "**Memory Layout (Low `0x00000000` $\\to$ High `0xFFFFFFFF`):**\n1. **Text Segment (Read-Only):** Stores compiled instructions of `main()`.\n2. **Initialized Data (DS):** Stores `int g = 10;`.\n3. **BSS (Uninitialized Data):** Stores `int u;` (auto-zeroed to `0`).\n4. **Heap (Grows Upward $\\uparrow$):** Stores the 4-byte block allocated by `malloc(4)`.\n5. **Stack (Grows Downward $\\downarrow$):** Stores local variable `l = 5` and pointer variable `p` inside `main()`'s stack frame."
    }
  ],

  "c-u1-s4": [
    {
      id: "c-u1-s4-q1",
      level: "easy",
      marks: "1M",
      q: "What happens if you nest a block comment in C like `/* outer /* inner */ still outer */`?",
      ans: "It causes a **compile-time syntax error** because C does not allow nested `/* ... */` comments. The first `*/` immediately closes the comment, leaving `still outer */` as invalid C tokens."
    },
    {
      id: "c-u1-s4-q2",
      level: "easy",
      marks: "2M",
      q: "List the 4 tiers of programming errors in C with one example of each.",
      ans: "1. **Syntax Error (Compile-Time):** Missing `;` or misspelled keyword `pritnf`.\n2. **Linker Error:** Writing `Main()` instead of `main()`, or forgetting `-lm` for `<math.h>`.\n3. **Runtime Error:** Division by zero (`10 / 0`) or infinite recursion stack overflow.\n4. **Logical Error:** Wrong formula such as `area = r * r;` (omitting $\\pi$)."
    },
    {
      id: "c-u1-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Arrange the following Big-O complexity classes from fastest (best) to slowest (worst): $O(n^2), O(1), O(n \\log n), O(\\log n), O(2^n), O(n)$.",
      ans: "**Fastest $\\to$ Slowest:**\n$$O(1) < O(\\log n) < O(n) < O(n \\log n) < O(n^2) < O(2^n)$$"
    },
    {
      id: "c-u1-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Differentiate between **Black-Box Testing** and **White-Box Testing**.",
      ans: "**Black-Box Testing (Functional):** Tests outputs purely against specifications without viewing source code (uses Equivalence Partitioning & Boundary Value Analysis).\n**White-Box Testing (Structural):** Examines internal code paths to ensure statement and branch coverage across every `if/else` and loop."
    },
    {
      id: "c-u1-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Derive the exact time complexity $T(n)$ of the following triangular nested loop:\n```c\nfor (int i = 1; i <= n; i++)\n    for (int j = 1; j <= i; j++)\n        sum++;\n```",
      ans: "**Step-by-step Derivation:**\n- For $i = 1$, inner loop runs $1$ time.\n- For $i = 2$, inner loop runs $2$ times.\n- ...\n- For $i = n$, inner loop runs $n$ times.\nTotal operations: $T(n) = 1 + 2 + \\dots + n = \\frac{n(n+1)}{2} = \\frac{1}{2}n^2 + \\frac{1}{2}n$.\nDropping constants and lower-order terms gives **$O(n^2)$**."
    },
    {
      id: "c-u1-s4-q6",
      level: "medium",
      marks: "2M",
      q: "What is the time complexity of `for (i = 1; i < n; i = i * 2) count++;`? Justify mathematically.",
      ans: "After $k$ iterations, `i` reaches $2^k$. The loop stops when $2^k \\ge n \\implies k = \\lceil \\log_2 n \\rceil$. Therefore, the time complexity is **$O(\\log n)$**."
    },
    {
      id: "c-u1-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Define **Big-O ($O$)**, **Big-Omega ($\\Omega$)**, and **Big-Theta ($\\Theta$)** notations in algorithm analysis.",
      ans: "- **Big-O $O(g(n))$ [Upper Bound / Worst Case]:** Algorithm never takes worse than $c \\cdot g(n)$ time for large $n$.\n- **Big-Omega $\\Omega(g(n))$ [Lower Bound / Best Case]:** Minimum time required under the best input (e.g., Linear Search finding key at index 0 is $\\Omega(1)$).\n- **Big-Theta $\\Theta(g(n))$ [Tight Bound]:** Used when upper and lower bounds grow at the exact same asymptotic rate."
    },
    {
      id: "c-u1-s4-q8",
      level: "medium",
      marks: "2M",
      q: "Why does `scanf(\"%s\", str);` fail to read full sentences, and what is the safe C11 alternative?",
      ans: "`scanf(\"%s\", str)` stops reading at the very first whitespace (space, tab, or newline) and does not check buffer bounds. The safe alternative is **`fgets(str, sizeof(str), stdin);`**, which reads spaces and prevents buffer overflow (unlike deprecated `gets()`)."
    },
    {
      id: "c-u1-s4-q9",
      level: "hard",
      marks: "4M",
      q: "Perform a complete **Dry-Run Trace Table** for the following digit-sum code when `n = 472`:\n```c\nint n = 472, sum = 0, d;\nwhile (n > 0) {\n    d = n % 10;\n    sum = sum + d;\n    n = n / 10;\n}\nprintf(\"Sum = %d\", sum);\n```",
      ans: "| Iteration | `n > 0` | `d = n % 10` | `sum = sum + d` | `n = n / 10` |\n|---|---|---|---|---|\n| Initial | — | garbage | `0` | `472` |\n| Pass 1 | `472 > 0` (T) | `2` | `0 + 2 = 2` | `47` |\n| Pass 2 | `47 > 0` (T) | `7` | `2 + 7 = 9` | `4` |\n| Pass 3 | `4 > 0` (T) | `4` | `9 + 4 = 13` | `0` |\n| Pass 4 | `0 > 0` (F) | Loop stops | — | — |\n**Verified Output:** `Sum = 13`."
    },
    {
      id: "c-u1-s4-q10",
      level: "hard",
      marks: "4M",
      q: "List the 4 testing levels in bottom-up order and explain how **Binary Search Debugging** helps locate a logical bug quickly.",
      ans: "**Testing Levels (Bottom-Up):**\n1. **Unit Testing** (individual functions) $\\to$ 2. **Integration Testing** (connected modules) $\\to$ 3. **System Testing** (complete application) $\\to$ 4. **Acceptance Testing** (end-user validation).\n**Binary Search Debugging:** Place a `printf()` checkpoint or debugger breakpoint at the midpoint of the suspected code; if variables are already wrong at the midpoint, the bug lies in the first half, otherwise in the second half—halving the search space each step."
    }
  ],

  "c-u1-s5": [
    {
      id: "c-u1-s5-q1",
      level: "easy",
      marks: "1M",
      q: "Who developed the C language, in which year, and at which laboratory?",
      ans: "C was developed by **Dennis Ritchie** in **1972** at **AT&T Bell Laboratories** (evolving from BCPL and B) primarily to build the UNIX operating system."
    },
    {
      id: "c-u1-s5-q2",
      level: "easy",
      marks: "2M",
      q: "Why is C called a **Middle-Level Language**?",
      ans: "C bridges both worlds: it provides **high-level** structured constructs (functions, loops, data types, portability) while also supporting **low-level** hardware access (bitwise operators, direct RAM addressing via pointers, and inline assembly)."
    },
    {
      id: "c-u1-s5-q3",
      level: "easy",
      marks: "2M",
      q: "List the 6 standard sections of a complete C program in top-to-bottom order.",
      ans: "1. **Documentation Section** (`/* ... */`)\n2. **Link Section** (`#include <stdio.h>`)\n3. **Definition Section** (`#define PI 3.14159`)\n4. **Global Declaration Section** (global variables & function prototypes)\n5. **`main()` Function Section** (mandatory entry point: declarations + executable statements)\n6. **Subprogram Section** (user-defined helper functions)"
    },
    {
      id: "c-u1-s5-q4",
      level: "easy",
      marks: "2M",
      q: "What is the error in `#define PI 3.14159;` and `#include <stdio.h>;`?",
      ans: "Preprocessor directives (`#define`, `#include`) are **not** C statements and must **never** end with a semicolon `;`. Placing a semicolon after `#define PI 3.14159;` pastes `;` into every expression using `PI`, causing syntax errors."
    },
    {
      id: "c-u1-s5-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Machine Language (1GL)**, **Assembly Language (2GL)**, and **High-Level Language (3GL)**.",
      ans: "| Feature | Machine (1GL) | Assembly (2GL) | High-Level (3GL) |\n|---|---|---|---|\n| **Format** | Binary (`0`s and `1`s) | Mnemonics (`MOV`, `ADD`) | English keywords (`if`, `for`) |\n| **Translator** | None needed | Assembler | Compiler / Interpreter |\n| **Portability** | Machine-dependent | Machine-dependent | Portable across CPUs |\n| **Ease of Use** | Very hard / error-prone | Moderate | Easy to write & maintain |"
    },
    {
      id: "c-u1-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Write a complete 6-section C program to convert `37.0` °C to Fahrenheit using $F = C \\times \\frac{9}{5} + 32$ and verify the output.",
      ans: "```c\n/* 1. Documentation: Celsius to Fahrenheit */\n#include <stdio.h>              // 2. Link\n#define SCALE (9.0f / 5.0f)     // 3. Definition\n#define OFFSET 32.0f\n\nfloat toFahrenheit(float c);    // 4. Global Declaration\n\nint main(void) {                // 5. main()\n    float c = 37.0f;\n    printf(\"%.1f C = %.1f F\\n\", c, toFahrenheit(c));\n    return 0;\n}\n\nfloat toFahrenheit(float c) {   // 6. Subprogram\n    return (c * SCALE) + OFFSET;\n}\n```\n**Verified Output:** `37.0 C = 98.6 F`."
    },
    {
      id: "c-u1-s5-q7",
      level: "medium",
      marks: "2M",
      q: "Explain the difference between `stdin`, `stdout`, and `stderr` in C.",
      ans: "- **`stdin`:** Default buffered input stream connected to the keyboard.\n- **`stdout`:** Default buffered output stream connected to the console/monitor.\n- **`stderr`:** **Unbuffered** output stream reserved for immediate error diagnostics so error messages appear even if the program crashes before flushing."
    },
    {
      id: "c-u1-s5-q8",
      level: "medium",
      marks: "2M",
      q: "Why does `void main()` violate ISO C, and what happens if you write `int Main()`?",
      ans: "- ISO C mandates `int main(void)` returning `0` to the OS to signal successful execution; `void main()` is non-standard.\n- C is **case-sensitive**; writing `Main()` instead of `main()` causes an **unresolved external symbol linker error** because the linker looks specifically for `main`."
    },
    {
      id: "c-u1-s5-q9",
      level: "hard",
      marks: "4M",
      q: "How can you safely disable a block of C code that already contains `/* ... */` comments without causing a nested-comment compile error?",
      ans: "Use preprocessor conditional compilation **`#if 0 ... #endif`** instead of wrapping with `/* ... */`. The preprocessor strips everything between `#if 0` and `#endif` before compilation, safely ignoring any inner `/* ... */` or `//` comments."
    },
    {
      id: "c-u1-s5-q10",
      level: "hard",
      marks: "6M",
      q: "Trace the exact journey of `prog.c` through all 4 stages of GCC compilation (`-E`, `-S`, `-c`, linking), naming the tool and output file at each stage.",
      ans: "1. **Preprocessing (`cpp` / `gcc -E`):** Strips comments, expands `#include` headers and `#define` macros $\\to$ produces **`prog.i`**.\n2. **Compilation (`cc1` / `gcc -S`):** Checks syntax/types and translates C into target CPU assembly instructions $\\to$ produces **`prog.s`**.\n3. **Assembly (`as` / `gcc -c`):** Translates assembly mnemonics into relocatable binary machine code $\\to$ produces **`prog.o`**.\n4. **Linking (`ld` / `gcc`):** Resolves external library calls (e.g., `printf` from `libc`) and combines object files $\\to$ produces executable **`a.out` / `prog.exe`**."
    }
  ],

  "c-u1-s6": [
    {
      id: "c-u1-s6-q1",
      level: "easy",
      marks: "2M",
      q: "What is the exact output of the following C snippet?\n```c\nint x = 10;\nprintf(\"%d\", x = 20);\n```",
      ans: "In C, an assignment expression `x = 20` evaluates to the assigned value (`20`). Thus `printf` prints **`20`**."
    },
    {
      id: "c-u1-s6-q2",
      level: "easy",
      marks: "2M",
      q: "State the 4-stage C compilation pipeline and identify which stage catches `printf` misspelled as `pritnf` vs missing `main()`.",
      ans: "- Pipeline: Preprocessor (`.i`) $\\to$ Compiler (`.s`) $\\to$ Assembler (`.o`) $\\to$ Linker (`.exe`).\n- `pritnf` without a declaration/missing `;` is caught at the **Compiler** stage (or **Linker** if declared/implicit), whereas missing `main()` is strictly a **Linker** error."
    },
    {
      id: "c-u1-s6-q3",
      level: "easy",
      marks: "2M",
      q: "How many bytes of memory are wasted by comments at runtime in a compiled C executable? Why?",
      ans: "**Zero (0) bytes.** Comments (`//` and `/* ... */`) are completely stripped during the preprocessing/lexing phase before machine code is generated, adding zero memory and zero runtime overhead."
    },
    {
      id: "c-u1-s6-q4",
      level: "easy",
      marks: "2M",
      q: "Identify the problem in: `int n; scanf(\"%d\", n);` and write the corrected statement.",
      ans: "Omitting `&` passes the uninitialized garbage value of `n` as a memory address to `scanf()`, causing a **runtime Segmentation Fault**. **Fix:** `scanf(\"%d\", &n);`."
    },
    {
      id: "c-u1-s6-q5",
      level: "medium",
      marks: "4M",
      q: "Write a C program to print the first 6 Fibonacci numbers (`0 1 1 2 3 5`) and provide a dry-run trace table for `(i, a, b, next)`.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    int a = 0, b = 1, next;\n    for (int i = 1; i <= 6; i++) {\n        printf(\"%d \", a);\n        next = a + b;\n        a = b;\n        b = next;\n    }\n    return 0;\n}\n```\n| `i` | Printed `a` | `next = a + b` | New `a` | New `b` |\n|---|---|---|---|---|\n| 1 | `0` | `1` | `1` | `1` |\n| 2 | `1` | `2` | `1` | `2` |\n| 3 | `1` | `3` | `2` | `3` |\n| 4 | `2` | `5` | `3` | `5` |\n| 5 | `3` | `8` | `5` | `8` |\n| 6 | `5` | `13` | `8` | `13` |\n**Verified Output:** `0 1 1 2 3 5`."
    },
    {
      id: "c-u1-s6-q6",
      level: "medium",
      marks: "4M",
      q: "Write a C program to compute `5!` using a `for` loop and trace `i` and `fact` at each iteration.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    long long fact = 1;\n    for (int i = 1; i <= 5; i++) {\n        fact *= i;\n    }\n    printf(\"5! = %lld\\n\", fact);\n    return 0;\n}\n```\n**Trace:** $i=1 \\to 1$; $i=2 \\to 2$; $i=3 \\to 6$; $i=4 \\to 24$; $i=5 \\to 120$.\n**Verified Output:** `5! = 120`."
    },
    {
      id: "c-u1-s6-q7",
      level: "medium",
      marks: "4M",
      q: "Determine the Big-O time complexity of: `T(n) = 5n^2 + 300n + 1024`, and explain why constants and lower-order terms are dropped.",
      ans: "As $n \\to \\infty$, the quadratic term $n^2$ dominates both $300n$ and $1024$. Dropping the leading constant $5$ and lower-order terms gives **$O(n^2)$**. Constants depend on hardware/compiler speed, whereas Big-O measures asymptotic growth rate relative to input size $n$."
    },
    {
      id: "c-u1-s6-q8",
      level: "medium",
      marks: "2M",
      q: "Explain why `int main()` is free-form in C, yet indentation matters for preventing dangling-`else` bugs.",
      ans: "The C compiler ignores whitespace outside strings and uses `{ ... }` to group statements. However, poor indentation misleads programmers into misreading which `if` an `else` pairs with. Proper 4-space indentation paired with explicit `{ }` eliminates ambiguity."
    },
    {
      id: "c-u1-s6-q9",
      level: "hard",
      marks: "6M",
      q: "Write a C program to check if a number `n = 153` is an Armstrong number (sum of cubes of digits equals the number) and dry-run every iteration.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    int n = 153, orig = n, sum = 0, d;\n    while (n > 0) {\n        d = n % 10;\n        sum += d * d * d;\n        n /= 10;\n    }\n    printf(sum == orig ? \"Armstrong\\n\" : \"Not Armstrong\\n\");\n    return 0;\n}\n```\n**Dry Run:**\n- Pass 1: `d = 3`, `sum = 0 + 27 = 27`, `n = 15`.\n- Pass 2: `d = 5`, `sum = 27 + 125 = 152`, `n = 1`.\n- Pass 3: `d = 1`, `sum = 152 + 1 = 153`, `n = 0`.\n`153 == 153` is True $\\to$ **Verified Output:** `Armstrong`."
    },
    {
      id: "c-u1-s6-q10",
      level: "hard",
      marks: "6M",
      q: "Compare **Compiler vs Interpreter** and **Algorithm vs Flowchart vs Pseudocode** in structured exam tables.",
      ans: "**1. Compiler vs Interpreter:**\n- **Compiler:** Translates entire program at once, creates `.o`/`.exe`, reports all syntax errors together, fastest runtime (e.g., GCC).\n- **Interpreter:** Translates line-by-line, no `.exe` saved, stops at first error, slower runtime (e.g., Python).\n**2. Algorithm vs Flowchart vs Pseudocode:**\n- **Algorithm:** Numbered English steps; moderate to edit.\n- **Flowchart:** ISO geometric shapes; highest visual clarity; tedious to redraw.\n- **Pseudocode:** Structured code-like English; easiest to edit and fastest to translate into C."
    }
  ],

  "c-u2-s1": [
    {
      id: "c-u2-s1-q1",
      level: "easy",
      marks: "1M",
      q: "How many standard reserved keywords exist in ANSI C (C89/C90)? Name any four.",
      ans: "ANSI C has **32** standard reserved keywords, such as `int`, `return`, `static`, `switch` (also `auto`, `break`, `case`, `char`, `const`, `volatile`, `struct`, `void`, etc.)."
    },
    {
      id: "c-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Using the $n$-bit range formulas, calculate the exact value range of a 1-byte `signed char` and a 1-byte `unsigned char`.",
      ans: "For $n = 8$ bits:\n- **Unsigned (`0` to $2^n - 1$):** $0$ to $2^8 - 1 = \\mathbf{0 \\text{ to } 255}$.\n- **Signed ($-2^{n-1}$ to $+2^{n-1} - 1$):** $-2^7$ to $+(2^7 - 1) = \\mathbf{-128 \\text{ to } +127}$."
    },
    {
      id: "c-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Which of the following are invalid C identifiers and why? `total_marks`, `2ndRank`, `_temp`, `float`, `user name`.",
      ans: "- `total_marks`: **Valid**\n- `2ndRank`: **Invalid** (cannot start with a digit)\n- `_temp`: **Valid** (can start with underscore)\n- `float`: **Invalid** (reserved C keyword)\n- `user name`: **Invalid** (contains whitespace)"
    },
    {
      id: "c-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Compare `float` and `double` in terms of IEEE 754 bit layout and decimal precision.",
      ans: "- **`float` (32-bit Single Precision):** 1 sign bit, 8 exponent bits, 23 mantissa bits $\\to$ **~6–7 decimal digits** of accuracy.\n- **`double` (64-bit Double Precision):** 1 sign bit, 11 exponent bits, 52 mantissa bits $\\to$ **~15–16 decimal digits** of accuracy."
    },
    {
      id: "c-u2-s1-q5",
      level: "medium",
      marks: "2M",
      q: "What are the 3 valid uses of the `void` data type in C, and why is `void x;` illegal?",
      ans: "1. Function returning no value (`void display()`).\n2. Function taking no parameters (`int main(void)`).\n3. Generic pointer (`void *ptr`).\n`void x;` is illegal because `void` represents the absence of a value/size, so the compiler cannot allocate RAM for a variable of type `void`."
    },
    {
      id: "c-u2-s1-q6",
      level: "medium",
      marks: "2M",
      q: "State the ASCII decimal values of `'0'`, `'A'`, `'a'`, and `'\\0'`, and show how to convert uppercase `'G'` to lowercase `'g'` using ASCII arithmetic.",
      ans: "- `'0' = 48`, `'A' = 65`, `'a' = 97`, `'\\0' = 0`.\n- Since `'a' - 'A' = 97 - 65 = 32`, `'G' + 32` gives `71 + 32 = 103`, which is `'g'`."
    },
    {
      id: "c-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Classify all C data types into Primary, Derived, and User-Defined categories with examples.",
      ans: "1. **Primary (Built-in):** `int`, `char`, `float`, `double`, `void`.\n2. **Derived:** Arrays (`int a[5]`), Pointers (`int *p`), Functions.\n3. **User-Defined:** `struct`, `union`, `enum`, `typedef`."
    },
    {
      id: "c-u2-s1-q8",
      level: "medium",
      marks: "2M",
      q: "Distinguish between **l-value** and **r-value** for the declaration `int age = 20;` stored at `0x1004`.",
      ans: "- **l-value (Locator Value):** The memory address `0x1004` where `age` resides (can appear on the left side of `=`).\n- **r-value (Read Value):** The data value `20` stored inside that memory location (appears on the right side of `=`)."
    },
    {
      id: "c-u2-s1-q9",
      level: "hard",
      marks: "4M",
      q: "Predict the output of the following C code demonstrating signed `char` wrap-around overflow:\n```c\n#include <stdio.h>\nint main(void) {\n    signed char c = 127;\n    c = c + 1;\n    printf(\"%d\\n\", c);\n    return 0;\n}\n```",
      ans: "An 8-bit `signed char` has range $[-128, +127]$. `127` in binary is `01111111`. Adding `1` produces `10000000`, which in 2's complement representation is **$-128$**.\n**Verified Output:** `-128` (two's complement wrap-around)."
    },
    {
      id: "c-u2-s1-q10",
      level: "hard",
      marks: "4M",
      q: "Explain the 4 type modifiers (`signed`, `unsigned`, `short`, `long`) and calculate the range of a 2-byte `short int` and 4-byte `int`.",
      ans: "- **Sign Modifiers:** `signed` uses MSB as sign bit (negative, 0, positive); `unsigned` uses all bits for magnitude (0 and positive, doubling max positive range).\n- **Size Modifiers:** `short` reduces storage (2 bytes); `long` / `long long` expands storage (4 or 8 bytes).\n- **2-byte `short int` ($n=16$):** $-2^{15}$ to $2^{15}-1 = \\mathbf{-32,768 \\text{ to } +32,767}$.\n- **4-byte `int` ($n=32$):** $-2^{31}$ to $2^{31}-1 = \\mathbf{-2,147,483,648 \\text{ to } +2,147,483,647}$."
    }
  ],

  "c-u2-s2": [
    {
      id: "c-u2-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Why does `7.5 % 2` cause a compile-time error in C?",
      ans: "The modulus operator `%` works **strictly on integer operands** (`int`, `char`, `long`). Applying `%` to floating-point numbers (`float`/`double`) is illegal in C (use `fmod()` from `<math.h>` instead)."
    },
    {
      id: "c-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Evaluate `20 / 5 * 2` and `2 + 3 * 4` in C using operator precedence and associativity rules.",
      ans: "- `20 / 5 * 2`: `/` and `*` have equal precedence and **Left-to-Right** associativity $\\implies (20 / 5) \\times 2 = 4 \\times 2 = \\mathbf{8}$.\n- `2 + 3 * 4`: `*` has higher precedence than `+` $\\implies 2 + (3 \\times 4) = 2 + 12 = \\mathbf{14}$."
    },
    {
      id: "c-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Name the ONLY 3 operator groups in C that have **Right-to-Left (R $\\to$ L)** associativity.",
      ans: "1. **Unary operators** (`++`, `--`, `!`, `~`, `+`, `-`, `(type)`, `sizeof`)\n2. **Ternary conditional operator** (`?:`)\n3. **Assignment operators** (`=`, `+=`, `-=`, `*=`, `/=`, `%=`)"
    },
    {
      id: "c-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Given `a = 12` (`00001100`) and `b = 10` (`00001010`), compute `a & b`, `a | b`, `a ^ b`, and `~a` (signed 32-bit).",
      ans: "- `a & b` = `00001000` = **`8`**\n- `a | b` = `00001110` = **`14`**\n- `a ^ b` = `00000110` = **`6`**\n- `~a` = $-(12 + 1)$ = **`-13`**"
    },
    {
      id: "c-u2-s2-q5",
      level: "medium",
      marks: "2M",
      q: "Trace the values of `a`, `b`, and `c` after:\n```c\nint a = 5, b, c;\nb = a++;\nc = ++a;\n```",
      ans: "1. `b = a++;` (Postfix): assigns current `a` (`5`) to `b`, then increments `a` to `6`. State: `b = 5, a = 6`.\n2. `c = ++a;` (Prefix): increments `a` to `7` first, then assigns `7` to `c`. State: `c = 7, a = 7`.\n**Final Values:** `a = 7, b = 5, c = 7`."
    },
    {
      id: "c-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Explain **Short-Circuit Evaluation** and predict the output of:\n```c\nint a = 0, b = 5;\nint r = (a && ++b);\nprintf(\"r=%d, b=%d\\n\", r, b);\n```",
      ans: "In `A && B`, if `A` is False (`0`), `B` is **never evaluated** because the overall result is guaranteed to be `0`.\nHere `a` is `0`, so `++b` is skipped completely.\n**Verified Output:** `r=0, b=5`."
    },
    {
      id: "c-u2-s2-q7",
      level: "medium",
      marks: "2M",
      q: "Using bitwise shift formulas, evaluate `12 << 2` and `12 >> 1`, and write the bitwise expression to test if an integer `x` is odd.",
      ans: "- `12 << 2` = $12 \\times 2^2 = \\mathbf{48}$\n- `12 >> 1` = $\\lfloor 12 / 2^1 \\rfloor = \\mathbf{6}$\n- Odd check: **`(x & 1) == 1`** (checks the least significant bit)."
    },
    {
      id: "c-u2-s2-q8",
      level: "medium",
      marks: "2M",
      q: "What is the value of `x` in `int a, b, x = (a = 3, b = 4, a + b);`? Explain how the comma operator works.",
      ans: "The comma operator `,` evaluates expressions strictly **Left-to-Right** and returns the value of the **rightmost** expression. First `a = 3`, then `b = 4`, then `a + b` evaluates to **`7`**. So `x = 7`."
    },
    {
      id: "c-u2-s2-q9",
      level: "hard",
      marks: "4M",
      q: "Why does `if (10 < x < 20)` fail as a range check in C when `x = 5`? Show the step-by-step evaluation and the correct C expression.",
      ans: "Relational operators `<` associate **Left-to-Right**:\n1. `(10 < 5)` evaluates to **`0`** (False).\n2. Next, `0 < 20` evaluates to **`1`** (True)!\nSo `10 < x < 20` is **always True** for every integer `x` because `0 < 20` and `1 < 20` are both True.\n**Correct C Expression:** `if (x > 10 && x < 20)`."
    },
    {
      id: "c-u2-s2-q10",
      level: "hard",
      marks: "4M",
      q: "Evaluate `int res = 10 + 20 * 3 / 6 - 4 << 1;` showing exact precedence tiers at each step, and state why `a++ + ++a` is forbidden.",
      ans: "**Step-by-step Evaluation:**\n1. Multiplicative (`*`, `/`, L$\\to$R): `20 * 3 = 60`, then `60 / 6 = 10`.\n2. Additive (`+`, `-`, L$\\to$R): `10 + 10 = 20`, then `20 - 4 = 16`.\n3. Bitwise Shift (`<<`): `16 << 1` = $16 \\times 2^1$ = **`32`**.\n**Note on `a++ + ++a`:** Modifying the same variable multiple times between two sequence points causes **Undefined Behavior** across compilers."
    }
  ],

  "c-u2-s3": [
    {
      id: "c-u2-s3-q1",
      level: "easy",
      marks: "1M",
      q: "What is the exact difference between `#include <stdio.h>` and `#include \"myutils.h\"`?",
      ans: "- `#include <stdio.h>` searches **only standard system include directories**.\n- `#include \"myutils.h\"` searches the **current project directory first**, then falls back to standard system directories."
    },
    {
      id: "c-u2-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Arrange the C **Implicit Type Promotion (Usual Arithmetic Conversion)** hierarchy from lowest to highest.",
      ans: "`char / short` $\\to$ `int` $\\to$ `unsigned int` $\\to$ `long` $\\to$ `float` $\\to$ `double` $\\to$ `long double`."
    },
    {
      id: "c-u2-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Why does `float r = 5 / 2;` store `2.00` instead of `2.50`? Write two ways to fix it.",
      ans: "Both `5` and `2` are `int`, so C performs **integer division** (`5 / 2 == 2`) before converting `2` to `float` (`2.00`).\n**Fixes:** `float r = (float)5 / 2;` or `float r = 5.0f / 2;`."
    },
    {
      id: "c-u2-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Match the following C library functions to their header files: `sqrt()`, `isalpha()`, `strlen()`, `atoi()`, `INT_MAX`.",
      ans: "- `sqrt()` $\\to$ `<math.h>`\n- `isalpha()` $\\to$ `<ctype.h>`\n- `strlen()` $\\to$ `<string.h>`\n- `atoi()` $\\to$ `<stdlib.h>`\n- `INT_MAX` $\\to$ `<limits.h>`"
    },
    {
      id: "c-u2-s3-q5",
      level: "medium",
      marks: "2M",
      q: "Differentiate between **Implicit Type Conversion (Widening)** and **Explicit Typecasting (Narrowing)** with examples.",
      ans: "- **Implicit:** Performed automatically by the compiler to prevent data loss when mixing types (e.g., `int a = 5; double b = 2.5; a + b` promotes `a` to `double`, yielding `7.5`).\n- **Explicit:** Forced by the programmer via `(type)expr` (e.g., `(int)7.9` truncates to `7`), which may lose fractional data."
    },
    {
      id: "c-u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Explain the **Simple `if`**, **`if-else`**, and **`if-else-if` ladder** with their control-flow differences.",
      ans: "- **Simple `if`:** One-way selection; runs block only if condition is non-zero (True).\n- **`if-else`:** Two-way selection; guarantees exactly one of the two blocks runs.\n- **`if-else-if` ladder:** Multi-way selection; evaluates conditions top-to-bottom, executes the **first** True branch, and skips all remaining branches."
    },
    {
      id: "c-u2-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nint main(void) {\n    int marks = 76;\n    if (marks >= 90) printf(\"A+\");\n    else if (marks >= 75) printf(\"A\");\n    else if (marks >= 60) printf(\"B\");\n    else printf(\"C\");\n    return 0;\n}\n```",
      ans: "1. `76 >= 90` is False.\n2. `76 >= 75` is True $\\to$ prints `A` and exits the entire ladder (does not check `marks >= 60`).\n**Verified Output:** `A`."
    },
    {
      id: "c-u2-s3-q8",
      level: "medium",
      marks: "2M",
      q: "What does `<stdbool.h>` (C99+) provide, and how does it represent boolean values internally?",
      ans: "`<stdbool.h>` provides the macro type `bool` along with `true` (expands to `1`) and `false` (expands to `0`). Internally, `bool` maps to `_Bool`, storing `0` or `1`."
    },
    {
      id: "c-u2-s3-q9",
      level: "hard",
      marks: "4M",
      q: "Predict the output of the following mixed-type expression in C:\n```c\n#include <stdio.h>\nint main(void) {\n    char c = 'A';\n    int i = 5;\n    float f = 2.5f;\n    double res = c + i / 2 + f;\n    printf(\"%.2lf\\n\", res);\n    return 0;\n}\n```",
      ans: "**Step-by-step Evaluation:**\n1. `i / 2` = `5 / 2` = `2` (integer division!).\n2. `c` (`'A'` = `65`) + `2` = `67` (`int`).\n3. `67 + 2.5f` promotes `67` to `float` $\\to$ `69.5f`, then stored as `double` `69.50`.\n**Verified Output:** `69.50`."
    },
    {
      id: "c-u2-s3-q10",
      level: "hard",
      marks: "4M",
      q: "Write a C program that reads a bill amount `1500.0`, applies a 10% discount if `bill >= 1000.0`, and prints the final bill. Also state 3 reasons why header files are essential in C.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    float bill = 1500.0f;\n    if (bill >= 1000.0f)\n        bill = bill - (bill * 0.10f);\n    printf(\"Final Bill = %.2f\\n\", bill);\n    return 0;\n}\n```\n**Verified Output:** `Final Bill = 1350.00`.\n**3 Reasons for Header Files:** (1) Compile-time type checking of function arguments/returns; (2) Modularity & reusability; (3) Separating `.h` interface declarations from compiled library code."
    }
  ],

  "c-u2-s4": [
    {
      id: "c-u2-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Which data types are legal inside `switch (expr)` in C?",
      ans: "Only **integral types** (`int`, `char`, `short`, `long`, `enum`). `float`, `double`, and strings are strictly illegal."
    },
    {
      id: "c-u2-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Why are `case x:` (variable) and `case x > 5:` (relational expression) illegal in a C `switch` statement?",
      ans: "Every `case` label in C must be a unique **compile-time constant integral expression** (e.g., `case 5:`, `case 'A':`, `case 2+3:`). Variables and runtime conditions cannot be resolved at compile time."
    },
    {
      id: "c-u2-s4-q3",
      level: "easy",
      marks: "2M",
      q: "What is **Fall-Through** in a `switch` statement? Give one intentional use case.",
      ans: "If `break;` is omitted at the end of a matched `case`, execution falls through into subsequent `case` (and `default`) bodies without checking their labels until a `break;` or `}` is reached. **Intentional use:** Grouping vowels: `case 'a': case 'e': case 'i': case 'o': case 'u': printf(\"Vowel\"); break;`."
    },
    {
      id: "c-u2-s4-q4",
      level: "easy",
      marks: "2M",
      q: "State the C language rule for resolving the **Dangling-`else` Problem**.",
      ans: "In C, an `else` always binds to the **nearest unmatched preceding `if`** within the same block, regardless of visual indentation."
    },
    {
      id: "c-u2-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of:\n```c\n#include <stdio.h>\nint main(void) {\n    int k = 2;\n    switch (k) {\n        case 1: printf(\"One \");\n        case 2: printf(\"Two \");\n        case 3: printf(\"Three \"); break;\n        default: printf(\"Default\");\n    }\n    return 0;\n}\n```",
      ans: "`k = 2` jumps to `case 2:`, prints `Two `. Because there is no `break;`, execution **falls through** to `case 3:`, prints `Three `, and then hits `break;` which exits the `switch`.\n**Verified Output:** `Two Three `"
    },
    {
      id: "c-u2-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Predict the output of this dangling-`else` snippet:\n```c\nint a = 0, b = 1;\nif (a == 1)\n    if (b == 1) printf(\"X\");\nelse\n    printf(\"Y\");\n```",
      ans: "Despite the indentation, `else` binds to the **inner** `if (b == 1)`. Since outer `a == 1` is False (`0`), control skips the entire outer `if` body (including the inner `if-else`), so **nothing is printed** (empty output)."
    },
    {
      id: "c-u2-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Compare `if-else-if` ladder vs `switch` statement across supported data types, condition types, execution speed, and fall-through.",
      ans: "| Criterion | `if-else-if` Ladder | `switch` Statement |\n|---|---|---|\n| **Types** | All types (`int`, `float`, pointers) | Integral only (`int`, `char`) |\n| **Conditions** | Ranges (`x > 10`), `&&`, `||` | Exact equality with constants |\n| **Speed** | Sequential $O(n)$ | Jump table dispatch $O(1)$ |\n| **Fall-Through** | None | Falls through unless `break;` |"
    },
    {
      id: "c-u2-s4-q8",
      level: "medium",
      marks: "2M",
      q: "What happens if `default:` is placed at the top of a `switch` block without a `break;`?",
      ans: "If no `case` matches, `default:` runs and then **falls through** into the `case` directly below it! Thus, if `default:` is not the last clause, it also needs `break;`."
    },
    {
      id: "c-u2-s4-q9",
      level: "hard",
      marks: "4M",
      q: "What happens if you write `if (a > b); { printf(\"Yes\"); }` (with a stray semicolon after `if`)?",
      ans: "The stray `;` acts as an **empty null statement** as the body of `if`. The `{ printf(\"Yes\"); }` block becomes an independent block that executes **unconditionally**, even when `a > b` is False!"
    },
    {
      id: "c-u2-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Write a complete menu-driven C calculator using `switch` for `+`, `-`, `*`, `/` (handling division by zero), and trace `op = '/'`, `a = 15.0`, `b = 3.0`.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    char op = '/';\n    double a = 15.0, b = 3.0;\n    switch (op) {\n        case '+': printf(\"%.2lf\\n\", a + b); break;\n        case '-': printf(\"%.2lf\\n\", a - b); break;\n        case '*': printf(\"%.2lf\\n\", a * b); break;\n        case '/':\n            if (b != 0) printf(\"%.2lf\\n\", a / b);\n            else printf(\"Error: Division by zero\\n\");\n            break;\n        default: printf(\"Invalid operator\\n\");\n    }\n    return 0;\n}\n```\n**Trace:** `op = '/'` matches `case '/'`, `b = 3.0 != 0` is True $\\to$ prints `5.00` and exits via `break;`.\n**Verified Output:** `5.00`."
    }
  ],

  "c-u2-s5": [
    {
      id: "c-u2-s5-q1",
      level: "easy",
      marks: "1M",
      q: "Which loop in C is **exit-controlled** and requires a mandatory trailing semicolon?",
      ans: "The **`do { ... } while (condition);`** loop is exit-controlled (post-test) and syntactically requires a trailing semicolon `;`."
    },
    {
      id: "c-u2-s5-q2",
      level: "easy",
      marks: "2M",
      q: "What is the minimum number of times the body of `for`, `while`, and `do-while` executes if the condition is initially False?",
      ans: "- `for`: **0 times** (entry-controlled)\n- `while`: **0 times** (entry-controlled)\n- `do-while`: **1 time** (exit-controlled; tests condition after first pass)"
    },
    {
      id: "c-u2-s5-q3",
      level: "easy",
      marks: "2M",
      q: "Differentiate between `break` and `continue` in C loops.",
      ans: "- **`break`:** Immediately **terminates** the nearest enclosing loop (or `switch`) and jumps to the statement after the loop.\n- **`continue`:** **Skips** the rest of the current iteration and jumps to the next iteration of the nearest enclosing loop (valid only inside loops)."
    },
    {
      id: "c-u2-s5-q4",
      level: "easy",
      marks: "2M",
      q: "How many times does the inner `printf` execute in a nested loop where outer runs `4` times and inner runs `i` times ($i = 1 \\dots 4$)?",
      ans: "Using the triangular formula $\\frac{n(n+1)}{2} = \\frac{4 \\times 5}{2} = \\mathbf{10}$ times."
    },
    {
      id: "c-u2-s5-q5",
      level: "medium",
      marks: "4M",
      q: "Write a C program using a `while` loop to reverse integer `n = 153` and trace `(n, rem, rev)` at each pass.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    int n = 153, rev = 0, rem;\n    while (n != 0) {\n        rem = n % 10;\n        rev = rev * 10 + rem;\n        n = n / 10;\n    }\n    printf(\"Reversed = %d\\n\", rev);\n    return 0;\n}\n```\n- Pass 1: `rem=3`, `rev=3`, `n=15`\n- Pass 2: `rem=5`, `rev=35`, `n=1`\n- Pass 3: `rem=1`, `rev=351`, `n=0`\n- Pass 4: `0 != 0` False $\\to$ stops.\n**Verified Output:** `Reversed = 351`."
    },
    {
      id: "c-u2-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= 5; i++) {\n        if (i == 3) continue;\n        if (i == 5) break;\n        printf(\"%d \", i);\n    }\n    return 0;\n}\n```",
      ans: "- `i=1`: prints `1 `\n- `i=2`: prints `2 `\n- `i=3`: `continue` skips `printf`, increments `i` to `4`\n- `i=4`: prints `4 `\n- `i=5`: `break` exits loop immediately.\n**Verified Output:** `1 2 4 `"
    },
    {
      id: "c-u2-s5-q7",
      level: "medium",
      marks: "2M",
      q: "What bug occurs when `continue` is placed before `i++` inside a `while (i < 5)` loop?",
      ans: "When `continue` executes, it skips `i++` and jumps straight back to `while (i < 5)`. Because `i` never changes, it causes an **infinite loop**! (In a `for` loop, the update clause `i++` still executes after `continue`.)"
    },
    {
      id: "c-u2-s5-q8",
      level: "medium",
      marks: "4M",
      q: "Why is `goto` generally discouraged, and what is its one valid engineering use case in C?",
      ans: "`goto` creates unstructured 'spaghetti code' that is hard to trace and maintain. Its valid engineering use case is **breaking out of deeply nested loops at once** (since `break` only exits the innermost loop) or jumping to a single resource-cleanup label."
    },
    {
      id: "c-u2-s5-q9",
      level: "hard",
      marks: "4M",
      q: "Predict the output of this `goto` nested-loop search:\n```c\n#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= 5; i++) {\n        for (int j = 1; j <= 5; j++) {\n            if (i * j == 12) {\n                printf(\"%d,%d\\n\", i, j);\n                goto done;\n            }\n        }\n    }\ndone:\n    return 0;\n}\n```",
      ans: "Outer `i` starts at `1` (`1*j` max `5`), `i=2` (`2*j` max `10`), `i=3`: `j=1,2,3` fail; `j=4` gives `3 * 4 == 12`! It prints `3,4` and `goto done;` exits **both** loops immediately.\n**Verified Output:** `3,4`."
    },
    {
      id: "c-u2-s5-q10",
      level: "hard",
      marks: "6M",
      q: "Write a C program to print a 4-row right-angled number triangle (`1` / `1 2` / `1 2 3` / `1 2 3 4`) using nested `for` loops, and show the row-by-row trace.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    for (int i = 1; i <= 4; i++) {\n        for (int j = 1; j <= i; j++) {\n            printf(\"%d \", j);\n        }\n        printf(\"\\n\");\n    }\n    return 0;\n}\n```\n**Trace:**\n- `i=1`: `j=1` $\\to$ `1 `\n- `i=2`: `j=1,2` $\\to$ `1 2 `\n- `i=3`: `j=1,2,3` $\\to$ `1 2 3 `\n- `i=4`: `j=1,2,3,4` $\\to$ `1 2 3 4 `"
    }
  ],

  "c-u2-s6": [
    {
      id: "c-u2-s6-q1",
      level: "easy",
      marks: "2M",
      q: "Predict the output of:\n```c\nint x = 5;\nif (x = 0) printf(\"True\");\nelse printf(\"False\");\n```",
      ans: "`x = 0` is an assignment (not `==`), which assigns `0` to `x` and evaluates to `0` (False). Hence the `else` branch runs.\n**Verified Output:** `False`."
    },
    {
      id: "c-u2-s6-q2",
      level: "easy",
      marks: "2M",
      q: "What is the output of `int i = 0; while (i < 3); { printf(\"%d\", i); i++; }`?",
      ans: "The stray `;` after `while (i < 3);` creates an empty-body **infinite loop** because `0 < 3` is always True and `i++` is never reached. The program hangs with no output."
    },
    {
      id: "c-u2-s6-q3",
      level: "easy",
      marks: "2M",
      q: "State the bit-range formula for signed and unsigned $n$-bit integers, and compute the range for 16-bit `unsigned short`.",
      ans: "- **Unsigned:** $0$ to $2^n - 1$ $\\implies$ for $n=16$: **$0$ to $65,535$**.\n- **Signed:** $-2^{n-1}$ to $+(2^{n-1}-1)$."
    },
    {
      id: "c-u2-s6-q4",
      level: "easy",
      marks: "2M",
      q: "Convert the ternary expression `max = (a > b) ? a : b;` into an equivalent `if-else` statement.",
      ans: "```c\nif (a > b) {\n    max = a;\n} else {\n    max = b;\n}\n```"
    },
    {
      id: "c-u2-s6-q5",
      level: "medium",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nint main(void) {\n    int a = 1, b = 2, c = 3;\n    int res = (a > b) || (b++ < c) && (c-- > 2);\n    printf(\"%d %d %d %d\\n\", res, a, b, c);\n    return 0;\n}\n```",
      ans: "`&&` has higher precedence than `||`, so it parses as `(a > b) || ((b++ < c) && (c-- > 2))`:\n1. `a > b` (`1 > 2`) is `0` (False), so right side of `||` must be evaluated.\n2. `b++ < c`: uses `b=2 < 3` (True, `1`), increments `b` to `3`.\n3. `c-- > 2`: uses `c=3 > 2` (True, `1`), decrements `c` to `2`.\n4. `1 && 1` = `1`; `0 || 1` = `1`.\n**Verified Output:** `1 1 3 2`."
    },
    {
      id: "c-u2-s6-q6",
      level: "medium",
      marks: "4M",
      q: "Write a C program to check if a year `y = 2024` is a leap year using a single boolean condition.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    int y = 2024;\n    if ((y % 4 == 0 && y % 100 != 0) || (y % 400 == 0))\n        printf(\"Leap Year\\n\");\n    else\n        printf(\"Not Leap Year\\n\");\n    return 0;\n}\n```\n**Trace:** `2024 % 4 == 0` (T) and `2024 % 100 != 0` (T) $\\to$ **Verified Output:** `Leap Year`."
    },
    {
      id: "c-u2-s6-q7",
      level: "medium",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nint main(void) {\n    int i = 1;\n    do {\n        printf(\"%d \", i);\n        i += 2;\n    } while (i <= 7);\n    return 0;\n}\n```",
      ans: "- Pass 1: prints `1 `, `i=3`, `3 <= 7` (T)\n- Pass 2: prints `3 `, `i=5`, `5 <= 7` (T)\n- Pass 3: prints `5 `, `i=7`, `7 <= 7` (T)\n- Pass 4: prints `7 `, `i=9`, `9 <= 7` (F, stops)\n**Verified Output:** `1 3 5 7 `"
    },
    {
      id: "c-u2-s6-q8",
      level: "medium",
      marks: "2M",
      q: "Given `int x = 14;`, evaluate `x >> 2`, `x << 1`, and `~x`.",
      ans: "- `14 >> 2` = $\\lfloor 14 / 4 \\rfloor$ = **`3`**\n- `14 << 1` = $14 \\times 2$ = **`28`**\n- `~14` = $-(14 + 1)$ = **`-15`**"
    },
    {
      id: "c-u2-s6-q9",
      level: "hard",
      marks: "6M",
      q: "Write a C program to check if `n = 29` is prime using `for` and early `break`, and trace each divisor tested.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    int n = 29, isPrime = 1;\n    for (int i = 2; i * i <= n; i++) {\n        if (n % i == 0) { isPrime = 0; break; }\n    }\n    printf(isPrime && n > 1 ? \"Prime\\n\" : \"Not Prime\\n\");\n    return 0;\n}\n```\n**Trace ($i^2 \\le 29$):**\n- `i=2`: `29 % 2 = 1`\n- `i=3`: `29 % 3 = 2`\n- `i=4`: `29 % 4 = 1`\n- `i=5`: `29 % 5 = 4`\n- `i=6`: `36 <= 29` (F, stops).\n**Verified Output:** `Prime`."
    },
    {
      id: "c-u2-s6-q10",
      level: "hard",
      marks: "6M",
      q: "Compare `for`, `while`, and `do-while` loops across Control Type, Minimum Executions, Trailing Semicolon, and Best Use Case.",
      ans: "| Feature | `for` | `while` | `do-while` |\n|---|---|---|---|\n| **Control Type** | Entry-controlled | Entry-controlled | Exit-controlled |\n| **Min Executions** | 0 | 0 | 1 |\n| **Trailing `;`** | No (bug) | No (infinite loop bug) | Yes (mandatory) |\n| **Best Use Case** | Known iteration count | Unknown count / sentinels | Menus & input validation |"
    }
  ],

  "c-u3-s1": [
    {
      id: "c-u3-s1-q1",
      level: "easy",
      marks: "1M",
      q: "What are the values of `a[2]`, `a[3]`, and `a[4]` in `int a[5] = {10, 20};`?",
      ans: "In partial array initialization, all remaining unspecified elements are automatically initialized to **`0`**. Thus `a[2] = 0`, `a[3] = 0`, `a[4] = 0`."
    },
    {
      id: "c-u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "In `int m[][3] = {{1, 2, 3}, {4, 5, 6}};`, why is omitting the row size legal while omitting the column size (`int m[2][]`) is a compile error?",
      ans: "C stores 2D arrays in **Row-Major Order**. The compiler needs the **column count** (`3`) to calculate the stride length (bytes per row) for address arithmetic; it can deduce the row count from the initializer list."
    },
    {
      id: "c-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "State the 1D and 2D (Row-Major) memory address calculation formulas in C.",
      ans: "- **1D Array:** $\\text{Address}(A[i]) = \\text{Base} + (i \\times \\text{sizeof}(\\text{type}))$\n- **2D Array (Row-Major):** $\\text{Address}(M[i][j]) = \\text{Base} + ((i \\times \\text{Total\\_Cols}) + j) \\times \\text{sizeof}(\\text{type})$"
    },
    {
      id: "c-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "What does the bare array name `arr` evaluate to in C, and what happens if you access `arr[N]` for an array of size `N`?",
      ans: "- The bare array name `arr` evaluates to the **base address** of its first element (`&arr[0]`).\n- C performs **no automatic bounds checking**; accessing `arr[N]` causes **Undefined Behavior** (corrupts adjacent memory or triggers a Segmentation Fault)."
    },
    {
      id: "c-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Given `int arr[5] = {10, 20, 30, 40, 50};` starting at base address `1000` with `sizeof(int) = 4` bytes, calculate the address of `arr[3]` and total memory occupied.",
      ans: "- $\\text{Address}(\\text{arr}[3]) = 1000 + (3 \\times 4) = 1000 + 12 = \\mathbf{1012}$.\n- **Total Memory:** $5 \\times 4 = \\mathbf{20\\text{ bytes}}$."
    },
    {
      id: "c-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Given a 2D array `int mat[3][4];` with base address `2000` and `sizeof(int) = 4` bytes, calculate the exact memory address of `mat[2][1]` in Row-Major Order.",
      ans: "Using $\\text{Base} + ((i \\times \\text{Cols}) + j) \\times \\text{sizeof}(\\text{int})$:\n$$\\text{Address}(\\text{mat}[2][1]) = 2000 + ((2 \\times 4) + 1) \\times 4 = 2000 + (9 \\times 4) = 2000 + 36 = \\mathbf{2036}$$"
    },
    {
      id: "c-u3-s1-q7",
      level: "medium",
      marks: "2M",
      q: "Compare **Row-Major Order** vs **Column-Major Order** storage of 2D arrays.",
      ans: "- **Row-Major Order (used by C/C++):** Stores all elements of Row 0 contiguously, then Row 1, etc. Formula: $\\text{Base} + (i \\cdot C + j) \\cdot w$.\n- **Column-Major Order (used by Fortran/MATLAB):** Stores all elements of Column 0 contiguously, then Column 1, etc. Formula: $\\text{Base} + (j \\cdot R + i) \\cdot w$."
    },
    {
      id: "c-u3-s1-q8",
      level: "medium",
      marks: "2M",
      q: "What is the output of `int a[] = {10, 20, 30}; printf(\"%zu\", sizeof(a));` on a 32/64-bit system where `sizeof(int) = 4`?",
      ans: "The compiler counts 3 initializers and sets size to `3`. `sizeof(a)` returns total bytes: $3 \\times 4 = \\mathbf{12}$."
    },
    {
      id: "c-u3-s1-q9",
      level: "hard",
      marks: "4M",
      q: "If `double d[4][5];` starts at `0x1000` (`4096` decimal) and `sizeof(double) = 8`, find the address of `d[2][3]` in decimal and hexadecimal.",
      ans: "$$\\text{Addr} = 4096 + ((2 \\times 5) + 3) \\times 8 = 4096 + (13 \\times 8) = 4096 + 104 = \\mathbf{4200}$$\nIn hexadecimal: $104_{10} = \\text{0x68}$, so `0x1000 + 0x68` = **`0x1068`**."
    },
    {
      id: "c-u3-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Write a C program to compute the transpose of a $2 \\times 3$ matrix `{{1,2,3},{4,5,6}}` into a $3 \\times 2$ matrix and print the result.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    int m[2][3] = {{1,2,3},{4,5,6}}, t[3][2];\n    for (int i = 0; i < 2; i++)\n        for (int j = 0; j < 3; j++)\n            t[j][i] = m[i][j];\n    for (int i = 0; i < 3; i++) {\n        for (int j = 0; j < 2; j++) printf(\"%d \", t[i][j]);\n        printf(\"\\n\");\n    }\n    return 0;\n}\n```\n**Verified Output:**\n`1 4 `\n`2 5 `\n`3 6 `"
    }
  ],

  "c-u3-s2": [
    {
      id: "c-u3-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What is the mandatory pre-condition for applying **Binary Search** on an array?",
      ans: "The array **must be sorted** (in ascending or descending order); otherwise Binary Search fails silently."
    },
    {
      id: "c-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Compare the worst-case time complexity of **Linear Search** vs **Binary Search**.",
      ans: "- **Linear Search:** $O(n)$ (scans element-by-element; works on unsorted arrays).\n- **Binary Search:** $O(\\log_2 n)$ (halves the search range each step; requires sorted array)."
    },
    {
      id: "c-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "How does the `swapped` flag optimize **Bubble Sort**, and what is its best-case time complexity with this flag?",
      ans: "If a full inner pass completes with `swapped == 0` (no adjacent swaps), the array is already sorted and Bubble Sort exits early via `break`. This reduces its best-case time complexity from $O(n^2)$ to **$O(n)$**."
    },
    {
      id: "c-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Why does **Selection Sort** perform fewer memory writes than Bubble Sort?",
      ans: "Selection Sort scans the unsorted region to find `minIdx` and performs **at most one swap per pass** (at most $n - 1$ swaps total), whereas Bubble Sort may swap on every adjacent comparison ($O(n^2)$ swaps)."
    },
    {
      id: "c-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Trace **Bubble Sort** pass-by-pass on the array `[50, 20, 40, 10]`.",
      ans: "- **Initial:** `[50, 20, 40, 10]`\n- **Pass 1:** `(50,20)->[20,50,40,10]`, `(50,40)->[20,40,50,10]`, `(50,10)->[20,40,10,50]` (`50` locked)\n- **Pass 2:** `(20,40)` ok, `(40,10)->[20,10,40,50]` (`40` locked)\n- **Pass 3:** `(20,10)->[10,20,40,50]` (`20` locked)\n**Final Sorted Array:** `[10, 20, 40, 50]`."
    },
    {
      id: "c-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Trace **Binary Search** to find `key = 40` in `arr[] = {10, 20, 30, 40, 50, 60, 70}`, showing `low`, `high`, and `mid` at each step.",
      ans: "- **Step 1:** `low=0, high=6`, `mid = (0+6)/2 = 3`, `arr[3] = 40 == 40` $\\implies$ **Found at index `3`** in 1 comparison!"
    },
    {
      id: "c-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **Bubble Sort**, **Selection Sort**, and **Insertion Sort** across Best Case, Worst Case, Space Complexity, and Stability.",
      ans: "| Algorithm | Best | Worst | Space | Stable? |\n|---|---|---|---|---|\n| **Bubble Sort** | $O(n)$ (with flag) | $O(n^2)$ | $O(1)$ | Yes |\n| **Selection Sort** | $O(n^2)$ | $O(n^2)$ | $O(1)$ | No |\n| **Insertion Sort** | $O(n)$ (nearly sorted) | $O(n^2)$ | $O(1)$ | Yes |"
    },
    {
      id: "c-u3-s2-q8",
      level: "medium",
      marks: "2M",
      q: "Trace **Selection Sort** pass-by-pass on `[50, 20, 40, 10]`.",
      ans: "- **Pass 1 ($i=0$):** min is `10` at index 3 $\\to$ swap `50` and `10` $\\to$ `[10, 20, 40, 50]`\n- **Pass 2 ($i=1$):** min is `20` at index 1 $\\to$ no swap $\\to$ `[10, 20, 40, 50]`\n- **Pass 3 ($i=2$):** min is `40` at index 2 $\\to$ no swap $\\to$ `[10, 20, 40, 50]`."
    },
    {
      id: "c-u3-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Write a complete C function `int binarySearch(int a[], int n, int key)` and test it on `{5, 12, 19, 25, 34}` with `key = 25`.",
      ans: "```c\n#include <stdio.h>\nint binarySearch(int a[], int n, int key) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;\n        if (a[mid] == key) return mid;\n        else if (a[mid] < key) low = mid + 1;\n        else high = mid - 1;\n    }\n    return -1;\n}\nint main(void) {\n    int a[] = {5, 12, 19, 25, 34};\n    printf(\"Index = %d\\n\", binarySearch(a, 5, 25));\n    return 0;\n}\n```\n**Trace:** `low=0, high=4, mid=2 (19 < 25)` $\\to$ `low=3, high=4, mid=3 (25 == 25)` $\\to$ returns `3`.\n**Verified Output:** `Index = 3`."
    },
    {
      id: "c-u3-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Write a C function `void bubbleSort(int a[], int n)` with early-exit optimization and verify its output on `{29, 10, 14, 37, 13}`.",
      ans: "```c\n#include <stdio.h>\nvoid bubbleSort(int a[], int n) {\n    for (int i = 0; i < n - 1; i++) {\n        int swapped = 0;\n        for (int j = 0; j < n - 1 - i; j++) {\n            if (a[j] > a[j + 1]) {\n                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;\n                swapped = 1;\n            }\n        }\n        if (!swapped) break;\n    }\n}\nint main(void) {\n    int a[] = {29, 10, 14, 37, 13}, n = 5;\n    bubbleSort(a, n);\n    for (int i = 0; i < n; i++) printf(\"%d \", a[i]);\n    return 0;\n}\n```\n**Verified Output:** `10 13 14 29 37 `"
    }
  ],

  "c-u3-s3": [
    {
      id: "c-u3-s3-q1",
      level: "easy",
      marks: "1M",
      q: "What is the ASCII value of the null terminator `'\\0'`, and how many bytes does `char s[] = \"HELLO\";` occupy?",
      ans: "`'\\0'` has ASCII value **`0`**. `\"HELLO\"` has 5 characters plus `'\\0'`, so `sizeof(s)` is **`6` bytes**."
    },
    {
      id: "c-u3-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Why does `if (s1 == s2)` fail to compare two C strings?",
      ans: "In C, `s1 == s2` compares the **base memory addresses** of the two character arrays, NOT their text contents. Always use **`strcmp(s1, s2) == 0`** from `<string.h>`."
    },
    {
      id: "c-u3-s3-q3",
      level: "easy",
      marks: "2M",
      q: "What is the difference between `strlen(\"Code\")` and `sizeof(\"Code\")`?",
      ans: "- `strlen(\"Code\")` counts characters before `'\\0'` $\\implies$ **`4`**.\n- `sizeof(\"Code\")` includes the trailing `'\\0'` $\\implies$ **`5`**."
    },
    {
      id: "c-u3-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Explain the return values of `strcmp(s1, s2)`.",
      ans: "`strcmp` compares characters lexicographically by ASCII code:\n- **`0`** if `s1` and `s2` are identical\n- **`< 0`** if `s1 < s2` (e.g., `strcmp(\"ant\", \"bat\") < 0`)\n- **`> 0`** if `s1 > s2`"
    },
    {
      id: "c-u3-s3-q5",
      level: "medium",
      marks: "2M",
      q: "Why does `const char *p = \"HELLO\"; p[0] = 'J';` crash at runtime, whereas `char s[] = \"HELLO\"; s[0] = 'J';` succeeds?",
      ans: "- `const char *p = \"HELLO\";` points to a string literal stored in the **Read-Only Data Segment**; modifying it triggers a segmentation fault.\n- `char s[] = \"HELLO\";` copies the characters onto the **mutable Stack**, so `s[0] = 'J';` is completely legal."
    },
    {
      id: "c-u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Describe the purpose of `strcpy()`, `strncpy()`, `strcat()`, `strchr()`, and `strstr()` from `<string.h>`.",
      ans: "- `strcpy(dest, src)`: Copies `src` (including `'\\0'`) into `dest`.\n- `strncpy(dest, src, n)`: Bounded copy of at most `n` chars (prevents buffer overflow).\n- `strcat(dest, src)`: Appends `src` to the end of `dest`.\n- `strchr(s, ch)`: Returns pointer to first occurrence of char `ch` (or `NULL`).\n- `strstr(s1, s2)`: Returns pointer to first occurrence of substring `s2` in `s1` (or `NULL`)."
    },
    {
      id: "c-u3-s3-q7",
      level: "medium",
      marks: "2M",
      q: "What is missing in `char s[5] = {'H', 'E', 'L', 'L', 'O'};` and what bug does it cause?",
      ans: "It is missing the null terminator `'\\0'`! Without `'\\0'`, `printf(\"%s\", s)` and `strlen(s)` will read past the array into garbage RAM until a random `0` byte is encountered."
    },
    {
      id: "c-u3-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Write a C snippet to compute string length manually without using `strlen()`.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    char str[] = \"MMDU\";\n    int len = 0;\n    while (str[len] != '\\0') {\n        len++;\n    }\n    printf(\"Length = %d\\n\", len);\n    return 0;\n}\n```\n**Verified Output:** `Length = 4`."
    },
    {
      id: "c-u3-s3-q9",
      level: "hard",
      marks: "4M",
      q: "Predict the exact output of:\n```c\n#include <stdio.h>\n#include <string.h>\nint main(void) {\n    char a[20] = \"Hi \";\n    char b[] = \"C\";\n    strcat(a, b);\n    printf(\"%s (%zu)\\n\", a, strlen(a));\n    return 0;\n}\n```",
      ans: "`strcat(a, b)` appends `\"C\"` after `\"Hi \"` producing `\"Hi C\"` (4 characters: `'H'`, `'i'`, `' '`, `'C'`). `strlen(a)` returns `4`.\n**Verified Output:** `Hi C (4)`."
    },
    {
      id: "c-u3-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Write a C program to check whether `char s[] = \"madam\";` is a palindrome using two-pointer index comparison (without `<string.h>`).",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    char s[] = \"madam\";\n    int len = 0, isPal = 1;\n    while (s[len] != '\\0') len++;\n    for (int i = 0; i < len / 2; i++) {\n        if (s[i] != s[len - 1 - i]) { isPal = 0; break; }\n    }\n    printf(isPal ? \"Palindrome\\n\" : \"Not Palindrome\\n\");\n    return 0;\n}\n```\n**Trace:** `len=5`. `i=0`: `s[0]=='m' == s[4]=='m'`; `i=1`: `s[1]=='a' == s[3]=='a'` $\\to$ **Verified Output:** `Palindrome`."
    }
  ],

  "c-u3-s4": [
    {
      id: "c-u3-s4-q1",
      level: "easy",
      marks: "1M",
      q: "What is the default storage class and default initial value of a local variable declared inside a function?",
      ans: "The default storage class for local variables is **`auto`**, and its default initial value is **Garbage (indeterminate)**."
    },
    {
      id: "c-u3-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Why can you NOT apply the address-of operator `&` to a `register` variable in C?",
      ans: "A `register` variable is requested to be stored in a **CPU General Register** rather than RAM. Because CPU registers do not have RAM memory addresses, `&var` is a compile-time error."
    },
    {
      id: "c-u3-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Where are `static` and `extern` variables stored in memory, and what is their default initial value?",
      ans: "Both `static` and `extern` variables are stored in the **Data / BSS Segment** of RAM, and both have a default initial value of **Zero (`0` or `NULL`)**."
    },
    {
      id: "c-u3-s4-q4",
      level: "easy",
      marks: "2M",
      q: "What is the difference in scope between a **Static Local** variable and a **Static Global** variable?",
      ans: "- **Static Local (inside function):** Visible **only within that block/function**, but retains its value across function calls.\n- **Static Global (outside functions):** Has **internal linkage**—visible strictly within the current `.c` file (hidden from other linked files)."
    },
    {
      id: "c-u3-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of:\n```c\n#include <stdio.h>\nvoid counter(void) {\n    int a = 0;\n    static int s = 0;\n    a++; s++;\n    printf(\"%d,%d \", a, s);\n}\nint main(void) {\n    counter(); counter(); counter();\n    return 0;\n}\n```",
      ans: "`a` (`auto`) is re-initialized to `0` on every call, so `a++` always prints `1`. `s` (`static`) is initialized **only once** before `main()` and persists in `.data`, incrementing `1 -> 2 -> 3`.\n**Verified Output:** `1,1 1,2 1,3 `"
    },
    {
      id: "c-u3-s4-q6",
      level: "medium",
      marks: "2M",
      q: "Does `extern int x;` allocate new memory? Explain its role in multi-file C projects.",
      ans: "**No.** `extern int x;` is a declaration (not a definition) that tells the compiler `x` is defined elsewhere (in another `.c` file or later in the same file), enabling global variable sharing across multiple object files."
    },
    {
      id: "c-u3-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Complete the 5-row **Storage Classes Comparison Matrix** (`auto`, `register`, `static local`, `static global`, `extern`) across Storage, Default Value, Scope, and Lifetime.",
      ans: "| Class | Storage | Default | Scope | Lifetime |\n|---|---|---|---|---|\n| `auto` | RAM Stack | Garbage | Local block | Block execution |\n| `register` | CPU Register | Garbage | Local block | Block execution |\n| `static` (local) | Data/BSS | `0` | Local block | Entire program |\n| `static` (global) | Data/BSS | `0` | File scope | Entire program |\n| `extern` | Data/BSS | `0` | Global (multi-file) | Entire program |"
    },
    {
      id: "c-u3-s4-q8",
      level: "medium",
      marks: "2M",
      q: "What happens if CPU registers are full when you declare `register int i;`?",
      ans: "`register` is only a hint to the compiler. If no hardware register is available, the compiler **silently falls back to `auto`** (stack memory) without error."
    },
    {
      id: "c-u3-s4-q9",
      level: "hard",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nint fun(void) {\n    static int n = 5;\n    return n--;\n}\nint main(void) {\n    for (fun(); fun(); fun())\n        printf(\"%d \", fun());\n    return 0;\n}\n```",
      ans: "Trace `fun()` (returns current `n`, then decrements):\n1. Init `fun()`: returns `5`, `n` becomes `4`.\n2. Cond `fun()`: returns `4` (True), `n` becomes `3`.\n3. Body `printf`: calls `fun()` $\\to$ prints `3`, `n` becomes `2`.\n4. Update `fun()`: returns `2`, `n` becomes `1`.\n5. Cond `fun()`: returns `1` (True), `n` becomes `0`.\n6. Body `printf`: calls `fun()` $\\to$ prints `0`, `n` becomes `-1`.\n7. Update `fun()`: returns `-1`, `n` becomes `-2`.\n8. Cond `fun()`: returns `-2` (non-zero = True!)...\nWait—that would be infinite! Let's check: `-2` is non-zero, so it never stops! **Conclusion:** The loop runs infinitely printing `3 0 -3 -6 ...` (until signed overflow) because `n` skips `0` on the condition check!"
    },
    {
      id: "c-u3-s4-q10",
      level: "hard",
      marks: "4M",
      q: "Explain how `static` functions enforce **Information Hiding** in modular multi-file C projects.",
      ans: "Declaring a helper function as `static void helper(void)` restricts its linkage to **internal (file) scope**. Other `.c` files cannot call `helper()` directly even with an `extern` prototype, preventing name collisions and hiding internal implementation details."
    }
  ],

  "c-u3-s5": [
    {
      id: "c-u3-s5-q1",
      level: "easy",
      marks: "1M",
      q: "What are the two mandatory ingredients of every valid recursive function?",
      ans: "1. **Base Case (Stopping Condition):** Stops recursion for the smallest input.\n2. **Recursive Case:** Calls itself with a strictly smaller argument moving toward the base case."
    },
    {
      id: "c-u3-s5-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between **Actual Parameters (Arguments)** and **Formal Parameters**.",
      ans: "- **Actual Parameters:** The real values/variables passed at the function call site (e.g., `add(x, y)`).\n- **Formal Parameters:** The receiving variables declared in the function header (e.g., `int add(int a, int b)`)."
    },
    {
      id: "c-u3-s5-q3",
      level: "easy",
      marks: "2M",
      q: "Why does `swap(x, y)` using **Call by Value** fail to swap `x` and `y` in `main()`?",
      ans: "Call by Value passes **copies** of `x` and `y` into separate stack memory boxes. Swapping the formal copies inside `swap()` leaves the original `x` and `y` in `main()` completely unchanged."
    },
    {
      id: "c-u3-s5-q4",
      level: "easy",
      marks: "2M",
      q: "What happens if a recursive function is missing its Base Case?",
      ans: "It recurses infinitely, pushing stack frames until the Call Stack is exhausted, causing a **Stack Overflow** runtime crash."
    },
    {
      id: "c-u3-s5-q5",
      level: "medium",
      marks: "4M",
      q: "Write a C program implementing `swap(int *a, int *b)` using **Call by Reference (Pointers)** and trace `x = 10, y = 25`.",
      ans: "```c\n#include <stdio.h>\nvoid swap(int *a, int *b) {\n    int temp = *a; *a = *b; *b = temp;\n}\nint main(void) {\n    int x = 10, y = 25;\n    swap(&x, &y);\n    printf(\"%d %d\\n\", x, y);\n    return 0;\n}\n```\n`a` holds `&x`, `b` holds `&y`. Dereferencing `*a` and `*b` directly modifies `x` and `y` in `main()`.\n**Verified Output:** `25 10`."
    },
    {
      id: "c-u3-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Trace the Call Stack **Winding** and **Unwinding** phases for recursive `fact(4)`.",
      ans: "- **Winding (Push):** `fact(4) -> 4*fact(3)` $\\to$ `fact(3) -> 3*fact(2)` $\\to$ `fact(2) -> 2*fact(1)` $\\to$ `fact(1)` hits Base Case `1`.\n- **Unwinding (Pop):** `fact(2) = 2*1 = 2` $\\to$ `fact(3) = 3*2 = 6` $\\to$ `fact(4) = 4*6 = 24`."
    },
    {
      id: "c-u3-s5-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **Iteration (Loops)** vs **Recursion** across Termination, Auxiliary Space, Speed, and Failure Mode.",
      ans: "| Parameter | Iteration | Recursion |\n|---|---|---|\n| **Termination** | Loop condition False | Base case reached |\n| **Space** | $O(1)$ | $O(n)$ stack frames |\n| **Speed** | Faster (no call overhead) | Slower (push/pop overhead) |\n| **Failure Mode** | Infinite loop (hangs) | Stack Overflow (crashes) |"
    },
    {
      id: "c-u3-s5-q8",
      level: "medium",
      marks: "2M",
      q: "When an array `arr` is passed to `void modify(int a[], int n)`, is it Call by Value or Call by Reference?",
      ans: "C automatically decays `arr` to its **base address (`&arr[0]`)**, so `modify` accesses and modifies the **original array elements in place** (behaves like Call by Reference)."
    },
    {
      id: "c-u3-s5-q9",
      level: "hard",
      marks: "4M",
      q: "Differentiate between **Direct**, **Indirect**, and **Tail Recursion** with brief examples.",
      ans: "- **Direct:** `A()` calls `A()` directly (e.g., `fact(n)`).\n- **Indirect:** `A()` calls `B()`, and `B()` calls `A()`.\n- **Tail Recursion:** The recursive call is the **very last operation** in the function with no pending computation after it returns (e.g., `return gcd(b, a % b);`)."
    },
    {
      id: "c-u3-s5-q10",
      level: "hard",
      marks: "6M",
      q: "Write a recursive C function `int fib(int n)` and trace the total number of function calls made for `fib(4)`.",
      ans: "```c\n#include <stdio.h>\nint fib(int n) {\n    if (n <= 1) return n;\n    return fib(n - 1) + fib(n - 2);\n}\nint main(void) {\n    printf(\"fib(4) = %d\\n\", fib(4));\n    return 0;\n}\n```\n**Call Tree for `fib(4)`:**\n`fib(4)` calls `fib(3)` and `fib(2)`.\n`fib(3)` calls `fib(2)` and `fib(1)`; each `fib(2)` calls `fib(1)` and `fib(0)`.\nTotal calls: `1 + 2 + 4 + 2 = 9` calls.\n**Verified Output:** `fib(4) = 3`."
    }
  ],

  "c-u3-s6": [
    {
      id: "c-u3-s6-q1",
      level: "easy",
      marks: "2M",
      q: "Explain the **Parentheses Trap** in function-like macros using `#define SQ(x) x * x` for `SQ(1 + 2)`.",
      ans: "The preprocessor performs pure text substitution: `SQ(1 + 2)` expands to `1 + 2 * 1 + 2 = 1 + 2 + 2 = 5` instead of `9`! **Fix:** `#define SQ(x) ((x) * (x))`."
    },
    {
      id: "c-u3-s6-q2",
      level: "easy",
      marks: "2M",
      q: "Why should you never pass `i++` to `#define SQ(x) ((x) * (x))`?",
      ans: "`SQ(i++)` expands to `((i++) * (i++))`, evaluating and incrementing `i` **twice** (and triggering Undefined Behavior)."
    },
    {
      id: "c-u3-s6-q3",
      level: "easy",
      marks: "2M",
      q: "Define **High Cohesion** and **Low Coupling** in modular C programming.",
      ans: "- **High Cohesion (Desired):** A single function/module performs one focused, well-defined task.\n- **Low Coupling (Desired):** Modules have minimal interdependence—communicating via explicit parameters and return values rather than shared globals."
    },
    {
      id: "c-u3-s6-q4",
      level: "easy",
      marks: "2M",
      q: "Name 4 predefined standard C macros used for debugging/logging.",
      ans: "`__FILE__` (current filename), `__LINE__` (current line number), `__DATE__` (compilation date), and `__TIME__` (compilation time)."
    },
    {
      id: "c-u3-s6-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Macro (`#define`)** vs **Function** across Processing Stage, Speed, Code Size, Type Checking, and Recursion.",
      ans: "| Feature | Macro (`#define`) | Function |\n|---|---|---|\n| **Stage** | Preprocessor | Compiler & Call Stack |\n| **Speed** | Faster (inline, zero call overhead) | Slightly slower (stack push/pop) |\n| **Code Size** | Larger (duplicated at every call) | Smaller (stored once) |\n| **Type Check** | None | Strict compiler checking |\n| **Recursion** | Not allowed | Supported |"
    },
    {
      id: "c-u3-s6-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **Top-Down Design** vs **Bottom-Up Design** in procedure-based C programming.",
      ans: "- **Top-Down Design:** Starts from the high-level `main()` coordinator and decomposes into smaller sub-functions (Stepwise Refinement).\n- **Bottom-Up Design:** Builds and unit-tests small reusable utility functions first (e.g., `sort()`, `validate()`), then combines them into higher-level modules."
    },
    {
      id: "c-u3-s6-q7",
      level: "medium",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\n#define MAX(a, b) ((a) > (b) ? (a) : (b))\nint main(void) {\n    printf(\"%d\\n\", MAX(10 + 5, 2 * 6));\n    return 0;\n}\n```",
      ans: "Expands to `((10 + 5) > (2 * 6) ? (10 + 5) : (2 * 6))`, which evaluates `15 > 12 ? 15 : 12` $\\implies$ **`15`**."
    },
    {
      id: "c-u3-s6-q8",
      level: "medium",
      marks: "2M",
      q: "Describe the 3-file modular structure (`math_utils.h`, `math_utils.c`, `main.c`) in a large C project.",
      ans: "- `math_utils.h`: Public interface (function prototypes, macros, `extern` declarations).\n- `math_utils.c`: Function definitions and `static` private helpers.\n- `main.c`: Includes `\"math_utils.h\"` and orchestrates execution."
    },
    {
      id: "c-u3-s6-q9",
      level: "hard",
      marks: "4M",
      q: "Write a recursive C function `int gcd(int a, int b)` using Euclid's algorithm and trace `gcd(48, 18)`.",
      ans: "```c\n#include <stdio.h>\nint gcd(int a, int b) {\n    if (b == 0) return a;\n    return gcd(b, a % b);\n}\nint main(void) {\n    printf(\"GCD = %d\\n\", gcd(48, 18));\n    return 0;\n}\n```\n**Trace:** `gcd(48, 18)` $\\to$ `gcd(18, 12)` $\\to$ `gcd(12, 6)` $\\to$ `gcd(6, 0)` $\\to$ returns `6`.\n**Verified Output:** `GCD = 6`."
    },
    {
      id: "c-u3-s6-q10",
      level: "hard",
      marks: "6M",
      q: "Compare **Monolithic Programming** vs **Modular Procedure-Based Programming** across Code Structure, Reusability, Debugging, and Team Collaboration.",
      ans: "| Dimension | Monolithic | Modular (Procedure-Based) |\n|---|---|---|\n| **Structure** | Single huge `main()` | Decomposed into focused functions/files |\n| **Reusability** | Poor (code duplication) | High (call functions anywhere) |\n| **Debugging** | Hard to isolate bugs | Fast unit testing of isolated modules |\n| **Collaboration** | 1 programmer at a time | Multiple engineers work in parallel |"
    }
  ],

  "c-u4-s1": [
    {
      id: "c-u4-s1-q1",
      level: "easy",
      marks: "1M",
      q: "What are the roles of the `&` (Address-of) and `*` (Dereference) operators in C pointers?",
      ans: "- `&x` returns the **base memory address** of variable `x`.\n- `*p` accesses or modifies the **value stored at the memory address** held by pointer `p`."
    },
    {
      id: "c-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "How many bytes does a pointer variable (`int *`, `char *`, `double *`) occupy on a 32-bit vs 64-bit system?",
      ans: "Every standard pointer occupies the **exact same size** regardless of its base type: **4 bytes** on a 32-bit system and **8 bytes** on a 64-bit system (2 bytes on 16-bit)."
    },
    {
      id: "c-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Which arithmetic operations are **legal** on C pointers, and which are **illegal**?",
      ans: "- **Legal:** `ptr + n`, `ptr - n`, `ptr++`, `ptr--`, and `ptr2 - ptr1` (when both point into the same array).\n- **Illegal:** Adding two pointers (`p1 + p2`), multiplying (`p1 * p2`), or dividing pointers (`p1 / p2`)."
    },
    {
      id: "c-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "State the pointer arithmetic scaling formula for `ptr + n` and `ptr2 - ptr1`.",
      ans: "- $\\text{New Address}(\\text{ptr} \\pm n) = \\text{Base Address} \\pm (n \\times \\text{sizeof}(\\text{base\\_type}))$\n- $\\text{ptr2} - \\text{ptr1} = \\frac{\\text{Address}(\\text{ptr2}) - \\text{Address}(\\text{ptr1})}{\\text{sizeof}(\\text{base\\_type})}$"
    },
    {
      id: "c-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "On a 32-bit system (`sizeof(int)=4`, `sizeof(double)=8`, `sizeof(char)=1`), if `int *pi`, `double *pd`, and `char *pc` all hold address `1000`, compute `pi + 3`, `pd + 2`, and `pc - 4`.",
      ans: "1. `pi + 3` = $1000 + (3 \\times 4) = \\mathbf{1012}$\n2. `pd + 2` = $1000 + (2 \\times 8) = \\mathbf{1016}$\n3. `pc - 4` = $1000 - (4 \\times 1) = \\mathbf{996}$"
    },
    {
      id: "c-u4-s1-q6",
      level: "medium",
      marks: "2M",
      q: "Given `int a[5] = {10, 20, 30, 40, 50};` and `int *p = a;`, write 5 equivalent ways to access `a[2]`.",
      ans: "`a[2]`, `*(a + 2)`, `*(p + 2)`, `p[2]`, and `2[a]` — all evaluate to **`30`**."
    },
    {
      id: "c-u4-s1-q7",
      level: "medium",
      marks: "2M",
      q: "Why is `a++` a compile-time error for `int a[5];`, whereas `p++` is valid for `int *p = a;`?",
      ans: "An array name `a` is a **non-modifiable constant pointer** fixed to `&a[0]`, so `a++` is illegal. A pointer variable `p` is a modifiable l-value stored in its own memory slot, so `p++` advances `p` to `&a[1]`."
    },
    {
      id: "c-u4-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Predict the exact output of:\n```c\n#include <stdio.h>\nint main(void) {\n    int a[] = {10, 20, 30, 40};\n    int *p = &a[1];\n    int *q = &a[3];\n    printf(\"%td %d\\n\", q - p, *(p + 1));\n    return 0;\n}\n```",
      ans: "`q - p` computes the number of `int` elements between `a[3]` and `a[1]`: `3 - 1 = 2`.\n`*(p + 1)` dereferences `a[2]` = `30`.\n**Verified Output:** `2 30`."
    },
    {
      id: "c-u4-s1-q9",
      level: "hard",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nint main(void) {\n    int x = 25;\n    int *p = &x;\n    int **pp = &p;\n    **pp = 50;\n    printf(\"%d %d\\n\", x, *p);\n    return 0;\n}\n```",
      ans: "`pp` is a pointer-to-pointer (`int **`) storing `&p`. `*pp` accesses `p` (`&x`), and `**pp` accesses `x`. Assigning `**pp = 50;` changes `x` to `50`.\n**Verified Output:** `50 50`."
    },
    {
      id: "c-u4-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Write a C function `int *findMax(int *arr, int n)` that safely returns a pointer to the maximum element of the caller's array, and explain why returning `&localVar` is dangerous.",
      ans: "```c\n#include <stdio.h>\nint *findMax(int *arr, int n) {\n    int *maxPtr = &arr[0];\n    for (int i = 1; i < n; i++) {\n        if (arr[i] > *maxPtr) maxPtr = &arr[i];\n    }\n    return maxPtr;\n}\nint main(void) {\n    int a[4] = {12, 45, 9, 31};\n    int *p = findMax(a, 4);\n    printf(\"Max = %d\\n\", *p);\n    return 0;\n}\n```\n**Verified Output:** `Max = 45`.\n**Safety Note:** Returning `&localVar` returns a **Dangling Pointer** because the local variable's stack frame is destroyed when the function returns. Returning a pointer into the caller's array (or `static` / `malloc` memory) is safe."
    }
  ],

  "c-u4-s2": [
    {
      id: "c-u4-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What is a **Null Pointer** in C, and what happens if you dereference it?",
      ans: "A Null Pointer is explicitly assigned `NULL` (`(void *)0`), indicating it points to no valid memory address. Dereferencing it triggers a **Segmentation Fault** (runtime crash)."
    },
    {
      id: "c-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between a **Wild Pointer** and a **Dangling Pointer** with one code snippet each.",
      ans: "- **Wild Pointer:** An uninitialized local pointer (`int *p;`) holding a random garbage address. Fix: `int *p = NULL;`.\n- **Dangling Pointer:** Points to memory that has been freed (`free(p);`) or went out of scope. Fix: `free(p); p = NULL;`."
    },
    {
      id: "c-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Why can a **Void Pointer (`void *vp`)** not be dereferenced directly, and how do you dereference it?",
      ans: "`void *` has no associated base data type, so the compiler does not know how many bytes to read. You must **typecast** it first: `*(int *)vp` or `*(float *)vp`."
    },
    {
      id: "c-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "State the memory size and addressable range of **Near**, **Far**, and **Huge** pointers in the 16-bit 8086 DOS model.",
      ans: "- **Near Pointer:** **2 bytes** (16-bit offset only); accesses **64 KB** segment.\n- **Far Pointer:** **4 bytes** (16-bit Segment : 16-bit Offset); accesses **1 MB** RAM (not normalized).\n- **Huge Pointer:** **4 bytes** (16-bit Segment : 16-bit Offset); accesses **1 MB** RAM (automatically normalized)."
    },
    {
      id: "c-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Using the 8086 physical address formula $\\text{Physical} = (\\text{Segment} \\times 16) + \\text{Offset}$, prove that Far pointers `0x1234:0x0025` and `0x1236:0x0005` point to the same byte, yet `A == B` evaluates to False.",
      ans: "- **Pointer A:** `(0x1234 * 0x10) + 0x0025 = 0x12340 + 0x0025 = 0x12365`.\n- **Pointer B:** `(0x1236 * 0x10) + 0x0005 = 0x12360 + 0x0005 = 0x12365`.\nBoth map to physical byte `0x12365`. However, **Far** pointers are not normalized, so `==` compares the raw 32-bit `Segment:Offset` values (`0x12340025 != 0x12360005`), returning **False**! **Huge** pointers normalize both to `0x1236:0x0005`, so `A == B` is **True**."
    },
    {
      id: "c-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Explain the difference between `int (*p)[3];` (**Pointer to Array**) and `int *p[3];` (**Array of Pointers**).",
      ans: "- **`int (*p)[3];` (Pointer to Array):** `p` is **1 pointer** pointing to an entire 1D array of 3 ints. `p + 1` jumps by `3 * sizeof(int)` (12 bytes). `sizeof(p)` is `4` or `8` bytes.\n- **`int *p[3];` (Array of Pointers):** `p` is an **array of 3 `int*` pointers**. `p + 1` jumps by `sizeof(int *)`. `sizeof(p)` is `3 * sizeof(int *)`."
    },
    {
      id: "c-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Write a C program demonstrating a **Function Pointer** `int (*fp)(int, int)` pointing to `add(int, int)` and invoke it.",
      ans: "```c\n#include <stdio.h>\nint add(int a, int b) { return a + b; }\nint main(void) {\n    int (*fp)(int, int) = add;\n    printf(\"Sum = %d\\n\", fp(10, 20));\n    return 0;\n}\n```\n**Verified Output:** `Sum = 30`."
    },
    {
      id: "c-u4-s2-q8",
      level: "medium",
      marks: "2M",
      q: "Distinguish between `int *fp(int, int);` and `int (*fp)(int, int);`.",
      ans: "- `int *fp(int, int);` is a **function** `fp` taking two `int`s and **returning an `int *` pointer**.\n- `int (*fp)(int, int);` is a **function pointer** `fp` that can store the address of a function taking two `int`s and returning `int`."
    },
    {
      id: "c-u4-s2-q9",
      level: "hard",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nint main(void) {\n    int x = 42;\n    float y = 3.5f;\n    void *vp = &x;\n    printf(\"%d \", *(int *)vp);\n    vp = &y;\n    printf(\"%.1f\\n\", *(float *)vp);\n    return 0;\n}\n```",
      ans: "`vp` is a generic `void *` pointer. First it holds `&x` and is cast to `(int *)` to print `42`. Then it is reassigned `&y` and cast to `(float *)` to print `3.5`.\n**Verified Output:** `42 3.5`."
    },
    {
      id: "c-u4-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Use a Pointer to an Array `int (*p)[3]` to traverse and print a $2 \\times 3$ matrix `{{1,2,3},{4,5,6}}` using pointer notation `*(*(p + i) + j)`.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    int m[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    int (*p)[3] = m;\n    for (int i = 0; i < 2; i++) {\n        for (int j = 0; j < 3; j++)\n            printf(\"%d \", *(*(p + i) + j));\n        printf(\"\\n\");\n    }\n    return 0;\n}\n```\n`p + i` advances by 1 entire row (12 bytes); `*(p + i)` decays to `int *` for row `i`; `+ j` moves to column `j`.\n**Verified Output:**\n`1 2 3 `\n`4 5 6 `"
    }
  ],

  "c-u4-s3": [
    {
      id: "c-u4-s3-q1",
      level: "easy",
      marks: "1M",
      q: "How many bytes of memory are allocated when you only define a `struct Student { int id; float gpa; };` template (without declaring a variable)?",
      ans: "**Zero (0) bytes.** Defining a `struct` creates only a blueprint/type; memory is allocated only when a `struct` variable is declared."
    },
    {
      id: "c-u4-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Differentiate between the dot operator `.` and the arrow operator `->` in C structures.",
      ans: "- **`.` (Dot):** Used with a normal structure variable (`s1.roll`).\n- **`->` (Arrow):** Used with a pointer to a structure (`ptr->roll`, equivalent to `(*ptr).roll`)."
    },
    {
      id: "c-u4-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Why does `*ptr.roll` cause a compile error when `ptr` is a `struct Student *`?",
      ans: "Because `.` has **higher precedence** than `*`, `*ptr.roll` is parsed as `*(ptr.roll)`, which fails because `ptr` is a pointer, not a struct. Always write **`ptr->roll`** or **`(*ptr).roll`**."
    },
    {
      id: "c-u4-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Why can you NOT compare two structure variables using `if (s1 == s2)` in C?",
      ans: "C does not support `==` on `struct` variables (due to potential alignment padding bytes holding garbage). You must compare structures **field-by-field** (e.g., `s1.id == s2.id && ...`)."
    },
    {
      id: "c-u4-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Calculate `sizeof(struct S)` vs `sizeof(union U)` for:\n```c\nstruct S { int id; char grade; float gpa; };\nunion U { int id; char grade; double sal; };\n```",
      ans: "- **`struct S`:** `id` (4 B) + `grade` (1 B) + **3 B padding** (for 4-byte float alignment) + `gpa` (4 B) = **`12` bytes**.\n- **`union U`:** All members share the same starting address; size equals the **largest member** (`double sal`) = **`8` bytes**."
    },
    {
      id: "c-u4-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **Structure (`struct`)** vs **Union (`union`)** across Memory Size, Storage Model, Member Access, and Side Effects.",
      ans: "| Criterion | `struct` | `union` |\n|---|---|---|\n| **Size** | $\\ge \\sum \\text{sizeof(members)}$ (with padding) | $\\max(\\text{sizeof(members)})$ |\n| **Storage** | Separate memory per member | Shared base address |\n| **Access** | All members valid simultaneously | Only most recently written member valid |\n| **Side Effect** | Independent members | Writing one overwrites others |"
    },
    {
      id: "c-u4-s3-q7",
      level: "medium",
      marks: "2M",
      q: "List the 3 ways to pass a structure to a C function and state which is fastest for large structures.",
      ans: "1. Pass individual members (`print(s.id)`).\n2. Pass whole structure by value (`display(s)` — copies all bytes).\n3. **Pass structure by pointer/address** (`update(&s)` — passes only 4/8 bytes, **fastest** and allows in-place modification)."
    },
    {
      id: "c-u4-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nunion Packet { char tag; int code; double val; };\nint main(void) {\n    union Packet pkt;\n    pkt.code = 404;\n    printf(\"%zu %d\\n\", sizeof(pkt), pkt.code);\n    return 0;\n}\n```",
      ans: "Largest member is `double val` (8 bytes), so `sizeof(pkt)` is `8`. `pkt.code` was most recently assigned `404`.\n**Verified Output:** `8 404`."
    },
    {
      id: "c-u4-s3-q9",
      level: "hard",
      marks: "4M",
      q: "Why does `struct A { char a; int b; char c; };` take **12 bytes** while `struct B { int b; char a; char c; };` takes **8 bytes** on a 32/64-bit system?",
      ans: "- **`struct A`:** `a` (1 B) + 3 B pad + `b` (4 B) + `c` (1 B) + 3 B trailing pad (to align struct size to multiple of 4) = **`12` bytes**.\n- **`struct B`:** `b` (4 B) + `a` (1 B) + `c` (1 B) + 2 B trailing pad = **`8` bytes**.\nOrdering members from largest to smallest alignment minimizes padding."
    },
    {
      id: "c-u4-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Write a C program with a **Nested Structure** (`struct Date` inside `struct Student`), an **Array of 2 Structures**, and a function `void graceMarks(struct Student *p, float bonus)` that updates `s[0].marks` via `->`.",
      ans: "```c\n#include <stdio.h>\nstruct Date { int d, m, y; };\nstruct Student { int roll; float marks; struct Date dob; };\nvoid graceMarks(struct Student *p, float bonus) {\n    p->marks += bonus;\n}\nint main(void) {\n    struct Student s[2] = {\n        {101, 78.5f, {12, 5, 2006}},\n        {102, 84.0f, {20, 8, 2005}}\n    };\n    graceMarks(&s[0], 5.0f);\n    printf(\"%d %.1f %d/%d/%d\\n\", s[0].roll, s[0].marks, s[0].dob.d, s[0].dob.m, s[0].dob.y);\n    return 0;\n}\n```\n**Verified Output:** `101 83.5 12/5/2006`."
    }
  ],

  "c-u4-s4": [
    {
      id: "c-u4-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Which header file declares `malloc()`, `calloc()`, `realloc()`, and `free()`, and which memory segment do they allocate from?",
      ans: "They are declared in **`<stdlib.h>`** and allocate memory dynamically from the **Heap** segment."
    },
    {
      id: "c-u4-s4-q2",
      level: "easy",
      marks: "2M",
      q: "What is the key difference between `malloc()` and `calloc()` regarding arguments and initial memory values?",
      ans: "- **`malloc(total_bytes)`:** Takes **1 argument** (total bytes); leaves allocated memory **uninitialized (garbage)**; slightly faster.\n- **`calloc(n, elem_size)`:** Takes **2 arguments** (count and element size); **zero-initializes** all bits to `0`."
    },
    {
      id: "c-u4-s4-q3",
      level: "easy",
      marks: "2M",
      q: "What is a **Memory Leak** in C, and how do you prevent it?",
      ans: "A Memory Leak occurs when dynamically allocated Heap memory (`malloc`/`calloc`) is never released with `free()` (or its pointer is overwritten/lost), leaving it unusable until the program terminates. **Prevention:** Always call `free(ptr); ptr = NULL;` when done."
    },
    {
      id: "c-u4-s4-q4",
      level: "easy",
      marks: "2M",
      q: "Why should you always check `if (ptr == NULL)` immediately after calling `malloc()` or `calloc()`?",
      ans: "If the Heap is out of memory, `malloc()`/`calloc()` returns `NULL`. Dereferencing `NULL` causes a **Segmentation Fault** crash, so checking `ptr == NULL` allows graceful error handling."
    },
    {
      id: "c-u4-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Static Memory Allocation** vs **Dynamic Memory Allocation (DMA)** across Allocation Time, Segment, Resizability, and Cleanup.",
      ans: "| Feature | Static Allocation | Dynamic Allocation (DMA) |\n|---|---|---|\n| **Time** | Compile time | Run time |\n| **Segment** | Stack / Data | Heap |\n| **Resizable?** | No (fixed) | Yes (`realloc()`) |\n| **Cleanup** | Automatic at scope exit | Manual (`free()`) |"
    },
    {
      id: "c-u4-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Why is `p = realloc(p, new_size);` considered unsafe, and what is the safe pattern?",
      ans: "If `realloc()` fails to allocate `new_size`, it returns `NULL` **while leaving the original block intact**. Assigning directly to `p` overwrites the only pointer to the old block, causing a **Memory Leak**.\n**Safe Pattern:**\n```c\nint *tmp = (int *)realloc(p, new_size);\nif (tmp != NULL) p = tmp;\n```"
    },
    {
      id: "c-u4-s4-q7",
      level: "medium",
      marks: "2M",
      q: "How does `realloc(old_ptr, new_bytes)` handle expanding a block when adjacent Heap memory is NOT free?",
      ans: "It allocates a **new** block of `new_bytes` elsewhere on the Heap, copies existing data (`min(old, new)` bytes) into it, **frees the old block**, and returns the new base address (newly added bytes hold garbage)."
    },
    {
      id: "c-u4-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Write a C program using `calloc()` for 4 `int`s, assign `p[0]=10, p[1]=20`, and print all 4 elements to verify zero-initialization.",
      ans: "```c\n#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *p = (int *)calloc(4, sizeof(int));\n    if (p == NULL) return 1;\n    p[0] = 10; p[1] = 20;\n    for (int i = 0; i < 4; i++) printf(\"%d \", p[i]);\n    free(p); p = NULL;\n    return 0;\n}\n```\n**Verified Output:** `10 20 0 0 `"
    },
    {
      id: "c-u4-s4-q9",
      level: "hard",
      marks: "4M",
      q: "What are the special behaviors of `realloc(NULL, size)` and `realloc(ptr, 0)`?",
      ans: "- `realloc(NULL, size)` behaves identically to **`malloc(size)`**.\n- `realloc(ptr, 0)` (in C89/C99) frees `ptr` like `free(ptr)` and may return `NULL` (implementation-defined in C17/C23—so always use `free(ptr)` explicitly to deallocate)."
    },
    {
      id: "c-u4-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Write a complete C program that allocates 3 `int`s with `calloc()`, stores `{10, 20, 30}`, safely resizes to 5 `int`s with `realloc()`, stores `40, 50`, prints all 5, and frees memory cleanly.",
      ans: "```c\n#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int *arr = (int *)calloc(3, sizeof(int));\n    if (!arr) return 1;\n    arr[0] = 10; arr[1] = 20; arr[2] = 30;\n    int *tmp = (int *)realloc(arr, 5 * sizeof(int));\n    if (!tmp) { free(arr); return 1; }\n    arr = tmp;\n    arr[3] = 40; arr[4] = 50;\n    for (int i = 0; i < 5; i++) printf(\"%d \", arr[i]);\n    free(arr); arr = NULL;\n    return 0;\n}\n```\n**Verified Output:** `10 20 30 40 50 `"
    }
  ],

  "c-u4-s5": [
    {
      id: "c-u4-s5-q1",
      level: "easy",
      marks: "1M",
      q: "What is `FILE *fp` in `<stdio.h>`, and what does `fopen()` return if opening a file fails?",
      ans: "`FILE` is a structure in `<stdio.h>` holding the OS file descriptor, RAM buffer, cursor position, and EOF/error flags. `fopen()` returns **`NULL`** on failure."
    },
    {
      id: "c-u4-s5-q2",
      level: "easy",
      marks: "2M",
      q: "Compare `\"w\"` and `\"a\"` file opening modes in `fopen()`.",
      ans: "- **`\"w\"` (Write):** If the file exists, **erases (truncates)** all existing content to 0 bytes; if it doesn't exist, creates a new file.\n- **`\"a\"` (Append):** Preserves existing content and writes new data at the **end of the file (EOF)**; creates a new file if it doesn't exist."
    },
    {
      id: "c-u4-s5-q3",
      level: "easy",
      marks: "2M",
      q: "Why is calling `fclose(fp)` mandatory after writing to a file?",
      ans: "`fclose(fp)` **flushes** any remaining buffered data from RAM to disk and releases the OS file handle. Omitting `fclose()` can cause truncated or lost data."
    },
    {
      id: "c-u4-s5-q4",
      level: "easy",
      marks: "2M",
      q: "What is the value of `EOF` in `<stdio.h>`, and what does `fscanf()` return when it reaches the end of a file?",
      ans: "`EOF` is defined as **`-1`**. `fscanf()` returns the number of items successfully matched, or **`EOF` (`-1`)** when the end of the file is reached."
    },
    {
      id: "c-u4-s5-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Text Files** vs **Binary Files** across Data Representation, Human Readability, Storage Efficiency, Speed, and Modes.",
      ans: "| Criterion | Text File | Binary File |\n|---|---|---|\n| **Data** | ASCII characters (`\\n` separated) | Raw binary bits (0s and 1s) |\n| **Readable?** | Yes (plain text editor) | No |\n| **Size** | Larger for numbers (`1234567` = 7 B) | Compact (`1234567` = 4 B `int`) |\n| **Speed** | Slower (ASCII $\\leftrightarrow$ binary conversion) | Faster (direct RAM block copy) |\n| **Modes** | `\"r\"`, `\"w\"`, `\"a\"`, `\"r+\"`, `\"w+\"`, `\"a+\"` | `\"rb\"`, `\"wb\"`, `\"ab\"`, `\"rb+\"`, `\"wb+\"`, `\"ab+\"` |"
    },
    {
      id: "c-u4-s5-q6",
      level: "medium",
      marks: "4M",
      q: "Distinguish between `\"r\"`, `\"r+\"`, `\"w+\"`, and `\"a+\"` modes in `fopen()`.",
      ans: "- `\"r\"`: Read-only; returns `NULL` if file doesn't exist.\n- `\"r+\"`: Read & Write (update); preserves content; returns `NULL` if missing.\n- `\"w+\"`: Read & Write; **truncates** existing file to 0 bytes or creates new.\n- `\"a+\"`: Read (from start) & Append (at EOF); creates new if missing."
    },
    {
      id: "c-u4-s5-q7",
      level: "medium",
      marks: "2M",
      q: "What bug occurs in `fscanf(fp, \"%d\", roll);`?",
      ans: "Just like `scanf()`, `fscanf()` requires the **memory address** (`&roll`) for scalar variables (`int`, `float`, `char`). Passing `roll` instead of `&roll` causes undefined behavior / crash."
    },
    {
      id: "c-u4-s5-q8",
      level: "medium",
      marks: "4M",
      q: "Explain the 4-step C file-handling lifecycle with proper `NULL` error checking.",
      ans: "1. **Declare:** `FILE *fp;`\n2. **Open & Check:** `fp = fopen(\"data.txt\", \"r\"); if (fp == NULL) { printf(\"Error\"); return 1; }`\n3. **Process:** Read/Write via `fscanf()` / `fprintf()` in a loop until `EOF`.\n4. **Close:** `fclose(fp);` to flush buffers and release OS handle."
    },
    {
      id: "c-u4-s5-q9",
      level: "hard",
      marks: "4M",
      q: "Why is `while (fscanf(fp, \"%d %f\", &roll, &marks) == 2)` safer than `while (!feof(fp))`?",
      ans: "`feof(fp)` only becomes True **after** a read attempt fails past EOF. Using `while (!feof(fp))` causes the loop body to run one extra time on the last record! Checking `fscanf(...) == 2` stops cleanly as soon as reading fails or hits EOF."
    },
    {
      id: "c-u4-s5-q10",
      level: "hard",
      marks: "6M",
      q: "Write a complete C program that writes two student records (`101 88.50`, `102 92.00`) to `\"marks.txt\"` using `fprintf`, closes it, re-opens in `\"r\"` mode, and reads/prints them using `fscanf`.",
      ans: "```c\n#include <stdio.h>\nint main(void) {\n    FILE *fp = fopen(\"marks.txt\", \"w\");\n    if (fp == NULL) return 1;\n    fprintf(fp, \"%d %.2f\\n\", 101, 88.50);\n    fprintf(fp, \"%d %.2f\\n\", 102, 92.00);\n    fclose(fp);\n\n    fp = fopen(\"marks.txt\", \"r\");\n    if (fp == NULL) return 1;\n    int roll; float marks;\n    while (fscanf(fp, \"%d %f\", &roll, &marks) == 2) {\n        printf(\"Roll = %d, Marks = %.2f\\n\", roll, marks);\n    }\n    fclose(fp);\n    return 0;\n}\n```\n**Verified Output:**\n`Roll = 101, Marks = 88.50`\n`Roll = 102, Marks = 92.00`"
    }
  ],

  "c-u4-s6": [
    {
      id: "c-u4-s6-q1",
      level: "easy",
      marks: "2M",
      q: "Identify the error in: `void *vp = &x; printf(\"%d\", *vp);` and write the fix.",
      ans: "A `void *` pointer cannot be dereferenced directly. **Fix:** Typecast before dereferencing: `printf(\"%d\", *(int *)vp);`."
    },
    {
      id: "c-u4-s6-q2",
      level: "easy",
      marks: "2M",
      q: "What is the output of `sizeof(union Data)` if `union Data { int i; float f; char str[20]; };`?",
      ans: "A union's size equals the size of its largest member (`char str[20]` = `20` bytes, aligned to 4-byte boundary = `20`). **Verified Output:** `20` bytes."
    },
    {
      id: "c-u4-s6-q3",
      level: "easy",
      marks: "2M",
      q: "State the difference between `int (*p)[5];` and `int *p[5];` in one sentence each.",
      ans: "- `int (*p)[5];` is a **single pointer to an entire array** of 5 integers.\n- `int *p[5];` is an **array of 5 integer pointers**."
    },
    {
      id: "c-u4-s6-q4",
      level: "easy",
      marks: "2M",
      q: "What is the purpose of setting `p = NULL;` right after `free(p);`?",
      ans: "`free(p)` releases the Heap block back to the OS, but `p` still holds the old address (a **Dangling Pointer**). Setting `p = NULL;` prevents accidental use-after-free bugs."
    },
    {
      id: "c-u4-s6-q5",
      level: "medium",
      marks: "4M",
      q: "Predict the output of:\n```c\n#include <stdio.h>\nint *badFunc(void) {\n    static int x = 99;\n    return &x;\n}\nint main(void) {\n    int *p = badFunc();\n    printf(\"%d\\n\", *p);\n    return 0;\n}\n```",
      ans: "Because `x` is declared **`static`**, it lives in the Data Segment for the entire program lifetime (not on the Stack). Thus `&x` remains valid after `badFunc()` returns.\n**Verified Output:** `99`."
    },
    {
      id: "c-u4-s6-q6",
      level: "medium",
      marks: "4M",
      q: "What happens if you assign `data.i = 100;` and then `data.f = 3.14f;` in a `union Data { int i; float f; };`, and then print `data.i`?",
      ans: "Because `i` and `f` share the exact same memory address, writing `data.f = 3.14f` **overwrites** the bits of `100` with the IEEE 754 bit pattern of `3.14f` (`1078523331` in decimal). Reading `data.i` now yields a corrupted integer value."
    },
    {
      id: "c-u4-s6-q7",
      level: "medium",
      marks: "4M",
      q: "Explain the 10-point DMA safety checklist for `malloc`, `calloc`, `realloc`, and `free`.",
      ans: "1. Include `<stdlib.h>`.\n2. Use `sizeof(type)` for portability.\n3. Always check `if (p == NULL)`.\n4. Remember `malloc()` has garbage, `calloc()` is zeroed.\n5. Never overwrite `p` directly with `realloc(p, ...)`—use a `tmp` pointer.\n6. Always call `free(p); p = NULL;` to prevent leaks and dangling pointers."
    },
    {
      id: "c-u4-s6-q8",
      level: "medium",
      marks: "2M",
      q: "On a 32-bit system (`sizeof(float) = 4`), if `float *pf = (float *)2000;`, what is `pf + 5`?",
      ans: "$$2000 + (5 \\times 4) = 2000 + 20 = \\mathbf{2020}$$"
    },
    {
      id: "c-u4-s6-q9",
      level: "hard",
      marks: "6M",
      q: "Write a C program using `malloc()` to dynamically store $N = 4$ integers `{5, 10, 15, 20}`, compute their sum using pointer arithmetic `*(p + i)`, print the sum, and free the memory.",
      ans: "```c\n#include <stdio.h>\n#include <stdlib.h>\nint main(void) {\n    int n = 4, sum = 0;\n    int *p = (int *)malloc(n * sizeof(int));\n    if (p == NULL) return 1;\n    for (int i = 0; i < n; i++) *(p + i) = (i + 1) * 5;\n    for (int i = 0; i < n; i++) sum += *(p + i);\n    printf(\"Sum = %d\\n\", sum);\n    free(p); p = NULL;\n    return 0;\n}\n```\n**Trace:** `5 + 10 + 15 + 20 = 50`.\n**Verified Output:** `Sum = 50`."
    },
    {
      id: "c-u4-s6-q10",
      level: "hard",
      marks: "6M",
      q: "Classify all 8 pointer types in C (`Null`, `Void`, `Wild`, `Dangling`, `Function`, `Near`, `Far`, `Huge`) with syntax and one key rule for each.",
      ans: "1. **Null (`int *p = NULL;`):** Points to address 0; never dereference.\n2. **Void (`void *vp = &x;`):** Generic address; must typecast before dereferencing (`*(int*)vp`).\n3. **Wild (`int *p;`):** Uninitialized garbage address; initialize to `NULL`.\n4. **Dangling (`free(p);`):** Points to freed/out-of-scope RAM; set `p = NULL;`.\n5. **Function (`int (*fp)(int, int);`):** Holds function code address for callbacks.\n6. **Near (16-bit):** 2 B offset only, 64 KB range.\n7. **Far (16-bit):** 4 B Segment:Offset, 1 MB range, not normalized.\n8. **Huge (16-bit):** 4 B Segment:Offset, 1 MB range, auto-normalized for safe `==`."
    }
  ]
};
