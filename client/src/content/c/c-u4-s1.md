> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

B.TECH (1ST YEAR) • COMPUTATIONAL & PROBLEM SOLVING IN C • UNIT-IV
Advanced Data Handling & Dynamic Memory
Management
Comprehensive, Point-Wise, Exam-Ready Technical Study Notes with Memory Diagrams, Formulas &
Worked Programs
- **Prescribed Unit-IV Syllabus:** 
- **Pointers:** Basics of pointers, Types of pointer (Null, Void, Wild, Dangling, Function, Near, Far, and Huge
Pointers), pointer and array, pointer to array, array of pointers, functions returning a pointer.
- **Structure:** Basics of structure, structure members, structure vs. union, accessing structure members,
nested structures, array of structures, structure and functions, structures and pointers.
- **File Handling:** Introduction about file, type of files, file operations (fopen, fscanf, fprintf, fclose).
- **Dynamic Memory Allocation:** Introduction, malloc, calloc, realloc.
- **UNIT-IV:** C PROGRAMMING MAP

### 1. Pointers

• Basics & Arithmetic
• 8 Pointer Types
• Ptr-to-Arr (Pointer-to-Array) vs Arr-of-Ptr (Array-of-Pointers)
• Func Returning Ptr

### 2. Structures

• Struct & Members
• Struct vs Union
• Nested & Array
• Functions & Pointers

### 3. File Handling

• Streams & FILE *
• Text vs Binary
• fopen & Modes
• fprintf, fscanf, fclose

### 4. Dynamic Memory

• Static vs Heap DMA (Dynamic Memory Allocation)
• malloc() Alloc
• calloc() Zero-Init
• realloc() Resizing
- **Figure 1.1:** Master Topic Architecture Map of Unit-IV (Computational & Problem Solving in C).

### 1. Pointers in C


### 1.1 Basics of Pointers & Memory Addressing

- **RAM Byte-Addressable Model:** Main memory (RAM — Random Access Memory) is a linear sequence of bytes, each with a
unique hexadecimal memory address. Declaring int x = 25; reserves sizeof(int)
contiguous bytes and binds x to its base address.
- **Definition of a Pointer:** A pointer is a derived variable storing the memory address of another
variable (or function) rather than an ordinary data value.
- **Declaration Syntax:** data_type *pointer_name; — the base data_type tells the compiler how
many bytes to read/write during dereferencing and pointer arithmetic.
- **Core Pointer Operators:** Address-of (&) returns a variable's base address (p = &x;);
Dereference (*) accesses/modifies the value at that address (*p = 50;).
Computational & Problem Solving in C • Unit-IV Study Notes

- **Pointer Size & Arithmetic Rules:** Every standard pointer occupies 2 B (bytes, 16-bit), 4 B (32-bit), or 8
B (64-bit) regardless of base type. Valid operations (for pointer `ptr`, integer offset `n`, and two pointers `ptr1, ptr2` in the same array): `ptr ± n`, `ptr++/ptr--`, and `ptr2 - ptr1` Adding/multiplying/dividing pointers is illegal.
Pointer Arithmetic Scaling Equations (Exam-Critical):

### 1. Address Increment/Decrement: New Address (ptr ± n) = Base Address ± ( n ×

sizeof(base_type) )

### 2. Pointer Difference (same array): (ptr2 − ptr1) = ( Address(ptr2) − Address(ptr1) ) ÷

sizeof(base_type)
Normal Variable (int x)
25
- **Address (&x):** 0x1004
Occupies 4 bytes (0x1004–1007)
Pointer Variable (int *p = &x)
0x1004
- **Address (&p):** 0x2000
*p fetches 25 | p+1 = 0x1008
points to (*p == 25)
p == &x == 0x1004 | *p == x == 25 | *(&x) == 25
- **Figure 1.2:** Memory Cell Model of a C Pointer Variable, Indirection (*p), and Address Scaling.
- **WORKED EXAMPLE 1.1 (NUMERICAL):** POINTER ARITHMETIC TRACE
- **Given:** On a 32-bit system (sizeof(int)=4, sizeof(double)=8, sizeof(char)=1), pointers
int *pi, double *pd, and char *pc all hold base address 1000. Compute pi + 3, pd + 2,
and pc - 4.
- **1. pi + 3:** 1000 + (3 × 4) = 1000 + 12 = 1012.
- **2. pd + 2:** 1000 + (2 × 8) = 1000 + 16 = 1016.
- **3. pc - 4:** 1000 − (4 × 1) = 1000 − 4 = 996.

