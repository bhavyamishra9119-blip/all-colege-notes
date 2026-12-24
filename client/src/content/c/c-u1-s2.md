> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 1.5 Flowcharts: Symbols, Worked Example & Trade-offs

- **Advantages vs. Limitations:** Flowcharts make small-to-medium logic easy to read and verify visually, but become tedious to draw and edit for large software systems.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 STANDARD ISO FLOWCHART SYMBOLS &amp; GEOMETRIC MEANING</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="220" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <g transform="translate(30, 25)">
        <rect x="0" y="0" width="120" height="50" rx="25" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
        <text x="60" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#1e40af" text-anchor="middle">START / STOP</text>
        <text x="60" y="40" font-family="Inter, sans-serif" font-size="9" fill="#1e3a8a" text-anchor="middle">Oval (Terminal)</text>
      </g>
      <g transform="translate(180, 25)">
        <polygon points="15,0 135,0 120,50 0,50" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="68" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#92400e" text-anchor="middle">INPUT / OUTPUT</text>
        <text x="68" y="40" font-family="Inter, sans-serif" font-size="9" fill="#78350f" text-anchor="middle">Read A / Print B</text>
      </g>
      <g transform="translate(340, 25)">
        <rect x="0" y="0" width="125" height="50" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
        <text x="62" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#166534" text-anchor="middle">PROCESS / CALC</text>
        <text x="62" y="40" font-family="Inter, sans-serif" font-size="9" fill="#14532d" text-anchor="middle">sum = a + b</text>
      </g>
      <g transform="translate(495, 15)">
        <polygon points="65,0 130,35 65,70 0,35" fill="#fee2e2" stroke="#dc2626" stroke-width="2"/>
        <text x="65" y="34" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#991b1b" text-anchor="middle">DECISION</text>
        <text x="65" y="48" font-family="Inter, sans-serif" font-size="9" fill="#991b1b" text-anchor="middle">is a &gt; b ?</text>
      </g>
      <g transform="translate(655, 25)">
        <circle cx="35" cy="25" r="22" fill="#f3e8ff" stroke="#7c3aed" stroke-width="2"/>
        <text x="35" y="28" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#6b21a8" text-anchor="middle">A</text>
        <text x="35" y="62" font-family="Inter, sans-serif" font-size="9" fill="#6b21a8" text-anchor="middle">Connector</text>
      </g>
      <rect x="30" y="105" width="700" height="95" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="50" y="130" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#0f172a">Stepwise Refinement &amp; Flowchart Standards (ISO 5807):</text>
      <text x="60" y="150" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">• Flow Direction: Top-to-bottom and left-to-right; intersecting flow lines should be avoided.</text>
      <text x="60" y="168" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">• Decision Diamonds: Must strictly possess ONE entry line and TWO or THREE designated exit branches (Yes/No, True/False).</text>
      <text x="60" y="186" font-family="Inter, sans-serif" font-size="10.5" fill="#334155">• Connectors: Ensure clarity by preventing cluttered crossing lines across different page segments.</text>
    </svg>
  </div>
</div>

**Worked Flowchart — Sum of First $N$ Natural Numbers ($1 + 2 + \dots + N$):**

```mermaid
flowchart TD
    S(["Start"])
    In[/"Read N"/]
    Init["sum = 0, i = 1"]
    Cond{"i <= N ?"}
    Body["sum = sum + i, i = i + 1"]
    Out[/"Print sum"/]
    End(["Stop"])

    S --> In
    In --> Init
    Init --> Cond
    Cond -->|Yes| Body
    Body --> Cond
    Cond -->|No| Out
    Out --> End

    style S fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style End fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style In fill:#fef3c7,stroke:#d97706,color:#78350f
    style Out fill:#fef3c7,stroke:#d97706,color:#78350f
    style Init fill:#dcfce7,stroke:#16a34a,color:#14532d
    style Body fill:#dcfce7,stroke:#16a34a,color:#14532d
    style Cond fill:#fee2e2,stroke:#dc2626,color:#991b1b
```

