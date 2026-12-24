> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 2.4 `switch` Statement (Syntax, Rules & Fall-Through)

- **Syntax:**

```c
switch (integral_expression) {
    case constant_1:
        // statements
        break;
    case constant_2:
        // statements
        break;
    default:
        // executed if no case matches (optional)
}
```

- **Strict Rules of `switch` in C (High-Yield Exam Topics):**
  1. **Integral Expression Only:** The `switch` expression MUST evaluate to `int`, `char`, or `short`/`long` integer. `float`, `double`, and strings are illegal.
  2. **Constant Case Labels:** Every `case` label must be a compile-time constant (e.g., `case 1:`, `case 'A':`, `case 2 + 3:`). Variables (`case x:`) and comparisons (`case x > 5:`) are illegal.
  3. **Unique Case Values:** No two `case` labels in the same `switch` can share the same value.
  4. **Fall-Through Mechanism:** Omitting `break;` makes execution "fall through" into all following `case` blocks (even `default`) without checking labels until a `break;` or `}` is hit. Useful for grouping cases (`case 'a': case 'e': case 'i': case 'o': case 'u':`).
  5. **`default` Placement:** Optional and can appear anywhere inside `switch` (usually at the bottom; if placed above other cases, add `break;`).

```mermaid
flowchart TD
    SW["switch (expr) [int / char]"]
    C1["case c1: Statements 1 + break"]
    C2["case c2: Statements 2 (NO break!)"]
    C3["case c3: Statements 3 + break"]
    DF["default: Default Statements"]
    EX["Exit switch"]

    SW -->|match c1| C1 -->|break| EX
    SW -->|match c2| C2 -->|Fall-Through!| C3 -->|break| EX
    SW -->|match c3| C3
    SW -->|no match| DF --> EX

    style SW fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C1 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style C2 fill:#fef3c7,stroke:#d97706,color:#78350f
    style C3 fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    style DF fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style EX fill:#f1f5f9,stroke:#64748b,color:#0f172a
```

> 📝 **Worked Program: Menu-Driven Arithmetic Calculator Using `switch`**

```c
#include <stdio.h>

int main(void) {
    char op;
    double a, b;
    printf("Enter operator (+, -, *, /) and two numbers: ");
    scanf(" %c %lf %lf", &op, &a, &b);
    switch (op) {
        case '+': printf("Result = %.2lf\n", a + b); break;
        case '-': printf("Result = %.2lf\n", a - b); break;
        case '*': printf("Result = %.2lf\n", a * b); break;
        case '/':
            if (b != 0) printf("Result = %.2lf\n", a / b);
            else        printf("Error: Division by zero!\n");
            break;
        default: printf("Invalid operator!\n");
    }
    return 0;
}
```

**Table 9: Comparison Matrix — `if-else-if` Ladder vs. `switch` Statement**

| Comparison Criterion | `if-else-if` Ladder | `switch` Statement |
| :--- | :--- | :--- |
| **Supported Data Types** | All types (`int`, `float`, `double`, `char`, pointers) | Only integral types (`int`, `char`, `short`, `long`) |
| **Condition Types** | Supports ranges (`x > 10`), logical (`&&`, `\|\|`), variables | Tests ONLY exact equality against constants |
| **Execution Speed** | Sequential top-to-bottom ($O(n)$ in branches $n$) | Often compiled to jump table ($O(1)$ direct dispatch) |
| **Fall-Through Behavior** | No fall-through; only one matched branch runs | Falls through to next case unless stopped by `break;` |
| **Readability** | Best for complex boolean logic and ranges | Best for clean discrete menus and single-variable dispatch |

#### 2.5 Nesting of Decision Control Structures

- **Definition:** Placing an `if`, `if-else`, or `switch` inside another decision block. Used when a second test only makes sense after an outer condition passes.

```c
if (outer_condition) {
    if (inner_condition) {
        // Executed when BOTH outer and inner are True
    } else {
        // Executed when outer is True, inner is False
    }
} else {
    // Executed when outer is False
}
```

- **The Dangling-`else` Problem (Classic Exam Question):**
  - **Problem:** Without braces in `if (c1) if (c2) stmtA; else stmtB;`, which `if` owns `else`?
  - **C Rule:** `else` always pairs with the **nearest** unmatched `if` in the same block (`if (c2)`), ignoring indentation!
  - **Solution:** Always wrap nested blocks in curly braces `{ }` to make pairing unambiguous.
- **Nested `switch`:** A `switch` inside another `switch`'s `case` is valid; `break;` exits only the inner `switch`.

