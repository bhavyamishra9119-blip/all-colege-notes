> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

- **Worked Example 1.2 (Numerical) — 8086 Far vs. Huge Pointer Physical Address Normalization:**
  > 💡 **Formula:** $\text{20-bit Physical Address} = (\text{Segment} \times 16_{\text{dec}}) + \text{Offset} = (\text{Segment} \times \text{0x10}) + \text{Offset}$
  1. **Far Pointer A (`0x1234:0x0025`):** $\text{Physical Address} = \text{0x12340} + \text{0x0025} = \text{0x12365}$.
  2. **Far Pointer B (`0x1236:0x0005`):** $\text{Physical Address} = \text{0x12360} + \text{0x0005} = \text{0x12365}$. (Same byte in RAM, yet Far comparison `A == B` evaluates to `False` because raw 32-bit pairs differ!)
  3. **Normalized Huge Form of `0x12365`:** Top 4 hex digits = Segment (`0x1236`), last hex digit = Offset (`0x0005`) $\Rightarrow$ Both normalize uniquely to `0x1236:0x0005`, so Huge comparison `A == B` evaluates to `True`.

#### 1.3 Pointer and Array Relationship

- **Array Decay Principle:** In C expressions, an array name automatically decays to a constant pointer pointing to its first element (`arr ≡ &arr[0]`, where `≡` means "is equivalent to").
- **Equivalent Indexing Identities:** Given `int a[5];` and `int *p = a;`, element `i` can be accessed identically via:
  - `a[i] ≡ *(a + i) ≡ *(p + i) ≡ p[i] ≡ i[a]`
- **Key Differences:**
  - An array name is a non-modifiable constant (`a++` is a compile error), whereas a pointer variable is modifiable (`p++` is valid).
  - `sizeof(a)` returns total array bytes (e.g., $20\text{ B}$), whereas `sizeof(p)` returns only the pointer size ($4$ or $8\text{ B}$).

#### 1.4 Pointer to Array vs. Array of Pointers (High-Frequency Exam Topic)

- **Operator Precedence Rule:** Subscript `[]` has higher precedence than dereference `*`; parentheses decide the declaration's meaning.
- **Pointer to an Array (`int (*p)[3];`):** `p` is a single pointer pointing to an entire 1D array of 3 integers. `p + 1` jumps by the entire array size ($3 \times 4 = 12\text{ bytes}$). Ideal for 2D matrix traversal via `*(*(p + i) + j)`.
- **Array of Pointers (`int *p[3];`):** `p` is an array holding 3 independent integer pointers (`p[0]`, `p[1]`, `p[2]`). Ideal for storing variable-length strings (e.g., `char *names[3] = {"CSE", "ECE", "AI"};`).

```mermaid
flowchart LR
    subgraph PTA["1. Pointer to Array: int (*p)[3]"]
        P1["p (1 ptr, 4/8 B) | p+1 jumps +12 B"] --> BLK["12-Byte Contiguous Block: 10 | 20 | 30"]
    end

    subgraph AOP["2. Array of Pointers: int *p[3]"]
        A0["p[0]"] --> V0["a = 10 at 0x100"]
        A1["p[1]"] --> V1["b = 20 at 0x408"]
        A2["p[2]"] --> V2["c = 30 at 0x920"]
    end

    style PTA fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style AOP fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style P1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style BLK fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style A0 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style A1 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style A2 fill:#dcfce7,stroke:#16a34a,color:#14532d
```

> 🖼️ **Figure 1.3:** Structural Memory Contrast Between a Pointer to an Array (`int (*p)[3]`) and an Array of Pointers (`int *p[3]`).

> 📊 **Table 1.2: Exam Comparison — Pointer to Array vs. Array of Pointers**

