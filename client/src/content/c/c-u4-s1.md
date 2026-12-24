> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

## Unit-IV: Advanced Data Handling & Dynamic Memory Management

```mermaid
flowchart TD
    Root["UNIT-IV: Pointers, Structures, Files & Dynamic Memory"]

    M1["1. Pointers in C"]
    M2["2. Structures & Unions"]
    M3["3. File Handling"]
    M4["4. Dynamic Memory Allocation"]

    S1A["1.1 Basics, & and * Operators, Scaling"]
    S1B["1.2 8 Pointer Types & Matrix"]
    S1C["1.3 Arrays, Ptr-to-Arr vs Arr-of-Ptr"]
    S1D["1.4 Functions Returning Pointers"]

    S2A["2.1 Struct Blueprint & Padding"]
    S2B["2.2 Struct vs Union Memory"]
    S2C["2.3 Dot vs Arrow & Nesting"]
    S2D["2.4 Array of Structs & Functions"]

    S3A["3.1 Streams & FILE Pointer"]
    S3B["3.2 Text vs Binary Files"]
    S3C["3.3 Modes: r, w, a, r+, w+, a+"]
    S3D["3.4 fopen, fprintf, fscanf, fclose"]

    S4A["4.1 Static Stack vs Heap DMA"]
    S4B["4.2 malloc and calloc"]
    S4C["4.3 Safe realloc Resizing"]
    S4D["4.4 free and Leak Prevention"]

    Root --> M1
    Root --> M2
    Root --> M3
    Root --> M4

    M1 --> S1A
    S1A --> S1B
    S1B --> S1C
    S1C --> S1D

    M2 --> S2A
    S2A --> S2B
    S2B --> S2C
    S2C --> S2D

    M3 --> S3A
    S3A --> S3B
    S3B --> S3C
    S3C --> S3D

    M4 --> S4A
    S4A --> S4B
    S4B --> S4C
    S4C --> S4D

    style Root fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style M1 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style M2 fill:#fef3c7,stroke:#d97706,color:#78350f
    style M3 fill:#ffedd5,stroke:#ea580c,color:#7c2d12
    style M4 fill:#f3e8ff,stroke:#9333ea,color:#581c87

    style S1A fill:#ecfdf5,stroke:#22c55e,color:#14532d
    style S1B fill:#ecfdf5,stroke:#22c55e,color:#14532d
    style S1C fill:#ecfdf5,stroke:#22c55e,color:#14532d
    style S1D fill:#ecfdf5,stroke:#22c55e,color:#14532d

    style S2A fill:#fffbeb,stroke:#f59e0b,color:#78350f
    style S2B fill:#fffbeb,stroke:#f59e0b,color:#78350f
    style S2C fill:#fffbeb,stroke:#f59e0b,color:#78350f
    style S2D fill:#fffbeb,stroke:#f59e0b,color:#78350f

    style S3A fill:#fff7ed,stroke:#f97316,color:#7c2d12
    style S3B fill:#fff7ed,stroke:#f97316,color:#7c2d12
    style S3C fill:#fff7ed,stroke:#f97316,color:#7c2d12
    style S3D fill:#fff7ed,stroke:#f97316,color:#7c2d12

    style S4A fill:#faf5ff,stroke:#a855f7,color:#581c87
    style S4B fill:#faf5ff,stroke:#a855f7,color:#581c87
    style S4C fill:#faf5ff,stroke:#a855f7,color:#581c87
    style S4D fill:#faf5ff,stroke:#a855f7,color:#581c87
```

---

### 1. Pointers in C

#### 1.1 Basics of Pointers & Memory Addressing

- **RAM Byte-Addressable Model:** Main memory (**RAM** — Random Access Memory) is a linear sequence of bytes, each with a unique hexadecimal address. Declaring `int x = 25;` reserves `sizeof(int)` contiguous bytes and binds `x` to its base address.
- **Definition of a Pointer:** Think of a pointer like a house address written on a sticky note—instead of storing the actual value (`25`), it stores the memory address where another variable (or function) lives.
- **Declaration Syntax:** `data_type *pointer_name;` — the base `data_type` tells the compiler how many bytes to read or write during dereferencing and pointer arithmetic.
- **Core Pointer Operators:**
  - **Address-of (`&`):** Returns a variable's starting memory address (e.g., `p = &x;`).
  - **Dereference / Indirection (`*`):** Accesses or modifies the value stored at that address (e.g., `*p = 50;` changes `x` to `50`).
