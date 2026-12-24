> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 2.5 Syntax vs. Semantics (Concrete C Examples) & Build Pipeline

- **Complete 4-Stage C Compilation Pipeline:**

```mermaid
flowchart LR
    Src["prog.c (Source)"] --> PP["Preprocessor (cpp)"] --> Exp["prog.i (Expanded)"] --> Comp["Compiler (cc1)"] --> Asm["prog.s (Assembly)"] --> AsmTool["Assembler (as)"] --> Obj["prog.o (Object)"] --> Link["Linker (ld)"] --> Exe["prog.exe (Binary)"]

    style Src fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style PP fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style Exp fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style Comp fill:#fef3c7,stroke:#d97706,color:#78350f
    style Asm fill:#fef3c7,stroke:#d97706,color:#78350f
    style AsmTool fill:#dcfce7,stroke:#16a34a,color:#14532d
    style Obj fill:#dcfce7,stroke:#16a34a,color:#14532d
    style Link fill:#fce7f3,stroke:#db2777,color:#831843
    style Exe fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

**Syntax vs. Semantics — C Code Examples:**

| Criterion | Syntax Error Example | Semantic / Logic Error Example |
| :--- | :--- | :--- |
| **Missing Punctuation / Brackets** | `int x = 10` (missing `;`) | `int avg = (a + b) / 0;` (valid grammar, illegal math) |
| **Malformed Condition / Formula** | `if x > 5 {}` (missing `()`) | `int avg = a + b / 2;` (valid grammar, wrong formula) |

#### 2.6 Memory Layout of a C Program

- **Overview:** When the OS loads a compiled C program into main memory (RAM), its virtual address space is divided into five main segments from lowest address (`0x00000000`, using `0x` hexadecimal base-16 notation) to highest address (`0xFFFFFFFF`):
  1. **Text (Code) Segment:** Stores compiled binary machine instructions (`main` and helper functions). Read-only and shareable so accidental writes cannot corrupt instructions.
  2. **Initialized Data Segment (`.data` / DS):** Stores global and `static` variables explicitly given a non-zero initial value (e.g., `int count = 5;`, `static float rate = 2.5f;`).
  3. **Uninitialized Data Segment (BSS — Block Started by Symbol):** Stores uninitialized (or zero-initialized) global and `static` variables. Automatically set to `0` by the OS loader before `main()` runs.
  4. **Heap Segment:** Dedicated to dynamic runtime memory allocation (`malloc()`, `calloc()`, `realloc()`, freed via `free()`). Grows **upward** toward higher addresses.
  5. **Stack Segment:** Follows LIFO (Last-In, First-Out) order. Stores local variables, function parameters, and return addresses inside stack frames created on each call and freed on return. Grows **downward** toward lower addresses.

**Table 7B: Linux / POSIX (Portable Operating System Interface) 32-bit Process Virtual Memory Layout**

| Memory Segment | Growth Direction | Typical Contents | Access Permissions |
| :--- | :--- | :--- | :--- |
| **Stack** | Downward (High $\to$ Low) | Function call frames, local variables, return addresses | Read / Write |
| **Memory Mapping / Shared** | Free space | Shared libraries (`libc.so`, standard C library), `mmap` regions | Read / Write / Execute |
| **Heap** | Upward (Low $\to$ High) | Dynamic allocations (`malloc`, `calloc`, `realloc`) | Read / Write |
| **BSS (Uninitialized Data)** | Fixed | Global & static variables initialized to zero / uninitialized | Read / Write |
| **Data Segment (Initialized)** | Fixed | Global & static variables with explicit initial values | Read / Write |
| **Text Segment (Code)** | Fixed | Read-only compiled machine instructions (`main`, functions) | Read / Execute (Read-Only) |

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 C 4-STAGE COMPILATION PIPELINE &amp; VIRTUAL MEMORY LAYOUT</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="240" viewBox="0 0 760 240" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="pipeArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <rect x="15" y="25" width="115" height="70" rx="6" fill="#f8fafc" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="72" y="45" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af" text-anchor="middle">Source File</text>
      <text x="72" y="62" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#dc2626" text-anchor="middle">program.c</text>
      <text x="72" y="80" font-family="Inter, sans-serif" font-size="9" fill="#64748b" text-anchor="middle">C Source Code</text>
      <line x1="130" y1="60" x2="160" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#pipeArrow)"/>

      <rect x="165" y="25" width="125" height="70" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="227" y="45" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af" text-anchor="middle">1. Preprocessor</text>
      <text x="227" y="62" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#2563eb" text-anchor="middle">program.i</text>
      <text x="227" y="80" font-family="Inter, sans-serif" font-size="8.5" fill="#475569" text-anchor="middle">Expands #include/#def</text>
      <line x1="290" y1="60" x2="320" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#pipeArrow)"/>

      <rect x="325" y="25" width="120" height="70" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
      <text x="385" y="45" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#92400e" text-anchor="middle">2. Compiler</text>
      <text x="385" y="62" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#d97706" text-anchor="middle">program.s</text>
      <text x="385" y="80" font-family="Inter, sans-serif" font-size="8.5" fill="#78350f" text-anchor="middle">Generates Assembly</text>
      <line x1="445" y1="60" x2="475" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#pipeArrow)"/>

      <rect x="480" y="25" width="120" height="70" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
      <text x="540" y="45" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#166534" text-anchor="middle">3. Assembler</text>
      <text x="540" y="62" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#16a34a" text-anchor="middle">program.o / .obj</text>
      <text x="540" y="80" font-family="Inter, sans-serif" font-size="8.5" fill="#14532d" text-anchor="middle">Relocatable Binary</text>
      <line x1="600" y1="60" x2="630" y2="60" stroke="#2563eb" stroke-width="2" marker-end="url(#pipeArrow)"/>

      <rect x="635" y="25" width="110" height="70" rx="6" fill="#fce7f3" stroke="#db2777" stroke-width="1.5"/>
      <text x="690" y="45" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#9d174d" text-anchor="middle">4. Linker</text>
      <text x="690" y="62" font-family="Courier, monospace" font-size="11" font-weight="bold" fill="#db2777" text-anchor="middle">a.out / .exe</text>
      <text x="690" y="80" font-family="Inter, sans-serif" font-size="8.5" fill="#831843" text-anchor="middle">Resolves Libs (libc)</text>

      <rect x="15" y="115" width="730" height="110" rx="6" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.5"/>
      <text x="380" y="133" font-family="Inter, sans-serif" font-size="11.5" font-weight="bold" fill="#0f172a" text-anchor="middle">Linux / Windows 32-bit Process Memory Architecture</text>
      <g transform="translate(35, 145)">
        <rect x="0" y="0" width="130" height="45" fill="#e2e8f0" stroke="#475569" stroke-width="1"/>
        <text x="65" y="20" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#1e293b" text-anchor="middle">Text (Code) Segment</text>
        <text x="65" y="35" font-family="Inter, sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">Read-Only Instructions</text>

        <rect x="135" y="0" width="130" height="45" fill="#fef3c7" stroke="#d97706" stroke-width="1"/>
        <text x="200" y="20" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#92400e" text-anchor="middle">Data &amp; BSS Segments</text>
        <text x="200" y="35" font-family="Inter, sans-serif" font-size="8.5" fill="#78350f" text-anchor="middle">Initialized &amp; Uninit Globals</text>

        <rect x="270" y="0" width="190" height="45" fill="#dcfce7" stroke="#16a34a" stroke-width="1"/>
        <text x="365" y="20" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#166534" text-anchor="middle">Heap Segment (Grows Up)</text>
        <text x="365" y="35" font-family="Inter, sans-serif" font-size="8.5" fill="#14532d" text-anchor="middle">malloc(), calloc(), free()</text>

        <rect x="465" y="0" width="220" height="45" fill="#fee2e2" stroke="#dc2626" stroke-width="1"/>
        <text x="575" y="20" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#991b1b" text-anchor="middle">Stack Segment (Grows Down)</text>
        <text x="575" y="35" font-family="Inter, sans-serif" font-size="8.5" fill="#991b1b" text-anchor="middle">Stack frames, local vars, ret addr</text>
      </g>
      <text x="380" y="215" font-family="Inter, sans-serif" font-size="10" fill="#64748b" text-anchor="middle">Low Memory Addresses (0x00000000) ────────────────────────────────────────── High Memory Addresses (0xFFFFFFFF)</text>
    </svg>
  </div>
</div>

**Translator Quick Reference:**

| Feature / Criterion | Compiler (e.g., GCC, Clang) | Interpreter (e.g., Python, Ruby) | Assembler |
| :--- | :--- | :--- | :--- |
| **Input Code** | Entire High-Level Source Code file | High-Level Source Code line-by-line | Assembly Language (`.s`, `.asm`) |
| **Execution Speed** | **Fastest** (Generates standalone machine code) | Slower (Translates during runtime) | Very Fast |
| **Intermediate Object File** | **Yes** (Generates `.o` / `.obj` file) | **No** (Directly interprets & executes) | Yes (Generates `.o` object) |
| **Error Reporting** | Reports all syntax errors together | Halts immediately at first faulty line | Reports mnemonic syntax errors |

#### 2.7 Input / Output Functions in C

- **Classification:** Standard C library I/O functions (from `<stdio.h>`) fall into two groups: **Formatted I/O** (uses format specifiers like `%d` to read/print typed values) and **Unformatted I/O** (reads/writes raw characters or strings).
- **1. Formatted Output — `printf()`:**
  - **Syntax:** `printf("format string", arg1, arg2, ...);`
  - **Formatting Controls:** Width & precision specifiers align output—e.g., `%8.2f` right-aligns a float in an 8-char field with 2 decimals; `%-8d` left-aligns an integer.
  - **Return Value:** Returns the total number of characters printed (a classic MCQ [Multiple-Choice Question] topic!).
- **2. Formatted Input — `scanf()`:**
  - **Syntax:** `scanf("format string", &var1, &var2, ...);`
  - **Address-of Operator (`&`):** Mandatory before scalar variables (`&age`, `&marks`) so `scanf()` knows the RAM address to write to. (Strings/`char[]` do NOT take `&`.)
  - **Return Value:** Returns the count of input items successfully matched and stored.
- **3. Unformatted I/O Functions:**
  - **Character I/O:** `getchar()` reads one char from `stdin` (waits for Enter); `putchar(ch)` writes one char to `stdout`. (Non-standard `<conio.h>` functions `getch()`/`getche()` read a key without Enter.)
  - **String I/O:** `puts(str)` prints a string and adds a newline `\n`; `fgets(str, size, stdin)` safely reads a full line including spaces (never use legacy `gets()`, removed in C11 [2011 ISO C standard] due to buffer overflow risk).

**Table 8: Summary Reference of Standard C Input/Output Functions**

| Function | Category | Data Type | Example Usage & Key Note |
| :--- | :--- | :--- | :--- |
| **`printf()`** | Formatted Output | All primary types | `printf("PI = %.2f\n", 3.14159);` $\to$ `PI = 3.14` |
| **`scanf()`** | Formatted Input | All primary types | `scanf("%d %f", &id, &gpa);` $\to$ `&` required |
| **`getchar()` / `putchar()`** | Unformatted I/O | Single `char` | `char c = getchar(); putchar(c);` |
| **`fgets()` / `puts()`** | Unformatted I/O | Strings (`char[]`) | `fgets(name, 50, stdin); puts(name);` |

- **Core Format Specifiers:** `%d` (`int`), `%u` (`unsigned int`), `%ld` (`long`), `%f` (`float`), `%lf` (`double`), `%c` (`char`), `%s` (string), `%x` (hex), `%o` (octal), `%%` (literal `%`).

#### 2.8 Indentation and Comments

- **Indentation:**
  - **Definition:** Leading spaces (typically 4 spaces) or tabs showing block nesting inside `main()`, `if`, `else`, or loops.
  - **Compiler vs. Human Role:** C is free-form (the compiler ignores extra whitespace outside strings), but clean indentation prevents logic bugs (like misreading dangling `else`) and improves team readability.
  - **Standard Style (K&R [Kernighan & Ritchie] / Allman):** Indent every level inside `{ ... }` consistently by 4 spaces.
- **Comments:**
  - **Definition:** Non-executable notes inside source code explaining formulas or assumptions. Stripped by the preprocessor/compiler—zero memory and zero runtime cost.
  1. **Single-Line Comment (C99+ [1999 C standard+]):** Starts with `//` and runs to the end of the line (e.g., `// Convert Celsius`).
  2. **Multi-Line Block Comment (ANSI C89+ [1989 ANSI C+]):** Starts with `/*` and ends with `*/`; spans one or more lines.
