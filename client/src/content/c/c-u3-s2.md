> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 2.1 Searching Comparison: Linear Search vs. Binary Search

| Comparison Criterion | Linear Search | Binary Search |
| :--- | :--- | :--- |
| **Data Prerequisite** | Works on unsorted or sorted arrays | Strictly requires a sorted array |
| **Strategy** | Sequential element-by-element scan | Divide & Conquer (halves search range each step) |
| **Worst-Case Time** | $O(n)$ | $O(\log_2 n)$ |
| **Best Use Case** | Small or constantly changing unsorted lists | Large static sorted arrays / dictionaries |

#### 2.2 Sorting Techniques (Arranging Elements in Order)

- **A. Bubble Sort (Adjacent Swapping):**
  - **Mechanism:** Repeatedly compares adjacent pairs (`a[j]` and `a[j+1]`) and swaps them if out of order. After Pass `i`, the `i`-th largest element "bubbles" into its final spot at the right end.
  - **Early-Exit Optimization:** A `swapped` flag stops sorting immediately if a full pass makes zero swaps (giving $O(n)$ best-case time on already-sorted arrays).

```c
// Bubble Sort from scratch (ascending order)
void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}
```

- **B. Selection Sort (Minimum Selection):**
  - **Mechanism:** Splits the array into a sorted left side and an unsorted right side; in each pass, scans the unsorted region to find `minIdx` (index of the smallest element) and performs at most one swap into position `i`.
  - **Advantage:** Minimizes total memory writes/swaps (at most $n - 1$ swaps total).

```c
// Selection Sort from scratch (ascending order)
void selectionSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int temp = a[i];
            a[i] = a[minIdx];
            a[minIdx] = temp;
        }
    }
}
```

- **C. Insertion Sort (Card-Hand Placement):**
  - **Mechanism:** Picks each element `key = a[i]` one by one and shifts larger elements in the already-sorted left subarray one slot right to insert `key` in order.
  - **Advantage:** Very fast ($O(n)$) on small or nearly sorted datasets and preserves the relative order of equal keys (stable).

- **Step-by-Step Pass Trace on `[50, 20, 40, 10]`:**
  - **Bubble Sort (largest bubbles right):** Pass 1: `[20, 40, 10, 50]` (`50` locked) $\to$ Pass 2: `[20, 10, 40, 50]` (`40` locked) $\to$ Pass 3: `[10, 20, 40, 50]` (Sorted).
  - **Selection Sort (smallest selected left, $\le 1$ swap/pass):** Pass 1: `[10, 20, 40, 50]` (swap `50` $\leftrightarrow$ `10`) $\to$ Pass 2: `[10, 20, 40, 50]` (`20` min) $\to$ Pass 3: `[10, 20, 40, 50]` (Sorted).

```interactive_lab
{"type":"algo_memory_lab","preset":"bubble_sort","title":"Interactive Lab: Step-by-Step Bubble Sort Pass Trace"}
```

**Searching & Sorting Algorithms — Time & Space Complexity Matrix:**

| Algorithm | Pre-Condition (Sorted?) | Best Case Time | Average Case Time | Worst Case Time | Space Complexity |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Linear Search** | **No** (Unsorted OK) | $O(1)$ (First element) | $O(n)$ | **$O(n)$** | $O(1)$ |
| **Binary Search** | **YES (Mandatory)** | $O(1)$ (Middle element) | $O(\log_2 n)$ | **$O(\log_2 n)$** | $O(1)$ iterative |
| **Bubble Sort** | None | $O(n)$ (With `swapped` flag) | $O(n^2)$ | **$O(n^2)$** | $O(1)$ |
| **Selection Sort** | None | $O(n^2)$ | $O(n^2)$ | **$O(n^2)$** | $O(1)$ |
| **Insertion Sort** | None | $O(n)$ (Nearly sorted) | $O(n^2)$ | **$O(n^2)$** | $O(1)$ |

