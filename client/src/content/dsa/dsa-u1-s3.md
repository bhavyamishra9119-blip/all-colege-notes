### 1. Searching Algorithms Comparison
- **Linear Search:** Scans sequentially from index 0 to n-1. Best: O(1), Worst: O(n), Space: O(1). Works on unsorted collections.
- **Binary Search:** Divide-and-conquer on **sorted** arrays. Computes middle index mid = low + (high - low)/2 between current lower bound `low` and upper bound `high`. Best: O(1), Average/Worst: O(log n), Space: O(1) iterative, O(log n) recursive.

### 2. Comprehensive Sorting Algorithm Master Matrix

| Algorithm | Best Time | Average Time | Worst Time | Space | Stable? | Method / In-Place |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** | O(n) [flagged] | O(n²) | O(n²) | O(1) | Yes | Adjacent swaps; in-place |
| **Selection Sort** | O(n²) | O(n²) | O(n²) | O(1) | No | Min selection; in-place |
| **Insertion Sort** | O(n) [sorted] | O(n²) | O(n²) | O(1) | Yes | Shift & insert; in-place |
| **Merge Sort** | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | Divide & Conquer; out-of-place |
| **Quick Sort** | O(n log n) | O(n log n) | O(n²) [skewed] | O(log n) | No | Partitioning; in-place |
| **Heap Sort** | O(n log n) | O(n log n) | O(n log n) | O(1) | No | Complete binary heap; in-place |
| **Radix Sort** | O(d(n + k)) | O(d(n + k)) | O(d(n + k)) | O(n + k) | Yes | Non-comparative digit buckets (d = digits per key, k = radix/base) |

---

<example level="easy" title="Easy: Tracing Binary Search">
**Question:**
Trace Binary Search on the sorted array `arr = [3, 8, 12, 19, 25, 31, 40]` to locate `target = 25`. Show `(low, high, mid, arr[mid])` at each step.

**Step-by-Step Solution:**
1. **Step 1:** `low = 0`, `high = 6` $\implies$ `mid = 0 + (6 - 0) // 2 = 3`. `arr[3] = 19 < 25`, so set `low = mid + 1 = 4`.
2. **Step 2:** `low = 4`, `high = 6` $\implies$ `mid = 4 + (6 - 4) // 2 = 5`. `arr[5] = 31 > 25`, so set `high = mid - 1 = 4`.
3. **Step 3:** `low = 4`, `high = 4` $\implies$ `mid = 4`. `arr[4] = 25 == 25` $\implies$ Target found!

<div class="example-answer-box">
🎯 **Verified Result:** Found `25` at index `4` in 3 comparisons.
</div>
</example>

<example level="medium" title="Medium: Tracing Insertion Sort and Best-Case Behavior">
**Question:**
Trace **Insertion Sort** pass-by-pass on `arr = [12, 5, 8, 3, 9]` and count the total number of element shifts. Explain why its best-case complexity is $O(n)$.

**Step-by-Step Solution:**
1. **Pass 1 (`key = 5`):** `12` shifts right $\to$ `[5, 12, 8, 3, 9]` (1 shift).
2. **Pass 2 (`key = 8`):** `12` shifts right $\to$ `[5, 8, 12, 3, 9]` (1 shift).
3. **Pass 3 (`key = 3`):** `12, 8, 5` shift right $\to$ `[3, 5, 8, 12, 9]` (3 shifts).
4. **Pass 4 (`key = 9`):** `12` shifts right $\to$ `[3, 5, 8, 9, 12]` (1 shift).
5. **Total shifts:** $1 + 1 + 3 + 1 = 6$ shifts.
6. **Best Case $O(n)$:** When the array is already sorted, the inner `while` loop fails on the first check in every pass ($0$ shifts, $n - 1$ comparisons).

<div class="example-answer-box">
🎯 **Verified Result:** Final array `[3, 5, 8, 9, 12]` with `6` total shifts; best-case is $O(n)$.
</div>
</example>

<example level="hard" title="Hard: Selecting an Optimal Sorting Algorithm Under Constraints">
**Question:**
You must sort $10^6$ student records `(name, score)` in ascending order of `score`. Equal-score records must preserve their original alphabetical `name` order (stability), and worst-case $O(n^2)$ latency is strictly forbidden. Auxiliary memory is available. Which sorting algorithm from the matrix should you choose, and why are Quick Sort and Heap Sort unsuitable?

**Step-by-Step Solution:**
1. **Requirement 1 (Stability):** Preserving tie order requires a **stable** sort. Quick Sort and Heap Sort are both **unstable**.
2. **Requirement 2 (Worst-Case Guarantee):** No $O(n^2)$ worst-case eliminates Quick Sort (which degrades to $O(n^2)$ on skewed pivots).
3. **Choice:** **Merge Sort** guarantees $O(n\log n)$ in best, average, and worst cases while remaining **stable**, at the acceptable cost of $O(n)$ auxiliary space.

<div class="example-answer-box">
🎯 **Verified Result:** **Merge Sort** ($O(n\log n)$ worst-case, stable); Quick Sort fails both stability and worst-case $O(n^2)$, Heap Sort fails stability.
</div>
</example>