- **No Nesting Rule:** C forbids nesting `/* ... */` inside another `/* ... */`; the first `*/` closes the entire comment and breaks compilation.

> 📝 **Worked Example: Clean Indentation & Proper Commenting Style in C**

```c
/* Program: Compute Simple Interest
   Author: B.Tech Unit-I Lab */
#include <stdio.h>

int main(void) {
    float p = 1000.0f, r = 5.0f, t = 2.0f, si;
    si = (p * r * t) / 100.0f; // Formula: SI = (P * R * T) / 100 (P=Principal, R=Rate %, T=Time)
    if (si > 0) {
        printf("Simple Interest = %.2f\n", si);
    }
    return 0;                  // Return 0 indicates successful execution
}
```

---

#### 💻 Working C Code Example: Memory Layout Inspection — Printing Addresses of Text, Data, Heap & Stack

```c
#include <stdio.h>
#include <stdlib.h>

int global_init_var = 100;     // Initialized Data Segment (.data)
int global_uninit_var;         // Uninitialized Data Segment (.bss)

int main(void) {
    int local_stack_var = 10;  // Stack Segment
    int *heap_var = (int *)malloc(sizeof(int)); // Heap Segment
    *heap_var = 50;

    printf("Address of global_init_var (.data): %p\n", (void *)&global_init_var);
    printf("Address of global_uninit_var (.bss): %p\n", (void *)&global_uninit_var);
    printf("Address of heap_var       (Heap):   %p\n", (void *)heap_var);
    printf("Address of local_stack_var (Stack):  %p\n", (void *)&local_stack_var);

    free(heap_var);
    return 0;
}
```