| Feature | Pointer to Array (`int (*p)[N]`) | Array of Pointers (`int *p[N]`) |
| :--- | :--- | :--- |
| **Core Entity** | A single pointer pointing to an entire array of $N$ elements | An array containing $N$ separate pointer elements |
| **Parentheses** | Mandatory around `*p` to override `[]` precedence | Not required (`[]` binds tighter than `*`) |
| **`sizeof(p)`** | Size of 1 pointer ($4\text{ B}$ on 32-bit, $8\text{ B}$ on 64-bit) | $N \times \text{sizeof}(\text{int *})$ |
| **`p + 1` Jump** | Skips $N \times \text{sizeof}(\text{int})$ bytes (entire row) | Skips $\text{sizeof}(\text{int *})$ bytes (next pointer slot) |
| **Typical Use** | 2D matrix row traversal | Array of strings / jagged arrays |

#### 1.5 Functions Returning a Pointer

- **Definition & Syntax:** A C function can return a memory address using `data_type *function_name(parameter_list) { ... return ptr; }`.
- **Critical Safety Warning (Stack Frame Rule):** NEVER return the address of a local non-static variable (`int x = 10; return &x;`). When the function exits, its stack frame is destroyed, producing a **Dangling Pointer**.
- **Three Safe Patterns for Returning a Pointer:**
  1. Return a pointer to a `static` local variable (persists in Data Segment for program lifetime).
  2. Return a pointer to dynamically allocated Heap memory (via `malloc` / `calloc`).
  3. Return a pointer derived from an array or pointer passed as an argument by the caller.

- **Worked Example 1.3 — Safe Function Returning a Pointer to Maximum Array Element:**

```c
#include <stdio.h>

int *findMax(int *arr, int n) {          /* Returns int pointer safely (caller's array) */
    int *maxPtr = &arr[0];
    for (int i = 1; i < n; i++) {
        if (arr[i] > *maxPtr) maxPtr = &arr[i];
    }
    return maxPtr;
}

int main() {
    int a[4] = {12, 45, 9, 31};
    int *p = findMax(a, 4);
    printf("Max Value = %d at Address = %p\n", *p, (void *)p); /* Output: 45 */
    return 0;
}
```

### 2. Structures in C

#### 2.1 Basics of Structure & Structure Members

- **Definition:** A structure (`struct`) is a user-defined heterogeneous composite data type that groups logically related variables of different data types (called members or fields) under one name (unlike homogeneous arrays).
- **Memory Allocation Rule:** Defining a `struct` template creates a blueprint and allocates zero bytes. Memory is reserved only when a structure variable is declared.
- **Syntax & Structure Padding:** Each member receives a distinct slot in declaration order; compilers may insert unused padding bytes for CPU (Central Processing Unit) word alignment, so $\text{sizeof}(\text{struct}) \ge \sum \text{sizeof}(\text{members})$.

```c
struct Student {              /* Blueprint (tag = Student); trailing semicolon mandatory! */
    int roll;                 /* Structure member 1 (4 bytes) */
    char grade;               /* Structure member 2 (1 byte)  */
    float cgpa;               /* Structure member 3 (4 bytes, Cumulative Grade Point Average) */
};
struct Student s1 = {101, 'A', 8.95};   /* Variable declaration + initialization */
```

#### 2.2 Structure vs. Union

- **Core Architectural Difference:** In a `struct`, every member receives its own separate memory block so all members store values simultaneously. In a `union`, all members share the exact same starting memory address—the compiler allocates only enough space for the largest single member, so only one member is valid at any instant.
- **Overwriting Behavior:** Assigning a value to a second `union` member overwrites the bit pattern of the previous member. Ideal for memory-constrained embedded systems or variant records.

```mermaid
flowchart LR
    subgraph ST["struct Record: 16 Bytes Total (Separate Slots, All Active)"]
        S1["int id (4B) at 0x100"] --- S2["char ch (1B) + 3B Pad at 0x104"] --- S3["double sal (8B) at 0x108"]
    end

    subgraph UN["union Record: 8 Bytes Total (Shared Base 0x100, 1 Active)"]
        U1["double sal: Bytes 0-7 (8B)"]
        U2["int id: Bytes 0-3 (4B)"]
        U3["char ch: Byte 0 (1B)"]
    end

    style ST fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style UN fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style S1 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style S2 fill:#fef3c7,stroke:#d97706,color:#78350f
    style S3 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style U1 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style U2 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style U3 fill:#faf5ff,stroke:#9333ea,color:#581c87
```

