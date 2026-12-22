> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

- **WORKED EXAMPLE 1.2 (NUMERICAL):** 8086 FAR VS. HUGE POINTER PHYSICAL ADDRESS
NORMALIZATION

> 💡 **Formula: 20-bit Physical Address = (Segment × $16_{\text{dec}}$ [decimal 16]) + Offset = (Segment × 0x10 [hex 16]) +**

Offset

### 1. Far Pointer A = 0x1234:0x0025: Physical Address = 0x12340 + 0x0025 = 0x12365.


### 2. Far Pointer B = 0x1236:0x0005: Physical Address = 0x12360 + 0x0005 = 0x12365. (Same

byte in RAM, yet Far comparison A == B evaluates to False because raw 32-bit pairs differ!)

### 3. Normalized Huge Form of 0x12365: Top 4 hex digits = Segment (0x1236), last hex digit =

Offset (0x0005) ⇒  Both normalize uniquely to 0x1236:0x0005, so Huge comparison A == B
evaluates to True.

### 1.3 Pointer and Array Relationship

- **Array Decay Principle:** In C expressions, an array name automatically decays to a constant
pointer pointing to its first element (`arr ≡ &arr[0]`, where `≡` means "is equivalent to").
- **Equivalent Indexing Identities:** Given int a[5] and int *p = a;, element i can be accessed
- **identically via:** a[i] ≡ *(a + i) ≡ *(p + i) ≡ p[i] ≡ i[a].
- **Key Differences:** An array name is a non-modifiable constant (a++ is a compile error), whereas
a pointer variable is modifiable (p++ is valid). Also, sizeof(a) returns total array bytes (e.g., 20
B), while sizeof(p) returns pointer size (4/8 B).

### 1.4 Pointer to Array vs. Array of Pointers (High-Frequency Exam Topic)

- **Operator Precedence Rule:** Subscript [] has higher precedence than dereference *;
parentheses decide the declaration's meaning.
- **Pointer to an Array — int (*p)[3];:** p is a single pointer pointing to an entire 1D (one-dimensional) array of 3
integers. p + 1 jumps by the entire array size (3 × 4 = 12 bytes). Ideal for 2D (two-dimensional) matrix traversal
via *(*(p + i) + j).
- **Array of Pointers — int *p[3];:** p is an array holding 3 independent integer pointers (p[0],
p[1], p[2]). Ideal for storing variable-length strings (char *names[3] = {"CSE", "ECE",
"AI"};, e.g., Computer Science & Engineering, Electronics & Communication Engineering, Artificial Intelligence).

- **1. Pointer to Array:** int (*p)[3]

p (1 ptr) 10 20 30
Single 12-byte Array Block
p + 1 jumps by 12 bytes (3 × 4)
sizeof(p) = 4/8 bytes (1 pointer)

- **2. Array of Pointers:** int *p[3]

p[0]
p[1]
p[2]
a = 10 (0x100)
b = 20 (0x408)
c = 30 (0x920)
sizeof(p) = 3 × sizeof(int*) (3 pointers)
- **Figure 1.3:** Structural Memory Contrast Between a Pointer to an Array and an Array of Pointers.
Computational & Problem Solving in C • Unit-IV Study Notes


> 📊 **Table 1.2: Exam Comparison — Pointer to Array vs. Array of Pointers**

Feature Pointer to Array (int (*p)[N], for array size N) Array of Pointers (int *p[N])
Core Entity A single pointer pointing to an entire array of N
elements
An array containing N separate pointer
elements
Parentheses Mandatory around *p to override [] precedence Not required ([] binds tighter than *)
sizeof(p) Size of 1 pointer (4 B on 32-bit, 8 B on 64-bit) N × sizeof(int *)
p + 1
Jump
Skips N × sizeof(int) bytes (entire row) Skips sizeof(int *) bytes (next
pointer slot)
Typical Use 2D matrix row traversal Array of strings / jagged arrays

### 1.5 Functions Returning a Pointer

- **Definition & Syntax:** A C function can return a memory address using data_type
*function_name(parameter_list) { ... return ptr; }.
Critical Safety Warning (Stack Frame Rule): NEVER return the address of a local non-static
variable (int x = 10; return &x;). When the function exits, its stack frame is destroyed,
producing a Dangling Pointer.
Three Safe Patterns for Returning a Pointer:

### 1. Return a pointer to a static local variable (persists in Data Segment for program lifetime).


### 2. Return a pointer to dynamically allocated Heap memory (via malloc / calloc).


### 3. Return a pointer derived from an array/pointer passed as an argument by the caller.

- **WORKED EXAMPLE 1.3:** SAFE FUNCTION RETURNING A POINTER TO MAXIMUM ARRAY
ELEMENT
#include <stdio.h>
int *findMax(int *arr, int n) {          /* Returns int pointer safely
(caller's array) */
int *maxPtr = &arr[0];
for (int i = 1; i < n; i++) {
if (arr[i] > *maxPtr) maxPtr = &arr[i];
}
return maxPtr;
}
int main() {
int a[4] = {12, 45, 9, 31};
int *p = findMax(a, 4);
printf("Max Value = %d at Address = %p\n", *p, (void *)p); /* Output: 45
*/
return 0;
}
Computational & Problem Solving in C • Unit-IV Study Notes


### 2. Structures in C


### 2.1 Basics of Structure & Structure Members

- **Definition:** A structure (struct) is a user-defined heterogeneous composite data type that
groups logically related variables of different data types (called members or fields) under one
name (unlike homogeneous arrays).
- **Memory Allocation Rule:** Defining a struct template creates a blueprint and allocates zero
bytes. Memory is reserved only when a structure variable is declared.
- **Syntax & Structure Padding:** Each member receives a distinct slot in declaration order;
compilers may insert unused padding bytes for CPU (Central Processing Unit) word alignment, so $\text{sizeof}(\text{struct}) \ge \sum \text{sizeof}(\text{members})$ (where $\sum$ denotes summation over all members).
struct Student {              /* Blueprint (tag = Student); trailing semicolon
mandatory! */
int roll;                 /* Structure member 1 (4 bytes) */
char grade;               /* Structure member 2 (1 byte)  */
float cgpa;               /* Structure member 3 (4 bytes, Cumulative Grade Point Average) */
};
struct Student s1 = {101, 'A', 8.95};   /* Variable declaration + initialization
*/

### 2.2 Structure vs. Union

- **Core Architectural Difference:** In a struct, every member receives its own separate memory
block so all members store values simultaneously. In a union, all members share the exact same
starting memory address—the compiler allocates only enough space for the largest single
member, so only one member is valid at any instant.
- **Overwriting Behavior:** Assigning a value to a second union member overwrites the bit pattern of
the previous member. Ideal for memory-constrained embedded systems or variant records.
struct Record (Separate Memory Blocks)
int id
4 Bytes
ch pad 3B double sal
8 Bytes
0x100 0x104 0x108 0x110
Total Size = 16 Bytes (with alignment)
All 3 members active simultaneously
union Record (Shared Overlapping Block)
- **double sal (Bytes 0–7:** 8 Bytes)
int id (Bytes 0–3)
ch (Byte 0 only)
All start at 0x100!
Total Size = max(4, 1, 8) = 8 Bytes
Only 1 member valid at a time
- **Figure 2.1:** Memory Allocation Geometry of struct Record (Sum + Padding) vs. union Record
(Shared Largest Member).

> 📊 **Table 2.1: Comprehensive Comparison Matrix — Structure vs. Union**

Computational & Problem Solving in C • Unit-IV Study Notes

---

#### 💻 Working C Code Example: Pointer Arithmetic & Array Navigation

```c
#include <stdio.h>

int main() {
    int arr[] = {10, 20, 30, 40, 50};
    int *ptr = arr; // arr decays to &arr[0]

    printf("Traversing array via pointer arithmetic:\n");
    for (int i = 0; i < 5; i++) {
        printf("*(ptr + %d) = %d at address %p\n", i, *(ptr + i), (void*)(ptr + i));
    }
    return 0;
}
```

**Console Output:**
```text
Traversing array via pointer arithmetic:
*(ptr + 0) = 10 at address 0x7ffd50
*(ptr + 1) = 20 at address 0x7ffd54
*(ptr + 2) = 30 at address 0x7ffd58
*(ptr + 3) = 40 at address 0x7ffd5c
*(ptr + 4) = 50 at address 0x7ffd60
```


> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **Pointer arithmetic scales by sizeof(type): (ptr + 1) advances 4 bytes for int.**
- **arr[i] is syntactically equivalent to *(arr + i).**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Incrementing array name directly (arr++ is illegal; arr is a constant pointer).**
- **Subtracting pointers pointing to elements of different arrays.**