**Console Output:**
```text
Address of global_init_var (.data): 0x7fff502010
Address of global_uninit_var (.bss): 0x7fff502030
Address of heap_var       (Heap):   0x5560124080
Address of local_stack_var (Stack):  0x7ffd98b42c
```

- **Walkthrough & Execution Notes:** Stack grows downward toward lower addresses; Heap grows upward toward higher addresses.

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Stack Lifetime:** Stack automatically manages local variables in LIFO order.
> - **BSS Auto-Zero:** Uninitialized global and `static` variables automatically start at `0` in `.bss`.

> ⚠️ **MISTAKES TO AVOID:**
> - **Dangling Pointers:** Never dereference a pointer after calling `free()`.
> - **Stack Overflow:** Unbounded recursion exhausts the Stack segment and crashes the program.

---

<example level="easy" title="Easy: Return Value of printf() and Formatted Width Specifiers">
**Question:**
Predict the exact output of a C program that prints a formatted floating-point number `%7.2f` for `val = 45.678` and captures the return value of `printf()`.

**Step-by-Step Solution:**
1. `45.678` rounded to 2 decimal places is `45.68` (5 characters).
2. `%7.2f` right-aligns `45.68` in a 7-character field: `"  45.68"` (2 leading spaces + 5 chars = 7 chars).
3. `printf("Val=[%7.2f]", val)` prints `Val=[  45.68]`, which has $4 + 1 + 7 + 1 = 13$ characters, so `count` receives `13`.

