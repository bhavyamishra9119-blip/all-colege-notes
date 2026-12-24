> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 2.3 Accessing Structure Members & Nested Structures

- **Dot (`.`) vs. Arrow (`->`):** Use `.` with normal structure variables (`s1.roll`); use `->` with structure pointers (`ptr->roll`, shorthand for `(*ptr).roll`).
- **Nested Structures:** Defining one structure inside another (either separately as `struct Date doj;` [date of joining] or embedded inline). Access nested fields by chaining dots outermost-to-innermost: `emp.doj.y = 2026;` (where `y` is year) or `empPtr->doj.y = 2026;`.

#### 2.4 Array of Structures

- **Concept:** Stores $N$ homogeneous records of a structure type contiguously: `struct Student cls[60];`.
- **Memory Footprint & Access:** Occupies $N \times \text{sizeof}(\text{struct Student})$ bytes; access elements inside loops via `cls[i].roll` and `cls[i].cgpa`.

#### 2.5 Structure and Functions, and Structures and Pointers

- **Passing Structures to Functions (3 Methods):**
  1. **Individual Members:** `printRoll(s1.roll);` — behaves like passing standard primitive arguments.
  2. **Whole Structure by Value:** `void display(struct Student s);` — copies all bytes onto the stack; protects original data but adds memory/CPU overhead for large structs.
  3. **Structure by Address / Pointer (Recommended):** `void addBonus(struct Student *p);` — passes only $4$ or $8$ bytes (fast) and allows in-place edits via `p->cgpa`.
- **Returning a Structure:** Functions can return complete structures by value (e.g., `struct Complex add(struct Complex a, struct Complex b)`).
- **Pointer Precedence Trap:** Dot (`.`) binds tighter than dereference (`*`). Writing `*p.roll` parses as `*(p.roll)` (compile error!). Always write `(*p).roll` or `p->roll`.

- **Worked Example 2.1 — Nested Structure, Array of Structures & Pointer-to-Structure Function:**

```c
#include <stdio.h>

struct Date { int d, m, y; };

struct Student {
    int roll;
    float marks;
    struct Date dob;                     /* Nested structure member (Date of Birth) */
};

void graceMarks(struct Student *p, float bonus) {
    p->marks += bonus;                   /* Arrow operator modifies caller's record */
}

int main() {
    struct Student s[2] = { {101, 78.5, {12, 5, 2006}}, {102, 84.0, {20, 8, 2005}} };
    graceMarks(&s[0], 5.0);              /* Pass address of s[0] */
    for (int i = 0; i < 2; i++) {
        printf("Roll: %d Marks: %.1f DOB: %d/%d/%d\n",
               s[i].roll, s[i].marks, s[i].dob.d, s[i].dob.m, s[i].dob.y);
    }
    return 0;
}
```

### 3. File Handling in C

#### 3.1 Introduction to Files & The `FILE` Pointer

- **Need for Persistent Storage:** Variables and arrays reside in volatile RAM and vanish when execution ends. A file is a named sequence of bytes stored permanently on secondary storage (**HDD** [Hard Disk Drive] / **SSD** [Solid-State Drive]).
- **Streams & `FILE *fp` (`<stdio.h>`):** C treats every file as a byte stream (alongside `stdin`, `stdout`, `stderr`). The `FILE` structure holds the **OS** (Operating System) descriptor, RAM buffer address, current cursor position, and **EOF** (End Of File) / error flags.

#### 3.2 Types of Files in C (Text vs. Binary)

- **Text Files (`.txt`, `.c`, `.csv`):** Store human-readable **ASCII** (American Standard Code for Information Interchange) characters separated by `\n`. Easy to edit, but numeric values require ASCII $\leftrightarrow$ binary conversion (slower **I/O** [Input/Output], more bytes for large integers).
- **Binary Files (`.bin`, `.dat`, `.exe`):** Store raw machine bit patterns identical to RAM layout. Faster, compact (e.g., `1234567` uses $4\text{ bytes}$ in binary vs. $7\text{ bytes}$ as ASCII text), and unreadable in plain text editors.

