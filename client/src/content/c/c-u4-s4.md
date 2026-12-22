> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum


> 📊 **Table 3.2: Standard File Opening Modes in fopen()**

Mode Permitted Operation If File Already Exists If File Does NOT Exist
"r" Read only Opens at start; preserves content Returns NULL (does not create)
"w" Write only Erases (truncates) content to 0 bytes Creates a new empty file
"a" Append (write at end) Preserves content; writes at EOF Creates a new empty file
"r+" Read & Write (update) Opens at start; preserves content Returns NULL
"w+" Read & Write Erases existing content to 0 bytes Creates a new empty file
"a+" Read & Append Reads from start; appends at EOF Creates a new empty file
- **WORKED EXAMPLE 3.1:** COMPLETE C PROGRAM USING FOPEN, FPRINTF, FSCANF, AND
FCLOSE
#include <stdio.h>
int main() {
FILE *fp;
int roll; float marks;
/* Phase 1: Write formatted student records to disk */
fp = fopen("marks.txt", "w");
if (fp == NULL) { printf("Error opening file!\n"); return 1; }
fprintf(fp, "%d %.2f\n", 101, 88.50);
fprintf(fp, "%d %.2f\n", 102, 92.00);
fclose(fp);                              /* Flush buffer & close write
stream */
/* Phase 2: Re-open and read back until EOF */
fp = fopen("marks.txt", "r");
if (fp == NULL) { printf("File not found!\n"); return 1; }
while (fscanf(fp, "%d %f", &roll, &marks) == 2) {   /* Checks 2 items
matched */
printf("Roll = %d, Marks = %.2f\n", roll, marks);
}
fclose(fp);
return 0;
}

### 4. Dynamic Memory Allocation (DMA)


#### 4.1 Introduction: Static vs. Dynamic Memory Allocation

- **Limitation of Static Allocation:** Standard arrays (int a[100];) fix size at compile time on the
Stack—wasting memory if underused or overflowing if exceeded.
- **Definition & Header:** DMA allocates, resizes, and releases exact memory blocks from the Heap
at run time using library functions declared in <stdlib.h> (malloc, calloc, realloc, free).

> 📊 **Table 4.1: Comparison Matrix — Static vs. Dynamic Memory Allocation**

Computational & Problem Solving in C • Unit-IV Study Notes

Feature Static Memory Allocation Dynamic Memory Allocation (DMA)
Allocation Time Compile time (fixed before execution) Run time (decided during execution)
Memory Segment Stack (local) or Data Segment
(global/static)
Heap memory segment
Resizability Impossible to grow or shrink Can grow or shrink anytime via
realloc()
Lifetime &
Cleanup
Automatically freed when scope exits Persists until free() (else Memory Leak)
C Process RAM Segments
High
Low
STACK (Local vars, Static) ↓
Free Growth Space
HEAP (malloc/calloc/realloc) ↑
DATA / BSS (Block Started by Symbol — uninitialized global & static)
TEXT / CODE (Instructions)
Heap Block States by DMA Function
- **malloc(12):** Single 12B Block (Garbage Values)
- **calloc(3, 4):** 0 0 0
3 Blocks × 4B = 12B (All Zero-Initialized)
- **realloc(p,20):** Old 12B Preserved +8B (Garbage)
- **Figure 4.1:** C Process Memory Architecture (Left) and Heap Block Mechanics for malloc, calloc, and
realloc (Right).

#### 4.2 Detailed Study of malloc(), calloc(), and realloc()

- **1. malloc() — Memory Allocation:** 
- **Syntax:** ptr = (cast_type *) malloc(size_in_bytes); (e.g., (int *) malloc(n *
sizeof(int))).
- **Working:** Allocates one single contiguous block of size_in_bytes bytes from the Heap;
returns void * or NULL on failure. Leaves bytes uninitialized (garbage); faster than
calloc().
2. calloc() — Contiguous Allocation:
- **Syntax:** ptr = (cast_type *) calloc(num_elements, size_of_each_element);
- **Working:** Takes two arguments and reserves num_elements × size_of_each_element
contiguous bytes, automatically zero-initializing every bit to 0. Slightly slower due to zero-fill
step.
3. realloc() — Re-Allocation (Resizing Heap Blocks):
- **Syntax:** new_ptr = (cast_type *) realloc(old_ptr, new_total_size_in_bytes);
- **Working:** Expands/shrinks in-place if adjacent heap RAM is free; otherwise allocates a new
block, copies existing data (`min(old, new)`, the smaller of old and new byte sizes), frees the old block, and returns the new base
address. Extra expanded bytes hold garbage.
Computational & Problem Solving in C • Unit-IV Study Notes

---

#### 💻 Working C Code Example: Structures: Member Access and Structure Padding

```c
#include <stdio.h>

struct Student {
    int id;        // 4 bytes
    char grade;    // 1 byte + 3 bytes padding
    float gpa;     // 4 bytes
};

int main() {
    struct Student s1 = {101, 'A', 3.85f};

    printf("Student ID:    %d\n", s1.id);
    printf("Student Grade: %c\n", s1.grade);
    printf("Student GPA:   %.2f\n", s1.gpa);
    printf("sizeof(struct Student): %zu bytes (with padding)\n", sizeof(s1)); // %zu formats sizeof's size_t integer
    return 0;
}
```

