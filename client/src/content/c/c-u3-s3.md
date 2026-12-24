> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 4.2 Storage Classes (`register`, `static`, `extern`)

- **2. `register` (High-Speed CPU Register Hint):**
  - **Behavior:** Requests the compiler to store a heavily used local variable (e.g., `register int i;`) directly inside a fast CPU Register instead of RAM.
  - **Critical Exam Rule:** Because CPU registers have no RAM address, you CANNOT apply `&i` to a `register` variable! (If registers are full, the compiler silently falls back to `auto`.)
- **3. `static` (Persistent Memory / Internal Linkage):**
  - **Local `static` Variable:** Initialized ONCE to `0` (or given value) in Data/BSS; stays local in scope, but **remembers its modified value** across repeated calls to the same function!
  - **Global `static` Variable / Function:** Restricts visibility strictly to the current `.c` file (internal linkage — hidden from other `.c` files).
- **4. `extern` (External Linkage Across Multiple Files):**
  - **Behavior:** Declares (without allocating new memory) that a global variable or function is defined elsewhere (later in the same file or in another linked `.c` file), allowing multi-file programs to share global state.

```c
// Demonstrating local static retaining value across calls:
void counter(void) {
    static int count = 0;   // Executed ONLY on first call
    count++;
    printf("%d ", count);
}
// Calling counter() three times prints: 1 2 3 (auto would print: 1 1 1)
```

```mermaid
flowchart TD
    Root["Four C Storage Classes"]
    A["auto (Default): RAM Stack | Init: Garbage | Scope: Block | Dies at }"]
    R["register: CPU Register | Init: Garbage | Scope: Block | No & operator!"]
    S["static: Data/BSS | Init: Zero (0) | Scope: Block/File | Persists All Run"]
    E["extern: Data/BSS | Init: Zero (0) | Scope: Multi-File | Global Sharing"]

    Root --> A
    Root --> R
    Root --> S
    Root --> E

    style Root fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style A fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style R fill:#fef3c7,stroke:#d97706,color:#78350f
    style S fill:#dcfce7,stroke:#16a34a,color:#14532d
    style E fill:#f3e8ff,stroke:#9333ea,color:#581c87
```

**Storage Classes — Hardware Placement, Default, Scope & Lifetime:**

| Storage Class | Storage Location & Default Value | Scope (Visibility) | Lifetime |
| :--- | :--- | :--- | :--- |
| **`auto`** | RAM (Stack) • Garbage | Local to block | Until control exits block |
| **`register`** | CPU Register • Garbage | Local to block | Until control exits block |
| **`static`** | RAM (Data/BSS) • Zero (`0`) | Local block (or current file) | Entire program execution |
| **`extern`** | RAM (Data/BSS) • Zero (`0`) | Global across all linked files | Entire program execution |

---

## PART II: FUNCTIONS, BUILT-IN STRING FUNCTIONS, RECURSION & MACROS

### 5. Concepts of Library Functions & Built-in String Functions

#### 5.1 Standard Library Functions in C

- **Definition:** Pre-written, optimized, compiled functions bundled with every C compiler so you do not rewrite standard I/O (Input/Output), math, or string routines from scratch.
- **How to Use Them:** Include the matching header at the top with `#include <header.h>` (supplies prototypes); the linker attaches the pre-compiled machine code automatically.

| Header File | Purpose | Common Built-In Library Functions |
| :--- | :--- | :--- |
| **`<stdio.h>`** | Standard Input / Output | `printf()`, `scanf()`, `fgets()`, `puts()`, `getchar()` |
| **`<string.h>`** | String & Memory Handling | `strlen()`, `strcpy()`, `strcat()`, `strcmp()`, `strstr()` |
| **`<math.h>`** | Mathematical Computations | `sqrt()`, `pow()`, `fabs()`, `ceil()`, `floor()`, `sin()` |
| **`<stdlib.h>`** | Utilities & Dynamic Memory | `abs()`, `rand()`, `atoi()`, `exit()`, `malloc()`, `free()` |
| **`<ctype.h>`** | Character Testing & Case | `isalpha()`, `isdigit()`, `toupper()`, `tolower()` |

#### 5.2 Built-in String Functions (`#include <string.h>`)

