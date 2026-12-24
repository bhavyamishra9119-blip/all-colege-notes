> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 9.3 Top-Down vs. Bottom-Up Design & Procedure-Based Design in C

- **Exam Golden Rule of Modular Design:** Aim for **HIGH COHESION** inside each module and **LOW COUPLING** between modules!
- **Top-Down Design (Stepwise Refinement — Classic C Approach):** Starts from the main coordinator (`main()`) and breaks it down into smaller sub-functions until every leaf function is trivial to code.
- **Bottom-Up Design:** Builds and verifies small reusable utility functions first (e.g., `sort()`, `validateInput()`), then combines them into higher-level modules.
- **Procedure-Based (Structured) Design in C:**
  - **Coordinator Pattern:** `main()` reads like a clean outline (`inputMarks()` $\to$ `computeAverage()` $\to$ `sortRankList()` $\to$ `printReport()`).
- **Multi-File Modular Structure in Larger C Projects:**
  - **Header File (`math_utils.h`):** Public interface containing prototypes, macros, and `extern` declarations.
  - **Implementation File (`math_utils.c`):** Private function definitions and `static` helpers.
  - **Driver File (`main.c`):** Includes `"math_utils.h"` and runs the overall workflow.
- **Five Major Advantages of Modular Programming:**
  1. **Code Reusability:** Write and test a function once, reuse it across projects.
  2. **Easier Debugging & Testing:** Defects are isolated inside small, focused functions.
  3. **Parallel Teamwork:** Multiple engineers can build independent modules simultaneously.
  4. **Better Readability & Maintenance:** Updating a single rule touches only one module.
  5. **Information Hiding:** Callers depend only on inputs and return values, not internal details.

```mermaid
flowchart TD
    M["main() — Coordinator Module"]
    I["1. inputData()"]
    P["2. processMarks()"]
    D["3. displayReport()"]

    P1["calcAverage()"]
    P2["assignGrade()"]
    P3["sortByRank()"]

    M --> I
    M --> P
    M --> D
    P --> P1
    P --> P2
    P --> P3

    style M fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style I fill:#dcfce7,stroke:#16a34a,color:#14532d
    style P fill:#fef3c7,stroke:#d97706,color:#78350f
    style D fill:#dcfce7,stroke:#16a34a,color:#14532d
    style P1 fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style P2 fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style P3 fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

**Monolithic vs. Modular (Procedure-Based) Programming:**

| Dimension | Monolithic Programming | Modular (Procedure-Based) Programming |
| :--- | :--- | :--- |
| **Code Structure** | Single huge `main()` block | Decomposed into focused, reusable functions/files |
| **Reusability** | Poor (copy-paste duplication) | High (call the same function anywhere) |
| **Debugging & Testing** | Hard to trace errors in long code | Fast unit testing of isolated modules |
| **Team Collaboration** | Only 1 programmer can edit easily | Multiple programmers build separate modules |

---

### 10. Quick Exam-Revision Cheat Sheet (Unit–3 C Programming Summary)

| Syllabus Topic | Must-Memorize Syntax / Rule | Common Exam Trap to Avoid |
| :--- | :--- | :--- |
| **1D & 2D Arrays** | `Addr(A[i]) = Base + i * size`; C uses Row-Major Order | Valid indices are `0` to `N - 1`; column count is mandatory in 2D arrays |
| **Searching & Sorting** | Linear: $O(n)$ \| Binary: $O(\log n)$; Bubble / Selection / Insertion: $O(n^2)$ | Binary Search fails silently on unsorted arrays; Selection Sort uses $\le n - 1$ swaps |
| **Strings & Storage** | Null-terminated `char` array (`'\0'`); safe input: `fgets(s, n, stdin)` | Always reserve `length + 1` bytes; never compare strings with `==` |
| **Storage Classes** | `auto`, `register` (Garbage); `static`, `extern` (Default `0`) | Never apply `&` to a `register` variable; local `static` initializes only once |
| **Built-in `<string.h>`** | `strlen`, `strcpy`, `strcat`, `strcmp`, `strstr` | `strcmp(a, b) == 0` means strings are EQUAL (not `1`!) |
| **Functions & Passing** | Prototype $\to$ Call $\to$ Definition; Call by Value vs. Reference (`&` & `*`) | Call by Value never modifies caller originals; arrays decay to pointers |
| **Recursion** | Base Case + Recursive Step; LIFO Call Stack (Winding & Unwinding) | Missing the Base Case causes a Stack Overflow crash |
| **Macros (`#define`)** | `#define SQ(x) ((x)*(x))`; expanded by Preprocessor before compile | No trailing semicolon `;`; always wrap macro arguments in parentheses |
| **Modular Design** | High Cohesion + Low Coupling; Top-Down vs. Bottom-Up design | Avoid shared global variables; pass data via parameters & return values |