**Sorting Algorithms — Stability & Key Trade-Off Summary:**

| Sorting Algorithm | Best / Worst Time | Extra Space & Stability | Key Trait |
| :--- | :--- | :--- | :--- |
| **Bubble Sort** | $O(n)$ / $O(n^2)$ | $O(1)$ • Stable (Yes) | Simplest; performs many swaps |
| **Selection Sort** | $O(n^2)$ / $O(n^2)$ | $O(1)$ • Unstable (No) | Minimum total swaps ($\le n - 1$) |
| **Insertion Sort** | $O(n)$ / $O(n^2)$ | $O(1)$ • Stable (Yes) | Fastest on nearly sorted arrays |

---

### 3. String Handling & String Storage in C

#### 3.1 Starting From Scratch: How Strings Work in C

- **No Native String Type:** Unlike Python or Java, C has no built-in `string` data type.
- **C String Definition:** A C string is simply a 1D `char` array terminated by the **Null Character `'\0'`** (ASCII value `0`).
- **Role of `'\0'` (Crucial Exam Point):** Without `'\0'`, `printf("%s")` and `strlen()` keep reading past the end of the array into garbage RAM!
- **Sizing Rule:** To store $N$ visible characters, allocate at least $N + 1$ bytes (the extra 1 byte holds `'\0'`). For example, `"HELLO"` has length `5` but occupies `6` bytes.

#### 3.2 String Storage & Initialization Methods

1. **String Literal into Mutable Array (Stack Storage — Recommended):** `char s1[] = "HELLO";` — compiler automatically appends `'\0'` (size = 6 bytes), and characters can be edited (`s1[0] = 'J';`).
2. **Character-by-Character Brace Initialization:** `char s2[6] = {'H', 'E', 'L', 'L', 'O', '\0'};` — you MUST include `'\0'` manually!
3. **Character Pointer to String Literal (Read-Only Memory):** `const char *p = "HELLO";` — pointer `p` lives on Stack and points to read-only memory; modifying `p[0] = 'J';` causes a runtime crash.
4. **Array of Strings (2D Character Array):** `char names[3][10] = {"Amit", "Neha", "Raj"};` — each row stores one null-terminated string of up to 9 visible characters + `'\0'`.

#### 3.3 String Input / Output & Manual Traversal

- **`scanf("%s")` Rule:** Never write `&` before a string array name (`scanf("%s", str);`) because `str` already decays to a memory address. Note that `%s` stops at the first whitespace/space.
- **Safe Multi-Word Input:** Use `fgets(str, sizeof(str), stdin);` to read spaces safely without buffer overflow (never use deprecated `gets()`, removed in C11).
- **Manual String Length Loop (From Scratch):**

```c
int len = 0;
while (str[len] != '\0') {
    len++;     // Counts characters until null terminator is hit
}
```

**Memory Storage of `char word[6] = "HELLO";` (`strlen = 5`, `sizeof = 6` bytes):**

```schematic
{"type":"dsa_trace","structure":"array","title":"Contiguous Byte-by-Byte RAM Storage: char word[6] = \"HELLO\"","items":["'H' (72)","'E' (69)","'L' (76)","'L' (76)","'O' (79)",{"value":"'\\0' (0)","highlight":true}],"pointers":[{"index":0,"label":"word[0] (2000)"},{"index":5,"label":"Null End (2005)"}],"footer":"1 byte per char (ASCII code); always reserve +1 byte for '\\0'"}
```

**String I/O Functions — Safety & Behavior Comparison:**

| I/O Function | Reads / Prints Spaces? | Buffer Safe? | Exam & Practical Note |
| :--- | :--- | :--- | :--- |
| **`scanf("%s", s)`** | No (stops at whitespace) | Only with width (`%9s`) | Best for single words; omit `&` |
| **`fgets(s, n, stdin)`** | Yes (full line) | **Yes (Safest)** | Recommended modern standard for sentences |
| **`gets(s)`** | Yes | **No (Removed in C11)** | Never use in real code (buffer overflow risk) |
| **`printf("%s", s)` / `puts(s)`** | Yes | Yes (if null-terminated) | `puts()` automatically adds a trailing newline |