- **Important Rule:** In C, you CANNOT assign or compare strings using `=`, `==`, or `+` (`s1 == s2` compares RAM addresses, NOT text!). Always use `<string.h>` functions or character loops.

| Function | Exact Operation | Example & Output |
| :--- | :--- | :--- |
| **`strlen(s)`** | Returns character count before `'\0'` (excludes null) | `strlen("Code")` $\to$ `4` |
| **`strcpy(dest, src)`** | Copies `src` (including `'\0'`) into `dest` | `strcpy(d, "Hi")` $\to$ `d = "Hi"` |
| **`strncpy(d, s, n)`** | Safer bounded copy of at most `n` characters | Prevents buffer overflow |
| **`strcat(dest, src)`** | Appends `src` to the end of `dest` (concatenation) | `"Hi " + "C"` $\to$ `"Hi C"` |
| **`strcmp(s1, s2)`** | Lexicographical ASCII compare: `0` if equal, `<0` if `s1 < s2`, `>0` if `s1 > s2` | `strcmp("abc", "abc") == 0`; `strcmp("ant", "bat") < 0` |
| **`strchr(s, ch)`** | Pointer to first occurrence of char `ch` (or `NULL`, empty pointer) | Finds `'@'` in an email string |
| **`strstr(s1, s2)`** | Pointer to first occurrence of substring `s2` in `s1` | Checks if `"cat"` is in `"scatter"` |

---

### 6. User-Defined Functions: Prototypes, Definition, Calling & Parameter Passing

#### 6.1 The Three Essential Components of a User-Defined Function

1. **Function Prototype (Declaration):** Placed above `main()` (ends with `;`). Tells the compiler the return type, function name, and parameter types so calls are checked early (`return_type func_name(type1 p1, type2 p2);`).
2. **Function Definition (Implementation):** Contains the function header (NO semicolon) and body `{ ... }` ending with `return` (if non-`void`).
3. **Function Call (Invocation):** Transfers CPU control from caller (e.g., `main()`) to callee; once `return` runs, execution resumes right after the call site.

#### 6.2 Four Categories of User-Defined Functions

1. **No Arguments, No Return Value:** `void printBanner(void);` — self-contained display/menu tasks.
2. **Arguments Passed, No Return Value:** `void displaySum(int a, int b);` — caller sends data, callee prints directly.
3. **No Arguments, Returns a Value:** `int readAge(void);` — callee reads or generates a value and returns it.
4. **Arguments Passed, Returns a Value (Most Modular):** `int add(int a, int b);` — pure reusable logic separated from I/O.

#### 6.3 Parameter Types & Parameter Passing Mechanisms

- **Parameter Types:**
  - **Actual Parameters (Arguments):** Real values/variables passed at the call site (`sum = add(x, y);`).
  - **Formal Parameters:** Receiving variables declared in the function header (`int add(int a, int b)`).
- **Mechanism 1 — Call by Value (Default in C):** Copies actual values into separate formal variables on the Stack. Editing formal parameters inside the function has ZERO effect on the caller's originals.

---

#### 💻 Working C Code Example: String Manipulation Functions (`<string.h>`)

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char s1[30] = "Hello";
    char s2[] = " World";
    char s3[30];

    printf("Length of s1 ('%s'): %zu\n", s1, strlen(s1));
    strcat(s1, s2); // Concatenation
    printf("After strcat: '%s'\n", s1);

    strcpy(s3, s1); // Copy
    printf("After strcpy s3: '%s'\n", s3);

    int cmp = strcmp("Apple", "Banana");
    printf("strcmp('Apple', 'Banana'): %d (negative: Apple < Banana)\n", cmp);
    return 0;
}
```

**Console Output:**
```text
Length of s1 ('Hello'): 5
After strcat: 'Hello World'
After strcpy s3: 'Hello World'
strcmp('Apple', 'Banana'): -1 (negative: Apple < Banana)
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Null Termination:** Every C string ends with `'\0'` at its final index.
> - **Buffer Sizing:** Destination arrays must hold at least `strlen(str) + 1` bytes for `'\0'`.