#### 1.6 Writing Pseudocode

- **Definition:** Pseudocode ("false code") is a structured plain-English notation that mimics programming control structures (`IF`, `ELSE`, `WHILE`, `FOR`) without strict compiler punctuation like semicolons or type declarations.
- **Standard Pseudocode Writing Conventions:**
  1. **Uppercase Keywords:** Write control words in UPPERCASE (`BEGIN`, `END`, `READ`, `PRINT`, `IF ... THEN ... ELSE ... ENDIF`, `WHILE ... ENDWHILE`).
  2. **Clean Indentation:** Put one statement per line and indent blocks inside `IF` or loops.
  3. **Algorithmic Focus:** Focus on logic rather than C-specific syntax (omit `#include`, `%d`, or `;`).

> 📝 **Worked Example: Pseudocode for Checking Whether a Number Is Prime** (where `sqrt(N)` is the square root of $N$, and `MOD` is the integer division remainder)

```text
BEGIN
    READ N
    IF N <= 1 THEN
        PRINT "Not Prime"
    ELSE
        SET isPrime = TRUE
        FOR i = 2 TO sqrt(N) DO
            IF (N MOD i) == 0 THEN
                SET isPrime = FALSE
                BREAK
            ENDIF
        ENDFOR
        IF isPrime == TRUE THEN
            PRINT "Prime"
        ELSE
            PRINT "Not Prime"
        ENDIF
    ENDIF
END
```

**Table 3: Comparison Matrix — Algorithm vs. Flowchart vs. Pseudocode**

| Feature | Algorithm | Flowchart | Pseudocode |
| :--- | :--- | :--- | :--- |
| **Representation** | Numbered plain-English steps | Standardized geometric shapes & arrows | Structured code-like English statements |
| **Ease of Modification** | Moderate | Difficult (requires redrawing boxes) | Very easy (quick text editing) |
| **Visual Clarity** | Low for nested loops/branches | Highest for visualizing control flow | High via indentation and block keywords |
| **Translation to C Code** | Requires structural mapping | Direct mapping of diamonds/loops | Fastest (nearly 1-to-1 with C code) |

#### 1.7 Basics of Programming Logic

- **Structured Program Theorem (Böhm–Jacopini Principle):** Any solvable algorithm—no matter how large—can be built using just three basic control structures:
  1. **Sequence Logic:** Steps run strictly one after another from top to bottom without skipping or repeating (e.g., read input $\to$ calculate $\to$ print).
  2. **Selection (Decision / Branching) Logic:** Evaluates a condition to choose between alternative paths (e.g., `if`, `if-else`, `switch`).
  3. **Iteration (Repetition / Looping) Logic:** Repeats a block of statements while a condition stays True (e.g., `for`, `while`, `do-while`).
- **Core Logic Variables:** Most algorithms track state using **Counters** (`count = count + 1`), **Accumulators** (`sum = sum + x`), **Flags** (`found = 0` or `1`), and **Sentinel Values** (a special stop marker like `-1`).

#### 1.8 Stepwise Refinement

- **Definition:** Stepwise refinement (introduced by Niklaus Wirth) is a top-down strategy where you start with a high-level goal and repeatedly break each task into smaller, concrete sub-steps until every step maps directly to C code.
- **Key Benefits:** Cuts mental overload, isolates bugs to small sub-tasks, encourages modular functions, and simplifies verification.

