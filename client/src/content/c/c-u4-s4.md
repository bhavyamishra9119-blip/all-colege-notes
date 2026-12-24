> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

> 📊 **Table 3.2: Standard File Opening Modes in `fopen()`**

| Mode | Permitted Operation | If File Already Exists | If File Does NOT Exist |
| :--- | :--- | :--- | :--- |
| **`"r"`** | Read only | Opens at start; preserves content | Returns `NULL` (does not create) |
| **`"w"`** | Write only | Erases (truncates) content to 0 bytes | Creates a new empty file |
| **`"a"`** | Append (write at end) | Preserves content; writes at EOF | Creates a new empty file |
| **`"r+"`** | Read & Write (update) | Opens at start; preserves content | Returns `NULL` |
| **`"w+"`** | Read & Write | Erases existing content to 0 bytes | Creates a new empty file |
| **`"a+"`** | Read & Append | Reads from start; appends at EOF | Creates a new empty file |

- **Worked Example 3.1 — Complete C Program Using `fopen`, `fprintf`, `fscanf`, and `fclose`:**

```c
#include <stdio.h>

int main() {
    FILE *fp;
    int roll;
    float marks;

    /* Phase 1: Write formatted student records to disk */
    fp = fopen("marks.txt", "w");
    if (fp == NULL) { printf("Error opening file!\n"); return 1; }
    fprintf(fp, "%d %.2f\n", 101, 88.50);
    fprintf(fp, "%d %.2f\n", 102, 92.00);
    fclose(fp);                              /* Flush buffer & close write stream */

    /* Phase 2: Re-open and read back until EOF */
    fp = fopen("marks.txt", "r");
    if (fp == NULL) { printf("File not found!\n"); return 1; }
    while (fscanf(fp, "%d %f", &roll, &marks) == 2) {   /* Checks 2 items matched */
        printf("Roll = %d, Marks = %.2f\n", roll, marks);
    }
    fclose(fp);
    return 0;
}
```

### 4. Dynamic Memory Allocation (DMA)

#### 4.1 Introduction: Static vs. Dynamic Memory Allocation

- **Limitation of Static Allocation:** Standard arrays (e.g., `int a[100];`) fix their size at compile time on the Stack—wasting memory if underused or overflowing if exceeded.
- **Definition & Header:** **DMA** (Dynamic Memory Allocation) allocates, resizes, and releases exact memory blocks from the Heap at run time using library functions declared in `<stdlib.h>` (`malloc`, `calloc`, `realloc`, `free`).

> 📊 **Table 4.1: Comparison Matrix — Static vs. Dynamic Memory Allocation**

| Feature | Static Memory Allocation | Dynamic Memory Allocation (DMA) |
| :--- | :--- | :--- |
| **Allocation Time** | Compile time (fixed before execution) | Run time (decided during execution) |
| **Memory Segment** | Stack (local) or Data Segment (global/static) | Heap memory segment |
| **Resizability** | Impossible to grow or shrink | Can grow or shrink anytime via `realloc()` |
| **Lifetime & Cleanup** | Automatically freed when scope exits | Persists until `free()` (else Memory Leak) |

```interactive_lab
{"type":"algo_memory_lab","preset":"pointer_dma","title":"Interactive C Stack vs Heap Memory & malloc()/free() Trace"}
```

```mermaid
flowchart LR
    subgraph MEM["C Process RAM Segments (High to Low)"]
        M1["STACK: Local vars, Static frames (grows down)"]
        M2["Free Growth Space"]
        M3["HEAP: malloc, calloc, realloc (grows up)"]
        M4["DATA / BSS: Global & Static vars"]
        M5["TEXT / CODE: Compiled Instructions"]
        M1 --- M2 --- M3 --- M4 --- M5
    end

    subgraph DMA["Heap Block States by DMA Function"]
        D1["malloc(12): Single 12B Block (Garbage Values)"]
        D2["calloc(3, 4): 3 Blocks x 4B = 12B (All Zero-Initialized)"]
        D3["realloc(p, 20): Old 12B Preserved + 8B (Garbage)"]
    end

    style MEM fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style DMA fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style M1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style M2 fill:#f8fafc,stroke:#94a3b8,color:#334155
    style M3 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style M4 fill:#fef3c7,stroke:#d97706,color:#78350f
    style M5 fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    style D1 fill:#fef3c7,stroke:#d97706,color:#78350f
    style D2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style D3 fill:#faf5ff,stroke:#9333ea,color:#581c87
```

