# Strings (Declaration, Null Terminator, `<string.h>` & Manipulation)
> 🟢 **BCA UNIT–III • SECTION 2** | **Syllabus:** Declaration and initialization, Standard string handling functions, String storage and manipulation techniques.

---

## 1. String Storage, Declaration & Initialization
- **Definition:** In C, a **string** is a 1D `char` array terminated by a special **null character (`'\0'`, ASCII — American Standard Code for Information Interchange — value `0`)**.
- **Rule of Thumb:** A string of length $L$ always requires at least **$L + 1$ bytes** (to fit the trailing `'\0'`).
- **Declaration & Initialization Forms:**
  - `char s1[10] = "BCA";` $\to$ stores `'B', 'C', 'A', '\0'` (compiler auto-appends `'\0'`).
  - `char s2[] = {'C', 'S', '\0'};` $\to$ must explicitly include `'\0'` in brace-list form.
- **Safe Input:** Prefer `fgets(str, sizeof(str), stdin);` over legacy `gets()` (which causes buffer overflows) and `scanf("%s", str)` (which stops at whitespace).

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 NULL-TERMINATED STRING MEMORY STORAGE ("HELLO")</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 680 120" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="120" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <rect x="85" y="34" width="82" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="126" y="61" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">'H'</text>
      <rect x="167" y="34" width="82" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="208" y="61" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">'E'</text>
      <rect x="249" y="34" width="82" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="290" y="61" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">'L'</text>
      <rect x="331" y="34" width="82" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="372" y="61" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">'L'</text>
      <rect x="413" y="34" width="82" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="454" y="61" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="700">'O'</text>
      <rect x="495" y="34" width="95" height="44" fill="#0f172a" stroke="#ec4899" stroke-width="2"/><text x="542" y="61" text-anchor="middle" fill="#f9a8d4" font-size="13" font-weight="700">'\0' (End)</text>
      <text x="340" y="102" text-anchor="middle" fill="#94a3b8" font-size="10.5">strlen("HELLO") = 5 characters   |   sizeof("HELLO") = 6 bytes (includes '\0')</text>
    </svg>
  </div>
</div>

---

## 2. Standard String Functions (`<string.h>` — String-Handling Header)

| Function | Purpose | Return Value / Behavior |
| :--- | :--- | :--- |
| **`strlen(s)`** | Computes string length (excluding `'\0'`). | Returns unsigned integer length (`size_t` — unsigned size type). |
| **`strcpy(dest, src)`** | Copies `src` into `dest` including `'\0'`. | Returns `dest`; `dest` must have enough space. |
| **`strcat(dest, src)`** | Appends `src` onto the end of `dest`. | Overwrites `dest`'s `'\0'` with `src`. |
| **`strcmp(s1, s2)`** | Lexicographical ASCII comparison. | `0` if equal, `< 0` if `s1 < s2`, `> 0` if `s1 > s2`. |
| **`strrev` / Manual Loop** | Reverses string in place (non-standard in GCC — GNU Compiler Collection; write loop). | Swap `s[i]` with `s[len - 1 - i]`. |

---

### 📝 Graded Worked Examples (Unit III — Section 2)

<example level="easy" title="Easy: Manual String Length &amp; Uppercase Conversion Without &lt;string.h&gt;">
**Question:**
Write a C program to compute the length of `"hello"` and convert lowercase characters to uppercase without using `<string.h>` or `<ctype.h>` (the character-type handling header).

**Step-by-Step Solution:**
1. Loop until `s[len] != '\0'` to find length.
2. Convert lowercase (`'a'..'z'`) via `s[i] = s[i] - 32;`.
```c
#include <stdio.h>

int main() {
    char s[] = "hello";
    int len = 0;
    while (s[len] != '\0') {
        if (s[len] >= 'a' && s[len] <= 'z') s[len] -= 32;
        len++;
    }
    printf("Upper = %s, Length = %d\n", s, len);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`Upper = HELLO, Length = 5`**.
</div>
</example>

<example level="medium" title="Medium: String Concatenation &amp; Comparison via &lt;string.h&gt;">
**Question:**
Use `<string.h>` functions to check whether two strings differ, copy a prefix, and concatenate `" Programming"` onto `"C"`.

**Step-by-Step Solution:**
```c
#include <stdio.h>
#include <string.h>

int main() {
    char s1[30] = "C";
    char s2[] = " Programming";
    strcat(s1, s2);
    printf("Combined: %s (len = %zu)\n", s1, strlen(s1));
    printf("Compare(\"BCA\", \"BCA\") = %d\n", strcmp("BCA", "BCA"));
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Prints **`Combined: C Programming (len = 13)`** and **`0`** for equal comparison.
</div>
</example>

<example level="hard" title="Hard: Palindrome Check in O(N) Time Using Two-Pointer Indexes">
**Question:**
Write a C function `isPalindrome(const char *s)` that checks whether a string reads identical forwards and backwards without allocating a second copy array.

**Step-by-Step Solution:**
```c
#include <stdio.h>
#include <string.h>

int isPalindrome(const char *s) {
    int left = 0, right = (int)strlen(s) - 1;
    while (left < right) {
        if (s[left] != s[right]) return 0;
        left++;
        right--;
    }
    return 1;
}

int main() {
    printf("madam -> %s\n", isPalindrome("madam") ? "Palindrome" : "Not");
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** Returns **`Palindrome`** for `"madam"` using $O(1)$ extra memory.
</div>
</example>