### 1.2 Types of Pointers in C (All 8 Syllabus Categories)


- **1. Null Pointer:** Explicitly assigned NULL ((void *)0 in <stdio.h>/<stddef.h>), signifying it points

to no valid memory address. Used for safe initialization and error checking. Dereferencing triggers
a Segmentation Fault.

- **2. Void (Generic) Pointer:** Declared as void *ptr;. Holds the address of any data type (int,

- **float, struct). Rule:** Cannot be dereferenced directly—must be typecast first (e.g., *(int
*)ptr). Returned by malloc() and calloc().

- **3. Wild Pointer:** An uninitialized local pointer (e.g., int *p;) holding a random garbage address.

Writing via *p corrupts memory. Fix: initialize to NULL or a valid address immediately.

- **4. Dangling Pointer:** Points to memory that has already been freed (free()) or whose local stack

- **variable went out of scope. Fix:** set ptr = NULL; immediately after free(ptr).
Computational & Problem Solving in C • Unit-IV Study Notes


- **5. Function Pointer:** Stores the starting address of a function's executable code: int (*fp)(int,

int) = &add;; invoked via (*fp)(10, 20) or fp(10, 20). Used for callbacks and jump tables.

### 1.2 Types of Pointers in C (Continued: Legacy 16-bit Segmented Pointers)


### 6. Near Pointer (16-bit 8086 DOS [Disk Operating System] Model): A 2-byte (16-bit) pointer storing only an offset address

within the active 64 KB (Kilobytes) segment (in `0x` hexadecimal notation: `0x0000` to `0xFFFF`). Fast execution, but cannot access memory
beyond 64 KB.

### 7. Far Pointer (16-bit 8086 DOS Model): A 4-byte (32-bit) pointer storing both a 16-bit Segment

- **and 16-bit Offset (Segment:** Offset), accessing the entire 1 MB (Megabytes, $2^{20}$ bytes) RAM. Limitation: Not
- **normalized—two different Segment:** Offset pairs can point to the same physical byte, making
comparisons unreliable, and offset arithmetic wraps around at 64 KB.

### 8. Huge Pointer (16-bit 8086 DOS Model): Also a 4-byte (32-bit) Segment:Offset pointer covering

1 MB RAM, but automatically normalized after every arithmetic step so offset always stays in
0x0000–0x000F. Guarantees a unique address per physical byte, safe comparisons (==, <), and
arrays larger than 64 KB.

> 📊 **Table 1.1: Master Classification Matrix of All Eight Pointer Types in C**

Pointer Type Declaration Example Memory Size /
Range Key Characteristic / Rule
Null Pointer int *p = NULL; Arch-dependent
(4/8 B)
Points to address 0; safe sentinel; never
dereference
Void Pointer void *vp = &x; Arch-dependent
(4/8 B)
Generic address holder; requires typecast *
(int*)vp
Wild Pointer int *p; (uninit) Arch-dependent Holds garbage address; causes undefined
behavior/crash
Dangling
Pointer
free(p); (old addr) Arch-dependent Points to freed/out-of-scope RAM; fix via p =
NULL;
Function
Pointer
int (*fp)(int,
int);
Code pointer size Stores function entry address; enables
dynamic calls
Near Pointer int near *p; 2 Bytes (64 KB
max)
16-bit offset only inside current data segment
(16-bit DOS)
Far Pointer int far *p; 4 Bytes (1 MB
max)
- **Segment:** Offset; NOT normalized; wraps at 64
KB offset
Huge Pointer int huge *p; 4 Bytes (1 MB
max)
- **Segment:** Offset; normalized (offset 0–15);
crosses 64 KB
Computational & Problem Solving in C • Unit-IV Study Notes

---

#### 💻 Working C Code Example: Pointers Basics: Address-Of (&) and Dereferencing (*)

```c
#include <stdio.h>

int main() {
    int num = 42;
    int *ptr = &num; // ptr holds address of num

    printf("Value of num:        %d\n", num);
    printf("Address of num (&num): %p\n", (void*)&num);
    printf("Value of ptr:        %p\n", (void*)ptr);
    printf("Value pointed to (*ptr): %d\n", *ptr);

    *ptr = 99; // Mutating num via pointer
    printf("After *ptr = 99 -> num = %d\n", num);
    return 0;
}
```

**Console Output:**
```text
Value of num:        42
Address of num (&num): 0x7ffd40
Value of ptr:        0x7ffd40
Value pointed to (*ptr): 42
After *ptr = 99 -> num = 99
```


> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **Pointer size is platform-dependent: 4 bytes (32-bit), 8 bytes (64-bit).**
- **NULL pointer points to memory address 0 (safe sentinel value).**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Dereferencing uninitialized wild pointers (causes segmentation fault).**
- **Confusing pointer declaration (int *p) with dereferencing (*p = 10).**



---

<example level="easy" title="Easy: Void Pointer Typecasting & Safe NULL Check">
**Question:**
Write a C program that stores the address of an `int x = 25` and a `float y = 7.5f` sequentially in a single `void *vp` generic pointer, and prints both values using mandatory explicit typecasting. Also show a safe `NULL` pointer guard.

**Step-by-Step Solution:**
1. A `void *` pointer cannot be dereferenced directly (`*vp` is a compile error) because the compiler does not know the byte width or type.
2. Cast to `(int *)vp` before dereferencing for `x`, and `(float *)vp` for `y`.
3. Always check `if (p != NULL)` before dereferencing any nullable pointer.

```c
#include <stdio.h>

int main(void) {
    int x = 25;
    float y = 7.5f;
    void *vp;

    vp = &x;
    printf("Int via void*:   %d\n", *(int *)vp);

    vp = &y;
    printf("Float via void*: %.1f\n", *(float *)vp);

    int *p = NULL;
    printf("Safe NULL check: %s\n", (p == NULL) ? "Pointer is NULL" : "Valid");
    return 0;
}
```

**Expected Output:**
```text
Int via void*:   25
Float via void*: 7.5
Safe NULL check: Pointer is NULL
```

<div class="example-answer-box">
🎯 **Verified Result:** `Int via void*: 25`, `Float via void*: 7.5`, and `Pointer is NULL`.
</div>
</example>

<example level="medium" title="Medium: Pointer Arithmetic Difference & Byte Scaling">
**Question:**
Write a C program with `int arr[] = {10, 20, 30, 40, 50};`, `int *p1 = &arr[1];`, and `int *p2 = &arr[4];`. Print `p2 - p1` (element difference) and `(char *)p2 - (char *)p1` (exact byte difference).

**Step-by-Step Solution:**
1. `p1` points to index `1`, `p2` points to index `4`.
2. Pointer subtraction `p2 - p1` divides the byte difference by `sizeof(int)` (4 bytes): $(4 - 1) = 3$ elements.
3. Casting to `char *` (`sizeof(char) == 1`) gives the raw byte distance: $3 \times 4 = 12$ bytes.

```c
#include <stdio.h>

int main(void) {
    int arr[] = {10, 20, 30, 40, 50};
    int *p1 = &arr[1];
    int *p2 = &arr[4];

    printf("Element difference (p2 - p1) = %td\n", p2 - p1); // %td formats ptrdiff_t pointer difference
    printf("Byte difference    ((char*)p2 - (char*)p1) = %td\n",
           (char *)p2 - (char *)p1);
    return 0;
}
```

**Expected Output:**
```text
Element difference (p2 - p1) = 3
Byte difference    ((char*)p2 - (char*)p1) = 12
```

<div class="example-answer-box">
🎯 **Verified Result:** `Element difference = 3`, `Byte difference = 12` (assuming 4-byte `int`).
</div>
</example>

<example level="hard" title="Hard: Function Pointer Callback Dispatch">
**Question:**
Write a C program using a **Function Pointer** `int (*op)(int, int)` to dynamically invoke `add(12, 8)` and `mul(12, 8)` through a helper `compute(int a, int b, int (*op)(int, int))`.

**Step-by-Step Solution:**
1. Define `int add(int a, int b)` and `int mul(int a, int b)`.
2. `compute()` accepts a function pointer `int (*op)(int, int)` and invokes `op(a, b)`.
3. `compute(12, 8, add)` returns `20`; `compute(12, 8, mul)` returns `96`.

```c
#include <stdio.h>

int add(int a, int b) { return a + b; }
int mul(int a, int b) { return a * b; }

int compute(int a, int b, int (*op)(int, int)) {
    return op(a, b);
}

int main(void) {
    printf("Add via function pointer: %d\n", compute(12, 8, add));
    printf("Mul via function pointer: %d\n", compute(12, 8, mul));
    return 0;
}
```

**Expected Output:**
```text
Add via function pointer: 20
Mul via function pointer: 96
```

<div class="example-answer-box">
🎯 **Verified Result:** `Add via function pointer: 20` and `Mul via function pointer: 96`.
</div>
</example>
