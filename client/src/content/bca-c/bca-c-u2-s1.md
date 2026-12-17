# Decision Control Structures (`if`, `if-else`, `if-else-if`, `switch` & Nesting)
> 🟢 **BCA UNIT–II • SECTION 1** | **Syllabus:** Conditional statements: `if`, `if-else`, `if-else-if`, `switch`; nesting and combining decisions.

---

## 1. Decision Control Statements in C
By default, C executes instructions sequentially from top to bottom. **Decision control statements** alter execution flow based on Boolean conditions (`0` = False, any non-zero value = True):

| Construct | Execution Rule | Best Use Case |
| :--- | :--- | :--- |
| **Simple `if`** | Executes block only when condition is true (`!= 0`). | Optional validation / single-branch action |
| **`if-else`** | Executes `if` block when true, otherwise executes `else` block. | Binary 2-way choices (Even/Odd, Pass/Fail) |
| **`if-else-if` Ladder** | Evaluates conditions top-to-bottom; executes first true branch (stops afterward). | Grade calculation, tax slabs, range checks |
| **Nested `if`** | An `if`/`else` placed inside another `if`/`else` block. | Multi-factor decisions (e.g., leap year, eligibility) |
| **`switch-case`** | Multi-way branch matching an `int` or `char` expression against constant labels. | Menu-driven calculators, day-of-week lookups |

---

## 2. Flowchart: `if-else` vs `switch-case`

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 DECISION CONTROL FLOW: IF-ELSE VS SWITCH-CASE</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 700 170" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="170" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <text x="175" y="24" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">if-else Branching</text>
      <polygon points="175,38 228,68 175,98 122,68" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="175" y="72" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">cond ?</text>
      <line x1="122" y1="68" x2="72" y2="68" stroke="#22c55e" stroke-width="2"/>
      <line x1="72" y1="68" x2="72" y2="108" stroke="#22c55e" stroke-width="2"/>
      <rect x="32" y="108" width="84" height="36" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/>
      <text x="74" y="130" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">True Block</text>

      <line x1="228" y1="68" x2="278" y2="68" stroke="#ef4444" stroke-width="2"/>
      <line x1="278" y1="68" x2="278" y2="108" stroke="#ef4444" stroke-width="2"/>
      <rect x="234" y="108" width="88" height="36" rx="6" fill="#0f172a" stroke="#ef4444" stroke-width="1.8"/>
      <text x="278" y="130" text-anchor="middle" fill="#fca5a5" font-size="10.5" font-weight="700">Else Block</text>

      <line x1="350" y1="20" x2="350" y2="152" stroke="#1e293b" stroke-width="2" stroke-dasharray="4 3"/>

      <text x="525" y="24" text-anchor="middle" fill="#a855f7" font-size="12" font-weight="700">switch (expr) Dispatch</text>
      <rect x="445" y="38" width="160" height="30" rx="6" fill="#0f172a" stroke="#a855f7" stroke-width="1.8"/>
      <text x="525" y="57" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">switch (choice)</text>
      <rect x="385" y="96" width="76" height="44" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="423" y="116" text-anchor="middle" fill="#7dd3fc" font-size="10">case 1:</text>
      <text x="423" y="132" text-anchor="middle" fill="#94a3b8" font-size="9">break;</text>
      <rect x="485" y="96" width="76" height="44" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.6"/>
      <text x="523" y="116" text-anchor="middle" fill="#7dd3fc" font-size="10">case 2:</text>
      <text x="523" y="132" text-anchor="middle" fill="#94a3b8" font-size="9">break;</text>
      <rect x="585" y="96" width="84" height="44" rx="6" fill="#0f172a" stroke="#ec4899" stroke-width="1.6"/>
      <text x="627" y="116" text-anchor="middle" fill="#f9a8d4" font-size="10">default:</text>
      <text x="627" y="132" text-anchor="middle" fill="#94a3b8" font-size="9">fallback</text>
    </svg>
  </div>
</div>

---

## 3. Rules & Traps in Decision Statements
- **Dangling `else` Rule:** An `else` always pairs with the **nearest preceding unmatched `if`**. Use `{ ... }` braces to eliminate ambiguity.
- **`switch-case` Constraints:**
  - Control expression must evaluate to an **integral type** (`int` or `char`), **never** `float`, `double`, or strings.
  - Omitting `break;` causes **fall-through** into the next `case` block until a `break;` or closing `}` is reached.

---

### 📝 Graded Worked Examples (Unit II — Section 1)

<example level="easy" title="Easy: Even/Odd &amp; Grade Slab Using if-else-if Ladder">
**Question:**
Write a C program using an `if-else-if` ladder to classify percentage marks into Grade A ($\ge 85$), Grade B ($70$–$84$), Grade C ($50$–$69$), or Fail ($< 50$).

**Step-by-Step Solution:**
```c
#include <stdio.h>

int main() {
    int marks = 78;
    if (marks >= 85) {
        printf("Grade: A\n");
    } else if (marks >= 70) {
        printf("Grade: B\n");
    } else if (marks >= 50) {
        printf("Grade: C\n");
    } else {
        printf("Fail\n");
    }
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** For `marks = 78`, prints **`Grade: B`**.
</div>
</example>

<example level="medium" title="Medium: Combining Decisions for Leap Year Validation">
**Question:**
Write a C program combining logical operators (`&&`, `||`) and nested decision rules to check whether a year (`2024`, `1900`, `2000`) is a Leap Year.

**Step-by-Step Solution:**
- A year is a leap year if `(year % 400 == 0)` OR `(year % 4 == 0 && year % 100 != 0)`.
```c
#include <stdio.h>

int main() {
    int year = 2000;
    if ((year % 400 == 0) || (year % 4 == 0 && year % 100 != 0)) {
        printf("%d is a Leap Year\n", year);
    } else {
        printf("%d is Not a Leap Year\n", year);
    }
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** `2000` and `2024` are Leap Years; century year `1900` is Not a Leap Year.
</div>
</example>

<example level="hard" title="Hard: Menu-Driven Calculator with switch-case &amp; Fall-Through Trap">
**Question:**
Build a `switch-case` arithmetic calculator handling `+`, `-`, `*`, `/` (with division-by-zero check), and explain what happens if `break;` is omitted in `case '+'`.

**Step-by-Step Solution:**
```c
#include <stdio.h>

int main() {
    char op = '/';
    int a = 15, b = 3;
    switch (op) {
        case '+': printf("Result = %d\n", a + b); break;
        case '-': printf("Result = %d\n", a - b); break;
        case '*': printf("Result = %d\n", a * b); break;
        case '/':
            if (b != 0) printf("Result = %.2f\n", (float)a / b);
            else printf("Error: Divide by zero!\n");
            break;
        default: printf("Invalid operator\n");
    }
    return 0;
}
```
- **Fall-through Trap:** If `break;` is omitted in `case '+'`, execution falls straight into `case '-'` and prints both answers!

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`Result = 5.00`** cleanly with safe zero-division guard.
</div>
</example>