---

### 4. Storage Classes in C (`auto`, `register`, `static`, `extern`)

#### 4.1 What Does a Storage Class Control?

- **Four Attributes Controlled by a Variable's Storage Class:**
  1. **Storage Location:** Where it lives in hardware (RAM Stack, RAM Data/BSS [Block Started by Symbol — uninitialized data] segment, or CPU [Central Processing Unit] Register).
  2. **Default Initial Value:** Initial value if left uninitialized (Garbage vs. `0`).
  3. **Scope (Visibility):** Which functions or `.c` files can access the variable.
  4. **Lifetime (Longevity):** How long the variable stays alive in memory during execution.

#### 4.2 Storage Class 1: `auto` (Automatic — Default for Local Variables)

- **Behavior:** Every ordinary local variable declared inside a function or block is `auto` by default (`int x;` is identical to `auto int x;`).
- **Attributes:** Stored on the RAM Stack; default value is **Garbage** (unpredictable); scope is local to its enclosing `{ ... }` block; created on block entry and destroyed immediately on exit.

---

#### 💻 Working C Code Example: Sorting & Searching — Bubble Sort & Binary Search

```c
#include <stdio.h>

void bubble_sort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        for (int j = 0; j < n - i - 1; j++) {
            if (arr[j] > arr[j + 1]) {
                int temp = arr[j];
                arr[j] = arr[j + 1];
                arr[j + 1] = temp;
            }
        }
    }
}

int binary_search(int arr[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = low + (high - low) / 2;
        if (arr[mid] == key) return mid;
        if (arr[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main(void) {
    int data[] = {64, 34, 25, 12, 22, 11, 90};
    int n = sizeof(data) / sizeof(data[0]);

    bubble_sort(data, n);
    printf("Sorted Array: ");
    for (int i = 0; i < n; i++) printf("%d ", data[i]);
    printf("\n");

    int key = 25;
    int idx = binary_search(data, n, key);
    printf("Binary Search: Key %d found at index %d (O(log n))\n", key, idx);
    return 0;
}
```

**Console Output:**
```text
Sorted Array: 11 12 22 25 34 64 90 
Binary Search: Key 25 found at index 3 (O(log n))
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Binary Search Prerequisite:** Binary Search strictly requires a pre-sorted array.
> - **Bubble Sort Bounds:** Worst-case time is $O(n^2)$; best-case time is $O(n)$ when using an early-exit `swapped` flag.

> ⚠️ **MISTAKES TO AVOID:**
> - **Midpoint Overflow:** Use `low + (high - low) / 2` instead of `(low + high) / 2` to prevent integer overflow.
> - **Unsorted Binary Search:** Running Binary Search on unsorted data silently returns wrong results.

---

<example level="easy" title="Easy: Manual String Length & Null Terminator Verification">
**Question:**
Write a C program that initializes `char word[] = "HELLO";`, computes its length manually without `<string.h>` by scanning until `'\0'`, and prints both the manual length and `sizeof(word)`.

**Step-by-Step Solution:**
1. `"HELLO"` has 5 visible characters plus 1 null terminator `'\0'` at index 5.
2. Scanning `while (word[len] != '\0') len++;` stops at index `5`, so `len = 5`.
3. `sizeof(word)` includes `'\0'`, returning `6` bytes.

```c
#include <stdio.h>

