# Problem Solving Techniques (Algorithms, Flowcharts, Pseudocode & Debugging)
> 🟢 **BCA UNIT–I • SECTION 1** | **Syllabus:** Understanding the problem, Developing algorithms and flowcharts, Writing pseudocode, Structured solution planning, Testing and debugging strategies.

---

## 1. Understanding the Problem & Structured Solution Planning
- Before writing a single line of C code, every computational problem follows a disciplined **5-Stage Structured Planning Cycle**:
  1. **Problem Definition (Input–Process–Output / IPO Analysis):** Identify exact **Inputs** (given values), **Constraints** (valid ranges, edge cases), **Processing Steps**, and expected **Outputs**.
  2. **Algorithm Design:** Step-by-step finite English procedure to solve the problem.
  3. **Flowchart / Pseudocode Representation:** Visual or structured logic map to verify control paths before coding.
  4. **Coding & Desk-Checking (Dry Run):** Translating logic into C and tracing variable values by hand on sample inputs.
  5. **Testing & Debugging:** Verifying normal, boundary, and error inputs and fixing defects.

---

## 2. Algorithms & Pseudocode
- **Algorithm Definition:** A finite, step-by-step, unambiguous sequence of well-defined instructions that takes zero or more inputs and produces at least one output in finite time.
- **Five Mandatory Properties of an Algorithm:**
  1. **Input:** Accepts $0$ or more well-specified inputs.
  2. **Output:** Produces at least $1$ valid result.
  3. **Definiteness:** Every step must be clear and unambiguous.
  4. **Finiteness:** Must terminate after a finite number of steps (no infinite loops).
  5. **Effectiveness:** Every step must be basic enough to be executed on paper or in code.
- **Pseudocode:** An informal, language-independent English-like notation using structured keywords (`INPUT`, `OUTPUT`, `IF...THEN...ELSE`, `WHILE...DO`, `FOR...TO`) to outline program logic without worrying about C semicolons or syntax.

| Representation | Style | Best Used For | Key Advantage |
| :--- | :--- | :--- | :--- |
| **Algorithm** | Numbered English steps | Formal exam specification | Clear, ordered step-by-step logic |
| **Flowchart** | Standard ANSI (American National Standards Institute) / ISO (International Organization for Standardization) geometric boxes | Teaching, branching & loop visualization | Instant visual trace of control flow |
| **Pseudocode** | Structured programming-like text | Medium/large algorithms before coding | Directly translates 1-to-1 into C code |

---

## 3. Standard Flowchart Symbols (ISO/ANSI)

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 STANDARD FLOWCHART SYMBOLS &amp; CONTROL STRUCTURES</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 700 175" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="175" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="28" y="34" width="110" height="44" rx="22" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="83" y="60" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Start / Stop</text>
      <text x="83" y="102" text-anchor="middle" fill="#94a3b8" font-size="10">Oval (Terminal)</text>

      <polygon points="182,34 282,34 268,78 168,78" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="225" y="60" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Input / Output</text>
      <text x="225" y="102" text-anchor="middle" fill="#94a3b8" font-size="10">Parallelogram</text>

      <rect x="310" y="34" width="115" height="44" rx="4" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="367" y="60" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">sum = a + b</text>
      <text x="367" y="102" text-anchor="middle" fill="#94a3b8" font-size="10">Rectangle (Process)</text>

      <polygon points="505,22 560,56 505,90 450,56" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="505" y="60" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">a &gt; b ?</text>
      <text x="505" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">Diamond (Decision)</text>

      <line x1="590" y1="56" x2="660" y2="56" stroke="#ec4899" stroke-width="2.5"/>
      <polygon points="655,50 668,56 655,62" fill="#ec4899"/>
      <text x="625" y="102" text-anchor="middle" fill="#94a3b8" font-size="10">Flowline Arrow</text>

      <text x="350" y="148" text-anchor="middle" fill="#cbd5e1" font-size="10.5">Structured Planning: Sequence (Top-to-Bottom) • Selection (If–Else) • Iteration (Loops)</text>
    </svg>
  </div>
</div>

---

