# Preprocessor Directives (File Inclusion & Macros with/without Arguments)
> 🟢 **BCA UNIT–III • SECTION 3** | **Syllabus:** File inclusion, Macro Definition, Macro with arguments.

---

## 1. What Is the C Preprocessor?
- Before actual compilation begins, the **C Preprocessor (`cpp`)** scans source code lines beginning with `#` (no trailing semicolon `;`!) and performs **textual substitution**, **file inclusion**, and **conditional compilation**.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 PREPROCESSOR STAGE IN C COMPILATION</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="120" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="30" y="34" width="130" height="48" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="95" y="62" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">program.c</text>
      <line x1="160" y1="58" x2="210" y2="58" stroke="#22c55e" stroke-width="2"/><polygon points="205,53 215,58 205,63" fill="#22c55e"/>
      <rect x="215" y="34" width="150" height="48" rx="6" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/><text x="290" y="56" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Preprocessor</text><text x="290" y="72" text-anchor="middle" fill="#94a3b8" font-size="9">#include &amp; #define</text>
      <line x1="365" y1="58" x2="415" y2="58" stroke="#22c55e" stroke-width="2"/><polygon points="410,53 420,58 410,63" fill="#22c55e"/>
      <rect x="420" y="34" width="110" height="48" rx="6" fill="#0f172a" stroke="#a855f7" stroke-width="1.8"/><text x="475" y="62" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="700">program.i</text>
      <line x1="530" y1="58" x2="565" y2="58" stroke="#22c55e" stroke-width="2"/><polygon points="560,53 570,58 560,63" fill="#22c55e"/>
      <rect x="570" y="34" width="85" height="48" rx="6" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/><text x="612" y="62" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Compiler</text>
    </svg>
  </div>
</div>

---

## 2. File Inclusion (`#include`) & Macro Definitions (`#define`)
1. **File Inclusion:**
   - **`#include <filename.h>`** (Angle Brackets): Searches **system standard include directories** first (used for `<stdio.h>` Standard Input/Output, `<stdlib.h>` Standard Library, `<math.h>` Standard Mathematics).
   - **`#include "filename.h"`** (Double Quotes): Searches the **current project directory** first, then falls back to system directories (used for custom project headers `"mymath.h"`).
2. **Simple (Object-Like) Macro Definition:**
   - Syntax: `#define MACRO_NAME replacement_text`
   - Example: `#define MAX_SIZE 100`
3. **Macro with Arguments (Function-Like Macro):**
   - Syntax: `#define MAX(a, b) (((a) > (b)) ? (a) : (b))`
   - **No space** allowed between macro name `MAX` and `(`!
   - Always enclose every argument and the whole expression in `(...)` to avoid operator-precedence bugs.

| Criterion | Macro (`#define`) | Function (`int sq(int x)`) |
| :--- | :--- | :--- |
| **Processing Stage** | Preprocessor (textual expansion) | Compiler (stack frame call &amp; return) |
| **Execution Speed** | Faster (inline substitution, zero call overhead) | Slight stack call/return overhead |
| **Type Safety** | **None** (works on any type blindly) | **Strict** parameter type checking |
| **Executable Size** | Slightly larger if expanded many times | Compact (one single compiled body) |

---

### 📝 Graded Worked Examples (Unit III — Section 3)

<example level="easy" title="Easy: Object-Like Macro &amp; Custom File Inclusion">
**Question:**
Define symbolic constants `PI = 3.14` and `ARRAY_LEN = 5` using `#define`, and explain when to use `&lt;stdio.h&gt;` vs `"helper.h"`.

**Step-by-Step Solution:**
1. `<stdio.h>` searches standard system compiler paths; `"helper.h"` searches your current source folder first.
```c
#include <stdio.h>
#define PI 3.14f
#define ARRAY_LEN 5

int main() {
    float r = 2.0f;
    printf("Circumference = %.2f, Size = %d\n", 2 * PI * r, ARRAY_LEN);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Output is **`Circumference = 12.56, Size = 5`**.
</div>
</example>

<example level="medium" title="Medium: Macro with Arguments — Parenthesis Precedence Bug">
**Question:**
Compare the outputs of `#define MUL1(a, b) a * b` vs `#define MUL2(a, b) ((a) * (b))` when called as `MUL1(2 + 3, 4)` and `MUL2(2 + 3, 4)`.

**Step-by-Step Solution:**
1. `MUL1(2 + 3, 4)` expands textually to `2 + 3 * 4 = 2 + 12 = 14` (wrong!).
2. `MUL2(2 + 3, 4)` expands textually to `((2 + 3) * (4)) = 5 * 4 = 20` (correct!).

<div class="example-answer-box">
🎯 **Verified Result:** `MUL1` evaluates to **`14`**, whereas parenthesized `MUL2` evaluates to **`20`**.
</div>
</example>

<example level="hard" title="Hard: Macro Side-Effect Trap vs Function Behavior">
**Question:**
Trace `#define MAX(a, b) (((a) > (b)) ? (a) : (b))` when invoked with post-increment: `int x = 3, y = 5; int m = MAX(x++, y++);`.

**Step-by-Step Solution:**
1. Preprocessor expands it to: `(((x++) > (y++)) ? (x++) : (y++))`.
2. Comparison evaluates `3 > 5` (False) while incrementing `x` to `4` and `y` to `6`.
3. True branch skipped; false branch evaluates `(y++)` a **second time**, returning **`6`** and incrementing `y` to **`7`**!

<div class="example-answer-box">
🎯 **Verified Result:** **`m = 6`**, **`x = 4`**, and **`y = 7`** (`y++` executed twice — avoid increment operators inside macros!).
</div>
</example>
