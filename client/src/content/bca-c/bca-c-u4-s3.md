# Dynamic Memory Allocation (Heap Memory, `malloc`, `calloc`, `realloc`, `free` & Best Practices)
> 🟢 **BCA UNIT–IV • SECTION 3** | **Syllabus:** Understanding heap memory, use of `malloc`, `calloc`, `realloc`, and `free`, with examples and memory management best practices.

---

## 1. Understanding Heap Memory (Stack vs Heap)
- **Stack Memory:** Fixed size decided at compile time, managed automatically on function entry/exit (LIFO — Last-In, First-Out).
- **Heap Memory:** Dynamic pool managed explicitly at **runtime** via `<stdlib.h>` (Standard Library header). Used when sizes depend on user input (`n`) or when data must outlive the creating function.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 C RUNTIME MEMORY SEGMENTS (STACK VS HEAP)</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 680 140" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="140" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="30" y="34" width="135" height="72" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="97" y="64" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Text / Code</text><text x="97" y="84" text-anchor="middle" fill="#94a3b8" font-size="9.5">Machine Code</text>
      <rect x="180" y="34" width="135" height="72" rx="6" fill="#0f172a" stroke="#a855f7" stroke-width="1.8"/><text x="247" y="64" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">Data / BSS</text><text x="247" y="84" text-anchor="middle" fill="#94a3b8" font-size="9.5">static &amp; extern</text>
      <rect x="330" y="34" width="165" height="72" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="2"/><text x="412" y="60" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="700">Heap (Runtime) →</text><text x="412" y="82" text-anchor="middle" fill="#94a3b8" font-size="9.5">malloc / calloc / realloc</text>
      <rect x="510" y="34" width="140" height="72" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="580" y="60" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">← Stack (auto)</text><text x="580" y="82" text-anchor="middle" fill="#94a3b8" font-size="9.5">Locals &amp; call frames</text>
    </svg>
  </div>
</div>

---

## 2. Dynamic Memory Functions (`<stdlib.h>`)

| Function | Prototype &amp; Syntax | Initial Content | Failure Return | Primary Purpose |
| :--- | :--- | :--- | :--- | :--- |
| **`malloc()`** | `(int *)malloc(n * sizeof(int))` | **Garbage** | `NULL` | Allocates single contiguous raw block of `size` bytes. |
| **`calloc()`** | `(int *)calloc(n, sizeof(int))` | **Zero (`0`)** | `NULL` | Allocates `n` elements of equal size and zeros all bits. |
| **`realloc()`** | `(int *)realloc(ptr, newBytes)` | Preserves old bytes; new bytes uninitialized | `NULL` *(old block stays intact)* | Grows or shrinks an existing heap block. |
| **`free()`** | `free(ptr); ptr = NULL;` | N/A | N/A | Releases heap block back to the OS (Operating System) to prevent leaks. |

---

## 3. Memory Management Best Practices
1. **Always Check `NULL`:** Guard every allocation with `if (ptr == NULL) return 1;` before reading or writing.
2. **Eliminate Memory Leaks:** Free every allocated block once it is no longer needed.
3. **Prevent Dangling Pointers:** Assign `ptr = NULL;` immediately after `free(ptr);`.
4. **Safe `realloc()` Pattern:** Assign `realloc()` into a temporary pointer `tmp` first so the original `ptr` is never leaked if `realloc` returns `NULL`.
5. **Never Double-Free or Free Stack Memory:** Only pass pointers originally returned by `malloc`/`calloc`/`realloc` once to `free()`.

---

### 📝 Graded Worked Examples (Unit IV — Section 3)

<example level="easy" title="Easy: Dynamic Array Using malloc() and free()">
**Question:**
Allocate memory for `n = 4` integers on the heap using `malloc()`, assign `10, 20, 30, 40`, print their sum, and release memory cleanly.

**Step-by-Step Solution:**
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 4, sum = 0;
    int *arr = (int *)malloc(n * sizeof(int));
    if (arr == NULL) return 1;

    for (int i = 0; i < n; i++) {
        arr[i] = (i + 1) * 10;
        sum += arr[i];
    }
    printf("Sum = %d\n", sum);
    free(arr);
    arr = NULL;
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`Sum = 100`** with safe `free(arr); arr = NULL;`.
</div>
</example>

<example level="medium" title="Medium: Zero-Initialization via calloc() &amp; Safe realloc()">
**Question:**
Allocate $2$ integers using `calloc()`, verify initial zero values, store `5, 10`, resize safely to $4$ integers with `realloc()`, append `15, 20`, and free.

**Step-by-Step Solution:**
```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int *arr = (int *)calloc(2, sizeof(int));
    if (arr == NULL) return 1;
    printf("Initial: %d %d\n", arr[0], arr[1]); // 0 0

    arr[0] = 5; arr[1] = 10;
    int *tmp = (int *)realloc(arr, 4 * sizeof(int));
    if (tmp == NULL) {
        free(arr);
        return 1;
    }
    arr = tmp;
    arr[2] = 15; arr[3] = 20;

    for (int i = 0; i < 4; i++) printf("%d ", arr[i]);
    free(arr);
    arr = NULL;
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Outputs **`Initial: 0 0`** and **`5 10 15 20`** without risking leak on `realloc` failure.
</div>
</example>

<example level="hard" title="Hard: Dynamic Array of Structures on the Heap">
**Question:**
Dynamically allocate an array of `n = 3` `struct Book` records (`id`, `price`) using `malloc()`, compute total cost via pointer traversal, and free properly.

**Step-by-Step Solution:**
```c
#include <stdio.h>
#include <stdlib.h>

struct Book {
    int id;
    float price;
};

int main() {
    int n = 3;
    float total = 0.0f;
    struct Book *b = (struct Book *)malloc(n * sizeof(struct Book));
    if (b == NULL) return 1;

    for (int i = 0; i < n; i++) {
        (b + i)->id = 100 + i;
        (b + i)->price = 250.0f + i * 50.0f;
        total += (b + i)->price;
    }
    printf("Total Book Cost = %.2f\n", total);
    free(b);
    b = NULL;
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`Total Book Cost = 900.00`** with zero memory leaks.
</div>
</example>


```interactive_lab
{"type":"algo_memory_lab","preset":"pointer_dma","title":"Interactive C Stack vs Heap Memory & malloc()/free() Trace"}
```