- **Pointer Size & Arithmetic Rules:** Every standard pointer occupies $2\text{ B}$ (16-bit), $4\text{ B}$ (32-bit), or $8\text{ B}$ (64-bit) regardless of base type.
  - **Valid Operations** (for pointer `ptr`, integer offset `n`, and two pointers `ptr1`, `ptr2` in the same array): `ptr ± n`, `ptr++` / `ptr--`, and `ptr2 - ptr1`.
  - **Illegal Operations:** Adding, multiplying, or dividing two pointers (`ptr1 + ptr2`, `ptr1 * ptr2`) is invalid in C.
- **Pointer Arithmetic Scaling Equations (Exam-Critical):**
  1. **Address Increment / Decrement:**
     $$\text{New Address}(ptr \pm n) = \text{Base Address} \pm \left(n \times \text{sizeof}(\text{base\_type})\right)$$
  2. **Pointer Difference (same array):**
     $$ptr_2 - ptr_1 = \frac{\text{Address}(ptr_2) - \text{Address}(ptr_1)}{\text{sizeof}(\text{base\_type})}$$

```mermaid
flowchart LR
    P["Pointer Variable: int *p = &x | Stored Value: 0x1004 | Own Address: 0x2000"]
    X["Normal Variable: int x | Value: 25 | Address: 0x1004 to 0x1007 (4 Bytes)"]
    N["Next Slot: p + 1 | Address: 0x1008 (+4 Bytes)"]

    P -->|Dereference *p reads 25| X
    X ---|Scaling + sizeof int| N

    style P fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style X fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style N fill:#ecfdf5,stroke:#16a34a,color:#14532d
```

> 🖼️ **Figure 1.2:** Memory Cell Model of a C Pointer Variable (`p == &x == 0x1004`), Indirection (`*p == x == 25`), and Address Scaling (`p + 1 == 0x1008`).

- **Worked Example 1.1 (Numerical) — Pointer Arithmetic Trace:**
  - **Given:** On a 32-bit system ($\text{sizeof}(\text{int}) = 4$, $\text{sizeof}(\text{double}) = 8$, $\text{sizeof}(\text{char}) = 1$), pointers `int *pi`, `double *pd`, and `char *pc` all hold base address `1000`. Compute `pi + 3`, `pd + 2`, and `pc - 4`.
  1. **`pi + 3`:** $1000 + (3 \times 4) = 1000 + 12 = 1012$.
  2. **`pd + 2`:** $1000 + (2 \times 8) = 1000 + 16 = 1016$.
  3. **`pc - 4`:** $1000 - (4 \times 1) = 1000 - 4 = 996$.

#### 1.2 Types of Pointers in C (All 8 Syllabus Categories)

1. **Null Pointer:** Explicitly assigned `NULL` (`(void *)0` in `<stdio.h>` / `<stddef.h>`), meaning it points to no valid memory address. Used for safe initialization and error checks; dereferencing `NULL` triggers a Segmentation Fault.
2. **Void (Generic) Pointer:** Declared as `void *ptr;`, it can hold the address of any data type (`int`, `float`, `struct`). **Rule:** It cannot be dereferenced directly—always typecast first (e.g., `*(int *)ptr`). Returned by `malloc()` and `calloc()`.
3. **Wild Pointer:** An uninitialized local pointer (e.g., `int *p;`) holding a random garbage address. Writing via `*p` corrupts memory; fix by initializing to `NULL` or a valid address immediately.
4. **Dangling Pointer:** Points to memory that has already been freed (`free()`) or whose local stack variable went out of scope. **Fix:** Set `ptr = NULL;` immediately after `free(ptr)`.
5. **Function Pointer:** Stores the starting address of a function's executable code: `int (*fp)(int, int) = &add;`, invoked via `(*fp)(10, 20)` or `fp(10, 20)`. Used for callbacks and jump tables.
6. **Near Pointer (16-bit 8086 DOS [Disk Operating System] Model):** A 2-byte (16-bit) pointer storing only an offset within the active $64\text{ KB}$ segment (`0x0000` to `0xFFFF`). Fast execution, but cannot access memory beyond $64\text{ KB}$.
7. **Far Pointer (16-bit 8086 DOS Model):** A 4-byte (32-bit) pointer storing both a 16-bit Segment and 16-bit Offset (`Segment:Offset`), accessing the entire $1\text{ MB}$ ($2^{20}$ bytes) RAM. **Limitation:** Not normalized—two different `Segment:Offset` pairs can refer to the same physical byte, making comparisons unreliable, and offset math wraps around at $64\text{ KB}$.
8. **Huge Pointer (16-bit 8086 DOS Model):** Also a 4-byte `Segment:Offset` pointer covering $1\text{ MB}$ RAM, but automatically normalized after every arithmetic step so the offset always stays in `0x0000–0x000F`. Guarantees a unique address per physical byte, safe comparisons (`==`, `<`), and arrays larger than $64\text{ KB}$.