## 4. Testing & Debugging Strategies
- **Testing vs Debugging:**
  - **Testing** detects the presence of failures by executing the program with valid, boundary, and invalid test inputs.
  - **Debugging** locates and fixes the root cause (bug) of a discovered failure.
- **Common Program Errors (3 Tiers):**
  1. **Syntax Errors:** Violation of C grammar rules (missing `;`, undeclared variable) — caught at **compile time**.
  2. **Logical Errors:** Program compiles and runs cleanly, but gives the wrong output (e.g., using `+` instead of `*`, or `i <= n` off-by-one bug) — caught via **dry-run trace tables** and debugging.
  3. **Runtime Errors:** Crashes during execution (division by zero, array out-of-bounds, invalid pointer dereference).
- **Key Debugging Techniques:** Dry-run desk trace tables, strategic `printf()` watchpoints, binary-search commenting (isolating failing blocks), and boundary-value testing (e.g., input size $n=0$, negative numbers, max size).

---

### 📝 Graded Worked Examples (Unit I — Section 1)

<example level="easy" title="Easy: Algorithm &amp; Pseudocode to Find Largest of Three Numbers">
**Question:**
Write an algorithm and pseudocode to read three integers $A, B, C$ and print the largest number.

**Step-by-Step Solution:**
1. **Algorithm:**
   - Step 1: Start.
   - Step 2: Read integers $A, B, C$.
   - Step 3: If $A \ge B$ and $A \ge C$, set `max = A`.
   - Step 4: Else if $B \ge C$, set `max = B`.
   - Step 5: Else set `max = C`.
   - Step 6: Print `max` and Stop.
2. **Pseudocode:**
```text
BEGIN
    INPUT A, B, C
    IF A >= B AND A >= C THEN
        max <- A
    ELSE IF B >= C THEN
        max <- B
    ELSE
        max <- C
    ENDIF
    OUTPUT max
END
```

<div class="example-answer-box">
🎯 **Verified Result:** Tested on $(12, 29, 18)$ $\implies$ correctly outputs **`29`**.
</div>
</example>

<example level="medium" title="Medium: Dry-Run Trace Table for Factorial Debugging">
**Question:**
A student writes pseudocode to compute the factorial $N!$ ($N \times (N-1) \times \dots \times 1$) for positive integer $N = 4$:
`fact = 0; FOR i = 1 TO N DO fact = fact * i`. Identify the bug using a dry-run trace table and fix it.

**Step-by-Step Solution:**
1. **Buggy Trace:** Since `fact` starts at `0`, every multiplication `0 * 1`, `0 * 2`, `0 * 3`, `0 * 4` yields **`0`**.
2. **Fix:** Initialize multiplicative accumulator `fact = 1` before the loop.
3. **Corrected Trace for $N = 4$ (using loop counter $i$):**
   - $i=1$: `fact = 1 * 1 = 1`
   - $i=2$: `fact = 1 * 2 = 2`
   - $i=3$: `fact = 2 * 3 = 6`
   - $i=4$: `fact = 6 * 4 = 24`

<div class="example-answer-box">
🎯 **Verified Result:** Changing `fact = 0` to `fact = 1` fixes the logical bug and outputs **`24`**.
</div>
</example>

<example level="hard" title="Hard: Structured Solution Plan &amp; C Implementation for Prime Check">
**Question:**
Design a complete structured plan (IPO analysis, pseudocode, boundary tests) and C code to check whether an integer $N$ is prime in $O(\sqrt{N})$ steps (Big-O time complexity, meaning at most proportional to $\sqrt{N}$ operations).

**Step-by-Step Solution:**
1. **IPO Analysis:** Input integer $N$; Handle boundary $N \le 1$ (Not Prime); Test divisors $i = 2$ up to $\sqrt{N}$ ($i \times i \le N$).
2. **C Program:**
```c
#include <stdio.h>

int main() {
    int n = 29, isPrime = 1;
    if (n <= 1) isPrime = 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) {
            isPrime = 0;
            break;
        }
    }
    printf("%d is %s\n", n, isPrime ? "Prime" : "Not Prime");
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Boundary tests pass for $N=1$ (Not Prime), $N=2$ (Prime), $N=29$ (Prime), and $N=25$ (Not Prime).
</div>
</example>
