> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

### 5. High-Yield Quick-Revision Cheat Sheet (Exam Capsule)

#### 5.1 Master Formulas & Key Constants

- **Pointer Arithmetic:** `(ptr ± n) = Base_Addr ± (n * sizeof(base_type))`; `(p2 - p1) = (Addr2 - Addr1) / sizeof(base_type)`.
- **8086 Segmented Physical Address (Far / Huge):** $\text{Physical Address} = (\text{Segment} \times 16) + \text{Offset}$ (20-bit address = $1\text{ MB}$ max).
- **Array-Pointer Equivalence:** `a[i] ≡ *(a + i) ≡ *(p + i) ≡ p[i]`; 2D array: `a[i][j] ≡ *(*(a + i) + j)`.
- **Pointer Size Constants:** 16-bit = $2\text{ B}$; 32-bit = $4\text{ B}$; 64-bit = $8\text{ B}$ (`near` = $2\text{ B}$, `far`/`huge` = $4\text{ B}$).
- **Structure vs. Union Size:** $\text{sizeof}(\text{struct}) \ge \sum \text{sizeof}(\text{members})$ (with padding); $\text{sizeof}(\text{union}) = \max(\text{sizeof}(\text{members}))$.
- **Library Constants & Headers:** `NULL ≡ (void *)0`; `EOF ≡ -1`; File I/O $\rightarrow$ `<stdio.h>`; DMA $\rightarrow$ `<stdlib.h>`.

#### 5.2 Master Syntax & Operator Quick-Reference

> 📊 **Table 5.1: Essential Unit-IV Syntax Patterns for Rapid Pre-Exam Revision**

| Concept | Exact C Syntax | Critical Behavior / Exam Note |
| :--- | :--- | :--- |
| **Void Pointer Deref** | `*(float *)vptr` | Direct `*vptr` is a compile error; typecast required |
| **Function Pointer** | `int (*fp)(int, int) = add;` | Parentheses around `*fp` distinguish from func returning `int *` |
| **Pointer to Array** | `int (*p)[5];` | `p + 1` jumps by $5 \times \text{sizeof}(\text{int})$ |
| **Array of Pointers** | `int *p[5];` | Holds 5 independent pointers |
| **Struct Ptr Access** | `ptr->member` or `(*ptr).member` | `.` has higher precedence than `*` |
| **File Read Loop** | `while (fscanf(fp, "%d", &x) != EOF)` | Stops cleanly at End-of-File (`-1`) |
| **DMA Allocation** | `(int *)malloc(n * sizeof(int))` / `calloc(n, sizeof(int))` | Always check `if (p == NULL)` before using |

#### 5.3 Top 10 Common University Exam Mistakes to Avoid

1. **Mistake 1:** Confusing `int (*p)[5]` with `int *p[5]` $\rightarrow$ **Fix:** Parentheses bind `*` to `p` first (Pointer to Array); no parentheses means Array of Pointers.
2. **Mistake 2:** Returning the address of a local non-static variable from a function $\rightarrow$ **Fix:** Creates a Dangling Pointer; return a `static`, Heap (`malloc`), or caller-passed address instead.
3. **Mistake 3:** Writing `*ptr.roll` to access a `struct` member via pointer $\rightarrow$ **Fix:** Dot (`.`) binds tighter than `*`; always write `ptr->roll` or `(*ptr).roll`.
4. **Mistake 4:** Forgetting the trailing semicolon `;` after a `struct { ... };` or `union { ... };` block $\rightarrow$ **Fix:** Structure and union definitions always terminate with a semicolon.
5. **Mistake 5:** Assuming `sizeof(struct)` is always the exact arithmetic sum of its members $\rightarrow$ **Fix:** Account for compiler structure padding for CPU word alignment.
6. **Mistake 6:** Dereferencing a `void *` pointer without typecasting $\rightarrow$ **Fix:** Always cast first: `*(int *)vp`.
7. **Mistake 7:** Using `fopen("data.txt", "w")` when intending to add records to an existing file $\rightarrow$ **Fix:** `"w"` wipes existing data to 0 bytes; use append mode `"a"` instead.
8. **Mistake 8:** Passing `val` instead of `&val` to `fscanf()` for scalar variables $\rightarrow$ **Fix:** Like `scanf()`, `fscanf()` requires memory addresses (`&`) for `int`, `float`, and `char`.
9. **Mistake 9:** Overwriting the original pointer directly with `p = realloc(p, new_size);` $\rightarrow$ **Fix:** If `realloc()` fails and returns `NULL`, the old block address is lost (memory leak); use a temporary pointer first.
10. **Mistake 10:** Saying `malloc()` initializes memory to zero $\rightarrow$ **Fix:** `malloc()` leaves garbage values; only `calloc()` zero-initializes memory.

