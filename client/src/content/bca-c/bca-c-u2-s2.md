# Loop Control Structures (`for`, `while`, `do-while`, Nested Loops & Jumps)
> 🟢 **BCA UNIT–II • SECTION 2** | **Syllabus:** Looping mechanisms: `for`, `while`, `do-while`; nested loops; use of jump statements: `break`, `continue`, `goto`.

---

## 1. Entry-Controlled vs Exit-Controlled Loops
A loop repeats a block of statements while a controlling condition remains true (`!= 0`). Every loop needs **3 pillars**: Initialization, Condition check, and Update step.

| Loop Type | Control Type | Minimum Executions | Best Used When | Syntax |
| :--- | :--- | :--- | :--- | :--- |
| **`for`** | Entry-Controlled | **$0$** | Exact number of iterations is known in advance | `for (init; cond; update) { ... }` |
| **`while`** | Entry-Controlled | **$0$** | Sentinel/condition-driven repetition (unknown iterations) | `while (cond) { ... }` |
| **`do-while`** | Exit-Controlled | **$1$** *(always runs once)* | Interactive menus &amp; input validation | `do { ... } while (cond);` |

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 ENTRY-CONTROLLED (FOR/WHILE) VS EXIT-CONTROLLED (DO-WHILE)</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 700 165" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="165" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <text x="175" y="24" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Entry-Controlled (for / while)</text>
      <polygon points="175,38 228,66 175,94 122,66" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="175" y="70" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">Test First</text>
      <line x1="175" y1="94" x2="175" y2="114" stroke="#22c55e" stroke-width="2"/>
      <rect x="120" y="114" width="110" height="32" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/>
      <text x="175" y="134" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">Loop Body (≥ 0)</text>

      <line x1="350" y1="18" x2="350" y2="148" stroke="#1e293b" stroke-width="2" stroke-dasharray="4 3"/>

      <text x="525" y="24" text-anchor="middle" fill="#ec4899" font-size="12" font-weight="700">Exit-Controlled (do-while)</text>
      <rect x="465" y="38" width="120" height="32" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/>
      <text x="525" y="58" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">Body First (≥ 1)</text>
      <line x1="525" y1="70" x2="525" y2="92" stroke="#ec4899" stroke-width="2"/>
      <polygon points="525,92 578,120 525,148 472,120" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="525" y="124" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">Test Later;</text>
    </svg>
  </div>
</div>

---

## 2. Nested Loops & Jump Statements (`break`, `continue`, `goto`)
- **Nested Loops:** A loop inside another loop. If outer loop runs $M$ times and inner loop runs $N$ times, total inner executions = $M \times N$ (used in matrices, star patterns, sorting).
- **Jump Statements:**
  - **`break`:** Immediately **terminates** the nearest enclosing loop (or `switch`) and jumps to the statement right after it.
  - **`continue`:** **Skips** the remaining statements in the current iteration and jumps directly to the next iteration check/update.
  - **`goto label;`:** Unconditional jump to a labeled statement in the same function. Discouraged for general logic ("spaghetti code"), acceptable only for breaking out of deeply nested loops or centralized error cleanup.

---

### 📝 Graded Worked Examples (Unit II — Section 2)

<example level="easy" title="Easy: Reversing a Number &amp; Digit Sum Using while Loop">
**Question:**
Use a `while` loop to reverse the digits of `n = 1234` and compute its digit sum.

**Step-by-Step Solution:**
```c
#include <stdio.h>

int main() {
    int n = 1234, rev = 0, sum = 0;
    while (n > 0) {
        int d = n % 10;
        rev = rev * 10 + d;
        sum += d;
        n /= 10;
    }
    printf("Reverse = %d, Digit Sum = %d\n", rev, sum);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`Reverse = 4321, Digit Sum = 10`**.
</div>
</example>

<example level="medium" title="Medium: Printing Number Pyramid Using Nested for Loops">
**Question:**
Write a C program using nested `for` loops to print a 4-row right triangle number pattern (`1`, `1 2`, `1 2 3`, `1 2 3 4`).

**Step-by-Step Solution:**
1. Outer loop `i` controls rows $1 \dots 4$; inner loop `j` prints numbers $1 \dots i$.
```c
#include <stdio.h>

int main() {
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", j);
        }
        printf("\n");
    }
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints the 4-row triangle in $1 + 2 + 3 + 4 = 10$ inner iterations.
</div>
</example>

<example level="hard" title="Hard: Tracing break, continue &amp; Nested Loop Early Exit">
**Question:**
Trace the exact output of the following loop using `continue` and `break`:
```c
#include <stdio.h>
int main() {
    for (int i = 1; i <= 6; i++) {
        if (i == 2 || i == 4) continue;
        if (i == 5) break;
        printf("%d ", i);
    }
    return 0;
}
```

**Step-by-Step Solution:**
1. $i = 1$: Prints `1 `.
2. $i = 2$: `continue` skips `printf`.
3. $i = 3$: Prints `3 `.
4. $i = 4$: `continue` skips `printf`.
5. $i = 5$: `break` exits the loop completely ($i = 6$ never runs).

<div class="example-answer-box">
🎯 **Verified Result:** Output is **`1 3`**.
</div>
</example>
