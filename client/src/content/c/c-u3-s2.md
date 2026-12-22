> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

Comparison
Criterion
Linear Search Binary Search
Data Prerequisite Works on unsorted or sorted arrays Strictly requires a sorted array
Strategy Sequential element-by-element scan Divide & Conquer (halves range each
step)
Worst-Case Time O(n) O(log2 n)
Best Use Case Small or constantly changing unsorted
lists
Large static sorted arrays / dictionaries

#### 2.2 Sorting Techniques (Arranging Elements in Order)

A. Bubble Sort (Adjacent Swapping)
- **Mechanism:** Repeatedly scans adjacent pairs (a[j] and a[j+1]) and swaps them if out of
order. After Pass i, the i-th largest element "bubbles" permanently to the end.
- **Early-Exit Optimization:** A swapped flag stops sorting immediately if a full pass makes zero
swaps (giving O(n) best-case time on already-sorted arrays!).
// Bubble Sort from scratch (ascending order)
void bubbleSort(int a[], int n) {
for (int i = 0; i < n - 1; i++) {
int swapped = 0;
for (int j = 0; j < n - 1 - i; j++) {
if (a[j] > a[j + 1]) {
int temp = a[j]; a[j] = a[j + 1]; a[j + 1] = temp;
swapped = 1;
}
}
if (!swapped) break;
}
}
B. Selection Sort (Minimum Selection)
- **Mechanism:** Divides the array into a sorted left part and unsorted right part; in each pass, scans
the unsorted region to locate the index minIdx of the smallest element and performs at most
one swap into position i.
- **Advantage:** Minimizes total memory writes/swaps (at most n − 1 swaps total).
Computational & Problem Solving in C • UNIT–3: Data Handling & Modular Programming

// Selection Sort from scratch (ascending order)
void selectionSort(int a[], int n) {
for (int i = 0; i < n - 1; i++) {
int minIdx = i;
for (int j = i + 1; j < n; j++) {
if (a[j] < a[minIdx]) minIdx = j;
}
if (minIdx != i) {
int temp = a[i]; a[i] = a[minIdx]; a[minIdx] = temp;
}
}
}
C. Insertion Sort (Card-Hand Placement)
- **Mechanism:** Picks each element key = a[i] one by one and shifts larger elements in the
already-sorted left subarray one spot right to insert key into its exact slot.
- **Advantage:** Blazingly fast (O(n)) on small or nearly sorted datasets and preserves equal-key
order (stable).
- **(a) Bubble Sort:** [50, 20, 40, 10]
- **Pass 1:** [ 20, 40, 10, 50 ] (50 locked)
- **Pass 2:** [ 20, 10, 40, 50 ] (40 locked)
- **Pass 3:** [ 10, 20, 40, 50 ] ✓  Sorted
Largest value bubbles right each pass
- **(b) Selection Sort:** [50, 20, 40, 10]
- **Pass 1:** [ 10,20, 40, 50 ] (swap 50↔10)
- **Pass 2:** [ 10, 20, 40, 50 ] (20 min)
- **Pass 3:** [ 10, 20, 40, 50 ] ✓  Sorted
Smallest value selected left (≤1 swap)



<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 SEARCHING &amp; SORTING ALGORITHMS: TIME COMPLEXITY COMPARISON</div>
</div>

| Algorithm | Pre-Condition (Sorted?) | Best Case Time | Average Case Time | Worst Case Time | Space Complexity |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **Linear Search** | **No** (Works on unsorted arrays) | $O(1)$ (First element) | $O(n)$ | **$O(n)$** | $O(1)$ |
| **Binary Search** | **YES (Mandatory Sorted Array)** | $O(1)$ (Middle element) | $O(\log_2 n)$ | **$O(\log_2 n)$** | $O(1)$ iterative |
| **Bubble Sort** | None | $O(n)$ (With swapped flag) | $O(n^2)$ | **$O(n^2)$** | $O(1)$ |
| **Selection Sort**| None | $O(n^2)$ | $O(n^2)$ | **$O(n^2)$** | $O(1)$ |
| **Insertion Sort**| None | $O(n)$ (Nearly sorted) | $O(n^2)$ | **$O(n^2)$** | $O(1)$ |


Sorting
Algorithm
Best Time Average /
Worst
Extra
Space
Stable? Key Trait
Bubble Sort O(n) (with
flag)
O(n2) O(1) Yes Simplest; many swaps
Selection Sort O(n2) O(n2) O(1) No Minimum total swaps (≤
n−1)
Insertion Sort O(n) O(n2) O(1) Yes Fastest on nearly sorted
arrays
Computational & Problem Solving in C • UNIT–3: Data Handling & Modular Programming


### 3. String Handling & String Storage in C


