# Functions in C (Library vs User-Defined, Prototypes, Parameter Passing, Recursion & Macros)
> 🟢 **BCA UNIT–II • SECTION 3** | **Syllabus:** Concepts of library and user-defined functions, Function declaration, Definition, Prototypes, Parameter passing (call by value/reference), Recursion, and macros.

---

## 1. Library vs User-Defined Functions & Components
- **Definition:** A **function** is a self-contained, reusable block of code designed to perform a specific sub-task.
  - **Library Functions:** Pre-compiled functions provided in standard C headers (`printf()` in `<stdio.h>` for Standard Input/Output, `sqrt()` in `<math.h>` for Standard Mathematics, `strlen()` in `<string.h>` for String handling).
  - **User-Defined Functions (UDF):** Custom functions authored by the programmer (`calculateGPA()`, `swap()`).
- **Three Pillars of Every User-Defined Function:**
  1. **Function Declaration / Prototype:** Informs the compiler of return type, name, and parameter types before use:
     `int add(int, int);`
  2. **Function Call:** Invokes the function with **Actual Arguments**:
     `int sum = add(5, 8);`
  3. **Function Definition:** Contains the actual body with **Formal Parameters**:
     `int add(int a, int b) { return a + b; }`

---

## 2. Parameter Passing: Call by Value vs Call by Reference

| Feature | Call by Value | Call by Reference (via Pointers in C) |
| :--- | :--- | :--- |
| **What Is Passed?** | Copy of actual variable values (`swap(x, y)`) | Memory addresses (`swap(&x, &y)`) |
| **Formal Parameters** | Regular variables (`int a, int b`) | Pointer variables (`int *a, int *b`) |
| **Effect on Caller Originals** | **Unchanged** (modifies only copies) | **Modified directly** via `*a`, `*b` |
| **Typical Use Case** | Safe read-only calculations | Swapping values, returning multiple results |

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 CALL BY VALUE VS CALL BY REFERENCE MEMORY TRACE</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 700 155" xmlns="http://www.w3.org/2000/svg">
      <rect width="700" height="155" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <text x="175" y="24" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="700">Call by Value (Copies Data)</text>
      <rect x="40" y="42" width="115" height="65" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="97" y="64" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="700">main(): x = 10</text>
      <text x="97" y="84" text-anchor="middle" fill="#94a3b8" font-size="9.5">Unchanged!</text>
      <line x1="155" y1="74" x2="205" y2="74" stroke="#38bdf8" stroke-width="2" stroke-dasharray="3 2"/>
      <rect x="208" y="42" width="115" height="65" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="265" y="64" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="700">fn(): copy a</text>
      <text x="265" y="84" text-anchor="middle" fill="#94a3b8" font-size="9.5">Separate box</text>

      <line x1="350" y1="18" x2="350" y2="140" stroke="#1e293b" stroke-width="2" stroke-dasharray="4 3"/>

      <text x="525" y="24" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">Call by Reference (Passes &amp;x)</text>
      <rect x="382" y="42" width="118" height="65" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="441" y="64" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">main(): x = 25</text>
      <text x="441" y="84" text-anchor="middle" fill="#22c55e" font-size="9.5">Addr: 0x1000</text>
      <line x1="560" y1="74" x2="505" y2="74" stroke="#22c55e" stroke-width="2.2"/>
      <polygon points="510,69 500,74 510,79" fill="#22c55e"/>
      <rect x="560" y="42" width="116" height="65" rx="6" fill="#0f172a" stroke="#ec4899" stroke-width="1.8"/>
      <text x="618" y="64" text-anchor="middle" fill="#f9a8d4" font-size="10.5" font-weight="700">fn(*p): *p=25</text>
      <text x="618" y="84" text-anchor="middle" fill="#94a3b8" font-size="9.5">p = 0x1000</text>
    </svg>
  </div>
</div>

---

## 3. Recursion & Function-Like Macros
- **Recursion:** A function calling itself to solve smaller sub-problems. Every recursive function requires:
  1. **Base Case:** Termination condition (`if (n <= 1) return 1;`) to prevent Stack Overflow.
  2. **Recursive Case:** Reduces input toward the base case (`return n * fact(n - 1);`).
- **Recursion vs Iteration:** Recursion yields concise code for trees/Fibonacci/factorial, but consumes Call Stack frames ($O(n)$ space — Big-O space complexity proportional to recursion depth $n$); Iteration uses $O(1)$ (constant) stack space.
- **Function-Like Macros:** Preprocessor text substitution via `#define SQ(x) ((x) * (x))` — zero function call overhead, **no** type checking, and must parenthesize arguments (`((x)*(x))`) to avoid precedence bugs!

---

### 📝 Graded Worked Examples (Unit II — Section 3)

<example level="easy" title="Easy: Recursive Factorial with Call-Stack Trace">
**Question:**
Write a recursive C function `int fact(int n)` and trace the call stack for `fact(4)` (the factorial $4! = 4 \times 3 \times 2 \times 1$).

**Step-by-Step Solution:**
```c
#include <stdio.h>

int fact(int n) {
    if (n <= 1) return 1;       // Base case
    return n * fact(n - 1);      // Recursive step
}

int main() {
    printf("4! = %d\n", fact(4));
    return 0;
}
```
- **Stack Unwind:** `fact(4)` $\to$ `4 * fact(3)` $\to$ `4 * 3 * fact(2)` $\to$ `4 * 3 * 2 * fact(1)` $\to$ `4 * 3 * 2 * 1 = 24`.

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`4! = 24`**.
</div>
</example>

<example level="medium" title="Medium: Call by Reference Swap Using Pointers">
**Question:**
Demonstrate Call by Reference by writing `void swap(int *a, int *b)` so swapping in the function updates `x` and `y` in `main()`.

**Step-by-Step Solution:**
```c
#include <stdio.h>

void swap(int *a, int *b) {
    int temp = *a;
    *a = *b;
    *b = temp;
}

int main() {
    int x = 10, y = 25;
    swap(&x, &y);
    printf("After swap: x = %d, y = %d\n", x, y);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`After swap: x = 25, y = 10`**.
</div>
</example>

<example level="hard" title="Hard: Macro Precedence Trap &amp; Fibonacci Recursion">
**Question:**
What does `#define CUBE(x) x * x * x` evaluate to for `CUBE(2 + 3)`, and how do you fix it? Also compute `fib(5)`.

**Step-by-Step Solution:**
1. **Unparenthesized Bug:** `CUBE(2 + 3)` expands textually to `2 + 3 * 2 + 3 * 2 + 3 = 2 + 6 + 6 + 3 = 17` instead of $125$!
2. **Fix:** Always parenthesize parameters and output: `#define CUBE(x) ((x) * (x) * (x))` $\implies ((2+3)*(2+3)*(2+3)) = 125$.
3. **Fibonacci (`fib(0)=0, fib(1)=1`):** `fib(5) = fib(4) + fib(3) = 3 + 2 = 5`.

<div class="example-answer-box">
🎯 **Verified Result:** Proper macro returns **`125`**, and **`fib(5) = 5`**.
</div>
</example>