> 📝 **Worked Example — Stepwise Refinement for Computing Class Average Marks:**
> - **Level 0 (Goal):** Compute and print the average marks of $N$ students.
> - **Level 1 (Major Phases):** (1) Initialize totals $\to$ (2) Input all $N$ marks and accumulate `sum` $\to$ (3) Compute average and display result.
> - **Level 2 (Concrete Refinement):**
>   1. **Refine (1):** Read `N`; set `sum = 0`; set `i = 1`.
>   2. **Refine (2):** While `i <= N`, read `m`, add `sum = sum + m`, increment `i = i + 1`.
>   3. **Refine (3):** If `N > 0`, compute `avg = (float)sum / N` (explicitly casting `sum` to `float` decimal to avoid integer truncation) and print `avg`; else print `"Invalid N"`.

```mermaid
flowchart TD
    L0["Level 0: Compute Class Average"]
    L1A["L1: Initialize"]
    L1B["L1: Sum Marks"]
    L1C["L1: Output Avg"]

    L2A["Read N, sum = 0, i = 1"]
    L2B["While i <= N: read m, sum += m, i++"]
    L2C["If N > 0: avg = sum / N, Print avg"]

    L0 --> L1A
    L0 --> L1B
    L0 --> L1C

    L1A --> L2A
    L1B --> L2B
    L1C --> L2C

    style L0 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style L1A fill:#dcfce7,stroke:#16a34a,color:#14532d
    style L1B fill:#dcfce7,stroke:#16a34a,color:#14532d
    style L1C fill:#dcfce7,stroke:#16a34a,color:#14532d
    style L2A fill:#fef3c7,stroke:#d97706,color:#78350f
    style L2B fill:#fef3c7,stroke:#d97706,color:#78350f
    style L2C fill:#fef3c7,stroke:#d97706,color:#78350f
```

```mermaid
flowchart LR
    subgraph Seq["1. Sequence"]
        S1["Step 1"] --> S2["Step 2"] --> S3["Step 3"]
    end

    subgraph Sel["2. Selection"]
        C1{"Cond ?"} -->|True| B1["Then Body"]
        C1 -->|False| B2["Else Body"]
    end

    subgraph Iter["3. Iteration"]
        C2{"Cond ?"} -->|True| LB["Loop Body"]
        LB --> C2
        C2 -->|False| EX["Exit Loop"]
    end

    style S1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style S2 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style S3 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C1 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style B1 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style B2 fill:#fef3c7,stroke:#d97706,color:#78350f
    style C2 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style LB fill:#dcfce7,stroke:#16a34a,color:#14532d
    style EX fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

#### 1.9 Debugging and Testing Strategies

- **Testing:** Running a program with carefully chosen inputs to check correctness and uncover bugs (defects).
- **Debugging:** The systematic process of finding, diagnosing, and fixing the root cause of a bug once testing reveals a failure.

---

#### 💻 Working C Code Example: Conditional Decision Making & Largest of Three Numbers

```c
#include <stdio.h>

int main(void) {
    int n1 = 45, n2 = 82, n3 = 63;
    int largest;

    if (n1 >= n2 && n1 >= n3) {
        largest = n1;
    } else if (n2 >= n1 && n2 >= n3) {
        largest = n2;
    } else {
        largest = n3;
    }

    printf("Numbers: %d, %d, %d\n", n1, n2, n3);
    printf("The largest number is: %d\n", largest);
    return 0;
}
```

**Console Output:**
```text
Numbers: 45, 82, 63
The largest number is: 82
```

- **Walkthrough & Execution Notes:** Uses two-level relational comparisons combined with compound logical AND (`&&`) conditions.

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Terminal Rule:** Every flowchart needs exactly ONE Start oval and at least ONE Stop oval.
> - **Diamond Rule:** Decision diamonds always have 1 incoming arrow and 2 or 3 labeled outgoing branches.

> âš ï¸ **MISTAKES TO AVOID:**
> - **Missing Arrowheads:** Unmarked lines without directional arrowheads cause exam mark deductions.
> - **Assignment vs. Equality:** Never confuse `=` (assignment) with `==` (comparison) inside `if` conditions.

---

<example level="easy" title="Easy: Translating Flowchart Logic (Sum of 1 to N) into C">
**Question:**
Translate the flowchart logic for computing the sum of the first $N$ natural numbers ($1 + 2 + \dots + N$) into a C program for `N = 10` using an accumulator and counter.

**Step-by-Step Solution:**
1. Initialize accumulator `sum = 0` and counter `i = 1`.
2. Repeat while `i <= N`: add `i` to `sum`, then increment `i`.
3. For $N = 10$: using summation notation $\sum$ (adding terms from $i = 1$ to $10$), $\sum_{i=1}^{10} i = \frac{10 \times 11}{2} = 55$.

```c
#include <stdio.h>