```mermaid
flowchart TD
    D1{"a >= b ?"}
    D2{"a >= c ?"}
    D3{"b >= c ?"}
    M1["Max = a"]
    M2["Max = c"]
    M3["Max = b"]
    M4["Max = c"]
    OUT["Print Maximum & Continue"]

    D1 -->|True| D2
    D1 -->|False| D3
    D2 -->|True| M1 --> OUT
    D2 -->|False| M2 --> OUT
    D3 -->|True| M3 --> OUT
    D3 -->|False| M4 --> OUT

    style D1 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style D2 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style D3 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style M1 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style M2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style M3 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style M4 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style OUT fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
```

> 📝 **Worked Program: Largest of Three Numbers Using Nested `if-else`**

```c
#include <stdio.h>

int main(void) {
    int a = 14, b = 29, c = 21;
    if (a >= b) {
        if (a >= c) printf("Largest = %d\n", a);
        else        printf("Largest = %d\n", c);
    } else {
        if (b >= c) printf("Largest = %d\n", b);
        else        printf("Largest = %d\n", c);
    }
    return 0; // Dry Run: 14>=29 (False) -> outer else -> 29>=21 (True) -> Largest = 29
}
```

---

### 3. Loop Control Structure

- **Definition:** A loop repeats a block of statements as long as a test condition stays True.
- **Four Essential Parts of Every Well-Formed Loop:**
  1. **Initialization:** Sets starting value of the loop control variable (runs once).
  2. **Test Condition:** Boolean check tested every pass to decide whether to continue or stop.
  3. **Loop Body:** Statements executed on each pass (iteration).
  4. **Update (Increment/Decrement):** Changes the loop variable so the condition eventually becomes False (prevents infinite loops).
- **Classification of Loops in C:**
  - **Entry-Controlled (Pre-Test):** Condition checked *before* body runs; minimum runs = `0` (`for`, `while`).
  - **Exit-Controlled (Post-Test):** Body runs first, condition checked *after*; minimum runs = `1` (`do-while`).

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 LOOP EXECUTION CYCLES: WHILE VS. DO-WHILE VS. FOR LOOPS</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="220" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="loopArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <rect x="20" y="15" width="225" height="190" rx="8" fill="#f8fafc" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="132" y="38" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#1e40af" text-anchor="middle">while Loop (Entry-Controlled)</text>
      <polygon points="132,55 185,75 132,95 80,75" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="132" y="79" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#991b1b" text-anchor="middle">Condition ?</text>
      <line x1="132" y1="95" x2="132" y2="115" stroke="#2563eb" stroke-width="2" marker-end="url(#loopArrow)"/>
      <text x="145" y="108" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#16a34a">TRUE</text>
      <rect x="80" y="115" width="105" height="35" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="132" y="136" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#166534" text-anchor="middle">Loop Body</text>
      <path d="M 80 132 L 50 132 L 50 75 L 75 75" fill="none" stroke="#2563eb" stroke-width="1.5" marker-end="url(#loopArrow)"/>
      <line x1="185" y1="75" x2="215" y2="75" stroke="#dc2626" stroke-width="2"/>
      <line x1="215" y1="75" x2="215" y2="175" stroke="#dc2626" stroke-width="2"/>
      <line x1="215" y1="175" x2="155" y2="175" stroke="#dc2626" stroke-width="2" marker-end="url(#loopArrow)"/>
      <text x="195" y="70" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#dc2626">FALSE</text>
      <text x="132" y="195" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">Min Iterations: 0 (Can skip)</text>

      <rect x="265" y="15" width="225" height="190" rx="8" fill="#f8fafc" stroke="#16a34a" stroke-width="1.5"/>
      <text x="377" y="38" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#166534" text-anchor="middle">do-while (Exit-Controlled)</text>
      <rect x="325" y="55" width="105" height="35" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="377" y="76" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#166534" text-anchor="middle">Loop Body</text>
      <line x1="377" y1="90" x2="377" y2="110" stroke="#2563eb" stroke-width="2" marker-end="url(#loopArrow)"/>
      <polygon points="377,110 430,130 377,150 325,130" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="377" y="134" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#991b1b" text-anchor="middle">Condition ?</text>
      <path d="M 325 130 L 295 130 L 295 72 L 320 72" fill="none" stroke="#2563eb" stroke-width="1.5" marker-end="url(#loopArrow)"/>
      <text x="290" y="105" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#16a34a">TRUE</text>
      <line x1="377" y1="150" x2="377" y2="175" stroke="#dc2626" stroke-width="2" marker-end="url(#loopArrow)"/>
      <text x="390" y="165" font-family="Inter, sans-serif" font-size="9" font-weight="bold" fill="#dc2626">FALSE</text>
      <text x="377" y="195" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">Min Iterations: 1 (Guaranteed)</text>

      <rect x="510" y="15" width="230" height="190" rx="8" fill="#f8fafc" stroke="#d97706" stroke-width="1.5"/>
      <text x="625" y="38" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#92400e" text-anchor="middle">for Loop: 4-Step Cycle</text>
      <rect x="525" y="55" width="200" height="24" rx="4" fill="#eff6ff" stroke="#3b82f6" stroke-width="1"/>
      <text x="625" y="71" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#1e40af" text-anchor="middle">Step 1: Initialization (Once only)</text>
      <rect x="525" y="85" width="200" height="24" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
      <text x="625" y="101" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#991b1b" text-anchor="middle">Step 2: Condition Evaluation</text>
      <rect x="525" y="115" width="200" height="24" rx="4" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
      <text x="625" y="131" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#166534" text-anchor="middle">Step 3: Execute Loop Body</text>
      <rect x="525" y="145" width="200" height="24" rx="4" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
      <text x="625" y="161" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#92400e" text-anchor="middle">Step 4: Increment / Update</text>
      <text x="625" y="195" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">Repeats Steps 2 -&gt; 3 -&gt; 4</text>
    </svg>
  </div>