int main(void) {
    char word[] = "HELLO";
    int len = 0;
    while (word[len] != '\0') {
        len++;
    }
    printf("String = \"%s\", Manual strlen = %d, sizeof = %zu bytes\n",
           word, len, sizeof(word));
    return 0;
}
```

**Expected Output:**
```text
String = "HELLO", Manual strlen = 5, sizeof = 6 bytes
```

<div class="example-answer-box">
🎯 **Verified Result:** `Manual strlen = 5, sizeof = 6 bytes`.
</div>
</example>

<example level="medium" title="Medium: Selection Sort with Exact Swap Counter">
**Question:**
Implement **Selection Sort** in C on `{50, 20, 40, 10, 30}` and count the exact number of swaps performed (verifying Selection Sort's $\le n - 1$ swap bound).

**Step-by-Step Solution:**
1. Pass `i=0`: min is `10` at index 3 $\to$ swap `50` and `10` (swaps=1): `{10, 20, 40, 50, 30}`.
2. Pass `i=1`: min is `20` at index 1 $\to$ `minIdx == i`, no swap.
3. Pass `i=2`: min is `30` at index 4 $\to$ swap `40` and `30` (swaps=2): `{10, 20, 30, 50, 40}`.
4. Pass `i=3`: min is `40` at index 4 $\to$ swap `50` and `40` (swaps=3): `{10, 20, 30, 40, 50}`.
5. Total swaps = `3` ($\le 5 - 1 = 4$).

```c
#include <stdio.h>

int selectionSort(int a[], int n) {
    int swaps = 0;
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (a[j] < a[minIdx]) minIdx = j;
        }
        if (minIdx != i) {
            int tmp = a[i];
            a[i] = a[minIdx];
            a[minIdx] = tmp;
            swaps++;
        }
    }
    return swaps;
}

int main(void) {
    int a[] = {50, 20, 40, 10, 30};
    int n = 5;
    int swaps = selectionSort(a, n);

    printf("Sorted: ");
    for (int i = 0; i < n; i++) printf("%d ", a[i]);
    printf("\nTotal swaps = %d\n", swaps);
    return 0;
}
```

**Expected Output:**
```text
Sorted: 10 20 30 40 50 
Total swaps = 3
```

<div class="example-answer-box">
🎯 **Verified Result:** Sorted array is `10 20 30 40 50` using only `3` swaps.
</div>
</example>

<example level="hard" title="Hard: Insertion Sort & In-Place String Reversal">
**Question:**
Write a C program that:
1. Sorts `{12, 11, 13, 5, 6}` using **Insertion Sort** and prints the array.
2. Reverses the mutable string `char s[] = "BTECH";` in place using two indices (`left` and `right`).

**Step-by-Step Solution:**
1. Insertion Sort shifts larger elements right and inserts each `key = a[i]` into its sorted prefix: `{5, 6, 11, 12, 13}`.
2. In-place reversal swaps `s[0] <-> s[4]` (`'B' <-> 'H'`), `s[1] <-> s[3]` (`'T' <-> 'C'`), leaving `'E'` at index 2 $\to$ `"HCETB"`.

```c
#include <stdio.h>

void insertionSort(int a[], int n) {
    for (int i = 1; i < n; i++) {
        int key = a[i], j = i - 1;
        while (j >= 0 && a[j] > key) {
            a[j + 1] = a[j];
            j--;
        }
        a[j + 1] = key;
    }
}

void reverseStr(char s[]) {
    int l = 0, r = 0;
    while (s[r] != '\0') r++;
    r--;
    while (l < r) {
        char tmp = s[l];
        s[l] = s[r];
        s[r] = tmp;
        l++;
        r--;
    }
}

int main(void) {
    int a[] = {12, 11, 13, 5, 6};
    insertionSort(a, 5);
    printf("Insertion Sorted: ");
    for (int i = 0; i < 5; i++) printf("%d ", a[i]);
    printf("\n");

    char s[] = "BTECH";
    reverseStr(s);
    printf("Reversed String: %s\n", s);
    return 0;
}
```

**Expected Output:**
```text
Insertion Sorted: 5 6 11 12 13 
Reversed String: HCETB
```

<div class="example-answer-box">
🎯 **Verified Result:** Insertion Sort yields `5 6 11 12 13` and `"BTECH"` reverses to `"HCETB"`.
</div>
</example>
