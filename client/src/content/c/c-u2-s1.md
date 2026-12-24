> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

## Unit-II: Core Programming Concepts & Control Structures

```mermaid
flowchart TD
    Root["UNIT-II: Core Programming & Control Structures"]
    B1["1. Core Programming"]
    B2["2. Decision Control"]
    B3["3. Loop Control"]

    C1["Data Types & Modifiers"]
    C2["Constants & Variables"]
    C3["Operators & Precedence"]
    C4["Type Conversion & Headers"]

    D1["Simple if & if-else"]
    D2["if-else-if Ladder"]
    D3["switch-case & Fall-Through"]
    D4["Nesting & Dangling-else"]

    L1["Entry Loops: for & while"]
    L2["Exit Loop: do-while"]
    L3["Nested Loops & Tracing"]
    L4["Jump Statements: break, continue, goto"]

    Root --> B1
    Root --> B2
    Root --> B3

    B1 --> C1 --> C2 --> C3 --> C4
    B2 --> D1 --> D2 --> D3 --> D4
    B3 --> L1 --> L2 --> L3 --> L4

    style Root fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style B1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style B2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style B3 fill:#fef3c7,stroke:#d97706,color:#78350f
    style C1 fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style C2 fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style C3 fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style C4 fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style D1 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style D2 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style D3 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style D4 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style L1 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style L2 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style L3 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style L4 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
```

---

### 1. Core Programming Concepts

#### 1.1 Data Types in C

- **Definition:** A data type tells the C compiler what kind of value a variable holds, how many bytes of RAM (Random Access Memory) to reserve, its allowed value range, and which operations are valid.
- **Why Data Types Matter:** RAM stores everything as raw binary bits (`0` and `1`). The data type decides how bits are decoded—for instance, `01000001` means integer `65` as an `int`, or uppercase `'A'` as a `char`.
- **Three Categories of C Data Types:**
  1. **Primary (Fundamental) Types:** `int` (integers), `char` (single characters), `float` (single-precision decimals), `double` (double-precision decimals), and `void` (empty / no value).
  2. **Derived Types:** Built from primary types—arrays, pointers, and functions (covered in Unit-III+).
  3. **User-Defined Types:** Created by the programmer—`struct`, `union`, `enum`, and `typedef`.

```mermaid
flowchart TD
    Root["C Data Types"]
    P["1. Primary Types"]
    D["2. Derived Types"]
    U["3. User-Defined Types"]

    P1["int, char, float, double, void"]
    D1["Arrays, Pointers, Functions"]
    U1["struct, union, enum, typedef"]

    Root --> P --> P1
    Root --> D --> D1
    Root --> U --> U1

    style Root fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style P fill:#dcfce7,stroke:#16a34a,color:#14532d
    style D fill:#fef3c7,stroke:#d97706,color:#78350f
    style U fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style P1 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style D1 fill:#fffbeb,stroke:#d97706,color:#78350f
    style U1 fill:#faf5ff,stroke:#9333ea,color:#581c87
```

- **Type Modifiers (Qualifiers):** Keywords placed before primary types to change sign or byte size:
  - **Sign Modifiers:** `signed` (default for `int`; uses the Most Significant Bit [MSB — leftmost bit] for sign, holding negative, zero, and positive values) and `unsigned` (holds only $0$ and positive values, doubling the positive upper limit).
  - **Size Modifiers:** `short` (smaller footprint, typically 2 bytes) and `long` / `long long` (wider integer range, 4 or 8 bytes; `long double` increases decimal precision).