#### 3.1 Starting From Scratch: How Strings Work in C

- **No Native String Type:** Unlike Python or Java, C has no dedicated string data type.
- **C String Definition:** A C string is simply a 1D array of characters (char) terminated by a
special Null Character '\0' (ASCII value 0).
- **Role of '\0' (Crucial Exam Point):** Without '\0', functions like printf("%s") and
strlen() would keep reading past the end of the array into random garbage RAM!
- **Sizing Rule:** To store a string of N visible characters, you MUST allocate at least N + 1 bytes (the
- **extra 1 byte holds '\0'). Example:** "HELLO" has length 5, but occupies 6 bytes!

#### 3.2 String Storage & Initialization Methods


##### 1. String Literal into Mutable Array (Stack Storage — Recommended)

char s1[] = "HELLO"; → Compiler automatically appends '\0' (size = 6 bytes).
Characters can be modified (e.g., s1[0] = 'J'; is valid).

##### 2. Character-by-Character Brace Initialization

char s2[6] = {'H', 'E', 'L', 'L', 'O', '\0'}; → You MUST write '\0' explicitly!

##### 3. Character Pointer to String Literal (Read-Only Data Segment)

const char *p = "HELLO"; → Pointer p sits on Stack pointing to read-only memory.
Attempting p[0] = 'J'; causes a runtime crash!

##### 4. Array of Strings (2D Character Array)

char names[3][10] = {"Amit", "Neha", "Raj"}; → Each row holds one null-terminated
string up to 9 characters + '\0'.

#### 3.3 String Input / Output & Manual Traversal

- **Important scanf Rule:** Never write & before a string array name in scanf("%s", str);
because str is already a base memory address! However, scanf("%s") stops at the very first
space.
- **Safe Multi-Word Input:** Use fgets(str, sizeof(str), stdin); (reads spaces safely and
prevents buffer overflow; avoid unsafe deprecated gets()).
Manual String Length / Traversal Loop (From Scratch):
int len = 0;
while (str[len] != '\0') {
len++;     // Counts characters until null terminator is hit
}
Computational & Problem Solving in C • UNIT–3: Data Handling & Modular Programming

- **Memory Storage of:** char word[6] = "HELLO"; (strlen = 5, sizeof = 6 bytes)
'H' (72) 'E' (69) 'L' (76) 'L' (76) 'O' (79) '\0' (0)
word[0] • 2000word[1] • 2001word[2] • 2002word[3] • 2003word[4] • 2004 Null End • 2005
1 byte per char (ASCII stored as integer) • Always reserve +1 byte for '\0'

> 🖼️ **Figure 5: Contiguous Byte-by-Byte Storage of a Null-Terminated String in C RAM**

I/O Function Reads / Prints
Spaces?
Buffer Safe? Exam & Practical Note
scanf("%s", s) No (stops at
whitespace)
Only with width
(%9s)
Best for single-word inputs; omit
&
fgets(s, n, stdin) Yes (full line) Yes (Safest) Recommended modern standard
for sentences
gets(s) Yes No (Removed in
C11)
Never use in real code (causes
buffer overflow)
printf("%s", s) /
puts(s)
Yes Yes (if null-
terminated)
puts() automatically prints a
trailing newline

### 4. Storage Classes in C (auto, register, static, extern)


#### 4.1 What Does a Storage Class Control?

Every variable in C has a Storage Class that defines four exact attributes:

- **1. Storage Location:** Where in hardware it lives (RAM Stack, RAM Data/BSS [Block Started by Symbol — uninitialized data] segment, or CPU [Central Processing Unit]

Register).

- **2. Default Initial Value:** Value assigned if the programmer forgets to initialize it (Garbage vs. 0).


- **3. Scope (Visibility):** Which functions or files are allowed to read/write the variable.


- **4. Lifetime (Longevity):** How long the variable stays alive in memory during execution.


#### 4.2 Detailed Breakdown of All Four C Storage Classes

1. auto (Automatic — Default for Local Variables)
- **Behavior:** Every ordinary local variable declared inside a function or block is auto by default
(int x; is identical to auto int x;).
- **Attributes:** Stored on the Stack; default value is Garbage (unpredictable); scope is local to its
enclosing block; created on block entry and destroyed immediately on block exit.
Computational & Problem Solving in C • UNIT–3: Data Handling & Modular Programming

---

#### 💻 Working C Code Example: Sorting & Searching: Bubble Sort & Binary Search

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

int main() {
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
> 
- **Binary search requires the array to be pre-sorted.**
- **Bubble sort has worst-case O(n^2) and best-case O(n) with swap flag.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Integer overflow in mid calculation (use low + (high-low)/2).**
- **Attempting binary search on unsorted data.**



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