> 🖼️ **Figure 2.1:** Memory Allocation Geometry of `struct Record` (Sum + Padding) vs. `union Record` (Shared Largest Member).

> 📊 **Table 2.1: Comprehensive Comparison Matrix — Structure vs. Union**

| Parameter | Structure (`struct`) | Union (`union`) |
| :--- | :--- | :--- |
| **Keyword** | `struct` | `union` |
| **Memory Size** | Sum of all members' sizes (+ alignment padding) | Size of the largest single member only |
| **Storage Model** | Every member occupies a unique memory location | All members share the same base memory address |
| **Member Access** | All members can hold values and be read simultaneously | Only the most recently assigned member is valid |
| **Initialization** | Multiple members can be initialized in `{ ... }` | Only the first member can be initialized directly |
| **Side Effect** | Modifying one member never affects other members | Modifying one member overwrites all other members |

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
<step-diagrams title="Array-Pointer Equivalence: a[2] ≡ *(p + 2) ≡ 2[a]" badge="4-STEP EQUIVALENCE">
  <step label="Array Decay" summary="int a[4] = {5,15,25,35} starts at 0x2000; array name a decays to &amp;a[0], copied into int *p">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">1. Array Decay Principle: int *p = a ≡ &amp;a[0] (0x2000)</text>
      <rect x="75" y="48" width="105" height="54" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <rect x="180" y="48" width="105" height="54" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <rect x="285" y="48" width="105" height="54" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <rect x="390" y="48" width="105" height="54" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="127" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">5</text>
      <text x="232" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">15</text>
      <text x="337" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">25</text>
      <text x="442" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#1e3a8a">35</text>
      <text x="127" y="118" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#64748b">a[0] 0x2000</text>
      <text x="232" y="118" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#64748b">a[1] 0x2004</text>
      <text x="337" y="118" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#64748b">a[2] 0x2008</text>
      <text x="442" y="118" text-anchor="middle" font-family="monospace" font-size="9.5" font-weight="700" fill="#64748b">a[3] 0x200C</text>
      <rect x="65" y="138" width="130" height="44" rx="6" fill="#dbeafe" stroke="#1d4ed8" stroke-width="1.8"/>
      <text x="130" y="157" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#1e3a8a">int *p = a</text>
      <text x="130" y="172" text-anchor="middle" font-family="monospace" font-size="10" fill="#1d4ed8">0x2000</text>
      <line x1="127" y1="138" x2="127" y2="123" stroke="#1d4ed8" stroke-width="2"/>
      <polygon points="127,120 123,127 131,127" fill="#1d4ed8"/>
      <rect x="220" y="138" width="285" height="44" rx="6" fill="#f1f5f9" stroke="#cbd5e1"/>
      <text x="362" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#0f172a">a is a constant address (0x2000)</text>
      <text x="362" y="173" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#475569">p is a modifiable pointer variable storing 0x2000</text>
    </svg>
  </step>
  <step label="Offset + 2" summary="a + 2 and p + 2 both add 2 × sizeof(int) = 8 bytes → target address 0x2008">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#c2410c">2. Pointer Scaling: a + 2 = p + 2 = 0x2000 + (2 × 4) = 0x2008</text>
      <rect x="75" y="54" width="105" height="52" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <rect x="180" y="54" width="105" height="52" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <rect x="285" y="54" width="105" height="52" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="2.6"/>
      <rect x="390" y="54" width="105" height="52" rx="6" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="127" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#64748b">5</text>
      <text x="232" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#64748b">15</text>
      <text x="337" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#c2410c">25</text>
      <text x="442" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#64748b">35</text>
      <path d="M 127 50 Q 232 24 337 50" fill="none" stroke="#ea580c" stroke-width="2.2"/>
      <polygon points="340,52 332,46 336,54" fill="#ea580c"/>
      <text x="232" y="34" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">+2 ints (+8 bytes)</text>
      <text x="337" y="122" text-anchor="middle" font-family="monospace" font-size="10" font-weight="800" fill="#c2410c">0x2008 (&amp;a[2])</text>
      <rect x="95" y="138" width="390" height="44" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="1.6"/>
      <text x="290" y="158" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="800" fill="#9a3412">a + 2 == p + 2 == 0x2008</text>
      <text x="290" y="174" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#7c2d12">Both yield the exact address of element index 2</text>
    </svg>
  </step>
  <step label="Dereference *" summary="a[2], *(a + 2), *(p + 2), and p[2] all dereference 4 bytes at 0x2008 → value 25">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">3. Compiler Desugars Subscript x[y] into *(x + y)</text>
      <rect x="45" y="48" width="215" height="128" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
      <text x="152" y="72" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">Four Equivalent Forms</text>
      <text x="152" y="96" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#0f172a">a[2]    → *(a + 2)</text>
      <text x="152" y="118" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#0f172a">*(a + 2) → *(0x2008)</text>
      <text x="152" y="140" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#0f172a">*(p + 2) → *(0x2008)</text>
      <text x="152" y="162" text-anchor="middle" font-family="monospace" font-size="11" font-weight="700" fill="#0f172a">p[2]    → *(p + 2)</text>
      <line x1="265" y1="112" x2="325" y2="112" stroke="#16a34a" stroke-width="2.6"/>
      <polygon points="332,112 322,107 322,117" fill="#16a34a"/>
      <rect x="338" y="64" width="196" height="96" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="436" y="90" text-anchor="middle" font-family="monospace" font-size="10.5" font-weight="700" fill="#15803d">Read 4B at 0x2008</text>
      <text x="436" y="124" text-anchor="middle" font-family="Inter, sans-serif" font-size="22" font-weight="800" fill="#14532d">25</text>
      <text x="436" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" fill="#166534">Identical machine code</text>
    </svg>
  </step>
  <step label="Why 2[a] Works" summary="Addition is commutative: 2[a] ≡ *(2 + a) ≡ *(a + 2) = 25">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <text x="290" y="24" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#581c87">4. Commutative Pointer Addition: Why 2[a] Evaluates to 25</text>
      <rect x="40" y="62" width="115" height="54" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>
      <text x="97" y="94" text-anchor="middle" font-family="monospace" font-size="14" font-weight="800" fill="#581c87">2[a]</text>
      <line x1="158" y1="89" x2="195" y2="89" stroke="#7e22ce" stroke-width="2.4"/>
      <polygon points="200,89 192,85 192,93" fill="#7e22ce"/>
      <rect x="204" y="62" width="145" height="54" rx="8" fill="#f3e8ff" stroke="#9333ea" stroke-width="2"/>
      <text x="276" y="94" text-anchor="middle" font-family="monospace" font-size="13" font-weight="800" fill="#6b21a8">*(2 + a)</text>
      <line x1="352" y1="89" x2="389" y2="89" stroke="#7e22ce" stroke-width="2.4"/>
      <polygon points="394,89 386,85 386,93" fill="#7e22ce"/>
      <rect x="398" y="62" width="142" height="54" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="469" y="87" text-anchor="middle" font-family="monospace" font-size="12" font-weight="800" fill="#15803d">*(a + 2)</text>
      <text x="469" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">= 25</text>
      <rect x="75" y="138" width="430" height="40" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="290" y="162" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#92400e">All 5 expressions (a[2], *(a+2), *(p+2), p[2], 2[a]) → 25</text>
    </svg>
  </step>
</step-diagrams>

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