> ⚠️ **MISTAKES TO AVOID:**
> - **Buffer Overflow:** Copying into a destination array smaller than the source corrupts memory.
> - **Comparing Strings with `==`:** `s1 == s2` compares memory addresses, not string characters; always use `strcmp()`.

---

<example level="easy" title="Easy: Comparing Strings Safely with strcmp() vs. ==">
**Question:**
Write a C program demonstrating why `s1 == s2` is `0` (False) for two separate arrays holding `"C_LANG"`, while `strcmp(s1, s2) == 0` correctly detects equality.

**Step-by-Step Solution:**
1. `char s1[] = "C_LANG";` and `char s2[] = "C_LANG";` are stored at different Stack addresses.
2. `s1 == s2` compares their base pointers, which are unequal (`0`).
3. `strcmp(s1, s2)` compares characters lexicographically until `'\0'`, returning `0` for identical strings.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char s1[] = "C_LANG";
    char s2[] = "C_LANG";

    printf("Pointer comparison (s1 == s2): %d\n", (s1 == s2));
    printf("Content comparison (strcmp == 0): %d\n", (strcmp(s1, s2) == 0));
    return 0;
}
```

**Expected Output:**
```text
Pointer comparison (s1 == s2): 0
Content comparison (strcmp == 0): 1
```

<div class="example-answer-box">
🎯 **Verified Result:** `s1 == s2` returns `0` (different addresses), while `strcmp(s1, s2) == 0` returns `1` (equal contents).
</div>
</example>

<example level="medium" title="Medium: Safe Bounded Copy with strncpy() & Substring Search with strstr()">
**Question:**
Write a C program that safely copies at most 4 characters from `"Engineering"` into a 5-byte buffer `buf[5]` using `strncpy()` (manually ensuring `'\0'`), and uses `strstr()` to check if `"ring"` is a substring of `"Engineering"`.

**Step-by-Step Solution:**
1. `strncpy(buf, src, 4)` copies `"Engi"` without guaranteeing `'\0'`, so we explicitly set `buf[4] = '\0';`.
2. `strstr("Engineering", "ring")` returns a pointer to index 7 (`"ring"`), which is non-NULL.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char src[] = "Engineering";
    char buf[5];

    strncpy(buf, src, 4);
    buf[4] = '\0';
    printf("Bounded copy: '%s'\n", buf);

    char *pos = strstr(src, "ring");
    if (pos != NULL) {
        printf("Substring \"ring\" found at index %ld\n", (long)(pos - src)); // %ld formats long integer
    }
    return 0;
}
```

**Expected Output:**
```text
Bounded copy: 'Engi'
Substring "ring" found at index 7
```

<div class="example-answer-box">
🎯 **Verified Result:** `buf` holds `'Engi'` safely, and `"ring"` is found at index `7`.
</div>
</example>

<example level="hard" title="Hard: Sorting an Array of Strings Using strcmp() & strcpy()">
**Question:**
Write a C program that sorts a 2D array of 4 student names `{"Zara", "Amit", "Neha", "Deep"}` in alphabetical order using Bubble Sort with `strcmp()` and `strcpy()`.

**Step-by-Step Solution:**
1. Compare adjacent rows `names[j]` and `names[j+1]` using `strcmp(names[j], names[j+1]) > 0`.
2. Swap rows using a temporary buffer `char temp[20];` and `strcpy()`.
3. Alphabetical order: `Amit`, `Deep`, `Neha`, `Zara`.

```c
#include <stdio.h>
#include <string.h>

int main(void) {
    char names[4][20] = {"Zara", "Amit", "Neha", "Deep"};
    char temp[20];

    for (int i = 0; i < 3; i++) {
        for (int j = 0; j < 3 - i; j++) {
            if (strcmp(names[j], names[j + 1]) > 0) {
                strcpy(temp, names[j]);
                strcpy(names[j], names[j + 1]);
                strcpy(names[j + 1], temp);
            }
        }
    }

    printf("Sorted Names: ");
    for (int i = 0; i < 4; i++) printf("%s ", names[i]);
    printf("\n");
    return 0;
}
```

**Expected Output:**
```text
Sorted Names: Amit Deep Neha Zara 
```

<div class="example-answer-box">
🎯 **Verified Result:** `Sorted Names: Amit Deep Neha Zara`
</div>
</example>
