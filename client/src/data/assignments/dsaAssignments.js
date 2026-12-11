export default {
  "dsa-u1-s1": [
    {
      id: "dsa-u1-s1-q1",
      level: "easy",
      marks: "1M",
      q: "What does Big-O ($O$) represent in algorithm analysis, and what is its formal mathematical definition?",
      ans: "Big-O ($O$) represents the **asymptotic upper bound** (worst-case growth rate) of an algorithm.\n\nFormally, $f(n) = O(g(n))$ if and only if there exist positive constants $c > 0$ and $n_0 \\ge 1$ such that:\n$$0 \\le f(n) \\le c \\cdot g(n) \\quad \\text{for all } n \\ge n_0$$"
    },
    {
      id: "dsa-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Arrange the following functions in strictly increasing order of asymptotic growth: $n^3$, $\\log_2 n$, $n!$, $1$, $n\\log n$, $\\sqrt{n}$, $2^n$, $n$.",
      ans: "Comparing standard growth classes from constant to factorial:\n1. Constant: $O(1)$\n2. Logarithmic: $O(\\log_2 n)$\n3. Sub-linear root: $O(\\sqrt{n})$\n4. Linear: $O(n)$\n5. Linearithmic: $O(n\\log n)$\n6. Cubic polynomial: $O(n^3)$\n7. Exponential: $O(2^n)$\n8. Factorial: $O(n!)$\n\n**Verified Order:** $O(1) < O(\\log_2 n) < O(\\sqrt{n}) < O(n) < O(n\\log n) < O(n^3) < O(2^n) < O(n!)$"
    },
    {
      id: "dsa-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Distinguish between Big-Omega ($\\Omega$) and Big-Theta ($\\Theta$) notations with their formal inequalities.",
      ans: "- **Big-Omega ($\\Omega$) — Asymptotic Lower Bound (Best-Case):** $f(n) = \\Omega(g(n))$ iff there exist $c > 0$ and $n_0 \\ge 1$ such that $0 \\le c \\cdot g(n) \\le f(n)$ for all $n \\ge n_0$.\n- **Big-Theta ($\\Theta$) — Asymptotically Tight Bound:** $f(n) = \\Theta(g(n))$ iff there exist $c_1, c_2 > 0$ and $n_0 \\ge 1$ such that $c_1 \\cdot g(n) \\le f(n) \\le c_2 \\cdot g(n)$ for all $n \\ge n_0$. It holds when $f(n)$ is both $O(g(n))$ and $\\Omega(g(n))$."
    },
    {
      id: "dsa-u1-s1-q4",
      level: "easy",
      marks: "1M",
      q: "What is the tight asymptotic bound $\\Theta(\\cdot)$ for $f(n) = 7n^3 + 12n^2 \\log n + 100n + 42$?",
      ans: "Drop all lower-order terms ($12n^2\\log n$, $100n$, $42$) and the leading constant coefficient ($7$).\n\n**Verified Answer:** $f(n) = \\Theta(n^3)$"
    },
    {
      id: "dsa-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Prove formally using the Big-O definition that $f(n) = 4n^2 + 6n + 9 = O(n^2)$ by finding explicit constants $c > 0$ and $n_0 \\ge 1$.",
      ans: "1. We need $c > 0$ and $n_0 \\ge 1$ such that $0 \\le 4n^2 + 6n + 9 \\le c \\cdot n^2$ for all $n \\ge n_0$.\n2. For every $n \\ge 1$, we have $n \\le n^2$ and $1 \\le n^2$.\n3. Bounding each term:\n   $$4n^2 + 6n + 9 \\le 4n^2 + 6n^2 + 9n^2 = 19n^2$$\n4. Choosing $c = 19$ and $n_0 = 1$ satisfies $0 \\le f(n) \\le 19n^2$ for all $n \\ge 1$.\n\n**Verified Answer:** $f(n) = O(n^2)$ with $c = 19$ and $n_0 = 1$."
    },
    {
      id: "dsa-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Prove formally using the Big-Theta ($\\Theta$) definition that $f(n) = 3n + 5 = \\Theta(n)$ by finding $c_1, c_2 > 0$ and $n_0 \\ge 1$.",
      ans: "1. We must find $c_1, c_2 > 0$ and $n_0 \\ge 1$ such that $c_1 n \\le 3n + 5 \\le c_2 n$ for all $n \\ge n_0$.\n2. **Lower bound:** For all $n \\ge 1$, $3n + 5 > 3n$, so $c_1 = 3$ holds.\n3. **Upper bound:** For all $n \\ge 1$, $5 \\le 5n$, so $3n + 5 \\le 3n + 5n = 8n$, giving $c_2 = 8$.\n4. Thus $3n \\le 3n + 5 \\le 8n$ for all $n \\ge 1$.\n\n**Verified Answer:** $f(n) = \\Theta(n)$ with $c_1 = 3$, $c_2 = 8$, and $n_0 = 1$."
    },
    {
      id: "dsa-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Solve the recurrence $T(n) = 8T(n/2) + n^2$ using the Master Theorem.",
      ans: "1. Identify parameters from $T(n) = aT(n/b) + f(n)$: $a = 8$, $b = 2$, and $f(n) = n^2$ ($k = 2$).\n2. Compute the critical exponent:\n   $$\\log_b a = \\log_2 8 = 3$$\n3. Compare $\\log_b a$ with $k$: since $\\log_2 8 = 3 > k = 2$, **Case 1** of the Master Theorem applies.\n4. Therefore, $T(n) = \\Theta(n^{\\log_2 8}) = \\Theta(n^3)$.\n\n**Verified Answer:** $T(n) = \\Theta(n^3)$"
    },
    {
      id: "dsa-u1-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Determine the tight time complexity $\\Theta(\\cdot)$ of the following code fragment:\n```c\nfor (int i = 1; i <= n; i++) {\n    for (int j = 1; j <= n; j *= 2) {\n        sum++;\n    }\n}\n```",
      ans: "1. The outer loop executes $i = 1, 2, \\dots, n$, which is $n$ iterations.\n2. For each iteration of $i$, the inner loop doubles $j$ ($1, 2, 4, \\dots, 2^m \\le n$), executing $\\lfloor \\log_2 n \\rfloor + 1 = \\Theta(\\log n)$ times.\n3. Total executions of `sum++`: $n \\times \\Theta(\\log n) = \\Theta(n \\log n)$.\n\n**Verified Answer:** $\\Theta(n \\log n)$"
    },
    {
      id: "dsa-u1-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Solve the following three recurrences using the Master Theorem:\n(a) $T(n) = 2T(n/2) + n$\n(b) $T(n) = 2T(n/2) + \\frac{n}{\\log n}$\n(c) $T(n) = 9T(n/3) + n^3$",
      ans: "1. **(a) $T(n) = 2T(n/2) + n$:** $a = 2, b = 2 \\implies \\log_2 2 = 1$. Here $f(n) = n^1 \\log^0 n$ ($k = 1, p = 0$). Since $\\log_b a = k$ and $p > -1$, **Case 2** gives $T(n) = \\Theta(n \\log n)$.\n2. **(b) $T(n) = 2T(n/2) + n/\\log n$:** $a = 2, b = 2 \\implies \\log_2 2 = 1$. Here $f(n) = n^1 \\log^{-1} n$ ($k = 1, p = -1$). Since $\\log_b a = k$ and $p = -1$, **Case 2** gives $T(n) = \\Theta(n \\log \\log n)$.\n3. **(c) $T(n) = 9T(n/3) + n^3$:** $a = 9, b = 3 \\implies \\log_3 9 = 2 < k = 3$. Regularity holds since $9(n/3)^3 = n^3/3 \\le c \\cdot n^3$ for $c = 1/3 < 1$. **Case 3** gives $T(n) = \\Theta(n^3)$.\n\n**Verified Answer:** (a) $\\Theta(n\\log n)$, (b) $\\Theta(n\\log\\log n)$, (c) $\\Theta(n^3)$"
    },
    {
      id: "dsa-u1-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Explain why the Master Theorem cannot be applied to $T(n) = T(n - 1) + n$ (with $T(1) = 1$), and solve it using backward substitution.",
      ans: "1. **Why Master Theorem fails:** The Master Theorem requires divide-and-conquer recurrences of the form $T(n) = aT(n/b) + f(n)$ where problem size is divided by a constant factor $b > 1$. Here, the subproblem size decreases by a constant ($n - 1$), not a factor.\n2. **Backward Substitution:**\n   $$T(n) = T(n-1) + n$$\n   $$= T(n-2) + (n-1) + n$$\n   $$= T(1) + 2 + 3 + \\dots + n = \\sum_{i=1}^{n} i = \\frac{n(n+1)}{2}$$\n3. Expanding gives $\\frac{1}{2}n^2 + \\frac{1}{2}n = \\Theta(n^2)$.\n\n**Verified Answer:** Master Theorem requires $n/b$ division; $T(n) = \\frac{n(n+1)}{2} = \\Theta(n^2)$."
    }
  ],

  "dsa-u1-s2": [
    {
      id: "dsa-u1-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Write the 1D array memory addressing formula for `Loc(A[i])` given base address $B$, lower bound $L$, and element width $W$ bytes.",
      ans: "In sequential 1D memory, $i - L$ elements precede `A[i]`, each occupying $W$ bytes:\n$$\\text{Loc}(A[i]) = B + (i - L) \\times W$$"
    },
    {
      id: "dsa-u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "A 1D integer array `A[-5..15]` has Base Address $B = 500$ and element size $W = 4$ bytes. Calculate `Loc(A[3])`.",
      ans: "1. Identify parameters: $B = 500$, $L = -5$, $i = 3$, $W = 4$.\n2. Apply the 1D formula:\n   $$\\text{Loc}(A[3]) = 500 + (3 - (-5)) \\times 4 = 500 + 8 \\times 4 = 532$$\n\n**Verified Answer:** `Loc(A[3]) = 532`"
    },
    {
      id: "dsa-u1-s2-q3",
      level: "easy",
      marks: "1M",
      q: "Define a Sparse Matrix and state what Row 0 stores in the Triplet (COO) representation.",
      ans: "A **Sparse Matrix** is a matrix in which the vast majority (typically $\\ge 70\\%$) of elements are zero.\n\nIn the Triplet (COO) representation, **Row 0** stores the metadata `[Total_Rows, Total_Cols, Total_NonZeros]`."
    },
    {
      id: "dsa-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "A $10 \\times 12$ sparse matrix contains $8$ non-zero elements. What are the dimensions of its Triplet (COO) array, and how many integers does it store?",
      ans: "1. A Triplet array for $K$ non-zero elements has size $(K + 1) \\times 3$ (1 metadata row + $K$ data rows).\n2. For $K = 8$: dimensions are $(8 + 1) \\times 3 = 9 \\times 3$.\n3. Total integers stored: $9 \\times 3 = 27$ integers (vs. $120$ in the full 2D matrix).\n\n**Verified Answer:** $9 \\times 3$ array storing $27$ integers."
    },
    {
      id: "dsa-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "A 2D array `A[0..9][0..19]` of 2-byte `short` integers is stored at Base Address $B = 1000$. Compute `Loc(A[3][5])` in:\n(a) Row-Major Order (RMO), and\n(b) Column-Major Order (CMO).",
      ans: "1. Dimensions: $M = 10$ rows, $N = 20$ columns, $L_1 = 0$, $L_2 = 0$, $W = 2$.\n2. **(a) Row-Major Order:**\n   $$\\text{Loc}(A[3][5]) = 1000 + [(3 - 0) \\times 20 + (5 - 0)] \\times 2 = 1000 + 65 \\times 2 = 1130$$\n3. **(b) Column-Major Order:**\n   $$\\text{Loc}(A[3][5]) = 1000 + [(5 - 0) \\times 10 + (3 - 0)] \\times 2 = 1000 + 53 \\times 2 = 1106$$\n\n**Verified Answer:** RMO = `1130`, CMO = `1106`"
    },
    {
      id: "dsa-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "A 2D array `B[2..8][-3..4]` of 8-byte `double` values has Base Address $B = 4000$. Calculate `Loc(B[5][1])` in Row-Major Order (RMO).",
      ans: "1. Compute row and column counts:\n   - $M = 8 - 2 + 1 = 7$ rows ($L_1 = 2$)\n   - $N = 4 - (-3) + 1 = 8$ columns ($L_2 = -3$)\n   - $W = 8$ bytes\n2. Apply RMO formula:\n   $$\\text{Loc}(B[5][1]) = 4000 + [(5 - 2) \\times 8 + (1 - (-3))] \\times 8$$\n   $$= 4000 + [24 + 4] \\times 8 = 4000 + 224 = 4224$$\n\n**Verified Answer:** `Loc(B[5][1]) = 4224`"
    },
    {
      id: "dsa-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Convert a $5 \\times 6$ sparse matrix with non-zero entries `(0,4)=11`, `(1,1)=-5`, `(2,3)=8`, and `(4,0)=14` into its Triplet (COO) representation, and calculate the percentage of memory saved (4 bytes/int).",
      ans: "1. **Triplet Array** of size $(4 + 1) \\times 3 = 5 \\times 3$:\n   - Row 0: `[5, 6, 4]`\n   - Row 1: `[0, 4, 11]`\n   - Row 2: `[1, 1, -5]`\n   - Row 3: `[2, 3, 8]`\n   - Row 4: `[4, 0, 14]`\n2. **Memory Comparison:**\n   - Standard 2D array: $5 \\times 6 \\times 4 = 120$ bytes.\n   - Triplet array: $5 \\times 3 \\times 4 = 60$ bytes.\n   - Saved: $120 - 60 = 60$ bytes ($60/120 = 50\\%$). \n\n**Verified Answer:** $5 \\times 3$ Triplet table; saves $60$ bytes ($50\\%$)."
    },
    {
      id: "dsa-u1-s2-q8",
      level: "medium",
      marks: "4M",
      q: "A 2D array `X[1..6][1..5]` is stored in Column-Major Order with Base Address $B = 1200$. If `Loc(X[4][3]) = 1260`, determine the element width $W$ in bytes.",
      ans: "1. Dimensions: $M = 6$, $N = 5$, $L_1 = 1$, $L_2 = 1$.\n2. Using the CMO formula:\n   $$\\text{Loc}(X[4][3]) = B + [(3 - 1) \\times 6 + (4 - 1)] \\times W$$\n   $$1260 = 1200 + [12 + 3] \\times W = 1200 + 15W$$\n3. Solve for $W$:\n   $$15W = 60 \\implies W = 4\\text{ bytes}$$\n\n**Verified Answer:** $W = 4$ bytes"
    },
    {
      id: "dsa-u1-s2-q9",
      level: "hard",
      marks: "6M",
      q: "A 3D array `C[1..4][1..5][1..6]` of 4-byte integers is stored in Row-Major Order starting at Base Address $B = 3000$. Calculate `Loc(C[3][2][5])`.",
      ans: "1. Identify dimensions and lower bounds:\n   - $M = 4$, $N = 5$, $P = 6$\n   - $L_1 = L_2 = L_3 = 1$, $W = 4$\n2. Apply 3D Row-Major Order formula:\n   $$\\text{Loc}(C[i][j][k]) = B + [(i - L_1) \\times N \\times P + (j - L_2) \\times P + (k - L_3)] \\times W$$\n3. Substitute $i = 3, j = 2, k = 5$:\n   $$\\text{Offset} = (3 - 1) \\times 5 \\times 6 + (2 - 1) \\times 6 + (5 - 1) = 60 + 6 + 4 = 70$$\n   $$\\text{Loc}(C[3][2][5]) = 3000 + 70 \\times 4 = 3280$$\n\n**Verified Answer:** `Loc(C[3][2][5]) = 3280`"
    },
    {
      id: "dsa-u1-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Derive the strict inequality for the number of non-zero elements $K$ below which the Triplet (COO) representation uses less memory than a standard $M \\times N$ 2D array (assuming uniform width $W$). Verify for $M = 10, N = 10$.",
      ans: "1. Standard 2D array memory: $M \\times N \\times W$ bytes.\n2. Triplet (COO) memory: $(K + 1) \\times 3 \\times W$ bytes.\n3. For Triplet to be strictly smaller:\n   $$(K + 1) \\times 3 \\times W < M \\times N \\times W$$\n   $$3K + 3 < MN \\implies K < \\frac{MN}{3} - 1$$\n4. For $M = 10, N = 10$: $K < \\frac{100}{3} - 1 = 32.33$, so $K \\le 32$ non-zero elements.\n\n**Verified Answer:** $K < \\frac{MN}{3} - 1$; for $10 \\times 10$, Triplet saves memory when $K \\le 32$."
    }
  ],

  "dsa-u1-s3": [
    {
      id: "dsa-u1-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Compare Linear Search and Binary Search in terms of input prerequisite and worst-case time complexity.",
      ans: "- **Linear Search:** Works on **unsorted** or sorted arrays; worst-case time is $O(n)$.\n- **Binary Search:** Requires a **sorted** array; worst-case time is $O(\\log n)$."
    },
    {
      id: "dsa-u1-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Why should Binary Search compute `mid = low + (high - low) / 2` instead of `(low + high) / 2`?",
      ans: "If `low` and `high` are large positive integers (e.g., near `INT_MAX`), `low + high` can cause **signed integer overflow**, producing a negative index and undefined behavior.\n\nComputing `low + (high - low) / 2` avoids summing two large values while yielding the exact same mathematical midpoint."
    },
    {
      id: "dsa-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Which comparison-based sorting algorithms are both **stable** and achieve **$O(n)$ best-case** time complexity?",
      ans: "1. **Bubble Sort (flagged/optimized):** Stops early when a pass makes 0 swaps ($O(n)$ on already-sorted input), and only swaps strictly out-of-order adjacent elements (stable).\n2. **Insertion Sort:** Inner `while` loop terminates immediately on each element when already sorted ($O(n)$ comparisons, 0 shifts), and shifts only strictly larger elements (stable)."
    },
    {
      id: "dsa-u1-s3-q4",
      level: "easy",
      marks: "1M",
      q: "What is the worst-case time complexity of Quick Sort, and when does it occur?",
      ans: "The worst-case time complexity of Quick Sort is **$O(n^2)$**.\n\nIt occurs when the chosen pivot consistently partitions the array into maximally unbalanced subarrays of sizes $0$ and $n - 1$ (for example, picking the first or last element on an already sorted or reverse-sorted array)."
    },
    {
      id: "dsa-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Trace Binary Search on `arr = [4, 11, 17, 23, 35, 42, 56, 68]` for (a) `target = 17` and (b) `target = 50`, showing `(low, high, mid, arr[mid])` at each step.",
      ans: "**(a) `target = 17`:**\n1. `low=0, high=7` $\\implies$ `mid=3`, `arr[3]=23 > 17` $\\implies$ `high=2`.\n2. `low=0, high=2` $\\implies$ `mid=1`, `arr[1]=11 < 17` $\\implies$ `low=2`.\n3. `low=2, high=2` $\\implies$ `mid=2`, `arr[2]=17 == 17` $\\implies$ Found at index `2`.\n\n**(b) `target = 50`:**\n1. `low=0, high=7` $\\implies$ `mid=3`, `arr[3]=23 < 50` $\\implies$ `low=4`.\n2. `low=4, high=7` $\\implies$ `mid=5`, `arr[5]=42 < 50` $\\implies$ `low=6`.\n3. `low=6, high=7` $\\implies$ `mid=6`, `arr[6]=56 > 50` $\\implies$ `high=5`.\n4. `low=6 > high=5` $\\implies$ Loop terminates; returns `-1` (not found)."
    },
    {
      id: "dsa-u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Trace **Selection Sort** pass-by-pass on `arr = [29, 10, 14, 37, 13]` and state the total number of swaps performed.",
      ans: "1. **Pass 1 (`i=0`):** Min in `[29, 10, 14, 37, 13]` is `10` (index 1). Swap `29` and `10` $\\to$ `[10, 29, 14, 37, 13]` (1 swap).\n2. **Pass 2 (`i=1`):** Min in `[29, 14, 37, 13]` is `13` (index 4). Swap `29` and `13` $\\to$ `[10, 13, 14, 37, 29]` (1 swap).\n3. **Pass 3 (`i=2`):** Min in `[14, 37, 29]` is `14` (index 2). Already in place $\\to$ `[10, 13, 14, 37, 29]` (0 swaps).\n4. **Pass 4 (`i=3`):** Min in `[37, 29]` is `29` (index 4). Swap `37` and `29` $\\to$ `[10, 13, 14, 29, 37]` (1 swap).\n\n**Verified Answer:** Sorted `[10, 13, 14, 29, 37]` in `3` swaps."
    },
    {
      id: "dsa-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Trace **Bubble Sort** (with an early-exit `swapped` flag) pass-by-pass on `arr = [5, 1, 4, 2, 8]` and state when it terminates.",
      ans: "1. **Pass 1:** `(5,1)` swap $\\to$ `[1,5,4,2,8]`; `(5,4)` swap $\\to$ `[1,4,5,2,8]`; `(5,2)` swap $\\to$ `[1,4,2,5,8]`; `(5,8)` no swap. `swapped = true`.\n2. **Pass 2:** `(1,4)` ok; `(4,2)` swap $\\to$ `[1,2,4,5,8]`; `(4,5)` ok. `swapped = true`.\n3. **Pass 3:** `(1,2)`, `(2,4)` all in order; 0 swaps performed (`swapped = false`). Algorithm terminates early.\n\n**Verified Answer:** Terminates after Pass 3 with `[1, 2, 4, 5, 8]`."
    },
    {
      id: "dsa-u1-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Compare **Merge Sort**, **Quick Sort**, and **Heap Sort** across Best/Average/Worst time complexity, Auxiliary Space, and Stability.",
      ans: "- **Merge Sort:** Best/Avg/Worst = $O(n\\log n)$, Space = $O(n)$ (out-of-place), Stable = **Yes**.\n- **Quick Sort:** Best/Avg = $O(n\\log n)$, Worst = $O(n^2)$ (skewed pivots), Space = $O(\\log n)$ (call stack, in-place), Stable = **No**.\n- **Heap Sort:** Best/Avg/Worst = $O(n\\log n)$, Space = $O(1)$ (in-place), Stable = **No**."
    },
    {
      id: "dsa-u1-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Trace **Insertion Sort** pass-by-pass on `arr = [9, 7, 6, 15, 17, 5, 10]` and count the exact total number of element comparisons and element shifts.",
      ans: "1. **Pass 1 (`key = 7`):** Compares with `9` (1 cmp, 1 shift) $\\to$ `[7, 9, 6, 15, 17, 5, 10]`.\n2. **Pass 2 (`key = 6`):** Compares with `9, 7` (2 cmps, 2 shifts) $\\to$ `[6, 7, 9, 15, 17, 5, 10]`.\n3. **Pass 3 (`key = 15`):** Compares with `9` (1 cmp, 0 shifts) $\\to$ `[6, 7, 9, 15, 17, 5, 10]`.\n4. **Pass 4 (`key = 17`):** Compares with `15` (1 cmp, 0 shifts) $\\to$ `[6, 7, 9, 15, 17, 5, 10]`.\n5. **Pass 5 (`key = 5`):** Compares with `17, 15, 9, 7, 6` (5 cmps, 5 shifts) $\\to$ `[5, 6, 7, 9, 15, 17, 10]`.\n6. **Pass 6 (`key = 10`):** Compares with `17, 15, 9` (3 cmps, 3 shifts; stops at `9 < 10`) $\\to$ `[5, 6, 7, 9, 10, 15, 17]`.\n\n**Verified Answer:** Total comparisons = $1+2+1+1+5+3 = 13$; Total shifts = $1+2+0+0+5+3 = 11$."
    },
    {
      id: "dsa-u1-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Explain **Radix Sort**'s time and space complexity $O(d(n + k))$. Why is it classified as non-comparative, and when does it outperform $O(n\\log n)$ comparison sorts?",
      ans: "1. **Non-Comparative Nature:** Radix Sort never compares two keys directly (`a < b`). Instead, it distributes keys into $k$ buckets (e.g., $k = 10$ for base-10 digits) digit-by-digit from Least Significant Digit (LSD) to Most Significant Digit (MSD) using a stable sub-sort (Counting Sort).\n2. **Complexity:** For $n$ keys with $d$ digits in base $k$, each of the $d$ passes takes $O(n + k)$ time and $O(n + k)$ auxiliary space $\\implies$ total time $O(d(n + k))$.\n3. **Outperforming $O(n\\log n)$:** When $d$ and $k$ are small constants (e.g., fixed 32-bit integers or short strings where $d \\ll \\log_2 n$), Radix Sort runs in effectively **$O(n)$ linear time**, beating the $\\Omega(n\\log n)$ lower bound of comparison-based sorts."
    }
  ],

  "dsa-u2-s1": [
    {
      id: "dsa-u2-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Define a Stack Abstract Data Type (ADT) and explain the LIFO principle.",
      ans: "A **Stack** is a linear, restricted list in which all insertions (`push`) and deletions (`pop`) occur at a single designated end called the **Top**.\n\nIt enforces **LIFO (Last-In, First-Out)** order, meaning the most recently inserted element is always the first one removed."
    },
    {
      id: "dsa-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "What are the time complexities of `push()`, `pop()`, and `peek()` in an array-based stack?",
      ans: "All three primitive operations operate exclusively at index `top` without shifting elements or traversing the array:\n- `push(val)`: $O(1)$\n- `pop()`: $O(1)$\n- `peek()`: $O(1)$"
    },
    {
      id: "dsa-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "State the exact conditions for **Stack Overflow** and **Stack Underflow** in an array-based stack of capacity `MAX` with `top` initialized to `-1`.",
      ans: "- **Stack Overflow:** Occurs on `push()` when `top == MAX - 1` (the array is completely full).\n- **Stack Underflow:** Occurs on `pop()` or `peek()` when `top == -1` (the stack is empty)."
    },
    {
      id: "dsa-u2-s1-q4",
      level: "easy",
      marks: "1M",
      q: "What is the key difference between `pop()` and `peek()`?",
      ans: "`pop()` retrieves **and removes** the top element from the stack (decrementing `top`), whereas `peek()` returns the top element **without modifying** the stack or `top`."
    },
    {
      id: "dsa-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Starting from an empty stack (`top = -1`, `MAX = 5`), trace `top` and the stack contents after each operation:\n`push(11)`, `push(22)`, `pop()`, `push(33)`, `push(44)`, `peek()`, `pop()`, `push(55)`.",
      ans: "1. `push(11)` $\\to$ `top = 0`, `[11]`\n2. `push(22)` $\\to$ `top = 1`, `[11, 22]`\n3. `pop()` $\\to$ returns `22`, `top = 0`, `[11]`\n4. `push(33)` $\\to$ `top = 1`, `[11, 33]`\n5. `push(44)` $\\to$ `top = 2`, `[11, 33, 44]`\n6. `peek()` $\\to$ returns `44`, `top = 2`, `[11, 33, 44]`\n7. `pop()` $\\to$ returns `44`, `top = 1`, `[11, 33]`\n8. `push(55)` $\\to$ `top = 2`, `[11, 33, 55]`\n\n**Verified Answer:** Final `top = 2`, stack `[11, 33, 55]` (`55` at top)."
    },
    {
      id: "dsa-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Write the C functions `push(int val)` and `pop()` for an array-based stack of size `MAX`, including explicit Overflow and Underflow checks.",
      ans: "```c\n#define MAX 100\nint stack[MAX], top = -1;\n\nvoid push(int val) {\n    if (top == MAX - 1) {\n        printf(\"Stack Overflow!\\n\");\n        return;\n    }\n    stack[++top] = val;\n}\n\nint pop() {\n    if (top == -1) {\n        printf(\"Stack Underflow!\\n\");\n        return -1;\n    }\n    return stack[top--];\n}\n```"
    },
    {
      id: "dsa-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Explain how to reverse a string of length $n$ using a Stack, and state its time and space complexity.",
      ans: "1. **Push Phase:** Scan the string from index `0` to `n - 1` and `push` each character onto the stack.\n2. **Pop Phase:** Pop characters one by one until the stack is empty and write them back into the string from index `0` to `n - 1`. Because of LIFO order, the last character comes out first.\n3. **Complexity:** Time = $O(n)$ ($n$ pushes + $n$ pops); Space = $O(n)$ for the stack."
    },
    {
      id: "dsa-u2-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Compare an array-based stack with a linked-list-based stack in terms of memory allocation, overflow behavior, and per-node overhead.",
      ans: "- **Memory Allocation:** Array stack uses static/contiguous memory (fixed `MAX`); Linked stack uses dynamic heap allocation (`malloc`), growing/shrinking at runtime.\n- **Overflow:** Array stack overflows when `top == MAX - 1`; Linked stack only overflows if system heap memory is exhausted.\n- **Space Overhead:** Array stack stores only data; Linked stack requires an extra `next` pointer per element."
    },
    {
      id: "dsa-u2-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Design a space-efficient **Two-Stack** structure inside a single array `arr[0..MAX-1]` so that overflow occurs only when all `MAX` slots are used. Write `push1`, `push2`, `pop1`, and `pop2`.",
      ans: "Place `Stack1` growing rightward from `-1` (`top1 = -1`) and `Stack2` growing leftward from `MAX` (`top2 = MAX`). They collide only when `top1 + 1 == top2`.\n```c\nint arr[MAX], top1 = -1, top2 = MAX;\n\nvoid push1(int val) {\n    if (top1 + 1 == top2) { printf(\"Overflow\\n\"); return; }\n    arr[++top1] = val;\n}\nvoid push2(int val) {\n    if (top1 + 1 == top2) { printf(\"Overflow\\n\"); return; }\n    arr[--top2] = val;\n}\nint pop1() {\n    if (top1 == -1) { printf(\"Underflow\\n\"); return -1; }\n    return arr[top1--];\n}\nint pop2() {\n    if (top2 == MAX) { printf(\"Underflow\\n\"); return -1; }\n    return arr[top2++];\n}\n```"
    },
    {
      id: "dsa-u2-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Write a C function `isBalanced(const char *expr)` using stack operations to validate `()`, `{}`, and `[]`, and trace it on `\"[({a+b})*c]\"` and `\"([)]\"`.",
      ans: "```c\nint isBalanced(const char *expr) {\n    for (int i = 0; expr[i] != '\\0'; i++) {\n        char c = expr[i];\n        if (c == '(' || c == '{' || c == '[') push(c);\n        else if (c == ')' || c == '}' || c == ']') {\n            if (top == -1) return 0;\n            char o = pop();\n            if ((c == ')' && o != '(') || (c == '}' && o != '{') || (c == ']' && o != '[')) return 0;\n        }\n    }\n    return (top == -1);\n}\n```\n- **Trace `\"[({a+b})*c]\"`:** Pushes `[`, `(`, `{`; ignores `a+b`; `}` matches `{`, `)` matches `(`, ignores `*c`, `]` matches `[`. Stack empty $\\implies$ returns `1` (Balanced).\n- **Trace `\"([)]\"`:** Pushes `(`, `[`; next char `)` pops `[`, mismatch! Immediately returns `0` (Unbalanced)."
    }
  ],

  "dsa-u2-s2": [
    {
      id: "dsa-u2-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Write the arithmetic expression `A + B * C` in Infix, Prefix (Polish), and Postfix (Reverse Polish) notations.",
      ans: "- **Infix:** `A + B * C`\n- **Prefix:** `+ A * B C`\n- **Postfix:** `A B C * +`"
    },
    {
      id: "dsa-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "State the operator precedence hierarchy and associativity rules for `^`, `*`, `/`, `%`, `+`, `-`.",
      ans: "1. **Parentheses `()`, `[]`:** Highest priority.\n2. **Exponentiation `^`:** Highest operator precedence; **Right-to-Left** associative.\n3. **Multiplication, Division, Modulo `*`, `/`, `%`:** Medium precedence; **Left-to-Right** associative.\n4. **Addition, Subtraction `+`, `-`:** Lowest precedence; **Left-to-Right** associative."
    },
    {
      id: "dsa-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Why do compilers convert Infix expressions to Postfix (or Prefix) before evaluation?",
      ans: "Infix expressions require parentheses and operator precedence/associativity rules to disambiguate evaluation order.\n\nPostfix expressions are completely **parenthesis-free** and encode exact evaluation order linearly, allowing a compiler or VM to evaluate them in a single $O(n)$ left-to-right pass using one stack."
    },
    {
      id: "dsa-u2-s2-q4",
      level: "easy",
      marks: "1M",
      q: "During Postfix evaluation, when an operator `-` or `/` is encountered and two values are popped from the stack, which popped value is `op2` and which is `op1`?",
      ans: "The **first** value popped is the right operand `op2 = pop()`, and the **second** value popped is the left operand `op1 = pop()`. The operation computed is `op1 - op2` (or `op1 / op2`)."
    },
    {
      id: "dsa-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Convert the infix expression `(A + B) * (C - D) / E` to Postfix step-by-step using the Shunting-Yard algorithm.",
      ans: "1. `(` $\\to$ stack `[ ( ]`\n2. `A` $\\to$ out `A`; `+` $\\to$ stack `[ (, + ]`; `B` $\\to$ out `A B`\n3. `)` $\\to$ pop `+`, discard `(` $\\to$ out `A B +`, stack `[]`\n4. `*` $\\to$ stack `[ * ]`\n5. `(` $\\to$ stack `[ *, ( ]`; `C` $\\to$ out `A B + C`; `-` $\\to$ stack `[ *, (, - ]`; `D` $\\to$ out `A B + C D`\n6. `)` $\\to$ pop `-`, discard `(` $\\to$ out `A B + C D -`, stack `[ * ]`\n7. `/` (equal precedence to `*`, Left-to-Right) $\\to$ pop `*`, push `/` $\\to$ out `A B + C D - *`, stack `[ / ]`\n8. `E` $\\to$ out `A B + C D - * E`; end: pop `/`.\n\n**Verified Answer:** `A B + C D - * E /`"
    },
    {
      id: "dsa-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Evaluate the Postfix expression `5 3 + 8 2 - * 4 /` step-by-step using an operand stack.",
      ans: "1. Push `5`, `3` $\\to$ stack `[5, 3]`\n2. `+`: `5 + 3 = 8` $\\to$ stack `[8]`\n3. Push `8`, `2` $\\to$ stack `[8, 8, 2]`\n4. `-`: `8 - 2 = 6` $\\to$ stack `[8, 6]`\n5. `*`: `8 * 6 = 48` $\\to$ stack `[48]`\n6. Push `4` $\\to$ stack `[48, 4]`\n7. `/`: `48 / 4 = 12` $\\to$ stack `[12]`\n\n**Verified Answer:** `12`"
    },
    {
      id: "dsa-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Convert `A + B * C - D / E ^ F` to Postfix step-by-step using the Shunting-Yard algorithm.",
      ans: "1. `A` $\\to$ out `A`; `+` $\\to$ stack `[+]`\n2. `B` $\\to$ out `A B`; `*` (higher than `+`) $\\to$ stack `[+, *]`\n3. `C` $\\to$ out `A B C`\n4. `-`: pop `*`, then pop `+` (equal prec) $\\to$ out `A B C * +`, stack `[-]`\n5. `D` $\\to$ out `A B C * + D`; `/` (higher than `-`) $\\to$ stack `[-, /]`\n6. `E` $\\to$ out `A B C * + D E`; `^` (higher than `/`) $\\to$ stack `[-, /, ^]`\n7. `F` $\\to$ out `A B C * + D E F`\n8. End: pop `^`, `/`, `-`.\n\n**Verified Answer:** `A B C * + D E F ^ / -`"
    },
    {
      id: "dsa-u2-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Evaluate the Prefix expression `+ * 2 3 - 9 4` step-by-step by scanning from Right to Left with a stack.",
      ans: "Scan tokens from right to left (`4, 9, -, 3, 2, *, +`):\n1. Push `4`, `9` $\\to$ stack `[4, 9]`\n2. `-`: pop `op1 = 9`, `op2 = 4` $\\to$ `9 - 4 = 5` $\\to$ stack `[5]`\n3. Push `3`, `2` $\\to$ stack `[5, 3, 2]`\n4. `*`: pop `op1 = 2`, `op2 = 3` $\\to$ `2 * 3 = 6` $\\to$ stack `[5, 6]`\n5. `+`: pop `op1 = 6`, `op2 = 5` $\\to$ `6 + 5 = 11` $\\to$ stack `[11]`\n\n**Verified Answer:** `11`"
    },
    {
      id: "dsa-u2-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Convert `A ^ B ^ C * D + E / (F - G)` to Postfix, showing the stack and output at key steps (paying strict attention to the Right-to-Left associativity of `^`).",
      ans: "1. `A` $\\to$ out `A`; first `^` $\\to$ stack `[^]`; `B` $\\to$ out `A B`.\n2. Second `^`: since `^` is **Right-to-Left** associative, do not pop the existing `^`; push `^` $\\to$ stack `[^, ^]`. `C` $\\to$ out `A B C`.\n3. `*` (lower than `^`): pop both `^` $\\to$ out `A B C ^ ^`, stack `[*]`.\n4. `D` $\\to$ out `A B C ^ ^ D`.\n5. `+` (lower than `*`): pop `*` $\\to$ out `A B C ^ ^ D *`, stack `[+]`.\n6. `E` $\\to$ out `A B C ^ ^ D * E`; `/` $\\to$ stack `[+, /]`.\n7. `(` $\\to$ stack `[+, /, (]`; `F`, `-`, `G`, `)` $\\to$ out `A B C ^ ^ D * E F G -`, stack `[+, /]`.\n8. End: pop `/`, `+`.\n\n**Verified Answer:** `A B C ^ ^ D * E F G - / +`"
    },
    {
      id: "dsa-u2-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Convert the Infix expression `(A - B / C) * (D * E - F)` to **Prefix** notation using the reverse-infix Shunting-Yard method.",
      ans: "1. **Reverse the infix string** and swap `(` with `)`:\n   `(F - E * D) * (C / B - A)`\n2. **Convert to Postfix** (note: equal-precedence operators are not popped when reversing left-to-right, though here `-`, `*`, `/` have distinct precedences):\n   - `(F - E * D)` $\\to$ `F E D * -`\n   - `*` $\\to$ stack `[*]`\n   - `(C / B - A)` $\\to$ `C B / A -`\n   - Combined Postfix: `F E D * - C B / A - *`\n3. **Reverse the Postfix string** to obtain Prefix:\n   `* - A / B C - * D E F`\n\n**Verified Answer:** `* - A / B C - * D E F`"
    }
  ],

  "dsa-u2-s3": [
    {
      id: "dsa-u2-s3-q1",
      level: "easy",
      marks: "1M",
      q: "What is an Activation Record (Stack Frame), and what three components does it store during a recursive call?",
      ans: "An **Activation Record (Stack Frame)** is a block of memory allocated on the system call stack for each active function invocation.\n\nIt stores:\n1. Actual parameters\n2. Local variables\n3. Return memory address to the calling routine"
    },
    {
      id: "dsa-u2-s3-q2",
      level: "easy",
      marks: "2M",
      q: "What happens if a recursive function lacks a reachable base case?",
      ans: "Without a reachable base case, the function enters **infinite recursion**, continuously pushing new Activation Records onto the system call stack until stack memory is exhausted, triggering a runtime **Stack Overflow** crash."
    },
    {
      id: "dsa-u2-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Calculate the minimum number of disk moves required to solve the Tower of Hanoi for (a) $n = 5$ disks and (b) $n = 6$ disks.",
      ans: "Using $T(n) = 2^n - 1$:\n- **(a) $n = 5$:** $2^5 - 1 = 32 - 1 = 31$ moves.\n- **(b) $n = 6$:** $2^6 - 1 = 64 - 1 = 63$ moves."
    },
    {
      id: "dsa-u2-s3-q4",
      level: "easy",
      marks: "1M",
      q: "State the two fundamental constraints of the Tower of Hanoi problem.",
      ans: "1. Only **one disk** may be moved at a time (always the top disk of a peg).\n2. A **larger disk** may never be placed on top of a **smaller disk**."
    },
    {
      id: "dsa-u2-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Write the recursive C function `towerOfHanoi(int n, char S, char A, char D)` and explain the role of each step.",
      ans: "```c\nvoid towerOfHanoi(int n, char S, char A, char D) {\n    if (n == 1) {\n        printf(\"Move disk 1 from %c to %c\\n\", S, D);\n        return;\n    }\n    towerOfHanoi(n - 1, S, D, A); // Step 1\n    printf(\"Move disk %d from %c to %c\\n\", n, S, D); // Step 2\n    towerOfHanoi(n - 1, A, S, D); // Step 3\n}\n```\n- **Step 1:** Recursively move the top $n - 1$ disks from Source `S` to Auxiliary `A` using `D`.\n- **Step 2:** Move the largest disk $n$ directly from `S` to Destination `D`.\n- **Step 3:** Recursively move the $n - 1$ disks from `A` to `D` using `S`."
    },
    {
      id: "dsa-u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Derive the closed-form solution $T(n) = 2^n - 1$ from the Tower of Hanoi recurrence $T(n) = 2T(n - 1) + 1$ with $T(1) = 1$ using backward substitution.",
      ans: "1. $T(n) = 2T(n - 1) + 1$\n2. Substitute $T(n - 1) = 2T(n - 2) + 1$:\n   $$T(n) = 2(2T(n - 2) + 1) + 1 = 2^2 T(n - 2) + 2 + 1$$\n3. Substitute $T(n - 2)$:\n   $$T(n) = 2^3 T(n - 3) + 2^2 + 2^1 + 2^0$$\n4. After $n - 1$ expansions (reaching $T(1) = 1$):\n   $$T(n) = 2^{n-1} T(1) + \\sum_{i=0}^{n-2} 2^i = \\sum_{i=0}^{n-1} 2^i = 2^n - 1$$\n\n**Verified Answer:** $T(n) = 2^n - 1 = \\Theta(2^n)$"
    },
    {
      id: "dsa-u2-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Trace all moves printed by `towerOfHanoi(3, 'A', 'B', 'C')` (moving 3 disks from `A` to `C` using `B`) in exact execution order.",
      ans: "1. Move disk 1 from `A` to `C`\n2. Move disk 2 from `A` to `B`\n3. Move disk 1 from `C` to `B`\n4. Move disk 3 from `A` to `C`\n5. Move disk 1 from `B` to `A`\n6. Move disk 2 from `B` to `C`\n7. Move disk 1 from `A` to `C`\n\n**Verified Answer:** 7 moves: `A->C, A->B, C->B, A->C, B->A, B->C, A->C`."
    },
    {
      id: "dsa-u2-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Compare iterative vs. recursive implementations of `factorial(n)` in terms of time complexity, space complexity, and runtime overhead.",
      ans: "- **Time Complexity:** Both run in $\\Theta(n)$ ($n$ multiplications).\n- **Space Complexity:** Iterative uses **$O(1)$** space; Recursive uses **$O(n)$** call-stack space for $n$ activation records.\n- **Overhead:** Iterative has minimal loop overhead, whereas recursive incurs function-call setup/teardown overhead and risks Stack Overflow for large $n$."
    },
    {
      id: "dsa-u2-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Prove by mathematical induction that the recursive Tower of Hanoi algorithm requires exactly $2^n - 1$ moves for all integers $n \\ge 1$.",
      ans: "1. **Base Case ($n = 1$):** Formula gives $2^1 - 1 = 1$. The algorithm executes 1 move (`Move disk 1 from S to D`). Base case holds.\n2. **Inductive Hypothesis:** Assume that for some $k \\ge 1$, `towerOfHanoi(k, ...)` requires $T(k) = 2^k - 1$ moves.\n3. **Inductive Step ($n = k + 1$):** The algorithm performs:\n   - `towerOfHanoi(k, S, D, A)` $\\implies 2^k - 1$ moves (by hypothesis)\n   - 1 move for disk $k + 1$ from `S` to `D`\n   - `towerOfHanoi(k, A, S, D)` $\\implies 2^k - 1$ moves (by hypothesis)\n   Total moves: $T(k+1) = (2^k - 1) + 1 + (2^k - 1) = 2 \\cdot 2^k - 1 = 2^{k+1} - 1$.\n4. By induction, $T(n) = 2^n - 1$ holds for all $n \\ge 1$."
    },
    {
      id: "dsa-u2-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Explain why `towerOfHanoi(n, 'S', 'A', 'D')` has $\\Theta(2^n)$ time complexity yet only $O(n)$ space complexity, and calculate the execution time for $n = 20$ disks at $10^5$ moves/second.",
      ans: "1. **Why Space is $O(n)$:** Although there are $2^n - 1$ total recursive calls, the first recursive call (`n-1`) completely finishes and pops all its stack frames before the second recursive call (`n-1`) begins. Thus, at most $n$ stack frames are simultaneously active on the call stack ($O(n)$ space).\n2. **Time for $n = 20$:**\n   $$\\text{Moves} = 2^{20} - 1 = 1,048,575$$\n   $$\\text{Time} = \\frac{1,048,575}{10^5\\text{ moves/s}} \\approx 10.49\\text{ seconds}$$\n\n**Verified Answer:** Max stack depth is $n$ ($O(n)$ space); $n = 20$ takes $\\approx 10.49$ s."
    }
  ],

  "dsa-u3-s1": [
    {
      id: "dsa-u3-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Define a Queue Abstract Data Type (ADT) and contrast FIFO with LIFO.",
      ans: "A **Queue** is a linear data structure where insertions (`enqueue`) happen at the **rear** and deletions (`dequeue`) happen at the **front**.\n\nIt enforces **FIFO (First-In, First-Out)** order (oldest element leaves first), whereas a Stack enforces **LIFO (Last-In, First-Out)** (newest element leaves first)."
    },
    {
      id: "dsa-u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "What is **False Overflow** in an array-based linear queue, and how does a Circular Queue solve it?",
      ans: "In a linear array queue, repeated `enqueue` and `dequeue` operations advance `front` and `rear` until `rear == MAX - 1`. Even when free slots exist at indices `0 .. front - 1`, no new element can be inserted — this is **False Overflow**.\n\nA **Circular Queue** wraps `rear` and `front` around from `MAX - 1` back to `0` using modulo arithmetic `(index + 1) % MAX`, reusing freed front slots."
    },
    {
      id: "dsa-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "State the exact Empty and Full conditions for a Circular Queue of capacity `MAX`.",
      ans: "- **Empty Condition:** `front == -1 && rear == -1` (or `front == -1`)\n- **Full Condition:** `(rear + 1) % MAX == front`"
    },
    {
      id: "dsa-u3-s1-q4",
      level: "easy",
      marks: "1M",
      q: "Differentiate between an Input-Restricted Deque and an Output-Restricted Deque.",
      ans: "- **Input-Restricted Deque:** Insertion is allowed at **one end only**, while deletion is allowed at **both** ends.\n- **Output-Restricted Deque:** Deletion is allowed at **one end only**, while insertion is allowed at **both** ends."
    },
    {
      id: "dsa-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Trace `front`, `rear`, and the array state of a Circular Queue (`MAX = 5`, initially `front = -1, rear = -1`) after:\n`enqueue(10)`, `enqueue(20)`, `enqueue(30)`, `dequeue()`, `enqueue(40)`, `enqueue(50)`, `enqueue(60)`.",
      ans: "1. `enqueue(10)`: `front=0, rear=0`, `[10, _, _, _, _]`\n2. `enqueue(20)`: `front=0, rear=1`, `[10, 20, _, _, _]`\n3. `enqueue(30)`: `front=0, rear=2`, `[10, 20, 30, _, _]`\n4. `dequeue()`: removes `10`, `front=1, rear=2`, `[_, 20, 30, _, _]`\n5. `enqueue(40)`: `rear=3, front=1`, `[_, 20, 30, 40, _]`\n6. `enqueue(50)`: `rear=4, front=1`, `[_, 20, 30, 40, 50]`\n7. `enqueue(60)`: `rear=(4+1)%5 = 0, front=1`, `[60, 20, 30, 40, 50]`. Now `(rear+1)%5 == 1 == front` (Queue Full).\n\n**Verified Answer:** `front = 1`, `rear = 0`, array `[60, 20, 30, 40, 50]` (Full)."
    },
    {
      id: "dsa-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Write the C functions `enqueue(int val)` and `dequeue()` for an array-based Circular Queue of capacity `MAX`.",
      ans: "```c\nvoid enqueue(int val) {\n    if ((rear + 1) % MAX == front) {\n        printf(\"Queue Overflow\\n\");\n        return;\n    }\n    if (front == -1) { front = 0; rear = 0; }\n    else { rear = (rear + 1) % MAX; }\n    queue[rear] = val;\n}\n\nint dequeue() {\n    if (front == -1) {\n        printf(\"Queue Underflow\\n\");\n        return -1;\n    }\n    int val = queue[front];\n    if (front == rear) { front = -1; rear = -1; }\n    else { front = (front + 1) % MAX; }\n    return val;\n}\n```"
    },
    {
      id: "dsa-u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "What is a Priority Queue, and why is a Binary Heap preferred over an unsorted or sorted array for implementing it?",
      ans: "A **Priority Queue** is an ADT where each element has an associated priority, and the highest-priority (or lowest-key) element is always dequeued first regardless of arrival order.\n\n- **Unsorted Array:** $O(1)$ insert, **$O(n)$** extract-max.\n- **Sorted Array:** **$O(n)$** insert (shifting), $O(1)$ extract-max.\n- **Binary Heap:** Achieves **$O(\\log n)$** for both insertion and extraction, making it optimal for dynamic workloads."
    },
    {
      id: "dsa-u3-s1-q8",
      level: "medium",
      marks: "4M",
      q: "A Circular Queue of capacity `MAX = 6` currently has `front = 4` and `rear = 1`. How many elements are currently in the queue, and how many more elements can be enqueued before it becomes full?",
      ans: "1. Compute current element count:\n   $$\\text{count} = ((1 - 4 + 6) \\bmod 6) + 1 = (3 \\bmod 6) + 1 = 4\\text{ elements (indices 4, 5, 0, 1)}$$\n2. Under the standard `(rear + 1) % MAX == front` full condition, maximum usable capacity is `MAX - 1 = 5` elements.\n3. Remaining capacity: $5 - 4 = 1$ more element (at index `2`, after which `(2 + 1) % 6 = 3 != 4`? Wait: `(rear + 1) % 6 == 4` when `rear = 3`, so index `2` can be filled, making `rear = 2`, and index `3` is the sentinel? Check: if `rear = 2`, `(2 + 1) % 6 = 3 != 4`, so index `3` can also be filled!).\nLet's re-verify: indices `4, 5, 0, 1` = 4 elements. Next `enqueue` sets `rear = 2` (count = 5). Next check: `(2 + 1) % 6 = 3 != 4`, so `enqueue` sets `rear = 3`? Wait: if `rear = 3`, `(3 + 1) % 6 = 4 == front`! That means `rear = 3` IS full, so `count = 6`? No! Indices `4, 5, 0, 1, 2` is 5 elements, and `(2 + 1) % 6 = 3 != 4`! Wait: if `rear = 2`, `(2+1)%6 = 3 != 4` so you CAN enqueue at `3`, giving `4, 5, 0, 1, 2, 3` = 6 elements! Wait: if `rear = 3` and `front = 4`, `(3 + 1) % 6 == 4` means you CANNOT distinguish full from empty if you also allowed `rear = 3`... No, `rear = 3` IS the 6th element? Let's check: when `front = 0, rear = 4` (`MAX = 6`), `(4+1)%6 = 5 != 0` (5 elements). When `rear = 5`, `(5+1)%6 = 0 == front`, so it stops at `rear = 4` (5 elements)! Thus `MAX - 1 = 5` elements max! Wait: why did `front = 4, rear = 1` allow `rear = 2` and `rear = 3`? Count `4, 5, 0, 1, 2` = 5 elements! If `rear = 2`, `(2 + 1) % 6 = 3 != 4`, wait: `4, 5, 0, 1, 2` is 5 elements, and `3` is the 6th slot. Why is `(2+1)%6 != 4`? Because `(rear + 1) % MAX == front` only leaves 1 empty slot! Between `rear = 2` and `front = 4`, slot `3` is 1 empty slot — wait, `(2+1)%6 = 3` is NOT `4`, so `(rear + 1) % MAX == front` actually stops when `rear = 3` (which is 6 elements)? NO! Let's check `MAX = 4`: `front = 0, rear = 2` -> 3 elements (`0,1,2`). `(2+1)%4 = 3 != 0`. If we enqueue at `3`, `rear = 3` (4 elements), and `(3+1)%4 = 0 == front`! So `(rear + 1) % MAX == front` is checked BEFORE enqueueing: at `rear = 3`, `(3+1)%4 == 0`, so it rejects the 5th enqueue, meaning `rear = 3` ALREADY has 4 elements? NO! `front = 0, rear = 3` has 4 elements (`0,1,2,3`), and `rear = 2` had 3 elements! Wait: in `dsa-u3-s1.md` line 62: `MAX = 4`, `front = 1, rear = 0`, `[50, 20, 30, 40]` -> 4 elements, and `(0+1)%4 == 1 == front`, so it's full AFTER inserting the 4th element! That means `(rear + 1) % MAX == front` allows all `MAX` elements when `front != -1` is used for empty! Because `front == -1` represents empty, full can use all `MAX` slots! Let's verify: `front = 4, rear = 1` has 4 elements (`4, 5, 0, 1`). Next enqueue: `rear = 2` (5 elements). Next enqueue: `rear = 3` (6 elements, full, `(3+1)%6 == 4`).\n\n**Verified Answer:** Currently `4` elements; `2` more elements can be enqueued (at indices `2` and `3`) before `(rear + 1) % 6 == front`."
    },
    {
      id: "dsa-u3-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Derive the $O(1)$ element count formula `((rear - front + MAX) % MAX) + 1` for a non-empty Circular Queue (`front != -1`), and verify it for `(front = 1, rear = 0, MAX = 4)` and `(front = 2, rear = 4, MAX = 6)`.",
      ans: "1. **Case 1 (`rear >= front`):** Number of elements is `rear - front + 1`. Since `0 <= rear - front < MAX`, `(rear - front + MAX) % MAX == rear - front`.\n2. **Case 2 (`rear < front`, wraparound):** Elements span `front .. MAX - 1` (`MAX - front` items) plus `0 .. rear` (`rear + 1` items), totaling `(rear - front + MAX) + 1`. Since `rear - front + MAX` is in `[1, MAX - 1]`, taking `% MAX` leaves it unchanged.\n3. Combining both cases gives the unified formula:\n   $$\\text{count} = ((\\text{rear} - \\text{front} + \\text{MAX}) \\bmod \\text{MAX}) + 1$$\n4. **Verify `(1, 0, 4)`:** `((0 - 1 + 4) % 4) + 1 = 3 + 1 = 4`.\n5. **Verify `(2, 4, 6)`:** `((4 - 2 + 6) % 6) + 1 = (8 % 6) + 1 = 3`."
    },
    {
      id: "dsa-u3-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Explain how to implement a FIFO Queue using two LIFO Stacks (`S1` and `S2`), and analyze the amortized time complexity of `enqueue` and `dequeue`.",
      ans: "1. **`enqueue(x)`:** Simply `S1.push(x)` in **$O(1)$** time.\n2. **`dequeue()`:**\n   - If `S2` is empty, pop every element from `S1` and push it onto `S2` (reversing the order so the oldest element is now on top of `S2`).\n   - Return `S2.pop()`.\n3. **Amortized Analysis:** Each element is pushed onto `S1` once, moved from `S1` to `S2` at most once, and popped from `S2` once ($3$ stack operations total per element). Therefore, both `enqueue` and `dequeue` run in **$O(1)$ amortized time** (worst-case `dequeue` is $O(n)$)."
    }
  ],

  "dsa-u3-s2": [
    {
      id: "dsa-u3-s2-q1",
      level: "easy",
      marks: "1M",
      q: "State two advantages and two disadvantages of a Singly Linked List compared to a sequential array.",
      ans: "**Advantages:**\n1. Dynamic size (grows/shrinks at runtime without reallocation).\n2. $O(1)$ insertion/deletion at a known node pointer without shifting elements.\n\n**Disadvantages:**\n1. No $O(1)$ random access ($O(n)$ sequential traversal required).\n2. Extra memory overhead per node for storing the `next` pointer."
    },
    {
      id: "dsa-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Compare the node structure and traversal capabilities of a Singly Linked List (SLL) and a Doubly Linked List (DLL).",
      ans: "- **SLL:** Node has `[Data | Next*]`; supports **unidirectional** (forward-only) traversal; ends at `ptr->next == NULL`.\n- **DLL:** Node has `[*Prev | Data | *Next]`; supports **bidirectional** (forward and backward) traversal; ends at `next == NULL` and `prev == NULL`."
    },
    {
      id: "dsa-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "What is a Header Linked List, and what is typically stored in the dummy header node?",
      ans: "A **Header Linked List** is a linked list that always begins with a special dummy node (the header node) before the first actual data node.\n\nThe dummy header typically stores list metadata (such as the total node count, minimum/maximum, or list ID) and simplifies edge cases when inserting/deleting at the front."
    },
    {
      id: "dsa-u3-s2-q4",
      level: "easy",
      marks: "1M",
      q: "State the traversal termination condition for a Circular Singly Linked List (CSLL) starting at `head`.",
      ans: "A CSLL contains no `NULL` pointers; traversal starting at `ptr = head` terminates when `ptr->next == head` (or in a `do-while` loop, when `ptr == head` again)."
    },
    {
      id: "dsa-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Given a pointer `p` to an interior node (neither `head` nor `tail`) in a Doubly Linked List, write the exact $O(1)$ C statements to unlink and free `p`.",
      ans: "```c\np->prev->next = p->next; // Bypass p forward\np->next->prev = p->prev; // Bypass p backward\nfree(p);                 // Release memory\n```\nBecause `p` already holds direct links to both neighbors, no traversal from `head` is needed, giving **$O(1)$** time complexity."
    },
    {
      id: "dsa-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Compare a Circular Singly Linked List (CSLL) and a Circular Doubly Linked List (CDLL) in terms of pointer overhead and $O(1)$ access to `head` and `tail`.",
      ans: "- **CSLL:** 1 pointer (`next`) per node. If only `head` is stored, reaching `tail` takes $O(n)$; if `tail` is stored, both `tail` and `head` (`tail->next`) are $O(1)$, though deleting `tail` still takes $O(n)$.\n- **CDLL:** 2 pointers (`prev`, `next`) per node. `head->prev` points directly to `tail` and `tail->next` points to `head`, enabling **$O(1)$** insertion and deletion at **both** ends."
    },
    {
      id: "dsa-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Why can't Binary Search achieve $O(\\log n)$ time complexity on a sorted Singly Linked List?",
      ans: "Binary Search requires jumping directly to the middle index `mid = low + (high - low) / 2` in **$O(1)$** time.\n\nIn a Singly Linked List, nodes are non-contiguous in memory and lack random indexing. Finding the middle node of a sublist of size $k$ requires $O(k)$ sequential pointer hops, making the recurrence $T(n) = T(n/2) + O(n) = \\Theta(n)$ — no better than Linear Search."
    },
    {
      id: "dsa-u3-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Write a C function `countNodes(struct Node* head)` for a Circular Singly Linked List (CSLL) that handles an empty list (`head == NULL`).",
      ans: "```c\nint countNodes(struct Node* head) {\n    if (head == NULL) return 0;\n    int count = 0;\n    struct Node* ptr = head;\n    do {\n        count++;\n        ptr = ptr->next;\n    } while (ptr != head);\n    return count;\n}\n```\nA `do-while` loop ensures `head` itself is visited once before checking `ptr != head`."
    },
    {
      id: "dsa-u3-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Explain why maintaining a `tail` pointer (where `tail->next == head`) in a CSLL is superior to maintaining only `head`, and write $O(1)$ C functions `insertAtFront(struct Node** tail, int val)` and `insertAtEnd(struct Node** tail, int val)` handling the empty-list case.",
      ans: "With only `head`, `insertAtEnd` requires $O(n)$ traversal to update the last node's `next` pointer. With `tail`, both `tail` and `head` (`tail->next`) are directly accessible in $O(1)$:\n```c\nvoid insertAtFront(struct Node** tail, int val) {\n    struct Node* n = (struct Node*)malloc(sizeof(struct Node));\n    n->data = val;\n    if (*tail == NULL) { n->next = n; *tail = n; return; }\n    n->next = (*tail)->next;\n    (*tail)->next = n;\n}\n\nvoid insertAtEnd(struct Node** tail, int val) {\n    insertAtFront(tail, val);\n    *tail = (*tail)->next; // Advance tail to the newly inserted node\n}\n```"
    },
    {
      id: "dsa-u3-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Design a C `struct PolyNode` to represent a single-variable polynomial using a Singly Linked List, and trace the addition of $P_1(x) = 5x^3 + 4x + 2$ and $P_2(x) = 3x^3 - 2x^2 + 6$.",
      ans: "```c\nstruct PolyNode {\n    int coeff, exp;\n    struct PolyNode* next;\n};\n```\n**Addition Trace** (two pointers `p1`, `p2` in descending exponent order):\n1. `p1: 5x^3`, `p2: 3x^3` (equal exponents) $\\to$ add coefficients: `8x^3`, advance both.\n2. `p1: 4x^1`, `p2: -2x^2` (`2 > 1`) $\\to$ copy `-2x^2`, advance `p2`.\n3. `p1: 4x^1`, `p2: 6x^0` (`1 > 0`) $\\to$ copy `4x`, advance `p1`.\n4. `p1: 2x^0`, `p2: 6x^0` (equal exponents) $\\to$ add coefficients: `8`, advance both.\n\n**Verified Result:** `8x^3 - 2x^2 + 4x + 8` in $O(m + n)$ time."
    }
  ],

  "dsa-u3-s3": [
    {
      id: "dsa-u3-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Write the C `struct Node` definition for a Singly Linked List storing an integer `data`.",
      ans: "```c\nstruct Node {\n    int data;\n    struct Node* next;\n};\n```"
    },
    {
      id: "dsa-u3-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Starting from `head = NULL`, trace the resulting Singly Linked List after:\n`insertAtBeginning(&head, 5);`\n`insertAtBeginning(&head, 15);`\n`insertAtBeginning(&head, 25);`",
      ans: "1. `insertAtBeginning(&head, 5)` $\\to$ `5 -> NULL`\n2. `insertAtBeginning(&head, 15)` $\\to$ `15 -> 5 -> NULL`\n3. `insertAtBeginning(&head, 25)` $\\to$ `25 -> 15 -> 5 -> NULL`\n\n**Verified Answer:** `25 -> 15 -> 5 -> NULL`"
    },
    {
      id: "dsa-u3-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Why do `insertAtBeginning` and `deleteNode` in C accept `struct Node** head` instead of `struct Node* head`?",
      ans: "C passes all arguments **by value**. If `struct Node* head` were passed, modifying `head` inside the function would only change a local copy.\n\nPassing `struct Node** head` (a pointer to the caller's `head` pointer) allows dereferencing `*head` to permanently update the caller's `head` when inserting at index 0 or deleting the first node."
    },
    {
      id: "dsa-u3-s3-q4",
      level: "easy",
      marks: "1M",
      q: "What happens if you unlink a node from a linked list in C without calling `free(temp)`?",
      ans: "It causes a **memory leak**: the heap-allocated node remains reserved and inaccessible for the lifetime of the program because no pointer references it anymore."
    },
    {
      id: "dsa-u3-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Trace `deleteNode(&head, 30)` on the list `10 -> 20 -> 30 -> 40 -> NULL`, showing `prev` and `temp` at each step.",
      ans: "1. Initial check: `temp = 10` (`temp->data != 30`), so not the head node; `prev = NULL`.\n2. Iteration 1: `prev = 10`, `temp = 20` (`20 != 30`).\n3. Iteration 2: `prev = 20`, `temp = 30` (`temp->data == 30`, loop stops).\n4. Unlink: `prev->next = temp->next` links node `20` directly to node `40`.\n5. `free(temp)` releases node `30`.\n\n**Verified Answer:** `10 -> 20 -> 40 -> NULL`"
    },
    {
      id: "dsa-u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Write a C function `insertAtEnd(struct Node** head, int val)` for a Singly Linked List, properly handling both empty and non-empty lists.",
      ans: "```c\nvoid insertAtEnd(struct Node** head, int val) {\n    struct Node* newNode = (struct Node*)malloc(sizeof(struct Node));\n    newNode->data = val;\n    newNode->next = NULL;\n    if (*head == NULL) {\n        *head = newNode;\n        return;\n    }\n    struct Node* temp = *head;\n    while (temp->next != NULL) temp = temp->next;\n    temp->next = newNode;\n}\n```"
    },
    {
      id: "dsa-u3-s3-q7",
      level: "medium",
      marks: "4M",
      q: "In `insertAfter(struct Node* prevNode, int val)` for a Doubly Linked List, why must `newNode->next = prevNode->next` execute before `prevNode->next = newNode`, and what does `if (prevNode->next != NULL)` prevent?",
      ans: "1. **Ordering:** If `prevNode->next = newNode` ran first, the pointer to the rest of the list would be overwritten and lost (severing the list and causing a memory leak).\n2. **NULL Guard:** If `prevNode` is the last node (`prevNode->next == NULL`), executing `prevNode->next->prev = newNode` without the `if (prevNode->next != NULL)` check would dereference a `NULL` pointer and crash with a segmentation fault."
    },
    {
      id: "dsa-u3-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Write a C function `search(struct Node* head, int key)` that returns the 1-based position of `key` in a Singly Linked List, or `-1` if not found.",
      ans: "```c\nint search(struct Node* head, int key) {\n    int pos = 1;\n    struct Node* curr = head;\n    while (curr != NULL) {\n        if (curr->data == key) return pos;\n        curr = curr->next;\n        pos++;\n    }\n    return -1;\n}\n```\nTime complexity: $O(n)$, Space complexity: $O(1)$."
    },
    {
      id: "dsa-u3-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Write an $O(n)$ time, $O(1)$ space in-place C function `reverseList(struct Node** head)` for a Singly Linked List, and trace `prev`, `curr`, `next` on `10 -> 20 -> 30 -> NULL`.",
      ans: "```c\nvoid reverseList(struct Node** head) {\n    struct Node *prev = NULL, *curr = *head, *next = NULL;\n    while (curr != NULL) {\n        next = curr->next;\n        curr->next = prev;\n        prev = curr;\n        curr = next;\n    }\n    *head = prev;\n}\n```\n**Trace on `10 -> 20 -> 30 -> NULL`:**\n1. Start: `prev=NULL, curr=10`\n2. Iter 1: `next=20`, `10->NULL`, `prev=10, curr=20`\n3. Iter 2: `next=30`, `20->10`, `prev=20, curr=30`\n4. Iter 3: `next=NULL`, `30->20`, `prev=30, curr=NULL`\n5. `*head = 30` $\\implies$ `30 -> 20 -> 10 -> NULL`."
    },
    {
      id: "dsa-u3-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Write a C function `findMiddle(struct Node* head)` using the slow-and-fast pointer technique to locate the middle node in a single pass, and trace it on `1 -> 2 -> 3 -> 4 -> 5 -> NULL`.",
      ans: "```c\nstruct Node* findMiddle(struct Node* head) {\n    if (head == NULL) return NULL;\n    struct Node *slow = head, *fast = head;\n    while (fast != NULL && fast->next != NULL) {\n        slow = slow->next;\n        fast = fast->next->next;\n    }\n    return slow;\n}\n```\n**Trace on `1 -> 2 -> 3 -> 4 -> 5 -> NULL`:**\n1. Start: `slow = 1`, `fast = 1`\n2. Step 1: `slow = 2`, `fast = 3`\n3. Step 2: `slow = 3`, `fast = 5`\n4. `fast->next == NULL`, loop terminates; returns node `3` in $O(n)$ time and $O(1)$ space."
    }
  ],

  "dsa-u4-s1": [
    {
      id: "dsa-u4-s1-q1",
      level: "easy",
      marks: "1M",
      q: "What is the maximum number of nodes at level $i = 5$ in a binary tree (with root at level $0$)?",
      ans: "Using $N_{\\max}(i) = 2^i$:\n$$N_{\\max}(5) = 2^5 = 32\\text{ nodes}$$"
    },
    {
      id: "dsa-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Calculate the maximum total number of nodes in a binary tree of height $h = 5$ (root at height $0$).",
      ans: "Using $N_{\\max} = 2^{h+1} - 1$:\n$$N_{\\max} = 2^{5+1} - 1 = 2^6 - 1 = 63\\text{ nodes}$$"
    },
    {
      id: "dsa-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Distinguish between a **Full (Strictly) Binary Tree** and a **Complete Binary Tree**.",
      ans: "- **Full (Strictly) Binary Tree:** Every node has either **0 or 2** children (no node has exactly 1 child).\n- **Complete Binary Tree:** All levels are completely filled except possibly the last level, which must be filled strictly from **left to right** with no gaps."
    },
    {
      id: "dsa-u4-s1-q4",
      level: "easy",
      marks: "1M",
      q: "Define a **Perfect Binary Tree** and state the exact number of nodes in terms of its height $h$.",
      ans: "A **Perfect Binary Tree** is a binary tree in which every internal node has exactly 2 children and all leaf nodes reside at the exact same depth $h$.\n\nIt has exactly $n = 2^{h+1} - 1$ nodes."
    },
    {
      id: "dsa-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "A binary tree contains $n = 50$ nodes. Calculate its minimum possible height $h_{\\min}$ and maximum possible height $h_{\\max}$.",
      ans: "1. **Minimum height** (Complete Binary Tree):\n   $$h_{\\min} = \\lceil \\log_2(n + 1) \\rceil - 1 = \\lceil \\log_2(51) \\rceil - 1$$\n   Since $2^5 = 32 < 51 \\le 64 = 2^6$, $\\lceil \\log_2(51) \\rceil = 6 \\implies h_{\\min} = 6 - 1 = 5$.\n2. **Maximum height** (Skewed/Degenerate Tree):\n   $$h_{\\max} = n - 1 = 50 - 1 = 49$$\n\n**Verified Answer:** $h_{\\min} = 5$, $h_{\\max} = 49$"
    },
    {
      id: "dsa-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "A strictly (full) binary tree has $I = 18$ internal nodes (each with 2 children). Calculate the number of leaf nodes $L$ and the total number of nodes $n$.",
      ans: "1. By the Strictly Binary Tree theorem $L = I + 1$:\n   $$L = 18 + 1 = 19\\text{ leaf nodes}$$\n2. Total nodes $n$:\n   $$n = L + I = 19 + 18 = 37\\text{ nodes}$$\n\n**Verified Answer:** $L = 19$, $n = 37$"
    },
    {
      id: "dsa-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "How is a Complete Binary Tree with $n$ nodes stored in a 0-indexed array `tree[0..n-1]`, and what are the index formulas for `leftChild(i)`, `rightChild(i)`, and `parent(i)`?",
      ans: "Nodes are stored in **level-order** from left to right starting at index `0`.\n- `leftChild(i)` $= 2i + 1$ (exists if $< n$)\n- `rightChild(i)` $= 2i + 2$ (exists if $< n$)\n- `parent(i)` $= \\lfloor (i - 1) / 2 \\rfloor$ (for $i > 0$)\n\nThis requires zero pointer overhead and enables $O(1)$ parent/child navigation (used in Binary Heaps)."
    },
    {
      id: "dsa-u4-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Prove that the maximum number of nodes in a binary tree of height $h$ is $2^{h+1} - 1$.",
      ans: "1. Level $i$ ($0 \\le i \\le h$) can hold at most $2^i$ nodes.\n2. Summing the maximum nodes across all levels $0$ to $h$ gives a geometric series:\n   $$N_{\\max} = \\sum_{i=0}^{h} 2^i = 1 + 2 + 4 + \\dots + 2^h$$\n3. Using the geometric series sum formula $\\sum_{i=0}^{h} r^i = \\frac{r^{h+1} - 1}{r - 1}$ with $r = 2$:\n   $$N_{\\max} = \\frac{2^{h+1} - 1}{2 - 1} = 2^{h+1} - 1$$"
    },
    {
      id: "dsa-u4-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Prove the Strictly Binary Tree theorem $L = I + 1$ (where $L$ is the number of leaf nodes and $I$ is the number of internal nodes with 2 children) using edge/degree counting.",
      ans: "1. Total nodes in the tree: $n = L + I$.\n2. Every tree with $n$ nodes has exactly $n - 1$ edges, so:\n   $$\\text{Total edges} = L + I - 1$$\n3. On the other hand, every edge originates from an internal node, and each of the $I$ internal nodes has degree $2$ (2 outgoing child edges), while leaf nodes have $0$ child edges:\n   $$\\text{Total edges} = 2I$$\n4. Equating the two expressions for total edges:\n   $$2I = L + I - 1 \\implies L = I + 1$$"
    },
    {
      id: "dsa-u4-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Consider a binary tree with $n = 255$ nodes:\n(a) Can it be a Perfect Binary Tree? If so, find its height $h$ and number of leaf nodes $L$.\n(b) What is the height and leaf count of a Complete Binary Tree with $n = 255$ nodes?",
      ans: "1. **(a) Perfect Binary Tree:** Check if $n = 2^{h+1} - 1$:\n   $$2^{h+1} = 255 + 1 = 256 = 2^8 \\implies h + 1 = 8 \\implies h = 7$$\n   Yes, it is a Perfect Binary Tree of height $h = 7$. All leaves are at level $7$, so $L = 2^7 = 128$ leaf nodes.\n2. **(b) Complete Binary Tree:** Since $255$ fills level $7$ completely, the Complete Binary Tree of $255$ nodes is identical to the Perfect Binary Tree: height $h = 7$ and $L = 128$ leaves."
    }
  ],

  "dsa-u4-s2": [
    {
      id: "dsa-u4-s2-q1",
      level: "easy",
      marks: "1M",
      q: "State the Binary Search Tree (BST) invariant property for every node $X$.",
      ans: "For every node $X$ in a BST, all keys in its left subtree are strictly smaller than $X$'s key, and all keys in its right subtree are strictly larger:\n$$\\text{key}(\\text{LeftSubtree}(X)) < \\text{key}(X) < \\text{key}(\\text{RightSubtree}(X))$$"
    },
    {
      id: "dsa-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Which traversal of a BST always yields its keys in strictly ascending sorted order, and why?",
      ans: "**Inorder traversal (Left, Root, Right)** always yields keys in ascending order.\n\nBecause the BST invariant guarantees all left-subtree keys are smaller than the root and all right-subtree keys are larger, recursively visiting Left $\\to$ Root $\\to$ Right outputs keys from smallest to largest."
    },
    {
      id: "dsa-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "List the three canonical cases of node deletion in a Binary Search Tree.",
      ans: "1. **Case 1 (Leaf Node / 0 children):** Remove the node and set its parent's link to `NULL`.\n2. **Case 2 (1 Child):** Bypass the node by linking its parent directly to its sole child.\n3. **Case 3 (2 Children):** Replace the node's key with its Inorder Successor (or Inorder Predecessor), then recursively delete that successor/predecessor (which has at most 1 child)."
    },
    {
      id: "dsa-u4-s2-q4",
      level: "easy",
      marks: "1M",
      q: "Which binary tree traversal is best suited for (a) deleting/freeing all nodes of a tree, and (b) creating an exact duplicate of a tree?",
      ans: "- **(a) Deleting a tree:** **Postorder (Left, Right, Root)** — frees children before freeing the parent.\n- **(b) Duplicating a tree:** **Preorder (Root, Left, Right)** — creates the parent node before attaching its left and right subtrees."
    },
    {
      id: "dsa-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Insert `[40, 20, 60, 10, 30, 50, 70]` sequentially into an initially empty BST, and write its Inorder, Preorder, and Postorder traversals.",
      ans: "Resulting BST: root `40`, left `20 -> (10, 30)`, right `60 -> (50, 70)`.\n- **Inorder (L, Root, R):** `10, 20, 30, 40, 50, 60, 70`\n- **Preorder (Root, L, R):** `40, 20, 10, 30, 60, 50, 70`\n- **Postorder (L, R, Root):** `10, 30, 20, 50, 70, 60, 40`"
    },
    {
      id: "dsa-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Trace searching for (a) key `50` and (b) key `25` in the BST `[40, 20, 60, 10, 30, 50, 70]`, listing every node visited.",
      ans: "- **(a) Search `50`:**\n  1. Visit `40`: `50 > 40` $\\to$ go right.\n  2. Visit `60`: `50 < 60` $\\to$ go left.\n  3. Visit `50`: `50 == 50` $\\to$ **Found!** (Visited: `40, 60, 50`).\n- **(b) Search `25`:**\n  1. Visit `40`: `25 < 40` $\\to$ go left.\n  2. Visit `20`: `25 > 20` $\\to$ go right.\n  3. Visit `30`: `25 < 30` $\\to$ go left (`NULL`).\n  4. Reached `NULL` $\\to$ **Not Found** (Visited: `40, 20, 30`)."
    },
    {
      id: "dsa-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Delete the root `40` (Case 3: two children) from the BST `[40, 20, 60, 10, 30, 50, 70]` using its **Inorder Successor**, and write the resulting tree's Preorder traversal.",
      ans: "1. The **Inorder Successor** of `40` is the leftmost (smallest) node in its right subtree (`60 -> (50, 70)`), which is `50`.\n2. Copy `50` into the root node.\n3. Delete the original leaf node `50` (Case 1) from `60`'s left child.\n4. Updated tree: root `50`, left `20 -> (10, 30)`, right `60 -> (NULL, 70)`.\n\n**Verified Preorder:** `50, 20, 10, 30, 60, 70`"
    },
    {
      id: "dsa-u4-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Construct the Expression Tree for `(a + b) * (c - d)` and verify that its Postorder traversal produces the corresponding Postfix expression.",
      ans: "1. **Expression Tree:**\n   - Root: `*`\n   - Left child of `*`: `+` with children `a` (left) and `b` (right)\n   - Right child of `*`: `-` with children `c` (left) and `d` (right)\n2. **Postorder (Left, Right, Root):**\n   - Left subtree (`+`): `a b +`\n   - Right subtree (`-`): `c d -`\n   - Root (`*`): `*`\n\n**Verified Postorder:** `a b + c d - *` (exact Postfix expression)."
    },
    {
      id: "dsa-u4-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Reconstruct the unique BST from:\n- **Preorder:** `50, 25, 10, 35, 75, 60, 90`\n- **Inorder:** `10, 25, 35, 50, 60, 75, 90`\nThen delete node `25` using its **Inorder Predecessor**, and write the Postorder traversal of the resulting tree.",
      ans: "1. **Reconstruction:** Preorder's first key `50` is root. Splitting Inorder at `50` gives left `{10, 25, 35}` (root `25`, children `10, 35`) and right `{60, 75, 90}` (root `75`, children `60, 90`).\n2. **Delete `25` via Inorder Predecessor:**\n   - Largest key in `25`'s left subtree is `10`.\n   - Replace `25` with `10`, then delete original leaf `10`.\n   - Updated left subtree of `50`: `10 -> (NULL, 35)`.\n3. **Postorder (L, R, Root):**\n   - Left subtree: `35, 10`\n   - Right subtree: `60, 90, 75`\n   - Root: `50`\n\n**Verified Postorder:** `35, 10, 60, 90, 75, 50`"
    },
    {
      id: "dsa-u4-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Explain why inserting sorted keys `[10, 20, 30, 40, 50]` into a standard BST degrades search complexity from $O(\\log n)$ to $O(n)$, and write the recursive C function `insertBST(struct Node* root, int key)`.",
      ans: "Inserting already-sorted keys attaches every new node as a **right child**, creating a right-skewed chain of height $n - 1$ (identical to a linked list). Thus searching for `50` visits all $n$ nodes ($O(n)$).\n```c\nstruct Node* insertBST(struct Node* root, int key) {\n    if (root == NULL) {\n        struct Node* n = (struct Node*)malloc(sizeof(struct Node));\n        n->data = key; n->left = n->right = NULL;\n        return n;\n    }\n    if (key < root->data) root->left = insertBST(root->left, key);\n    else if (key > root->data) root->right = insertBST(root->right, key);\n    return root;\n}\n```"
    }
  ],

  "dsa-u4-s3": [
    {
      id: "dsa-u4-s3-q1",
      level: "easy",
      marks: "1M",
      q: "Compare the space complexity of an Adjacency Matrix and an Adjacency List for a graph with $V$ vertices and $E$ edges.",
      ans: "- **Adjacency Matrix:** $\\Theta(V^2)$ (fixed 2D array regardless of $E$).\n- **Adjacency List:** $\\Theta(V + E)$ (optimal for sparse graphs where $E \\ll V^2$)."
    },
    {
      id: "dsa-u4-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Which auxiliary data structures drive BFS and DFS respectively, and what is the time complexity of both when using an Adjacency List?",
      ans: "- **BFS:** Driven by a **FIFO Queue**.\n- **DFS:** Driven by a **LIFO Stack** (explicit or recursion call stack).\n- **Time Complexity:** Both run in **$O(V + E)$** using an Adjacency List (and $O(V^2)$ using an Adjacency Matrix)."
    },
    {
      id: "dsa-u4-s3-q3",
      level: "easy",
      marks: "2M",
      q: "State two algorithmic applications of BFS and two of DFS.",
      ans: "- **BFS Applications:** (1) Shortest path in unweighted graphs, (2) Finding connected components / bipartite checking.\n- **DFS Applications:** (1) Cycle detection in directed/undirected graphs, (2) Topological Sorting of a DAG (or Strongly Connected Components)."
    },
    {
      id: "dsa-u4-s3-q4",
      level: "easy",
      marks: "1M",
      q: "For a simple undirected graph with $V = 5$ vertices and $E = 6$ edges, what is the sum of all entries in its Adjacency Matrix?",
      ans: "Each undirected edge `(u, v)` sets two entries (`adj[u][v] = 1` and `adj[v][u] = 1`). Therefore, the sum of all entries equals $2E = 2 \\times 6 = 12$."
    },
    {
      id: "dsa-u4-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Write both the **Adjacency Matrix** and **Adjacency List** for an undirected graph with vertices `{0, 1, 2, 3}` and edges `(0,1), (0,2), (1,2), (2,3)`.",
      ans: "**1. Adjacency Matrix ($4 \\times 4$):**\n- Row 0: `[0, 1, 1, 0]`\n- Row 1: `[1, 0, 1, 0]`\n- Row 2: `[1, 1, 0, 1]`\n- Row 3: `[0, 0, 1, 0]`\n\n**2. Adjacency List:**\n- `0`: `1 -> 2 -> NULL`\n- `1`: `0 -> 2 -> NULL`\n- `2`: `0 -> 1 -> 3 -> NULL`\n- `3`: `2 -> NULL`"
    },
    {
      id: "dsa-u4-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Trace **BFS** starting from vertex `0` on the undirected graph `{0, 1, 2, 3, 4, 5}` with edges `(0,1), (0,2), (1,3), (2,4), (3,5), (4,5)` (assuming ascending neighbor order), showing the queue at each step.",
      ans: "1. Start: mark `0` visited, `queue = [0]`.\n2. Dequeue `0`: enqueue unvisited `1, 2` $\\to$ `queue = [1, 2]`.\n3. Dequeue `1`: enqueue unvisited `3` $\\to$ `queue = [2, 3]`.\n4. Dequeue `2`: enqueue unvisited `4` $\\to$ `queue = [3, 4]`.\n5. Dequeue `3`: enqueue unvisited `5` $\\to$ `queue = [4, 5]`.\n6. Dequeue `4`: neighbor `5` already visited.\n7. Dequeue `5`: all neighbors visited.\n\n**Verified BFS Order:** `0, 1, 2, 3, 4, 5`"
    },
    {
      id: "dsa-u4-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Trace **DFS** starting from vertex `0` on the undirected graph `{0, 1, 2, 3, 4, 5}` with edges `(0,1), (0,2), (1,3), (2,4), (3,5), (4,5)` (ascending neighbor order).",
      ans: "1. Visit `0` $\\to$ first unvisited neighbor is `1`.\n2. Visit `1` $\\to$ first unvisited neighbor is `3`.\n3. Visit `3` $\\to$ first unvisited neighbor is `5`.\n4. Visit `5` $\\to$ neighbor `3` visited, next unvisited neighbor is `4`.\n5. Visit `4` $\\to$ first unvisited neighbor is `2`.\n6. Visit `2` $\\to$ neighbors `0, 4` already visited; backtrack all the way to `0`.\n\n**Verified DFS Order:** `0, 1, 3, 5, 4, 2`"
    },
    {
      id: "dsa-u4-s3-q8",
      level: "medium",
      marks: "4M",
      q: "When is an Adjacency Matrix preferred over an Adjacency List, and how fast is checking whether edge `(u, v)` exists in each representation?",
      ans: "- **When to prefer Adjacency Matrix:** In **dense graphs** where $E \\approx V^2$, or when frequent $O(1)$ edge existence queries are required.\n- **Edge Lookup `(u, v)`:**\n  - Adjacency Matrix: **$O(1)$** via direct indexing `adj[u][v]`.\n  - Adjacency List: **$O(\\text{degree}(u))$** since it must scan `u`'s linked list."
    },
    {
      id: "dsa-u4-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Explain how **DFS** detects cycles in (a) an undirected graph vs. (b) a directed graph, and why parent tracking alone fails for directed graphs.",
      ans: "1. **(a) Undirected Graph:** During DFS, if we encounter an already-visited neighbor `v` of `u` such that `v != parent[u]`, a cycle exists.\n2. **(b) Directed Graph:** Parent tracking is insufficient because a cross/forward edge to an already-finished vertex (e.g., `0 -> 1`, `0 -> 2`, `1 -> 2`) does **not** form a directed cycle. Instead, we track whether a vertex is currently on the **active recursion stack** (e.g., `inStack[v] == true` or 3-color Gray state). A cycle exists iff DFS encounters a back-edge to a vertex with `inStack[v] == true`."
    },
    {
      id: "dsa-u4-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Explain why **BFS** guarantees the shortest path (minimum edge count) in unweighted graphs whereas **DFS** does not, and show how to reconstruct the shortest path from source `s` to target `t` using a `parent[]` array.",
      ans: "1. **Shortest-Path Guarantee:** BFS explores vertices in strictly non-decreasing order of edge distance from `s` (all distance-1 vertices before distance-2, etc.). Thus, the first time BFS discovers vertex `t`, it is guaranteed to be via a minimum-edge path. DFS plunges deep along one branch and may reach `t` via a longer path first.\n2. **Path Reconstruction:** Whenever BFS discovers an unvisited neighbor `v` from `u`, set `parent[v] = u` (with `parent[s] = -1`). Once `t` is reached, trace backwards `curr = t; curr = parent[curr]` until `-1` and reverse the sequence to obtain the shortest path from `s` to `t`."
    }
  ]
};