- **Bit-Range Formulas (for $n$-bit integers using 2's complement, where 1 byte = 8 bits):**
  - **Unsigned Range ($n$ bits):** $0$ to $(2^n - 1)$
  - **Signed Range (2's Complement, $n$ bits):** $-2^{n-1}$ to $+(2^{n-1} - 1)$
- **Worked Range Derivations:**
  1. **1-byte `unsigned char` ($n = 8$):** $0$ to $(2^8 - 1) = 0$ to $255$.
  2. **1-byte `signed char` ($n = 8$):** $-2^7$ to $+(2^7 - 1) = -128$ to $+127$.
  3. **2-byte `short int` ($n = 16$):** $-2^{15}$ to $+(2^{15} - 1) = -32,768$ to $+32,767$.
  4. **4-byte `int` ($n = 32$):** $-2^{31}$ to $+(2^{31} - 1) = -2,147,483,648$ to $+2,147,483,647$.
- **Role of `void`:** Represents "no value"—used for functions that return nothing (`void display()`), take no arguments (`int main(void)`), or generic pointers. You cannot declare a normal variable as `void x;`.
- **Precision (`float` vs. `double`):** `float` uses IEEE (Institute of Electrical and Electronics Engineers) 754 single precision (32 bits: 1 sign, 8 exponent, 23 mantissa $\approx 6\text{–}7$ decimal digits), while `double` uses 64-bit double precision (1 sign, 11 exponent, 52 mantissa $\approx 15\text{–}16$ decimal digits).

**8-Bit `signed char` Binary Storage Layout (Value = $+65 = \text{'A'}$):**

```schematic
{"type":"dsa_trace","structure":"array","title":"8-Bit signed char Storage: 'A' (Decimal 65 = 01000001)","items":[{"value":"0","highlight":true},"1","0","0","0","0","0","1"],"pointers":[{"index":0,"label":"MSB (Sign = 0)"},{"index":1,"label":"64"},{"index":7,"label":"LSB (+1)"}],"footer":"Bit weights sum to 64 + 1 = 65 ('A'); MSB 0 = Positive"}
```

**Table 1: Primary C Data Types, Modifiers, Typical Sizes (32/64-bit Modern Compilers), Ranges & Format Specifiers**

| Data Type | Typical Size | Value Range | Format Specifier |
| :--- | :--- | :--- | :--- |
| **`signed char` / `char`** | 1 byte (8 bits) | $-128$ to $+127$ | `%c` (or `%hhd`) |
| **`unsigned char`** | 1 byte (8 bits) | $0$ to $255$ | `%c` (or `%hhu`) |
| **`short int` (signed)** | 2 bytes (16 bits) | $-32,768$ to $+32,767$ | `%hd` |
| **`unsigned short int`** | 2 bytes (16 bits) | $0$ to $65,535$ | `%hu` |
| **`int` (`signed int`)** | 4 bytes (32 bits)* | $-2,147,483,648$ to $+2,147,483,647$ | `%d` or `%i` |
| **`unsigned int`** | 4 bytes (32 bits)* | $0$ to $4,294,967,295$ | `%u` |
| **`long int`** | 4 or 8 bytes | At least $-2,147,483,648$ to $+2,147,483,647$ | `%ld` |
| **`long long int`** | 8 bytes (64 bits) | $-9.22 \times 10^{18}$ to $+9.22 \times 10^{18}$ | `%lld` |
| **`float`** | 4 bytes (32 bits) | $\pm 3.4 \times 10^{-38}$ to $\pm 3.4 \times 10^{+38}$ (~6–7 digits) | `%f` or `%e` |
| **`double`** | 8 bytes (64 bits) | $\pm 1.7 \times 10^{-308}$ to $\pm 1.7 \times 10^{+308}$ (~15–16 digits) | `%lf` |
| **`long double`** | 10, 12, or 16 bytes | Extended precision (platform dependent) | `%Lf` |

- **Architecture Note (*):** Older 16-bit compilers (like Turbo C) give `int` 2 bytes ($-32,768$ to $+32,767$), whereas modern 32/64-bit GCC (GNU Compiler Collection) / Clang compilers give `int` 4 bytes. Use `sizeof()` to check exact byte sizes on any system.

#### 1.2 Constants in C

- **Definition:** A constant (literal) is a fixed value that cannot change while the program runs.
- **Category 1 — Integer Constants:** Whole numbers with no decimal point, commas, spaces, or currency signs:
  - **Decimal (Base 10):** Digits `0`–`9`; must not begin with `0` (e.g., `42`, `-150`, `0`).
  - **Octal (Base 8):** Digits `0`–`7`; MUST start with `0` (e.g., `037` = $3 \times 8 + 7 = 31_{10}$, where subscript $10$ denotes decimal). Writing `089` is invalid (`8` and `9` are not octal).
  - **Hexadecimal (Base 16):** Digits `0`–`9` and `A`–`F` (or `a`–`f`); MUST start with `0x` or `0X` (e.g., `0x1F` = $1 \times 16 + 15 = 31_{10}$).
  - **Suffixes:** Append `U`/`u` (unsigned), `L`/`l` (long), or `UL` (unsigned long), e.g., `50000UL`.
- **Category 2 — Floating-Point (Real) Constants:** Numbers with decimals or exponents; default type is `double` (append `f` or `F` for `float`, e.g., `3.14f`):
  - **Fractional Form:** Requires a decimal point and at least one digit (e.g., `3.14159`, `-0.005`, `.75`, `12.0`).
  - **Exponential (Scientific) Form:** `mantissa e exponent` or `mantissa E exponent` ($\text{mantissa} \times 10^{\text{exponent}}$). Exponent MUST be an integer (e.g., `6.022e23`, `1.6e-19`).
- **Category 3 — Character Constants:** One character in single quotes (e.g., `'A'`, `'5'`, `'$'`). Stored as its integer ASCII (American Standard Code for Information Interchange) value (`'A' = 65`, `'a' = 97`, `'0' = 48`). Note `'5'` (ASCII `53`) $\ne$ integer `5`.
- **Category 4 — String Literals:** Characters in double quotes (e.g., `"B.Tech"`, `"A"`, `""`). The compiler appends a null terminator `'\0'` automatically, so `"A"` takes 2 bytes (`'A'` + `'\0'`), while `'A'` takes 1 byte.
- **Two Ways to Define Named (Symbolic) Constants:**
  1. **Preprocessor Macro `#define`:** `#define PI 3.14159` — pure text replacement before compiling; uses no RAM address, performs no type checking, and MUST NOT end with `;`.
  2. **`const` Keyword:** `const float PI = 3.14159f;` — read-only typed variable in memory; obeys scope rules, is type-checked, and ends with `;`. Trying `PI = 3.14;` fails compilation.

**Table 2: Classification of C Constants — Valid vs. Invalid Examples**

| Constant Type | Valid Examples | Invalid Examples & Reason |
| :--- | :--- | :--- |
| **Decimal Integer** | `0`, `2026`, `-98`, `100U` | `1,000` (comma illegal), `$50` (symbol illegal), `10 20` (space illegal) |
| **Octal / Hex Integer** | `045`, `077`, `0x2A`, `0XFF` | `082` (`8` not octal), `0xG4` (`G` not hex) |
| **Floating-Point** | `3.14`, `-0.5f`, `2.5e-4`, `1E6` | `2.5e3.2` (decimal exponent illegal), `3,14.5` (comma illegal) |
| **Character** | `'Z'`, `'9'`, `'\n'`, `' '` | `"Z"` (double quotes make a string), `'AB'` (multiple chars) |
| **String Literal** | `"Hello"`, `"C"`, `""` | `'Hello'` (single quotes cannot hold strings) |

**Table 3: Essential C Escape Sequences (Backslash Character Constants)**

| Escape Sequence | Meaning / Action | Escape Sequence | Meaning / Action |
| :--- | :--- | :--- | :--- |
| **`\n`** | Newline (moves cursor to next line) | **`\\`** | Prints a literal backslash (`\`) |
| **`\t`** | Horizontal tab (aligned spacing) | **`\'` and `\"`** | Prints literal single or double quote |
| **`\r`** | Carriage return (start of current line) | **`\0`** | Null character (ASCII `0`, ends strings) |
| **`\b`** | Backspace (moves cursor 1 column left) | **`\a`** | Audible alert (system beep) |

#### 1.3 Variables in C

- **Definition:** A variable is a named storage box in RAM whose value can change while the program runs. It has four attributes: name (identifier), data type, value (**r-value**), and memory address (**l-value**).
- **Declaration vs. Initialization:**
  - **Declaration:** Reserves memory and assigns a type (`data_type var_name;`, e.g., `int marks;`). Uninitialized local variables contain unpredictable *garbage* values.
  - **Initialization:** Assigns a starting value when declaring (`int marks = 95;`). Multiple variables of one type can be declared together (`float r = 2.5f, area, peri;`).
- **L-value vs. R-value:**
  - **L-value (Locator Value):** An expression referring to a real memory address that can sit on the left of `=` (e.g., `x` in `x = 10;`).
  - **R-value (Read Value):** A temporary data value that can appear ONLY on the right of `=` (e.g., `10` or `a + b`). Writing `10 = x;` or `a + b = 5;` causes an `"lvalue required"` compile error.
- **Strict Rules for Naming Variables (Identifiers):**
  1. **Allowed Characters:** Only letters (`A`–`Z`, `a`–`z`), digits (`0`–`9`), and underscore (`_`).
  2. **First Character:** MUST be a letter or `_`, NEVER a digit (`1st_num` is invalid; `num1` and `_count` are valid).
  3. **No Spaces or Special Symbols:** `@`, `#`, `$`, `-`, `%`, and spaces are illegal (`net-pay` and `total marks` are invalid).
  4. **Case-Sensitivity:** `Sum`, `sum`, and `SUM` are three completely separate variables.

---

#### 💻 Working C Code Example: Data Types, Format Specifiers & Storage Ranges

```c
#include <stdio.h>
#include <limits.h>
#include <float.h>

int main(void) {
    int i = 2147483647;
    float f = 3.14159f;
    double d = 2.718281828459;
    char c = 'A';

    printf("int:    value = %d, size = %zu bytes\n", i, sizeof(i)); // %zu formats sizeof's unsigned size_t result
    printf("float:  value = %.5f, size = %zu bytes\n", f, sizeof(f));
    printf("double: value = %.12lf, size = %zu bytes\n", d, sizeof(d));
    printf("char:   value = '%c' (ASCII %d), size = %zu byte\n", c, c, sizeof(c));
    return 0;
}
```

**Console Output:**
```text
int:    value = 2147483647, size = 4 bytes
float:  value = 3.14159, size = 4 bytes
double: value = 2.718281828459, size = 8 bytes
char:   value = 'A' (ASCII 65), size = 1 byte
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Compile-Time Evaluation:** The `sizeof` operator computes byte size at compile time.
> - **Integral `char`:** `char` is stored internally as an integer ASCII code (`0`–`255` unsigned or `-128` to `+127` signed).

> ⚠️ **MISTAKES TO AVOID:**
> - **Integer Overflow:** Exceeding `INT_MAX` (maximum `int` in `<limits.h>`) causes wrap-around / undefined behavior.
> - **Format Specifier Mismatch:** Never print a `float` with `%d` (use `%f`, or `%e` for scientific notation).

---

<example level="easy" title="Easy: Character vs. Integer Constants & ASCII Arithmetic">
**Question:**
Write a C program to demonstrate the difference between the character constant `'5'` and the integer `5`, and convert `'g'` to uppercase `'G'` using ASCII arithmetic (`'a' - 'A' = 32`).

**Step-by-Step Solution:**
1. In C, `'5'` has ASCII value `53`, while integer `5` has value `5`.
2. Converting a character digit `'5'` to its numeric value is `'5' - '0'` = `53 - 48 = 5`.
3. Lowercase `'g'` (ASCII `103`) minus `32` gives `'G'` (ASCII `71`).

```c
#include <stdio.h>

int main(void) {
    char digitChar = '5';
    int numericVal = digitChar - '0';
    char lower = 'g';
    char upper = lower - ('a' - 'A');

    printf("Char '%c' has ASCII %d, numeric value = %d\n", digitChar, digitChar, numericVal);
    printf("Uppercase of '%c' is '%c' (ASCII %d)\n", lower, upper, upper);
    return 0;
}
```

**Expected Output:**
```text
Char '5' has ASCII 53, numeric value = 5
Uppercase of 'g' is 'G' (ASCII 71)
```

<div class="example-answer-box">
🎯 **Verified Result:** `'5'` has ASCII `53` (numeric `5`), and `'g' - 32` yields `'G'` (ASCII `71`).
</div>
</example>

<example level="medium" title="Medium: Octal, Hexadecimal & Decimal Integer Literals">
**Question:**
Write a C program that initializes three `int` variables using decimal `31`, octal `037`, and hexadecimal `0x1F`, verifies that they hold the exact same value in memory, and prints `"A"` vs `'A'` sizes using `sizeof`.

**Step-by-Step Solution:**
1. Octal `037` = $3 \times 8^1 + 7 \times 8^0 = 24 + 7 = 31_{10}$.
2. Hexadecimal `0x1F` = $1 \times 16^1 + 15 \times 16^0 = 16 + 15 = 31_{10}$.
3. A `char` variable occupies `1` byte, while the string literal `"A"` occupies `2` bytes (`'A'` and `'\0'`).

```c
#include <stdio.h>

int main(void) {
    int dec = 31, oct = 037, hex = 0x1F;
    char ch = 'A';

    printf("dec=%d, oct=%d, hex=%d (all equal: %d)\n",
           dec, oct, hex, (dec == oct && oct == hex));
    printf("sizeof(char var)=%zu, sizeof(\"A\")=%zu\n", sizeof(ch), sizeof("A"));
    return 0;
}
```

**Expected Output:**
```text
dec=31, oct=31, hex=31 (all equal: 1)
sizeof(char var)=1, sizeof("A")=2
```

<div class="example-answer-box">
🎯 **Verified Result:** `31`, `037`, and `0x1F` all equal `31`; `char` is `1` byte and `"A"` is `2` bytes.
</div>
</example>

<example level="hard" title="Hard: Signed vs. Unsigned Overflow & Wrap-Around Behavior">
**Question:**
Write a C program using `<limits.h>` to demonstrate unsigned 8-bit (`unsigned char`) wrap-around when adding `1` to `UCHAR_MAX` (`255`, maximum `unsigned char`), and signed 8-bit (`signed char`) overflow from `SCHAR_MAX` (`127`, maximum `signed char`).

**Step-by-Step Solution:**
1. `unsigned char` holds $0$ to $2^8 - 1 = 255$. Adding $1$ wraps modulo $256$ to `0` (well-defined in C).
2. `signed char` holds $-128$ to $+127$. On 2's complement systems, `(signed char)(127 + 1)` wraps bit pattern `01111111` + `1` = `10000000` = `-128`.

```c
#include <stdio.h>
#include <limits.h>

int main(void) {
    unsigned char u = UCHAR_MAX; // 255
    signed char s = SCHAR_MAX;   // 127

    printf("Before: u = %u, s = %d\n", u, s);
    u = (unsigned char)(u + 1);
    s = (signed char)(s + 1);
    printf("After +1: u = %u, s = %d\n", u, s);
    return 0;
}
```

**Expected Output:**
```text
Before: u = 255, s = 127
After +1: u = 0, s = -128
```

<div class="example-answer-box">
🎯 **Verified Result:** `255 + 1` wraps to `0` (`unsigned char`), and `127 + 1` wraps to `-128` (`signed char`).
</div>
</example>