> 🖼️ **Figure 4.1:** C Process Memory Architecture (Left) and Heap Block Mechanics for `malloc`, `calloc`, and `realloc` (Right).

#### 4.2 Detailed Study of `malloc()`, `calloc()`, and `realloc()`

1. **`malloc()` — Memory Allocation:**
   - **Syntax:** `ptr = (cast_type *) malloc(size_in_bytes);` (e.g., `(int *) malloc(n * sizeof(int))`).
   - **Working:** Allocates one single contiguous block of `size_in_bytes` bytes from the Heap; returns `void *` on success or `NULL` on failure. Leaves bytes uninitialized (garbage), making it faster than `calloc()`.
2. **`calloc()` — Contiguous Allocation:**
   - **Syntax:** `ptr = (cast_type *) calloc(num_elements, size_of_each_element);`
   - **Working:** Takes two arguments and reserves `num_elements * size_of_each_element` contiguous bytes, automatically zero-initializing every bit to `0`. Slightly slower due to the zero-fill step.
3. **`realloc()` — Re-Allocation (Resizing Heap Blocks):**
   - **Syntax:** `new_ptr = (cast_type *) realloc(old_ptr, new_total_size_in_bytes);`
   - **Working:** Expands or shrinks the block in-place if adjacent heap RAM is free; otherwise allocates a new block, copies existing data ($\min(\text{old}, \text{new})$ bytes), frees the old block, and returns the new base address. Extra expanded bytes hold garbage.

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
<step-diagrams title="Heap Lifecycle: malloc(), Safe realloc(), and free()" badge="4-STEP HEAP">
  <step label="malloc(2×8B)" summary="malloc(16) reserves 2 uninitialized struct Item slots (16 bytes) on the Heap at 0x5000">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">1. malloc(2 * sizeof(struct Item)) → 16 Uninitialized Heap Bytes</text>
      <rect x="35" y="54" width="135" height="96" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="102" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1e3a8a">STACK (main)</text>
      <rect x="50" y="90" width="105" height="44" rx="5" fill="#ffffff" stroke="#2563eb"/>
      <text x="102" y="108" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#1d4ed8">items</text>
      <text x="102" y="124" text-anchor="middle" font-family="monospace" font-size="10" fill="#0f172a">0x5000</text>
      <line x1="170" y1="112" x2="232" y2="112" stroke="#2563eb" stroke-width="2.4"/>
      <polygon points="238,112 229,107 229,117" fill="#2563eb"/>
      <rect x="242" y="46" width="305" height="118" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.8"/>
      <text x="394" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#581c87">HEAP SEGMENT (16 Bytes Allocated)</text>
      <rect x="262" y="82" width="125" height="58" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <rect x="398" y="82" width="125" height="58" rx="5" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
      <text x="324" y="106" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="800" fill="#92400e">items[0]</text>
      <text x="324" y="124" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#b45309">? | ? (Garbage)</text>
      <text x="460" y="106" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="800" fill="#92400e">items[1]</text>
      <text x="460" y="124" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#b45309">? | ? (Garbage)</text>
      <text x="324" y="154" text-anchor="middle" font-family="monospace" font-size="9" fill="#64748b">0x5000 (8B)</text>
      <text x="460" y="154" text-anchor="middle" font-family="monospace" font-size="9" fill="#64748b">0x5008 (8B)</text>
    </svg>
  </step>
  <step label="Populate [0..1]" summary="Write {1, 12.50} and {2, 27.50} into Heap slots 0 and 1 before resizing">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#c2410c">2. Populate Initial 2 Records in Heap Block 0x5000</text>
      <rect x="35" y="54" width="135" height="96" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="102" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1e3a8a">STACK</text>
      <rect x="50" y="90" width="105" height="44" rx="5" fill="#ffffff" stroke="#2563eb"/>
      <text x="102" y="108" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#1d4ed8">items</text>
      <text x="102" y="124" text-anchor="middle" font-family="monospace" font-size="10" fill="#0f172a">0x5000</text>
      <line x1="170" y1="112" x2="232" y2="112" stroke="#2563eb" stroke-width="2.4"/>
      <polygon points="238,112 229,107 229,117" fill="#2563eb"/>
      <rect x="242" y="46" width="305" height="118" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="394" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#14532d">HEAP SEGMENT (Populated)</text>
      <rect x="262" y="82" width="125" height="58" rx="5" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
      <rect x="398" y="82" width="125" height="58" rx="5" fill="#ffffff" stroke="#16a34a" stroke-width="1.8"/>
      <text x="324" y="104" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#15803d">id=1 | 12.50</text>
      <text x="324" y="124" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#475569">items[0]</text>
      <text x="460" y="104" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#15803d">id=2 | 27.50</text>
      <text x="460" y="124" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#475569">items[1]</text>
      <text x="394" y="154" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#166534">Full 16B used — need 3rd slot!</text>
    </svg>
  </step>
  <step label="Safe realloc(3)" summary="tmp = realloc(items, 24) preserves items[0..1], adds 8B slot, and avoids NULL overwrite">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#581c87">3. Safe realloc(items, 3 * 8B): Copies Old 16B + Appends 8B Slot</text>
      <rect x="35" y="42" width="170" height="44" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-dasharray="4,3"/>
      <text x="120" y="61" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#64748b">Old 0x5000 (16B)</text>
      <text x="120" y="76" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" fill="#dc2626">Freed if relocated</text>
      <path d="M 208 64 L 245 64" fill="none" stroke="#9333ea" stroke-width="2.2"/>
      <polygon points="252,64 243,59 243,69" fill="#9333ea"/>
      <text x="229" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="8.5" font-weight="800" fill="#6b21a8">copy</text>
      <rect x="35" y="106" width="170" height="62" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="120" y="128" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#1e3a8a">tmp != NULL</text>
      <text x="120" y="148" text-anchor="middle" font-family="monospace" font-size="10" fill="#1d4ed8">items = tmp (0x6000)</text>
      <rect x="256" y="42" width="295" height="126" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="1.8"/>
      <text x="403" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#581c87">RESIZED HEAP BLOCK (24 Bytes at 0x6000)</text>
      <rect x="268" y="78" width="84" height="58" rx="5" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <rect x="360" y="78" width="84" height="58" rx="5" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <rect x="452" y="78" width="86" height="58" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
      <text x="310" y="102" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#15803d">id=1</text>
      <text x="310" y="120" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#14532d">12.50</text>
      <text x="402" y="102" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#15803d">id=2</text>
      <text x="402" y="120" text-anchor="middle" font-family="monospace" font-size="9.5" fill="#14532d">27.50</text>
      <text x="495" y="102" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="800" fill="#1d4ed8">id=3</text>
      <text x="495" y="120" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="800" fill="#1e3a8a">10.00</text>
      <text x="403" y="155" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#6b21a8">Preserved [0..1] + Newly Assigned [2]</text>
    </svg>
  </step>
  <step label="Sum &amp; free()" summary="Total = 12.50 + 27.50 + 10.00 = 50.00; free(items) + items = NULL prevents leaks &amp; dangling ptrs">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">4. Compute Total (50.00) and Release Heap via free(items)</text>
      <rect x="40" y="54" width="235" height="110" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="157" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">Cost Summation Loop</text>
      <text x="157" y="102" text-anchor="middle" font-family="monospace" font-size="10" fill="#0f172a">12.50 + 27.50 + 10.00</text>
      <text x="157" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="16" font-weight="800" fill="#15803d">Total = 50.00</text>
      <rect x="305" y="54" width="235" height="110" rx="8" fill="#fef2f2" stroke="#dc2626" stroke-width="1.8"/>
      <text x="422" y="78" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#991b1b">Safe Heap Cleanup</text>
      <text x="422" y="102" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#b91c1c">free(items);  // Release 24B</text>
      <text x="422" y="124" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#15803d">items = NULL; // No dangling</text>
      <text x="422" y="148" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" fill="#475569">Zero memory leak on exit</text>
    </svg>
  </step>
</step-diagrams>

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