int main(void) {
    int N = 10, sum = 0, i = 1;
    while (i <= N) {
        sum += i;
        i++;
    }
    printf("Sum of 1 to %d = %d\n", N, sum);
    return 0;
}
```

**Expected Output:**
```text
Sum of 1 to 10 = 55
```

<div class="example-answer-box">
🎯 **Verified Result:** `Sum of 1 to 10 = 55`
</div>
</example>

<example level="medium" title="Medium: Pseudocode to C — Prime Number Check">
**Question:**
Convert the standard prime-checking pseudocode (looping from `2` to $\sqrt{N}$) into a working C program and test it on `N = 29` and `N = 35`.

**Step-by-Step Solution:**
1. If $N \le 1$, it is not prime.
2. Loop `i` from `2` while `i * i <= N`.
3. If `N % i == 0`, return `0` (not prime).
4. For `29`: $\sqrt{29} \approx 5.38$; none of `2, 3, 4, 5` divide `29`, so `29` is Prime.
5. For `35`: `35 % 5 == 0`, so `35` is Not Prime.

```c
#include <stdio.h>

int isPrime(int n) {
    if (n <= 1) return 0;
    for (int i = 2; i * i <= n; i++) {
        if (n % i == 0) return 0;
    }
    return 1;
}

int main(void) {
    int tests[2] = {29, 35};
    for (int k = 0; k < 2; k++) {
        printf("%d is %s\n", tests[k], isPrime(tests[k]) ? "Prime" : "Not Prime");
    }
    return 0;
}
```

**Expected Output:**
```text
29 is Prime
35 is Not Prime
```

<div class="example-answer-box">
🎯 **Verified Result:** `29 is Prime` and `35 is Not Prime`.
</div>
</example>

<example level="hard" title="Hard: Stepwise Refinement — Sentinel-Controlled Class Average">
**Question:**
Using stepwise refinement (Sequence + Selection + Iteration + Sentinel `-1`), write a C program that processes a stream of student marks `{78, 85, 92, 65, -1}` until sentinel `-1` is encountered, and computes the exact floating-point average.

**Step-by-Step Solution:**
1. **Level 1:** Initialize `sum = 0`, `count = 0`.
2. **Level 2:** Iterate through the array until `marks[i] == -1`; accumulate `sum += marks[i]` and increment `count++`.
3. **Level 3:** Selection guard `if (count > 0)` prevents division-by-zero; cast `(float)sum / count` to avoid integer truncation.
4. Calculation: $(78 + 85 + 92 + 65) / 4 = 320 / 4 = 80.00$.

```c
#include <stdio.h>

int main(void) {
    int marks[] = {78, 85, 92, 65, -1};
    int sum = 0, count = 0, i = 0;

    while (marks[i] != -1) {
        sum += marks[i];
        count++;
        i++;
    }

    if (count > 0) {
        float avg = (float)sum / count;
        printf("Count = %d, Total = %d, Average = %.2f\n", count, sum, avg);
    } else {
        printf("No valid marks entered.\n");
    }
    return 0;
}
```

**Expected Output:**
```text
Count = 4, Total = 320, Average = 80.00
```

<div class="example-answer-box">
🎯 **Verified Result:** `Count = 4, Total = 320, Average = 80.00`
</div>
</example>
