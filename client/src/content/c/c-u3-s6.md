> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

- **Exam Golden Rule of Modular Design:** Always aim for HIGH COHESION inside each module and
LOW COUPLING between different modules!

#### 9.3 Top-Down vs. Bottom-Up Design & Procedure-Based Design in C

Top-Down Design (Stepwise Refinement — Classic C Approach):
Starts with the highest-level problem (main()) and recursively breaks it down into smaller
sub-functions until every leaf function is trivial to code.
- **Bottom-Up Design:** 
Starts by building and testing small low-level reusable utility functions first (e.g., sort(),
validateInput()), then assembles them into larger parent modules.
Procedure-Based (Structured) Design in C:
- **C is a Procedural Language:** software is structured as a coordinated hierarchy of procedures
(functions) that transform data passed to them.
- **Clean Coordinator Pattern:** main() acts like an executive manager — reading clearly like an
outline (inputMarks() → computeAverage() → sortRankList() → printReport()).
Multi-File Modular Structure in Larger C Projects:
- **Header File (math_utils.h):** Public interface holding function prototypes, macros, and
extern declarations.
- **Implementation File (math_utils.c):** Private function definitions and static helper
functions.
- **Driver File (main.c):** Includes "math_utils.h" and orchestrates overall execution.
Five Major Advantages of Modular Programming:

- **1. Code Reusability:** Write a well-tested function once and call it across multiple places or future

projects.

- **2. Easier Debugging & Testing:** Bugs are isolated inside one small function rather than hidden

across thousands of lines.

- **3. Parallel Teamwork:** Different engineers can build separate modules simultaneously without

stepping on each other’s code.

4. **Better Readability & Maintenance:** Updating one business rule requires editing only one module.

- **5. Information Hiding:** Callers only need to know what a function takes and returns, not its

internal mechanics.
Computational & Problem Solving in C • UNIT–3: Data Handling & Modular Programming

main() — Coordinator Module
1. inputData() 2. processMarks() 3. displayReport()
calcAverage() assignGrade() sortByRank()
- **Top-Down Procedure-Based Design:** High Cohesion + Low Coupling

> 🖼️ **Figure 10: Top-Down Modular Hierarchy Chart in Procedure-Based C Programming**

Dimension Monolithic Programming Modular (Procedure-Based) Programming
Code Structure Single huge main() block Decomposed into focused, reusable
functions/files
Reusability Poor (copy-paste code duplication) High (call the same function anywhere)
Debugging &
Testing
Difficult to trace errors across long
code
Fast unit testing of isolated modules
Team Collaboration Only 1 programmer can edit easily Multiple programmers build separate modules

### 10. Quick Exam-Revision Cheat Sheet (Unit–3 C Programming Summary)

Syllabus Topic Must-Memorize Syntax /
Rule
Common Exam Trap to Avoid
1D & 2D Arrays Addr(A[i]) = Base +
i×size;
2D C storage = Row-Major
Order
Valid indices are 0 to N-1; column count is mandatory
in 2D arrays!
Searching &
Sorting
- **Linear:** O(n) | Binary: O(log
n);
Bubble / Selection /
- **Insertion:** O(n2)
Binary Search fails silently on unsorted arrays; Selection
Sort uses ≤ n−1 swaps.
Computational & Problem Solving in C • UNIT–3: Data Handling & Modular Programming

Syllabus Topic Must-Memorize Syntax / Rule Common Exam Trap to Avoid
Strings & Storage Null-terminated char array
('\0');
- **Safe input:** fgets(s, n,
stdin)
Always reserve length + 1 bytes; never use ==
to compare two strings!
Storage Classes auto, register (Garbage);
static, extern (Default 0)
Never apply & to a register variable; local
static initializes only once.
Built-in
<string.h>
strlen, strcpy, strcat,
strcmp, strstr
strcmp(a, b) == 0 means strings are
EQUAL (not 1!).
Functions &
Passing
Prototype → Call → Definition;
Call by Value vs. Reference (& &
*)
Call by Value never swaps originals; arrays decay
to pointers automatically.
Recursion Base Case + Recursive Step;
LIFO Call Stack (Winding &
Unwinding)
Forgetting the Base Case causes a Stack
Overflow crash!
Macros
(#define)
#define SQ(x) ((x)*(x));
Expanded by Preprocessor before
compile
No trailing semicolon ;; always wrap macro
arguments in parentheses!
Modular Design High Cohesion + Low Coupling;
Top-Down vs. Bottom-Up
procedure design
Avoid global variables between modules; pass
data via parameters & return values.
Computational & Problem Solving in C • UNIT–3: Data Handling & Modular Programming

---

#### 💻 Working C Code Example: Storage Classes: Auto, Static, Register & Extern

```c
#include <stdio.h>

void counter_demo() {
    int auto_var = 0;         // re-allocated on stack every call
    static int static_var = 0; // preserved across all calls in .data

    auto_var++;
    static_var++;
    printf("auto_var = %d | static_var = %d\n", auto_var, static_var);
}

int main() {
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
> 
- **Static variables retain values across function invocations.**
- **Register keyword requests CPU register storage for hot variables.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Applying the address-of operator (&) to a register variable.**
- **Redefining extern variables with conflicting types across modules.**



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
