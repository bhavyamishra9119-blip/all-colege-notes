# Arrays (1D & 2D Declaration, Processing, Searching & Sorting)
> 🟢 **BCA UNIT–III • SECTION 1** | **Syllabus:** Declaration, initialization, and operations on one-dimensional and two-dimensional arrays, Array processing, Basic searching and sorting algorithms.

---

## 1. One-Dimensional (1D) & Two-Dimensional (2D) Arrays
- **Definition:** An **array** stores a fixed-size collection of homogeneous (same-type) elements in **contiguous RAM (Random Access Memory)** under one identifier, using $0$-based indexing (`0` to `N - 1`, where $N$ is the total element count).
- **1D & 2D Address Formulas (Row-Major Order — Used by C):**
  For a 1D array $A$ at index $i$ and a 2D array $M$ at row $i$, column $j$ (where $\text{Base}$ is the starting address, $\text{Cols}$ is the number of columns per row, and $\text{sizeof}(\text{type})$ is the byte size of each element):
  $$\text{Address}(A[i]) = \text{Base} + i \times \text{sizeof}(\text{type})$$
  $$\text{Address}(M[i][j]) = \text{Base} + \left((i \times \text{Cols}) + j\right) \times \text{sizeof}(\text{type})$$
- **Declaration & Initialization:**
  - 1D: `int arr[5] = {10, 20, 30, 40, 50};`
  - 2D: `int mat[2][3] = { {1, 2, 3}, {4, 5, 6} };`

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 CONTIGUOUS 1D ARRAY &amp; ROW-MAJOR 2D MEMORY GRID</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 680 135" xmlns="http://www.w3.org/2000/svg">
      <rect width="680" height="135" rx="10" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>
      <text x="340" y="24" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="700">int a[5] = {10, 20, 30, 40, 50} (4 Bytes Each)</text>
      <rect x="90" y="42" width="100" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="140" y="69" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">a[0] = 10</text><text x="140" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">1000</text>
      <rect x="190" y="42" width="100" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="240" y="69" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">a[1] = 20</text><text x="240" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">1004</text>
      <rect x="290" y="42" width="100" height="44" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/><text x="340" y="69" text-anchor="middle" fill="#86efac" font-size="12" font-weight="700">a[2] = 30</text><text x="340" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">1008</text>
      <rect x="390" y="42" width="100" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="440" y="69" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">a[3] = 40</text><text x="440" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">1012</text>
      <rect x="490" y="42" width="100" height="44" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/><text x="540" y="69" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="700">a[4] = 50</text><text x="540" y="106" text-anchor="middle" fill="#94a3b8" font-size="10">1016</text>
    </svg>
  </div>
</div>

---

## 2. Basic Searching & Sorting Algorithms
For an array of $n$ elements, worst-case **Big-O time complexity** $O(\cdot)$ describes how the maximum step count grows with $n$ (e.g., $O(n)$ = linear, $O(\log_2 n)$ = logarithmic halving, $O(n^2)$ = quadratic):

| Algorithm | Precondition | Time Complexity (Worst) | Core Mechanism |
| :--- | :--- | :--- | :--- |
| **Linear Search** | Any array (sorted or unsorted) | $O(n)$ | Checks every element sequentially from `0` to `n - 1`. |
| **Binary Search** | **Must be sorted** | $O(\log_2 n)$ | Repeatedly halves `[low, high]` comparing `key` with `a[mid]`. |
| **Bubble Sort** | Unsorted array | $O(n^2)$ | Repeatedly swaps adjacent elements if out of order (`a[j] > a[j+1]`). |
| **Selection Sort** | Unsorted array | $O(n^2)$ | Selects minimum element from unsorted tail and swaps into place. |

---

### 📝 Graded Worked Examples (Unit III — Section 1)

<example level="easy" title="Easy: 2D Matrix Addition &amp; Row-Major Address Calculation">
**Question:**
Given `int M[3][4]` starting at base address `5000` (`sizeof(int) = 4`), calculate the Row-Major address of `M[2][1]`.

**Step-by-Step Solution:**
$$\text{Address}(M[2][1]) = 5000 + ((2 \times 4) + 1) \times 4 = 5000 + 9 \times 4 = 5036$$

<div class="example-answer-box">
🎯 **Verified Result:** `M[2][1]` resides at address **`5036`**.
</div>
</example>

<example level="medium" title="Medium: Binary Search Implementation on a Sorted Array">
**Question:**
Implement Binary Search in C to locate `key = 34` in `{11, 22, 34, 45, 67}` and trace `low`, `high`, `mid`.

**Step-by-Step Solution:**
```c
#include <stdio.h>

int binarySearch(int a[], int n, int key) {
    int low = 0, high = n - 1;
    while (low <= high) {
        int mid = (low + high) / 2;
        if (a[mid] == key) return mid;
        else if (a[mid] < key) low = mid + 1;
        else high = mid - 1;
    }
    return -1;
}

int main() {
    int a[] = {11, 22, 34, 45, 67};
    int idx = binarySearch(a, 5, 34);
    printf("Found 34 at index %d\n", idx);
    return 0;
}
```

<div class="example-answer-box">
🎯 **Verified Result:** `mid = (0+4)/2 = 2`, `a[2] == 34` $\implies$ found at index **`2`** in $1$ comparison!
</div>
</example>

<example level="hard" title="Hard: Bubble Sort Ascending Order with Pass Optimization">
**Question:**
Write an optimized Bubble Sort function in C that stops early if a pass performs zero swaps, and trace Pass 1 on `{5, 1, 4, 2}`.

**Step-by-Step Solution:**
```c
#include <stdio.h>

void bubbleSort(int a[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int swapped = 0;
        for (int j = 0; j < n - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                int tmp = a[j]; a[j] = a[j + 1]; a[j + 1] = tmp;
                swapped = 1;
            }
        }
        if (!swapped) break;
    }
}

int main() {
    int a[] = {5, 1, 4, 2};
    bubbleSort(a, 4);
    for (int i = 0; i < 4; i++) printf("%d ", a[i]);
    return 0;
}
```
- **Pass 1 Trace:** `(5,1)->(1,5)`, `(5,4)->(1,4,5,2)`, `(5,2)->(1,4,2,5)`.

<div class="example-answer-box">
🎯 **Verified Result:** Final sorted array is **`1 2 4 5`**.
</div>
</example>


```interactive_lab
{"type":"algo_memory_lab","preset":"binary_search","title":"Interactive Binary Search, Pointers & C Execution Trace"}
```