> 📊 **Table 1.1: Master Classification Matrix of All Eight Pointer Types in C**

| Pointer Type | Declaration Example | Memory Size / Range | Key Characteristic & Rule |
| :--- | :--- | :--- | :--- |
| **Null Pointer** | `int *p = NULL;` | Arch-dependent (4 / 8 B) | Points to address `0`; safe sentinel; never dereference |
| **Void Pointer** | `void *vp = &x;` | Arch-dependent (4 / 8 B) | Generic address holder; requires cast `*(int *)vp` |
| **Wild Pointer** | `int *p;` (uninitialized) | Arch-dependent (4 / 8 B) | Holds garbage address; causes undefined behavior/crash |
| **Dangling Pointer** | `free(p);` (old addr) | Arch-dependent (4 / 8 B) | Points to freed/out-of-scope RAM; fix via `p = NULL;` |
| **Function Pointer** | `int (*fp)(int, int);` | Code pointer size | Stores function entry address; enables dynamic calls |
| **Near Pointer** | `int near *p;` | 2 Bytes ($64\text{ KB}$ max) | 16-bit offset only inside current data segment (16-bit DOS) |
| **Far Pointer** | `int far *p;` | 4 Bytes ($1\text{ MB}$ max) | `Segment:Offset`; not normalized; wraps at $64\text{ KB}$ offset |
| **Huge Pointer** | `int huge *p;` | 4 Bytes ($1\text{ MB}$ max) | `Segment:Offset`; normalized (offset `0–15`); crosses $64\text{ KB}$ |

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

