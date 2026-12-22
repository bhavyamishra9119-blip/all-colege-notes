# Pointers (Fundamentals, Arithmetic, Types, Arrays, Double Pointers & Storage Classes)
> 🟢 **BCA UNIT–IV • SECTION 1** | **Syllabus:** Fundamentals of pointers, pointer arithmetic, Types of pointer (Null, Void, Wild, Dangling, Function Pointer, Near, Far, and Huge Pointers), pointers with arrays, array of pointers, double pointers, functions returning pointers, pointers and storage classes.

---

## 1. Fundamentals of Pointers & Pointer Arithmetic
- **Definition:** A **pointer** is a variable that stores the **memory address** of another variable of a compatible data type (`int *ptr = &x;`).
- **Operators:**
  - **`&` (Address-of):** Fetches the RAM (Random Access Memory) address of a variable.
  - **`*` (Dereference / Indirection):** Reads or writes the value located at the pointer's stored address.
- **Pointer Size:** Always $4$ bytes (32-bit) or $8$ bytes (64-bit) regardless of base type.
- **Pointer Arithmetic:** Scales automatically by $\text{sizeof}(\text{data\_type})$ bytes (where $p, p_1, p_2$ are pointers of the same `data_type` and $n$ is an integer element offset):
  $$\text{Address}(p + n) = \text{Address}(p) + \left(n \times \text{sizeof}(\text{data\_type})\right)$$
  $$\text{Element Distance} = \frac{\text{Address}(p_2) - \text{Address}(p_1)}{\text{sizeof}(\text{data\_type})}$$
  *(Valid: `p++`, `p--`, `p + n`, `p - n`, `p2 - p1`, `<, ==`. Illegal: `p1 + p2`, `p * 2`, `p / 2`.)*

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 POINTER MEMORY MODEL &amp; DOUBLE POINTER INDIRECTION</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 720 145" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="145" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="28" y="34" width="155" height="72" rx="8" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="105" y="54" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">Double Ptr: **pp</text>
      <text x="105" y="75" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">0x2004</text>
      <text x="105" y="94" text-anchor="middle" fill="#94a3b8" font-size="10">Addr: 0x3008</text>
      <line x1="183" y1="70" x2="262" y2="70" stroke="#a855f7" stroke-width="2.2"/><polygon points="258,64 269,70 258,76" fill="#a855f7"/>
      <text x="225" y="58" text-anchor="middle" fill="#d8b4fe" font-size="10.5" font-weight="700">*pp</text>
      <rect x="272" y="34" width="155" height="72" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="349" y="54" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">Pointer: *ptr</text>
      <text x="349" y="75" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">0x1000</text>
      <text x="349" y="94" text-anchor="middle" fill="#94a3b8" font-size="10">Addr: 0x2004</text>
      <line x1="427" y1="70" x2="506" y2="70" stroke="#22c55e" stroke-width="2.2"/><polygon points="502,64 513,70 502,76" fill="#22c55e"/>
      <text x="470" y="58" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">*ptr / **pp</text>
      <rect x="516" y="34" width="165" height="72" rx="8" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="598" y="54" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Variable: x</text>
      <text x="598" y="75" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">25 → 50</text>
      <text x="598" y="94" text-anchor="middle" fill="#94a3b8" font-size="10">Addr: 0x1000</text>
    </svg>
  </div>
</div>

---

## 2. All 8 Types of Pointers in C

| Pointer Type | Definition &amp; Behavior | Syntax / Example | Safety / Key Rule |
| :--- | :--- | :--- | :--- |
| **1. Null Pointer** | Points to `NULL` (`0`), i.e., no valid object. | `int *p = NULL;` | Always check `if (p != NULL)` before `*p`. |
| **2. Void Pointer** | Generic pointer holding any data type's address. | `void *vp = &x;` | Typecast before dereferencing: `*(int *)vp`. |
| **3. Wild Pointer** | **Uninitialized** pointer with garbage address. | `int *p;` | Dangerous crash risk; initialize to `NULL`. |
| **4. Dangling Pointer** | Points to freed or out-of-scope memory. | `free(p);` *(without `p=NULL`)* | Set `p = NULL;` right after `free(p);`. |
| **5. Function Pointer** | Stores entry code address of a function. | `int (*fp)(int,int) = add;` | Invoked via `fp(3, 4)` for callbacks. |
| **6. Near Pointer** | 16-bit offset within $64\text{ KB}$ (Kilobytes) DOS (Disk Operating System) segment. | `char near *p;` | Legacy 16-bit ($2$ bytes). |
| **7. Far Pointer** | 32-bit unnormalized `Seg:Off` (Segment:Offset) across $1\text{ MB}$ (Megabyte). | `char far *p;` | Legacy 16-bit ($4$ bytes); `==` can fail. |
| **8. Huge Pointer** | 32-bit normalized `Seg:Off` across $1\text{ MB}$. | `char huge *p;` | Legacy 16-bit ($4$ bytes); safe arithmetic &amp; `==`. |