---

#### 💻 Working C Code Example: Storage Classes — `auto`, `static`, `register` & `extern`

```c
#include <stdio.h>

void counter_demo(void) {
    int auto_var = 0;          // re-allocated on stack every call
    static int static_var = 0; // preserved across all calls in .data

    auto_var++;
    static_var++;
    printf("auto_var = %d | static_var = %d\n", auto_var, static_var);
}

int main(void) {
    printf("Call 1: "); counter_demo();
    printf("Call 2: "); counter_demo();
    printf("Call 3: "); counter_demo();
    return 0;
}
```

**Console Output:**
```text
Call 1: auto_var = 1 | static_var = 1
Call 2: auto_var = 1 | static_var = 2
Call 3: auto_var = 1 | static_var = 3
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Static Persistence:** `static` variables keep their values across function calls.
> - **Register Hint:** `register` asks the compiler to keep hot loop variables in CPU registers.

> ⚠️ **MISTAKES TO AVOID:**
> - **Address of Register:** Applying `&` to a `register` variable causes a compile error.
> - **Conflicting `extern` Types:** Redefining `extern` variables with mismatched types across files fails linking.

---

<example level="easy" title="Easy: Default Values of Local auto vs. static Variables">
**Question:**
Write a C program showing that an uninitialized `static int s;` automatically defaults to `0`, and compare its persistence across 2 function calls with an `auto int a = 5;`.

**Step-by-Step Solution:**
1. `static int s;` lives in `.bss`, so it is auto-initialized to `0` once.
2. `auto int a = 5;` is re-created on the Stack on every call, always resetting to `5`.

```c
#include <stdio.h>

void testStorage(void) {
    auto int a = 5;
    static int s; // auto-initialized to 0
    a += 1;
    s += 10;
    printf("a = %d, s = %d\n", a, s);
}

int main(void) {
    testStorage();
    testStorage();
    return 0;
}
```

**Expected Output:**
```text
a = 6, s = 10
a = 6, s = 20
```

<div class="example-answer-box">
🎯 **Verified Result:** `a` resets to `5` (`a = 6` each time), while `s` starts at `0` and persists (`10`, `20`).
</div>
</example>

<example level="medium" title="Medium: Static Global (File Scope) & extern Linkage Simulation">
**Question:**
Write a single-file C program demonstrating `extern` forward declaration (accessing a global variable defined *below* `main()`) and `static` file-scope variable usage.

**Step-by-Step Solution:**
1. `extern int shared_config;` inside `main()` declares the variable without allocating memory; the actual definition `int shared_config = 42;` appears below `main()`.
2. `static int file_secret = 7;` is restricted to the current `.c` file (internal linkage).

```c
#include <stdio.h>

static int file_secret = 7; // Internal linkage (file scope)

int main(void) {
    extern int shared_config; // Forward declaration of global defined below
    printf("shared_config = %d, file_secret = %d\n", shared_config, file_secret);
    return 0;
}

int shared_config = 42; // Actual definition in .data (initialized data) segment
```

**Expected Output:**
```text
shared_config = 42, file_secret = 7
```

<div class="example-answer-box">
🎯 **Verified Result:** `shared_config = 42, file_secret = 7`
</div>
</example>

<example level="hard" title="Hard: Bottom-Up Utility Assembly (Validate + Sort + Binary Search)">
**Question:**
Demonstrate **Bottom-Up Modular Design** by building two reusable low-level utility functions (`bubbleSort` and `binarySearch`), then assembling them in `main()` to sort `{44, 12, 89, 23, 5}` and search for `23`.

**Step-by-Step Solution:**
1. `bubbleSort` sorts `{44, 12, 89, 23, 5}` into `{5, 12, 23, 44, 89}`.
2. `binarySearch` locates `23` at index `2` in the sorted array.

```c
#include <stdio.h>

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int t = a[j]; a[j] = a[j + 1]; a[j + 1] = t;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

int binarySearch(const int a[], int n, int key) {
    int lo = 0, hi = n - 1;
    while (lo <= hi) {
        int mid = lo + (hi - lo) / 2;
        if (a[mid] == key) return mid;
        if (key < a[mid]) hi = mid - 1;
        else lo = mid + 1;
    }
    return -1;
}

int main(void) {
    int arr[] = {44, 12, 89, 23, 5};
    int n = 5;
    bubbleSort(arr, n);
    int idx = binarySearch(arr, n, 23);
    printf("Sorted[2] = %d, Key 23 found at index %d\n", arr[2], idx);
    return 0;
}
```

**Expected Output:**
```text
Sorted[2] = 23, Key 23 found at index 2
```

<div class="example-answer-box">
🎯 **Verified Result:** `Key 23 found at index 2` after sorting `{5, 12, 23, 44, 89}`.
</div>
</example>