#### 5.4 High-Probability B.Tech University Exam Questions (Unit-IV)

- **Short-Answer (2–3 Marks):**
  - Differentiate between Wild Pointer and Dangling Pointer with code snippets.
  - Explain Void Pointer and state why explicit typecasting is mandatory before dereferencing.
  - Contrast Far Pointer vs. Huge Pointer normalization in 16-bit segmented memory.
  - Differentiate between dot (`.`) and arrow (`->`) operators for structure access.
  - Compare `"w"` vs. `"a"` file opening modes and explain the role of `fclose()`.
  - Contrast `malloc()` vs. `calloc()` with syntax and default memory initialization.
- **Long-Answer (7–10 Marks):**
  - Classify and explain all 8 types of pointers in C with syntax, memory sizes, and examples.
  - Differentiate Pointer to Array and Array of Pointers with labeled memory diagrams and a C program.
  - Compare Structure vs. Union with memory layout diagrams and write a complete C program demonstrating Nested Structures, Array of Structures, and passing structures via pointers.
  - Differentiate Text vs. Binary files and write a complete C program demonstrating `fopen`, `fprintf`, `fscanf`, and `fclose` with proper error handling.
  - Explain Dynamic Memory Allocation, compare Static vs. Dynamic allocation, and explain `malloc()`, `calloc()`, and `realloc()` with a complete resizing C program.

---

#### 💻 Working C Code Example: File Handling: Writing & Reading Text Files (fopen, fprintf, fscanf)

```c
#include <stdio.h>

int main() {
    FILE *fp = fopen("test_demo.txt", "w");
    if (fp == NULL) { printf("Error opening file for write\n"); return 1; }

    fprintf(fp, "%d %s %.2f\n", 101, "Alice", 92.5);
    fclose(fp);

    // Read back
    fp = fopen("test_demo.txt", "r");
    if (fp == NULL) { printf("Error opening file for read\n"); return 1; }

    int roll; char name[50]; float marks;
    fscanf(fp, "%d %s %f", &roll, name, &marks);
    printf("Read from file: Roll: %d, Name: %s, Marks: %.2f\n", roll, name, marks);
    fclose(fp);
    return 0;
}
```

**Console Output:**
```text
Read from file: Roll: 101, Name: Alice, Marks: 92.50
```


> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **File modes: 'r' (read), 'w' (overwrite), 'a' (append), 'r+' (read/write).**
- **Always check if FILE pointer is NULL and call fclose() to flush write buffers.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Reading from a non-existent file in 'r' mode without NULL check.**
- **Leaving files open causing file descriptor leaks.**



---

<example level="easy" title="Easy: Safe File Existence Check in Read Mode ('r')">
**Question:**
Write a C program that attempts to open a non-existent file `"missing_file.txt"` in `"r"` mode, checks `if (fp == NULL)` to avoid a crash, and prints a clean diagnostic message.