---

## 3. Pointers with Arrays, Array of Pointers, Double Pointers & Storage Classes
- **1D & 2D Array Pointer Notation:** `a[i] == *(a + i)` and `m[i][j] == *(*(m + i) + j)`.
- **Array of Pointers:** `char *names[3] = {"C", "DBMS", "OS"};` stores compact pointers to strings.
- **Double Pointer (`**pp`):** Points to another pointer (`int **pp = &ptr;`), letting functions modify a caller's pointer.
- **Functions Returning Pointers:** Never return `&local_auto_var`; return pointers only to `static`, global (`extern`), caller-passed, or heap-allocated memory.
- **Pointers & Storage Classes:**
  - **`auto`**: Stack memory — pointer becomes dangling after block exits.
  - **`register`**: CPU (Central Processing Unit) register — `&regVar` is a **compile error** (no RAM address).
  - **`static` / `extern`**: Data/BSS (Block Started by Symbol — uninitialized globals/statics) segment — pointer stays **valid** for the entire program lifetime.

---

### 📝 Graded Worked Examples (Unit IV — Section 1)

<example level="easy" title="Easy: Pointer Arithmetic &amp; Element Distance">
**Question:**
An integer array `int a[5] = {10, 20, 30, 40, 50};` starts at base address `2000` (`sizeof(int) = 4`). For `int *p1 = &a[1]` and `int *p2 = &a[4]`, find `p1`, `p2`, `*(p1 + 2)`, and `p2 - p1`.

**Step-by-Step Solution:**
1. `p1 = 2000 + (1 * 4) = 2004`; `p2 = 2000 + (4 * 4) = 2016`.
2. `*(p1 + 2) = a[3] = 40` at address `2012`.
3. `p2 - p1 = (2016 - 2004) / 4 = 3` elements.

<div class="example-answer-box">
🎯 **Verified Result:** `p1 = 2004`, `p2 = 2016`, `*(p1 + 2) = 40`, `p2 - p1 = 3`.
</div>
</example>

<example level="medium" title="Medium: Void Pointer, Double Pointer &amp; Function Pointer">
**Question:**
Write a C program demonstrating `void *` typecasting, modifying a pointer with `int **pp`, and invoking `sum(int, int)` via a function pointer.

**Step-by-Step Solution:**
```c
#include <stdio.h>

void redirect(int **pp, int *target) { *pp = target; }
int sum(int a, int b) { return a + b; }

int main() {
    int a = 15, c = 99;
    float b = 3.5f;
    void *vp = &a;
    printf("int = %d\n", *(int *)vp);
    vp = &b;
    printf("float = %.1f\n", *(float *)vp);

    int *ptr = &a;
    redirect(&ptr, &c);
    printf("Redirected *ptr = %d\n", *ptr);

    int (*fp)(int, int) = sum;
    printf("sum(12, 8) = %d\n", fp(12, 8));
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Output is **`15`**, **`3.5`**, **`99`**, and **`20`**.
</div>
</example>

<example level="hard" title="Hard: Function Returning Pointer Without Dangling Trap">
**Question:**
Write `int* getMax(int *arr, int n)` returning a pointer to the maximum element of `arr`, and explain why returning `&localVar` fails.

**Step-by-Step Solution:**
1. Returning `&localVar` leaves a dangling pointer because the stack frame is popped on return.
2. Returning `maxPtr` inside caller-owned `arr` is always safe.
```c
#include <stdio.h>

int* getMax(int *arr, int n) {
    int *maxPtr = arr;
    for (int i = 1; i < n; i++) {
        if (*(arr + i) > *maxPtr) maxPtr = arr + i;
    }
    return maxPtr;
}

int main() {
    int nums[5] = {14, 67, 23, 89, 41};
    printf("Max = %d\n", *getMax(nums, 5));
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`Max = 89`** safely with zero dangling reference.
</div>
</example>
