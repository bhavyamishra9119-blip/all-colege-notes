> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 3.2 The `while` Loop (Entry-Controlled)

- **Best Use Case:** Sentinel- or condition-controlled loops where the exact count of iterations is unknown ahead of time (e.g., extracting digits of a number or reading until a stop sentinel).
- **Syntax:**

```c
initialization;
while (condition) {
    // loop body statements
    update;
}
```

> 📝 **Worked Program (Reverse an Integer & Dry Run for `n = 153`):**

```c
#include <stdio.h>

int main(void) {
    int n = 153, rev = 0, rem;
    while (n != 0) {
        rem = n % 10;           // Extract last digit
        rev = rev * 10 + rem;   // Append digit to reversed number
        n = n / 10;             // Remove last digit (integer division)
    }
    printf("Reversed = %d\n", rev); // Output: Reversed = 351
    return 0;
}
```

- **Step-by-Step Dry Run (`n = 153, rev = 0`):**
  1. **Pass 1:** `153 != 0` (T) $\to$ `rem = 3` $\to$ `rev = 0*10 + 3 = 3` $\to$ `n = 153 / 10 = 15`.
  2. **Pass 2:** `15 != 0` (T) $\to$ `rem = 5` $\to$ `rev = 3*10 + 5 = 35` $\to$ `n = 15 / 10 = 1`.
  3. **Pass 3:** `1 != 0` (T) $\to$ `rem = 1` $\to$ `rev = 35*10 + 1 = 351` $\to$ `n = 1 / 10 = 0`.
  4. **Pass 4:** `0 != 0` (F) $\to$ Loop terminates; prints `Reversed = 351`.

#### 3.3 The `do-while` Loop (Exit-Controlled)

- **Best Use Case:** Menu-driven programs, input validation prompts, or any task that MUST execute at least once before checking whether to repeat.
- **Syntax (Note Mandatory Trailing Semicolon!):**

```c
initialization;
do {
    // loop body statements (guaranteed to run at least once)
    update;
} while (condition);   // <-- Semicolon is REQUIRED here!
```

> 📝 **Worked Program (Positive Number Input Validation):**

```c
#include <stdio.h>

int main(void) {
    int num;
    do {
        printf("Enter a positive number: ");
        scanf("%d", &num);
    } while (num <= 0);
    printf("Accepted: %d\n", num);
    return 0;
}
```

- **Dry Run:** Even if the user enters `-4` first, the prompt ran once; `-4 <= 0` is True, so it repeats. Entering `12` makes `12 <= 0` False, ending the loop.

**Table 11: Comprehensive Comparison Matrix — `for` vs. `while` vs. `do-while`**

| Feature | `for` Loop | `while` Loop | `do-while` Loop |
| :--- | :--- | :--- | :--- |
| **Control Type** | Entry-controlled (pre-test) | Entry-controlled (pre-test) | Exit-controlled (post-test) |
| **Minimum Executions** | `0` (if condition starts False) | `0` (if condition starts False) | `1` (body runs before first test) |
| **Condition Position** | Middle clause of header | Top in `while (cond)` | Bottom in `while (cond);` |
| **Trailing Semicolon** | No (creates empty-body bug) | No (creates infinite loop bug) | **Yes — mandatory** |
| **Best Suited For** | Known counts (counters, matrices) | Unknown counts (digits, sentinels) | Menu systems & input validation |

#### 3.4 Nested Loops

- **Definition:** Placing an inner loop completely inside the body of an outer loop (any mix of `for`, `while`, `do-while`).
- **Execution Principle:** For every single pass of the outer loop, the inner loop runs completely from start to finish.
- **Total Iteration Formulas:**
  - **Independent Bounds:** $N_{\text{total}} = N_{\text{outer}} \times N_{\text{inner}}$ (where $N_{\text{outer}}$ = outer passes, $N_{\text{inner}}$ = inner passes).
  - **Triangular Pattern (`1` to `i` for $n$ rows):** $N_{\text{total}} = \frac{n(n + 1)}{2}$.