**Step-by-Step Solution:**
1. `"r"` mode never creates a file; if `"missing_file.txt"` does not exist, `fopen()` returns `NULL`.
2. Passing `NULL` to `fscanf()` or `fclose()` causes a crash, so checking `if (fp == NULL)` first is mandatory.

```c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("missing_file.txt", "r");
    if (fp == NULL) {
        printf("Safe handling: File not found (fp == NULL).\n");
        return 0;
    }
    fclose(fp);
    return 0;
}
```

**Expected Output:**
```text
Safe handling: File not found (fp == NULL).
```

<div class="example-answer-box">
🎯 **Verified Result:** `Safe handling: File not found (fp == NULL).`
</div>
</example>

<example level="medium" title="Medium: Writing & Reading Multiple Records with fscanf() EOF Loop">
**Question:**
Write a C program that writes 3 integer scores `{75, 88, 92}` to `"scores.txt"` using `fprintf()`, closes the file, re-opens it in `"r"` mode, and computes the sum using `while (fscanf(fp, "%d", &val) == 1)`.

**Step-by-Step Solution:**
1. `fprintf(fp, "%d\n", ...)` writes each score on its own line.
2. `fscanf(fp, "%d", &val)` returns `1` for each integer matched, and `EOF` (`-1`) at end-of-file.
3. Sum = $75 + 88 + 92 = 255$.

```c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("scores.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "%d\n%d\n%d\n", 75, 88, 92);
    fclose(fp);

    fp = fopen("scores.txt", "r");
    if (fp == NULL) return 1;
    int val, sum = 0, count = 0;
    while (fscanf(fp, "%d", &val) == 1) {
        sum += val;
        count++;
    }
    fclose(fp);

    printf("Read %d scores, Sum = %d\n", count, sum);
    return 0;
}
```

**Expected Output:**
```text
Read 3 scores, Sum = 255
```

<div class="example-answer-box">
🎯 **Verified Result:** `Read 3 scores, Sum = 255`
</div>
</example>

<example level="hard" title="Hard: Persisting an Array of Structures to a Text File & Computing Average">
**Question:**
Combine **Structures**, **Dynamic Memory (`calloc`)**, and **File I/O** in a single C program: write 2 `struct Student { int id; float gpa; }` records (`{101, 8.50}` and `{102, 9.50}`) to `"students.txt"`, read them back into a `calloc`-allocated array, compute the average GPA, and free all resources.

**Step-by-Step Solution:**
1. Write 2 records with `fprintf(fp, "%d %.2f\n", ...)`, then `fclose(fp)`.
2. Allocate `struct Student *arr = calloc(2, sizeof(struct Student));`.
3. Read back via `fscanf(fp, "%d %f", &arr[i].id, &arr[i].gpa) == 2`.
4. Average GPA = $(8.50 + 9.50) / 2 = 9.00$. Free `arr` and close `fp`.

```c
#include <stdio.h>
#include <stdlib.h>

struct Student {
    int id;
    float gpa;
};

int main(void) {
    FILE *fp = fopen("students.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "101 8.50\n102 9.50\n");
    fclose(fp);

    struct Student *arr = (struct Student *)calloc(2, sizeof(struct Student));
    if (arr == NULL) return 1;

    fp = fopen("students.txt", "r");
    if (fp == NULL) { free(arr); return 1; }

    int n = 0;
    float sum = 0.0f;
    while (n < 2 && fscanf(fp, "%d %f", &arr[n].id, &arr[n].gpa) == 2) {
        sum += arr[n].gpa;
        n++;
    }
    fclose(fp);

    printf("Loaded %d records | Average GPA = %.2f\n", n, sum / n);
    free(arr);
    arr = NULL;
    return 0;
}
```

**Expected Output:**
```text
Loaded 2 records | Average GPA = 9.00
```

<div class="example-answer-box">
🎯 **Verified Result:** `Loaded 2 records | Average GPA = 9.00` with clean `fclose()` and `free()`.
</div>
</example>