> 📊 **Table 3.1: Comparison Matrix — Text Files vs. Binary Files**

| Criterion | Text File | Binary File |
| :--- | :--- | :--- |
| **Data Representation** | Sequence of ASCII/Unicode characters | Raw sequence of binary bits (`0`s and `1`s) |
| **Human Readability** | Easily readable in any plain text editor | Not human-readable (displays gibberish) |
| **Storage Efficiency** | Larger for numeric datasets (1 byte per digit) | Compact (exact `sizeof` bytes in RAM) |
| **Speed & Conversion** | Slower (ASCII $\leftrightarrow$ binary & `\n` translation) | Faster (direct block copy; zero translation) |
| **Opening Modes** | `"r"`, `"w"`, `"a"`, `"r+"`, `"w+"`, `"a+"` | `"rb"`, `"wb"`, `"ab"`, `"rb+"`, `"wb+"`, `"ab+"` |

```mermaid
flowchart TD
    S1["1. Declare: FILE *fp"]
    S2["2. Open File: fp = fopen(...)"]
    C1{"fp == NULL?"}
    ERR["Print Error & Exit"]
    S3["3. Read / Write: fprintf or fscanf until EOF (-1)"]
    S4["4. Close: fclose(fp) Flushes RAM Buffer"]

    S1 --> S2
    S2 --> C1
    C1 -->|YES| ERR
    C1 -->|NO| S3
    S3 --> S4

    style S1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style S2 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style C1 fill:#fef3c7,stroke:#d97706,color:#78350f
    style ERR fill:#fef2f2,stroke:#dc2626,color:#991b1b
    style S3 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style S4 fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

> 🖼️ **Figure 3.1:** Step-by-Step C File Operations Lifecycle and `NULL`-Check Safety Flowchart.

#### 3.3 Core File Operations (`fopen`, `fscanf`, `fprintf`, `fclose`)

1. **`FILE *fopen(const char *filename, const char *mode);`:** Opens or creates the file in the requested mode. Returns a valid `FILE *` on success or `NULL` on failure; always verify `if (fp == NULL)`.
2. **`int fprintf(FILE *fp, const char *format, ...);`:** Writes formatted text to stream `fp` (identical to `printf` but file-directed); returns characters written or a negative value on error.
3. **`int fscanf(FILE *fp, const char *format, &var1, ...);`:** Reads formatted input from `fp` into variable addresses; returns matched item count, or `EOF` (`-1`) at end of file.
4. **`int fclose(FILE *fp);`:** Flushes buffered RAM data to disk and releases the OS handle; returns `0` on success or `EOF` on error. Omitting it risks data truncation.

---

#### 💻 Working C Code Example: Dynamic Memory Allocation: malloc, realloc and free

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 3;
    int *arr = (int*)malloc(n * sizeof(int));
    if (arr == NULL) { printf("Allocation failed\n"); return 1; }

    for (int i = 0; i < n; i++) arr[i] = (i + 1) * 10;
    printf("Initial 3 Elements: %d %d %d\n", arr[0], arr[1], arr[2]);

    // Resize array to 5 elements
    n = 5;
    arr = (int*)realloc(arr, n * sizeof(int));
    arr[3] = 40; arr[4] = 50;
    printf("Resized 5 Elements: ");
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);
    printf("\n");

    free(arr); // Deallocate heap memory
    arr = NULL;
    return 0;
}
```

**Console Output:**
```text
Initial 3 Elements: 10 20 30
Resized 5 Elements: 10 20 30 40 50
```


> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **malloc leaves memory uninitialized; calloc zeroes out all allocated bytes.**
- **Always verify if pointer is NULL after allocation before using it.**

> âš ï¸ **MISTAKES TO AVOID:**
> 
- **Memory leaks caused by forgetting to call free().**
- **Double-freeing memory causing heap corruption.**



---

<example level="easy" title="Easy: Accessing Structure Members with Dot (.) and Arrow (->)">
**Question:**
Define `struct Book { int id; float price; };`, initialize `b1 = {101, 299.50f}`, create a pointer `struct Book *ptr = &b1;`, and update `price` to `349.00f` using `ptr->price`. Print both via `b1.price` and `(*ptr).price`.