</div>

| Control Feature | `while` Loop | `do-while` Loop | `for` Loop |
| :--- | :--- | :--- | :--- |
| **Control Category** | **Entry-Controlled** | **Exit-Controlled** | **Entry-Controlled** |
| **Test Condition Position** | Beginning of each cycle | End of each cycle | Beginning of each cycle |
| **Minimum Executions** | **0 times** (if initially False) | **1 time guaranteed** | **0 times** |
| **Best Used When...** | Iteration count unknown | Menu-driven & input validation | Known iteration count |
| **Semicolon Syntax** | No `;` after `while(cond)` | **Mandatory `;`:** `do { ... } while(cond);` | Semicolons separate header clauses |

| Jump Statement | Scope of Effect | Subsequent Execution Flow |
| :--- | :--- | :--- |
| **`break;`** | Terminates enclosing `switch` or loop | Exits loop completely; resumes at next statement after loop |
| **`continue;`** | Skips rest of current iteration | Jumps to update (in `for`) or condition test (in `while`) |
| **`goto label;`** | Unconditional jump within same function | Transfers directly to `label:` (discouraged in structured code) |

#### 3.1 The `for` Loop (Entry-Controlled)

- **Best Use Case:** Counter-controlled iteration where exact repetition count is known beforehand.
- **Syntax:**

```c
for (initialization; condition; update) {
    // loop body statements
}
```

- **Execution Sequence:** (1) `initialization` runs once $\to$ (2) `condition` is tested (if False, exit) $\to$ (3) loop body runs $\to$ (4) `update` runs $\to$ back to step (2).
- **Important Variations in C:**
  - **Multiple Variables:** Separate with commas: `for (i = 0, j = 10; i < j; i++, j--)`.
  - **Omitted Expressions:** Any clause can be blank, but both `;` are mandatory. `for (;;)` creates an infinite loop (condition defaults to True).
  - **Empty Body Trap:** Putting `;` after the header—`for (i = 1; i <= 5; i++);`—runs an empty loop 5 times, leaves `i = 6`, and runs the next block only once!

> 📝 **Worked Program (Factorial of $N$):**

```c
#include <stdio.h>

int main(void) {
    int n = 4, i;
    long fact = 1;
    for (i = 1; i <= n; i++) {
        fact = fact * i;
    }
    printf("Factorial of %d = %ld\n", n, fact); // Output: Factorial of 4 = 24
    return 0;
}
```

**Table 10: Step-by-Step Dry-Run Trace Table for Factorial `for` Loop (`n = 4`)**

| Pass | `i` (Start) | Condition (`i <= 4`) | Body: `fact = fact * i` | Update (`i++`) |
| :---: | :---: | :--- | :--- | :--- |
| **1** | `1` | `1 <= 4` (True) | `fact = 1 * 1 = 1` | `i` becomes `2` |
| **2** | `2` | `2 <= 4` (True) | `fact = 1 * 2 = 2` | `i` becomes `3` |
| **3** | `3` | `3 <= 4` (True) | `fact = 2 * 3 = 6` | `i` becomes `4` |
| **4** | `4` | `4 <= 4` (True) | `fact = 6 * 4 = 24` | `i` becomes `5` |
| **5** | `5` | `5 <= 4` (False) | Loop terminates | Final `fact = 24` |

---

#### 💻 Working C Code Example: Multi-Way Branching — `switch-case` Menu Selection