```c
#include <stdio.h>

int main(void) {
    float val = 45.678f;
    int count = printf("Val=[%7.2f]", val);
    printf("\nCharacters printed = %d\n", count);
    return 0;
}
```

**Expected Output:**
```text
Val=[  45.68]
Characters printed = 13
```

<div class="example-answer-box">
🎯 **Verified Result:** `Val=[  45.68]` and `Characters printed = 13`.
</div>
</example>

<example level="medium" title="Medium: BSS vs. Data Segment & Static Variable Persistence">
**Question:**
Write a C program with an uninitialized global variable `g_bss`, an initialized global `g_data = 10`, and a `static int calls` inside a helper function `counter()`. Show how BSS zero-initialization and static lifetime behave across 3 calls.

**Step-by-Step Solution:**
1. `g_bss` lives in the `.bss` segment and is automatically zero-initialized to `0` by the OS loader.
2. `g_data` lives in the `.data` segment with initial value `10`.
3. `static int calls;` inside `counter()` also starts at `0` in `.bss` and retains its value across function calls (unlike a stack local variable).

```c
#include <stdio.h>

int g_bss;          // .bss segment (auto-initialized to 0)
int g_data = 10;    // .data segment

int counter(void) {
    static int calls; // .bss segment, persists across calls
    calls++;
    return calls;
}

int main(void) {
    printf("g_bss = %d, g_data = %d\n", g_bss, g_data);
    printf("Call 1: %d\n", counter());
    printf("Call 2: %d\n", counter());
    printf("Call 3: %d\n", counter());
    return 0;
}
```