**Console Output:**
```text
Student ID:    101
Student Grade: A
Student GPA:   3.85
sizeof(struct Student): 12 bytes (with padding)
```


> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **Structure members are accessed using the dot (.) operator.**
- **Pointers to structures use the arrow (->) operator: ptr->id.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Assuming sizeof(struct) is strictly the sum of member sizes (compiler adds padding!).**
- **Comparing structure variables with == (illegal in C; compare field-by-field).**



---

<example level="easy" title="Easy: Zero-Initialized Heap Array with calloc()">
**Question:**
Write a C program using `calloc()` to allocate an array of 4 integers on the Heap, verify that all 4 elements are automatically initialized to `0`, assign `{10, 20}` to the first two, and print all 4 elements before freeing.

**Step-by-Step Solution:**
1. `calloc(4, sizeof(int))` allocates $4 \times 4 = 16$ bytes and sets every bit to `0`.
2. Assigning `p[0] = 10; p[1] = 20;` leaves `p[2] = 0, p[3] = 0`.
3. Always call `free(p); p = NULL;`.

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *p = (int *)calloc(4, sizeof(int));
    if (p == NULL) return 1;

    printf("Initial: %d %d %d %d\n", p[0], p[1], p[2], p[3]);
    p[0] = 10;
    p[1] = 20;
    printf("Updated: %d %d %d %d\n", p[0], p[1], p[2], p[3]);

    free(p);
    p = NULL;
    return 0;
}
```

**Expected Output:**
```text
Initial: 0 0 0 0
Updated: 10 20 0 0
```

<div class="example-answer-box">
🎯 **Verified Result:** `calloc()` zero-initializes all 4 elements (`0 0 0 0`), then updates to `10 20 0 0`.
</div>
</example>

<example level="medium" title="Medium: File Append Mode ('a') vs. Write Mode ('w')">
**Question:**
Write a C program that creates `"log.txt"` in `"w"` mode with `"Line 1\n"`, closes it, re-opens `"log.txt"` in `"a"` (append) mode to add `"Line 2\n"`, closes it, and then reads and prints all lines in `"r"` mode.

**Step-by-Step Solution:**
1. `"w"` mode creates (or truncates) `"log.txt"` and writes `Line 1`.
2. `"a"` mode preserves `Line 1` and appends `Line 2` at EOF.
3. `"r"` mode reads the file line-by-line with `fgets()` until `NULL`.

```c
#include <stdio.h>

int main(void) {
    FILE *fp = fopen("log.txt", "w");
    if (fp == NULL) return 1;
    fprintf(fp, "Line 1\n");
    fclose(fp);

    fp = fopen("log.txt", "a");
    if (fp == NULL) return 1;
    fprintf(fp, "Line 2\n");
    fclose(fp);

    fp = fopen("log.txt", "r");
    if (fp == NULL) return 1;
    char line[64];
    while (fgets(line, sizeof(line), fp) != NULL) {
        printf("%s", line);
    }
    fclose(fp);
    return 0;
}
```

**Expected Output:**
```text
Line 1
Line 2
```

<div class="example-answer-box">
🎯 **Verified Result:** Both `Line 1` and `Line 2` are preserved and printed.
</div>
</example>

<example level="hard" title="Hard: Dynamic Array of Structures via malloc() & realloc()">
**Question:**
Write a C program that dynamically allocates space for 2 `struct Item { int id; float cost; }` records using `malloc()`, populates them, resizes the array to 3 records using safe `realloc()` (via a temporary pointer), adds the 3rd item, and computes the total cost.

**Step-by-Step Solution:**
1. Allocate `2 * sizeof(struct Item)` on the Heap.
2. Populate `{1, 12.50}` and `{2, 27.50}`.
3. Resize safely with `struct Item *tmp = realloc(items, 3 * sizeof(struct Item));`.
4. Add `{3, 10.00}`. Total cost = $12.50 + 27.50 + 10.00 = 50.00$.

```c
#include <stdio.h>
#include <stdlib.h>

struct Item {
    int id;
    float cost;
};

int main(void) {
    struct Item *items = (struct Item *)malloc(2 * sizeof(struct Item));
    if (items == NULL) return 1;

    items[0] = (struct Item){1, 12.50f};
    items[1] = (struct Item){2, 27.50f};

    struct Item *tmp = (struct Item *)realloc(items, 3 * sizeof(struct Item));
    if (tmp == NULL) {
        free(items);
        return 1;
    }
    items = tmp;
    items[2] = (struct Item){3, 10.00f};

    float total = 0.0f;
    for (int i = 0; i < 3; i++) total += items[i].cost;
    printf("Total cost of 3 items = %.2f\n", total);

    free(items);
    items = NULL;
    return 0;
}
```

**Expected Output:**
```text
Total cost of 3 items = 50.00
```

<div class="example-answer-box">
🎯 **Verified Result:** `Total cost of 3 items = 50.00` with safe `realloc()` and `free()`.
</div>
</example>