- **Common Exam Applications:** 2D (two-dimensional) star/number patterns, multiplication tables, primes in a range, and 2D matrix processing.

> 📝 **Worked Program (Right-Angled Number Triangle Pattern):**

```c
#include <stdio.h>

int main(void) {
    int i, j, rows = 4;
    for (i = 1; i <= rows; i++) {        // Outer loop controls ROWS
        for (j = 1; j <= i; j++) {       // Inner loop controls COLUMNS in row i
            printf("%d ", j);
        }
        printf("\n");                    // Move to next line after finishing row
    }
    return 0;
}
```

**Table 12: Outer-Inner Execution Trace Matrix for Number Triangle (`rows = 4`)**

| Outer `i` (Row) | Inner `j` Values (`1` to `i`) | Inner Count | Printed Row Output |
| :--- | :--- | :---: | :--- |
| `i = 1` | `j = 1` | `1` | `1` |
| `i = 2` | `j = 1, 2` | `2` | `1 2` |
| `i = 3` | `j = 1, 2, 3` | `3` | `1 2 3` |
| `i = 4` | `j = 1, 2, 3, 4` | `4` | `1 2 3 4` |

- **Total `printf("%d ", j)` Executions:** $1 + 2 + 3 + 4 = 10$ ($= \frac{4 \times 5}{2}$), printing 4 rows.

#### 3.5 Use of Jumping Statements (`break`, `continue`, `goto`)

- **Definition:** Unconditionally transfer control to another point, overriding normal sequential or loop flow.
- **1. The `break` Statement:**
  - **Working Principle:** Immediately exits the nearest enclosing loop (`for`, `while`, `do-while`) or `switch` and jumps to the statement right after that block.
  - **Nested Loop Scope:** Exits ONLY the innermost loop; outer loops keep running.

> 📝 **Worked Example (Prime Number Check Using Early `break`):**

```c
int n = 29, i, isPrime = 1;
for (i = 2; i * i <= n; i++) {
    if (n % i == 0) {
        isPrime = 0;
        break;   // Factor found; no need to test remaining divisors
    }
}
printf(isPrime && n > 1 ? "Prime\n" : "Not Prime\n");
```

- **2. The `continue` Statement:**
  - **Working Principle:** Skips remaining statements in the current iteration and starts the next pass (valid ONLY inside loops, never a standalone `switch`).
  - **Exam Trap (`for` vs. `while`):** In `for`, `continue` jumps to the update (`i++`) then tests the condition. In `while` / `do-while`, `continue` jumps straight to the condition—if `i++` sits below `continue`, `i` never changes and causes an infinite loop!

> 📝 **Worked Example (Print `1` to `6` Skipping Multiples of `3`):**

```c
for (int i = 1; i <= 6; i++) {
    if (i % 3 == 0) continue;   // Skips printf when i is 3 or 6; still runs i++
    printf("%d ", i);
}
// Output: 1 2 4 5
```

- **3. The `goto` Statement:**
  - **Working Principle:** Jumps unconditionally to a named label (`label_name:`) inside the same function.
  - **Jump Directions:** *Forward jump* skips ahead (useful for exiting deeply nested loops or centralized cleanup); *backward jump* creates a manual loop (risks infinite loops).
  - **Why Discouraged:** Overuse creates tangled "spaghetti code" that is hard to read and maintain.

---

#### 💻 Working C Code Example: Looping Controls — `while`, `do-while` & `for` Comparison

```c
#include <stdio.h>

int main(void) {
    int sum_for = 0, sum_while = 0;

    for (int i = 1; i <= 5; i++) sum_for += i;

    int j = 1;
    while (j <= 5) { sum_while += j; j++; }

    // Do-while guarantees at least 1 execution
    int k = 10;
    printf("Do-While test with k=10 (condition k < 5): ");
    do {
        printf("Executes once! k = %d\n", k);
        k++;
    } while (k < 5);

    printf("For sum = %d, While sum = %d\n", sum_for, sum_while);
    return 0;
}
```