**Expected Output:**
```text
g_bss = 0, g_data = 10
Call 1: 1
Call 2: 2
Call 3: 3
```

<div class="example-answer-box">
🎯 **Verified Result:** `g_bss` initializes to `0`, and `static int calls` persists (`1`, `2`, `3`).
</div>
</example>

<example level="hard" title="Hard: Safe Heap Allocation, Reallocation & Dangling Pointer Prevention">
**Question:**
Write a C program that dynamically allocates an integer array of size 2 on the **Heap** using `calloc()`, populates `{10, 20}`, expands it to size 4 using `realloc()`, populates `{30, 40}`, prints the sum, and safely frees the memory while setting the pointer to `NULL` to prevent a dangling pointer.

**Step-by-Step Solution:**
1. `calloc(2, sizeof(int))` allocates 2 zero-initialized `int`s on the Heap. Always check `ptr == NULL`.
2. `realloc(arr, 4 * sizeof(int))` resizes the heap block to 4 `int`s while preserving existing elements `{10, 20}`.
3. Assign `arr[2] = 30; arr[3] = 40;`. Sum = $10 + 20 + 30 + 40 = 100$.
4. Call `free(arr); arr = NULL;` so `arr` cannot be accidentally dereferenced.

```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int *arr = (int *)calloc(2, sizeof(int));
    if (arr == NULL) return 1;

    arr[0] = 10;
    arr[1] = 20;

    int *tmp = (int *)realloc(arr, 4 * sizeof(int));
    if (tmp == NULL) {
        free(arr);
        return 1;
    }
    arr = tmp;
    arr[2] = 30;
    arr[3] = 40;

    int sum = 0;
    for (int i = 0; i < 4; i++) sum += arr[i];
    printf("Heap Array Sum = %d\n", sum);

    free(arr);
    arr = NULL;
    printf("Pointer safely reset: %s\n", (arr == NULL) ? "NULL" : "DANGLING");
    return 0;
}
```

**Expected Output:**
```text
Heap Array Sum = 100
Pointer safely reset: NULL
```

<div class="example-answer-box">
🎯 **Verified Result:** `Heap Array Sum = 100` and pointer safely reset to `NULL`.
</div>
</example>