**Step-by-Step Solution:**
1. `ptr->price = 349.00f;` is equivalent to `(*ptr).price = 349.00f;`.
2. Both `b1.price` and `(*ptr).price` reflect the updated value `349.00`.

```c
#include <stdio.h>

struct Book {
    int id;
    float price;
};

int main(void) {
    struct Book b1 = {101, 299.50f};
    struct Book *ptr = &b1;

    ptr->price = 349.00f;
    printf("ID = %d | b1.price = %.2f | (*ptr).price = %.2f\n",
           b1.id, b1.price, (*ptr).price);
    return 0;
}
```

**Expected Output:**
```text
ID = 101 | b1.price = 349.00 | (*ptr).price = 349.00
```

<div class="example-answer-box">
🎯 **Verified Result:** `ID = 101 | b1.price = 349.00 | (*ptr).price = 349.00`
</div>
</example>

<example level="medium" title="Medium: Array of Structures — Finding Top-Scoring Student">
**Question:**
Create an array of 3 `struct Student` records `{ {1, "Riya", 82.5}, {2, "Aman", 91.0}, {3, "Karan", 87.5} }` and write a C function `const struct Student *getTopper(const struct Student s[], int n)` to find and print the topper.

**Step-by-Step Solution:**
1. Scan `i = 1..2`, comparing `s[i].marks > s[topIdx].marks`.
2. `Aman` has the highest marks (`91.0`).

```c
#include <stdio.h>

struct Student {
    int roll;
    char name[20];
    float marks;
};

const struct Student *getTopper(const struct Student s[], int n) {
    int topIdx = 0;
    for (int i = 1; i < n; i++) {
        if (s[i].marks > s[topIdx].marks) topIdx = i;
    }
    return &s[topIdx];
}

int main(void) {
    struct Student cls[3] = {
        {1, "Riya", 82.5f},
        {2, "Aman", 91.0f},
        {3, "Karan", 87.5f}
    };
    const struct Student *top = getTopper(cls, 3);
    printf("Topper: Roll %d, %s (%.1f)\n", top->roll, top->name, top->marks);
    return 0;
}
```

**Expected Output:**
```text
Topper: Roll 2, Aman (91.0)
```

<div class="example-answer-box">
🎯 **Verified Result:** `Topper: Roll 2, Aman (91.0)`
</div>
</example>

<example level="hard" title="Hard: Nested Structures & Passing Structure by Pointer">
**Question:**
Define `struct Date { int d, m, y; };` nested inside `struct Employee { int id; double salary; struct Date doj; };`. Write a function `void giveRaise(struct Employee *e, double pct)` that increases salary by `pct`% in place, and print the employee's updated salary and joining date.

**Step-by-Step Solution:**
1. Initialize `emp = {501, 50000.0, {15, 7, 2024}}`.
2. `giveRaise(&emp, 10.0)` computes `e->salary *= (1.0 + 10.0 / 100.0)` = `55000.00`.
3. Access nested date via `emp.doj.d`, `emp.doj.m`, `emp.doj.y`.

```c
#include <stdio.h>

struct Date {
    int d, m, y;
};

struct Employee {
    int id;
    double salary;
    struct Date doj;
};

void giveRaise(struct Employee *e, double pct) {
    e->salary *= (1.0 + pct / 100.0);
}

int main(void) {
    struct Employee emp = {501, 50000.0, {15, 7, 2024}};
    giveRaise(&emp, 10.0);
    printf("Emp %d | New Salary = %.2lf | DOJ = %02d/%02d/%d\n",
           emp.id, emp.salary, emp.doj.d, emp.doj.m, emp.doj.y);
    return 0;
}
```

**Expected Output:**
```text
Emp 501 | New Salary = 55000.00 | DOJ = 15/07/2024
```

<div class="example-answer-box">
🎯 **Verified Result:** `Emp 501 | New Salary = 55000.00 | DOJ = 15/07/2024`
</div>
</example>