**Console Output:**
```text
Do-While test with k=10 (condition k < 5): Executes once! k = 10
For sum = 15, While sum = 15
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Pre-Test Loops:** `while` and `for` test the condition before running the body.
> - **Post-Test Loop:** `do-while` tests at the end and requires a trailing semicolon `;`.

> ⚠️ **MISTAKES TO AVOID:**
> - **Stray Header Semicolon:** Writing `for (...);` executes an empty loop body.
> - **Missing Loop Update:** Forgetting `i++` inside a `while` loop causes an infinite loop.

---

<example level="easy" title="Easy: Sum of Digits Using a while Loop">
**Question:**
Write a C program using a `while` loop to compute the sum of digits of `n = 9482`.

**Step-by-Step Solution:**
1. Extract digits from right to left using `n % 10` and remove them via `n /= 10`.
2. Digits: `2 + 8 + 4 + 9 = 23`.

```c
#include <stdio.h>

int main(void) {
    int n = 9482, sum = 0;
    int orig = n;
    while (n > 0) {
        sum += n % 10;
        n /= 10;
    }
    printf("Sum of digits of %d = %d\n", orig, sum);
    return 0;
}
```

**Expected Output:**
```text
Sum of digits of 9482 = 23
```

<div class="example-answer-box">
🎯 **Verified Result:** `Sum of digits of 9482 = 23`
</div>
</example>

<example level="medium" title="Medium: Nested Loop Multiplication Grid (1 to 3)">
**Question:**
Write a C program using nested `for` loops to print a $3 \times 3$ multiplication table where each cell prints `i * j`.

**Step-by-Step Solution:**
1. Outer loop `i` runs from `1` to `3` (rows).
2. Inner loop `j` runs from `1` to `3` (columns), printing `i * j`.
3. Total inner executions = $3 \times 3 = 9$.

```c
#include <stdio.h>

int main(void) {
    for (int i = 1; i <= 3; i++) {
        for (int j = 1; j <= 3; j++) {
            printf("%2d ", i * j);
        }
        printf("\n");
    }
    return 0;
}
```

**Expected Output:**
```text
 1  2  3 
 2  4  6 
 3  6  9 
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints the $3 \times 3$ multiplication grid (`1 2 3`, `2 4 6`, `3 6 9`).
</div>
</example>

<example level="hard" title="Hard: Floyd's Triangle Pattern & Armstrong Number Check">
**Question:**
Write a C program that:
1. Checks whether `153` is an Armstrong number ($1^3 + 5^3 + 3^3 = 153$) using a `while` loop.
2. Prints a 4-row Floyd's Triangle (`1`, `2 3`, `4 5 6`, `7 8 9 10`) using nested `for` loops.

**Step-by-Step Solution:**
1. For `153`: $1^3 + 5^3 + 3^3 = 1 + 125 + 27 = 153$ $\to$ Armstrong Number.
2. For Floyd's Triangle: maintain a running counter `num = 1` across `i = 1..4` and `j = 1..i`.

```c
#include <stdio.h>

int main(void) {
    int n = 153, temp = n, sum = 0;
    while (temp > 0) {
        int d = temp % 10;
        sum += d * d * d;
        temp /= 10;
    }
    printf("%d is %s\n", n, (sum == n) ? "Armstrong" : "Not Armstrong");

    int num = 1;
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) {
            printf("%d ", num++);
        }
        printf("\n");
    }
    return 0;
}
```

**Expected Output:**
```text
153 is Armstrong
1 
2 3 
4 5 6 
7 8 9 10 
```

<div class="example-answer-box">
🎯 **Verified Result:** `153 is Armstrong` and 4-row Floyd's Triangle prints numbers `1` through `10`.
</div>
</example>
