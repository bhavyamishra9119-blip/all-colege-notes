> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

4. **Safety Rule (`realloc`):** Capture the return value in a temporary pointer (`tmp = realloc(p, ...); if (tmp) p = tmp;`) so a `NULL` failure never loses `p` (preventing a Memory Leak). Always end with `free(p); p = NULL;`.

> 📊 **Table 4.2: High-Yield Exam Comparison — `malloc()` vs. `calloc()` vs. `realloc()`**

| Parameter | `malloc()` | `calloc()` | `realloc()` |
| :--- | :--- | :--- | :--- |
| **Full Name** | Memory Allocation | Contiguous Allocation | Re-Allocation |
| **Arguments** | 1 argument: `(total_bytes)` | 2 arguments: `(n, elem_size)` | 2 arguments: `(old_ptr, new_bytes)` |
| **Initial Value** | Garbage (uninitialized) | All bits initialized to Zero (`0`) | Old data preserved; extra bytes garbage |
| **Speed & Failure** | Faster; returns `NULL` on fail | Slightly slower; returns `NULL` | Relocates if needed; returns `NULL` (old intact) |

- **Worked Example 4.1 — Dynamic Array Creation (`calloc`) & Safe Resizing (`realloc`):**
  - **Numerical Check:** Initially allocate $n = 3$ integers ($3 \times 4 = 12\text{ bytes}$, all `0`), then resize to $new\_n = 5$ integers ($5 \times 4 = 20\text{ bytes}$, preserving the first 3 elements).

```c
#include <stdio.h>
#include <stdlib.h>

int main() {
    int n = 3, new_n = 5;
    int *arr = (int *) calloc(n, sizeof(int));       /* 12 bytes allocated, initialized to 0 */
    if (arr == NULL) return 1;

    arr[0] = 10; arr[1] = 20; arr[2] = 30;
    int *temp = (int *) realloc(arr, new_n * sizeof(int)); /* Safe resize to 20 bytes */
    if (temp == NULL) { free(arr); return 1; }
    arr = temp;

    arr[3] = 40; arr[4] = 50;
    for (int i = 0; i < new_n; i++) printf("%d ", arr[i]);  /* Output: 10 20 30 40 50 */

    free(arr);
    arr = NULL;                                      /* Prevents leak & dangling pointer */
    return 0;
}
```

### 5. High-Yield Quick-Revision Cheat Sheet (Exam Capsule)

#### 5.1 Master Formulas & Key Constants

- **Pointer Arithmetic:** `(ptr ± n) = Base_Addr ± (n * sizeof(base_type))`; `(p2 - p1) = (Addr2 - Addr1) / sizeof(base_type)`.
- **8086 Segmented Physical Address (Far / Huge):** $\text{Physical Address} = (\text{Segment} \times 16) + \text{Offset}$ (20-bit address = $1\text{ MB}$ max).
- **Array-Pointer Equivalence:** `a[i] ≡ *(a + i) ≡ *(p + i) ≡ p[i]`; 2D array: `a[i][j] ≡ *(*(a + i) + j)`.
- **Pointer Size Constants:** 16-bit = $2\text{ B}$; 32-bit = $4\text{ B}$; 64-bit = $8\text{ B}$ (`near` = $2\text{ B}$, `far`/`huge` = $4\text{ B}$).
- **Structure vs. Union Size:** $\text{sizeof}(\text{struct}) \ge \sum \text{sizeof}(\text{members})$ (with padding); $\text{sizeof}(\text{union}) = \max(\text{sizeof}(\text{members}))$ (largest member size).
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

---

#### 💻 Working C Code Example: Unions: Shared Memory Space vs Structures

```c
#include <stdio.h>

union Data {
    int i;
    float f;
    char str[20];
};

int main() {
    union Data data;
    printf("sizeof(union Data): %zu bytes (size of largest member)\n", sizeof(data));

    data.i = 100;
    printf("data.i = %d\n", data.i);

    data.f = 3.14f; // Overwrites integer data
    printf("data.f = %.2f (data.i is now corrupted: %d)\n", data.f, data.i);
    return 0;
}
```

**Console Output:**
```text
sizeof(union Data): 20 bytes (size of largest member)
data.i = 100
data.f = 3.14 (data.i is now corrupted: 1078523331)
```


> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **All union members share the exact same starting memory address.**
- **Union size equals the size of its largest data member.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Attempting to read from a member other than the one most recently written.**
- **Using unions when concurrent access to all fields is needed (use struct).**



---

<example level="easy" title="Easy: Union Memory Sharing & Size Calculation">
**Question:**
Define `union Packet { char tag; int code; double value; };`, print `sizeof(union Packet)` (on a 64-bit system where `double` is 8 bytes), assign `pkt.code = 404;`, and print `pkt.code`.

**Step-by-Step Solution:**
1. A union's size equals the size of its largest member (`double value` = 8 bytes).
2. All members share the same base address, so `pkt.code` holds `404` cleanly as long as it is the most recently written member.

```c
#include <stdio.h>

union Packet {
    char tag;
    int code;
    double value;
};

int main(void) {
    union Packet pkt;
    pkt.code = 404;
    printf("sizeof(union Packet) = %zu bytes\n", sizeof(pkt));
    printf("pkt.code = %d\n", pkt.code);
    return 0;
}
```

**Expected Output:**
```text
sizeof(union Packet) = 8 bytes
pkt.code = 404
```

<div class="example-answer-box">
🎯 **Verified Result:** `sizeof(union Packet) = 8 bytes` and `pkt.code = 404`.
</div>
</example>

<example level="medium" title="Medium: Tagged Union (struct + union) for Variant Data">
**Question:**
In real C systems, a `union` is paired with a type tag inside a `struct` so you always know which union member is currently valid. Write a C program implementing a tagged union `struct Variant` that safely prints either an `int` or a `float`.

**Step-by-Step Solution:**
1. Define `struct Variant { int isFloat; union { int i; float f; } val; };`.
2. When `isFloat == 0`, read `val.i`; when `isFloat == 1`, read `val.f`.
3. This prevents reading a corrupted/overwritten union member.

```c
#include <stdio.h>

struct Variant {
    int isFloat;
    union {
        int i;
        float f;
    } val;
};

void printVariant(struct Variant v) {
    if (v.isFloat) printf("Float: %.2f\n", v.val.f);
    else printf("Int:   %d\n", v.val.i);
}

int main(void) {
    struct Variant a = {0, .val.i = 42};
    struct Variant b = {1, .val.f = 9.75f};
    printVariant(a);
    printVariant(b);
    return 0;
}
```

**Expected Output:**
```text
Int:   42
Float: 9.75
```

<div class="example-answer-box">
🎯 **Verified Result:** Tagged union safely prints `Int: 42` and `Float: 9.75`.
</div>
</example>

<example level="hard" title="Hard: Safe realloc() Growth Loop & Shrinking Heap Block">
**Question:**
Write a C program that starts with a `malloc()` block of 2 integers `{10, 20}`, expands it to 4 integers `{10, 20, 30, 40}` using safe `realloc()`, then shrinks it to 3 integers `{10, 20, 30}`, and prints the sum of the final 3 elements.

**Step-by-Step Solution:**
1. Always capture `realloc()` in a temporary pointer `int *tmp` before overwriting `arr`.
2. Shrinking from 4 to 3 preserves the first 3 elements `{10, 20, 30}`.
3. Sum = $10 + 20 + 30 = 60$.

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = (int *)malloc(2 * sizeof(int));
    if (arr == NULL) return 1;
    arr[0] = 10; arr[1] = 20;

    int *tmp = (int *)realloc(arr, 4 * sizeof(int));
    if (tmp == NULL) { free(arr); return 1; }
    arr = tmp;
    arr[2] = 30; arr[3] = 40;

    tmp = (int *)realloc(arr, 3 * sizeof(int));
    if (tmp == NULL) { free(arr); return 1; }
    arr = tmp;

    int sum = 0;
    for (int i = 0; i < 3; i++) sum += arr[i];
    printf("Final 3-element sum = %d\n", sum);

    free(arr);
    arr = NULL;
    return 0;
}
```

**Expected Output:**
```text
Final 3-element sum = 60
```

<div class="example-answer-box">
🎯 **Verified Result:** `Final 3-element sum = 60` after safe expansion and shrinking.
</div>
</example>