> âš ï¸ **MISTAKES TO AVOID:**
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
<step-diagrams title="Pointer Arithmetic: Element Gap vs. Byte Gap" badge="4-STEP MEMORY">
  <step label="Array RAM" summary="int arr[5] occupies 20 contiguous bytes (0x1000–0x1013), 4 bytes per integer slot">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">1. Contiguous int arr[5] in RAM (sizeof(int) = 4 bytes)</text>
      <rect x="40" y="64" width="100" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="140" y="64" width="100" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="240" y="64" width="100" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="340" y="64" width="100" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <rect x="440" y="64" width="100" height="58" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="90" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">arr[0]</text>
      <text x="190" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">arr[1]</text>
      <text x="290" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">arr[2]</text>
      <text x="390" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">arr[3]</text>
      <text x="490" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">arr[4]</text>
      <text x="90" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">10</text>
      <text x="190" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">20</text>
      <text x="290" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">30</text>
      <text x="390" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">40</text>
      <text x="490" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">50</text>
      <text x="90" y="140" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#64748b">0x1000</text>
      <text x="190" y="140" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#64748b">0x1004</text>
      <text x="290" y="140" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#64748b">0x1008</text>
      <text x="390" y="140" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#64748b">0x100C</text>
      <text x="490" y="140" text-anchor="middle" font-family="monospace" font-size="10" font-weight="700" fill="#64748b">0x1010</text>
      <rect x="115" y="156" width="350" height="28" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="290" y="174" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#334155">Each consecutive int address steps by +4 bytes</text>
    </svg>
  </step>
  <step label="Bind p1 &amp; p2" summary="p1 holds &amp;arr[1] (0x1004) and p2 holds &amp;arr[4] (0x1010) — raw address gap is 12 bytes">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#c2410c">2. Assign p1 = &amp;arr[1] (0x1004) and p2 = &amp;arr[4] (0x1010)</text>
      <rect x="40" y="48" width="100" height="52" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="140" y="48" width="100" height="52" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <rect x="240" y="48" width="100" height="52" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="340" y="48" width="100" height="52" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.5"/>
      <rect x="440" y="48" width="100" height="52" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="2.4"/>
      <text x="90" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#64748b">10</text>
      <text x="190" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#c2410c">20</text>
      <text x="290" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#64748b">30</text>
      <text x="390" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#64748b">40</text>
      <text x="490" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#6b21a8">50</text>
      <text x="190" y="116" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="800" fill="#c2410c">0x1004</text>
      <text x="490" y="116" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="800" fill="#6b21a8">0x1010</text>
      <rect x="130" y="138" width="120" height="40" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.8"/>
      <text x="190" y="155" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#9a3412">int *p1</text>
      <text x="190" y="170" text-anchor="middle" font-family="monospace" font-size="10" fill="#c2410c">0x1004</text>
      <line x1="190" y1="138" x2="190" y2="120" stroke="#ea580c" stroke-width="2"/>
      <polygon points="190,118 186,125 194,125" fill="#ea580c"/>
      <rect x="430" y="138" width="120" height="40" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="1.8"/>
      <text x="490" y="155" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#581c87">int *p2</text>
      <text x="490" y="170" text-anchor="middle" font-family="monospace" font-size="10" fill="#6b21a8">0x1010</text>
      <line x1="490" y1="138" x2="490" y2="120" stroke="#9333ea" stroke-width="2"/>
      <polygon points="490,118 486,125 494,125" fill="#9333ea"/>
    </svg>
  </step>
  <step label="p2 - p1" summary="int* subtraction divides byte offset by sizeof(int): (0x1010 âˆ’ 0x1004) / 4 = 12 / 4 = 3 elements">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">3. Typed Pointer Difference: p2 - p1 = 3 Elements</text>
      <rect x="40" y="50" width="100" height="48" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
      <rect x="140" y="50" width="100" height="48" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="240" y="50" width="100" height="48" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="340" y="50" width="100" height="48" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="2"/>
      <rect x="440" y="50" width="100" height="48" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>
      <text x="190" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">p1 [1]</text>
      <text x="290" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#15803d">[2]</text>
      <text x="390" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#15803d">[3]</text>
      <text x="490" y="79" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#581c87">p2 [4]</text>
      <path d="M 190 44 Q 240 28 290 44" fill="none" stroke="#16a34a" stroke-width="2"/>
      <path d="M 290 44 Q 340 28 390 44" fill="none" stroke="#16a34a" stroke-width="2"/>
      <path d="M 390 44 Q 440 28 490 44" fill="none" stroke="#16a34a" stroke-width="2"/>
      <rect x="85" y="114" width="410" height="68" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="290" y="138" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#14532d">p2 âˆ’ p1 = (Address(p2) âˆ’ Address(p1)) / sizeof(int)</text>
      <text x="290" y="160" text-anchor="middle" font-family="monospace" font-size="11.5" font-weight="800" fill="#15803d">= (0x1010 âˆ’ 0x1004) / 4 = 12 / 4 = 3 elements</text>
    </svg>
  </step>
  <step label="(char*) Byte Diff" summary="Casting to char* sets divisor sizeof(char) = 1 â†’ (char*)p2 âˆ’ (char*)p1 = 12 raw bytes">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#581c87">4. Byte-Level Cast: (char *)p2 âˆ’ (char *)p1 = 12 Bytes</text>
      <rect x="65" y="54" width="450" height="44" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="1.8"/>
      <line x1="102" y1="54" x2="102" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <line x1="140" y1="54" x2="140" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <line x1="177" y1="54" x2="177" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <line x1="215" y1="54" x2="215" y2="98" stroke="#7e22ce" stroke-width="2"/>
      <line x1="252" y1="54" x2="252" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <line x1="290" y1="54" x2="290" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <line x1="327" y1="54" x2="327" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <line x1="365" y1="54" x2="365" y2="98" stroke="#7e22ce" stroke-width="2"/>
      <line x1="402" y1="54" x2="402" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <line x1="440" y1="54" x2="440" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <line x1="477" y1="54" x2="477" y2="98" stroke="#c084fc" stroke-width="1.2"/>
      <text x="140" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#581c87">4 bytes (arr[1])</text>
      <text x="290" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#581c87">4 bytes (arr[2])</text>
      <text x="440" y="81" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#581c87">4 bytes (arr[3])</text>
      <text x="65" y="114" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#6b21a8">0x1004</text>
      <text x="515" y="114" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#6b21a8">0x1010</text>
      <rect x="85" y="128" width="410" height="56" rx="8" fill="#f3e8ff" stroke="#9333ea" stroke-width="1.6"/>
      <text x="290" y="150" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="800" fill="#581c87">(char *)p2 âˆ’ (char *)p1 = 12 / sizeof(char)</text>
      <text x="290" y="170" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#6b21a8">= 12 / 1 = 12 bytes exact distance</text>
    </svg>
  </step>
</step-diagrams>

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