---

<example level="easy" title="Easy: Array-Pointer Equivalence (a[i] == *(p + i) == i[a])">
**Question:**
Write a C program verifying the indexing identities `a[2]`, `*(a + 2)`, `*(p + 2)`, `p[2]`, and `2[a]` for `int a[] = {5, 15, 25, 35};` and `int *p = a;`.

**Step-by-Step Solution:**
1. In C, `x[y]` is defined as `*((x) + (y))`.
2. Therefore `a[2]`, `*(a + 2)`, `*(p + 2)`, `p[2]`, and `2[a]` (`*(2 + a)`) all evaluate to the element at index 2, which is `25`.

```c
#include <stdio.h>

int main(void) {
    int a[] = {5, 15, 25, 35};
    int *p = a;

    printf("a[2]=%d, *(a+2)=%d, *(p+2)=%d, p[2]=%d, 2[a]=%d\n",
           a[2], *(a + 2), *(p + 2), p[2], 2[a]);
    return 0;
}
```

**Expected Output:**
```text
a[2]=25, *(a+2)=25, *(p+2)=25, p[2]=25, 2[a]=25
```

<div class="example-answer-box">
🎯 **Verified Result:** All five expressions evaluate to `25`.
</div>
</example>

<example level="medium" title="Medium: Pointer to Array (int (*p)[3]) vs. Array of Pointers (int *q[3])">
**Question:**
Write a C program demonstrating:
1. A **Pointer to Array** `int (*p)[3]` traversing a $2 \times 3$ matrix `mat` using `*(*(p + i) + j)`.
2. An **Array of Pointers** `const char *dept[3] = {"CSE", "ECE", "AI"};` printing each string.

**Step-by-Step Solution:**
1. `p = mat;` points to Row 0 (`int [3]`). `p + 1` advances by `3 * sizeof(int)` (12 bytes) to Row 1.
2. `dept` holds 3 separate `const char *` pointers to string literals.

```c
#include <stdio.h>

int main(void) {
    int mat[2][3] = {{1, 2, 3}, {4, 5, 6}};
    int (*p)[3] = mat;

    printf("Matrix via Pointer-to-Array:\n");
    for (int i = 0; i < 2; i++) {
        for (int j = 0; j < 3; j++) {
            printf("%d ", *(*(p + i) + j));
        }
        printf("\n");
    }

    const char *dept[3] = {"CSE", "ECE", "AI"};
    printf("Array of Pointers: %s, %s, %s\n", dept[0], dept[1], dept[2]);
    return 0;
}
```

**Expected Output:**
```text
Matrix via Pointer-to-Array:
1 2 3 
4 5 6 
Array of Pointers: CSE, ECE, AI
```

<div class="example-answer-box">
🎯 **Verified Result:** `int (*p)[3]` traverses rows `{1,2,3}` and `{4,5,6}`; `dept` prints `CSE, ECE, AI`.
</div>
</example>

<example level="hard" title="Hard: Safe Function Returning a Pointer (Minimum Element)">
**Question:**
Write a C function `int *findMin(int *arr, int n)` that safely returns a pointer to the minimum element in the caller's array `{42, 17, 89, 11, 63}`, and use the returned pointer in `main()` to update that minimum element to `0`.

**Step-by-Step Solution:**
1. Returning `&arr[minIdx]` is 100% safe because `arr` lives in `main()`'s stack frame, which outlives `findMin()`.
2. Minimum element is `11` at index `3`.
3. Dereferencing `*minPtr = 0;` mutates `arr[3]` in `main()` directly.

```c
#include <stdio.h>

int *findMin(int *arr, int n) {
    int *minPtr = &arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] < *minPtr) minPtr = &arr[i];
    }
    return minPtr;
}

int main(void) {
    int arr[] = {42, 17, 89, 11, 63};
    int *minPtr = findMin(arr, 5);
    printf("Min found = %d\n", *minPtr);
    *minPtr = 0;

    printf("Updated array: ");
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);
    printf("\n");
    return 0;
}
```

**Expected Output:**
```text
Min found = 11
Updated array: 42 17 89 0 63 
```

<div class="example-answer-box">
🎯 **Verified Result:** `Min found = 11` and mutating `*minPtr = 0` updates `arr[3]` to `0`.
</div>
</example>