```c
#include <stdio.h>

int main(void) {
    char op = '*';
    double a = 10.0, b = 4.0;
    double result;

    switch (op) {
        case '+': result = a + b; break;
        case '-': result = a - b; break;
        case '*': result = a * b; break;
        case '/':
            if (b != 0) result = a / b;
            else { printf("Error: Div by zero\n"); return 1; }
            break;
        default: printf("Error: Invalid operator\n"); return 1;
    }

    printf("%.2lf %c %.2lf = %.2lf\n", a, op, b, result);
    return 0;
}
```

**Console Output:**
```text
10.00 * 4.00 = 40.00
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Constant Labels:** `case` labels must be compile-time integer or character constants.
> - **Fall-Through:** Without `break;`, execution continues straight into the next `case`.

> âš ï¸ **MISTAKES TO AVOID:**
> - **Invalid `switch` Types:** Never pass `float`, `double`, or strings to `switch (...)`.
> - **Duplicate Cases:** Two `case` labels with the same constant cause a compile error.

---

<example level="easy" title="Easy: Intentional Fall-Through in switch-case (Vowel Check)">
**Question:**
Write a C program using `switch-case` with intentional fall-through (grouping multiple `case` labels without `break`) to test whether `'E'` and `'k'` are vowels or consonants.

**Step-by-Step Solution:**
1. Group `'a', 'e', 'i', 'o', 'u'` and `'A', 'E', 'I', 'O', 'U'` together so any match falls through to `printf("Vowel\n"); break;`.
2. `'E'` matches `case 'E':` and prints `Vowel`.
3. `'k'` matches none of the vowel cases and hits `default:`, printing `Consonant`.

```c
#include <stdio.h>

void checkChar(char ch) {
    switch (ch) {
        case 'a': case 'e': case 'i': case 'o': case 'u':
        case 'A': case 'E': case 'I': case 'O': case 'U':
            printf("'%c' is a Vowel\n", ch);
            break;
        default:
            printf("'%c' is a Consonant\n", ch);
    }
}

int main(void) {
    checkChar('E');
    checkChar('k');
    return 0;
}
```

**Expected Output:**
```text
'E' is a Vowel
'k' is a Consonant
```

<div class="example-answer-box">
🎯 **Verified Result:** `'E' is a Vowel` and `'k' is a Consonant`.
</div>
</example>

<example level="medium" title="Medium: Unintentional Fall-Through Bug vs. Proper break">
**Question:**
Trace the output of a `switch(x)` statement where `x = 2` and `break;` is omitted from `case 2:` and `case 3:`, stopping only at `case 4:`.

**Step-by-Step Solution:**
1. `switch (2)` jumps directly to `case 2:`, setting `total += 20` (`total = 20`).
2. Because `case 2:` has no `break;`, execution falls through into `case 3:` (`total += 30` $\to$ `50`).
3. Because `case 3:` has no `break;`, execution falls through into `case 4:` (`total += 40` $\to$ `90`), then hits `break;`.

```c
#include <stdio.h>

int main(void) {
    int x = 2, total = 0;
    switch (x) {
        case 1: total += 10; break;
        case 2: total += 20;
        case 3: total += 30;
        case 4: total += 40; break;
        default: total += 100;
    }
    printf("total = %d\n", total);
    return 0;
}
```

**Expected Output:**
```text
total = 90
```

<div class="example-answer-box">
🎯 **Verified Result:** `total = 90` ($20 + 30 + 40$ due to fall-through).
</div>
</example>

<example level="hard" title="Hard: Nested if-else Triangle Validity & Type Classification">
**Question:**
Write a C program using nested `if-else` to check if three sides `a = 5, b = 5, c = 8` form a valid triangle ($a + b > c$, $a + c > b$, $b + c > a$), and if valid, classify it as **Equilateral**, **Isosceles**, or **Scalene**.

**Step-by-Step Solution:**
1. Outer `if`: $5 + 5 > 8$ ($10 > 8$, T), $5 + 8 > 5$ (T), $5 + 8 > 5$ (T) $\to$ Valid Triangle.
2. Inner `if`: `a == b && b == c` is False ($5 \ne 8$).
3. Inner `else if`: `a == b || b == c || a == c` is True (`5 == 5`) $\to$ **Isosceles**.

```c
#include <stdio.h>

int main(void) {
    int a = 5, b = 5, c = 8;

    if (a + b > c && a + c > b && b + c > a) {
        if (a == b && b == c) {
            printf("Valid: Equilateral Triangle\n");
        } else if (a == b || b == c || a == c) {
            printf("Valid: Isosceles Triangle\n");
        } else {
            printf("Valid: Scalene Triangle\n");
        }
    } else {
        printf("Invalid Triangle\n");
    }
    return 0;
}
```

**Expected Output:**
```text
Valid: Isosceles Triangle
```

<div class="example-answer-box">
🎯 **Verified Result:** `Valid: Isosceles Triangle`
</div>
</example>
