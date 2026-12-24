### Unit-1 Topic Overview

```mermaid
flowchart LR
  U1["Unit 1: Foundations, Arrays, Searching and Sorting"]
  M1["1. Asymptotic Complexity and Master Theorem"]
  M2["2. Array Addressing and Sparse Matrices"]
  M3["3. Searching and Sorting Suite"]

  S1A["Big-O, Big-Omega, Big-Theta"]
  S1B["Growth Rate Hierarchy"]
  S1C["Master Theorem Cases 1 to 3"]

  S2A["1D and 2D Row/Column Major"]
  S2B["3D Row-Major Mapping"]
  S2C["Sparse Matrix Triplet COO"]

  S3A["Linear Search vs Binary Search"]
  S3B["Elementary Sorts: Bubble, Selection, Insertion"]
  S3C["Fast Sorts: Merge, Quick, Heap, Radix"]

  U1 --> M1
  U1 --> M2
  U1 --> M3

  M1 --> S1A
  M1 --> S1B
  M1 --> S1C

  M2 --> S2A
  M2 --> S2B
  M2 --> S2C

  M3 --> S3A
  M3 --> S3B
  M3 --> S3C

  style U1 fill:#1e3a8a,stroke:#60a5fa,stroke-width:2.5px,color:#ffffff
  style M1 fill:#4338ca,stroke:#818cf8,stroke-width:2px,color:#ffffff
  style M2 fill:#0f766e,stroke:#2dd4bf,stroke-width:2px,color:#ffffff
  style M3 fill:#7e22ce,stroke:#c084fc,stroke-width:2px,color:#ffffff
  style S1A fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1B fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1C fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S2A fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2B fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2C fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S3A fill:#faf5ff,stroke:#a855f7,stroke-width:1.5px,color:#3b0764
  style S3B fill:#faf5ff,stroke:#a855f7,stroke-width:1.5px,color:#3b0764
  style S3C fill:#faf5ff,stroke:#a855f7,stroke-width:1.5px,color:#3b0764
```

---

### 1. Mathematical Notation & Asymptotic Bounds

In algorithmic analysis, **asymptotic notation** describes the limiting behavior of an algorithm's execution time or memory footprint as input size n approaches infinity:

- **Big-O (O) — Asymptotic Upper Bound:**
  For an algorithm's resource function f(n) and a reference growth function g(n), f(n) = O(g(n)) if and only if there exist a positive constant scaling factor c > 0 and a threshold input size n₀ ≥ 1 such that 0 ≤ f(n) ≤ c · g(n) for all n ≥ n₀.
  Represents the mathematical **worst-case** performance guarantee.

- **Big-Omega (Ω) — Asymptotic Lower Bound:**
  f(n) = Ω(g(n)) if and only if there exist positive constants c > 0 and n₀ ≥ 1 such that 0 ≤ c · g(n) ≤ f(n) for all n ≥ n₀.
  Represents the mathematical **best-case** performance bound.

- **Big-Theta (Θ) — Asymptotically Tight Bound:**
  f(n) = Θ(g(n)) if and only if there exist lower and upper positive constant scaling factors c₁, c₂ > 0 and n₀ ≥ 1 such that c₁ · g(n) ≤ f(n) ≤ c₂ · g(n) for all n ≥ n₀.
  Holds when an algorithm is bounded both from above and below by the same growth rate.

### 2. Standard Hierarchy of Algorithmic Growth Rates
From constant time O(1) to factorial growth O(n!):
O(1) < O(log n) < O(√n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)

### 3. Master Theorem for Divide-and-Conquer Recurrences
For recurrences of the standard form T(n) = a·T(n/b) + f(n) — where T(n) is the total running time for input size n, a ≥ 1 is the number of recursive subproblems, b > 1 is the input-size division factor per subproblem, and the non-recursive divide/combine work is f(n) = Θ(n^k · log^p n) (with polynomial exponent k and logarithmic exponent p):
1. **Case 1:** If base-b logarithm log_b(a) > k ⟹ T(n) = Θ(n^(log_b a)).
2. **Case 2:** If log_b(a) = k:
   - If p > -1 ⟹ T(n) = Θ(n^k · log^(p+1) n).
   - If p = -1 ⟹ T(n) = Θ(n^k · log log n).
3. **Case 3:** If log_b(a) < k and regularity condition a·f(n/b) ≤ c·f(n) holds for some constant c < 1 ⟹ T(n) = Θ(f(n)).

---

<example level="easy" title="Easy: Ordering Asymptotic Growth Rates">
**Question:**
Arrange the following time complexities in strictly increasing asymptotic order from fastest (smallest growth) to slowest (largest growth):
$$n^2,\quad 2^n,\quad \log n,\quad n\log n,\quad \sqrt{n},\quad 1,\quad n$$

**Step-by-Step Solution:**
1. Constant time $O(1)$ grows slowest, followed by logarithmic $O(\log n)$ and sub-linear root $O(\sqrt{n})$.
2. Linear $O(n)$ precedes linearithmic $O(n\log n)$ and quadratic $O(n^2)$.
3. Exponential $O(2^n)$ dominates all polynomial functions.

<div class="example-answer-box">
🎯 **Verified Result:** $O(1) < O(\log n) < O(\sqrt{n}) < O(n) < O(n\log n) < O(n^2) < O(2^n)$
</div>
</example>

<example level="medium" title="Medium: Formal Big-O Proof">
**Question:**
Prove using the formal mathematical definition of Big-O that $f(n) = 5n^2 + 3n + 7 = O(n^2)$ by finding explicit positive constants $c$ and $n_0$.

**Step-by-Step Solution:**
1. We need constants $c > 0$ and $n_0 \ge 1$ such that $0 \le 5n^2 + 3n + 7 \le c \cdot n^2$ for all $n \ge n_0$.
2. For all $n \ge 1$, $n \le n^2$ and $1 \le n^2$, so:
   $$5n^2 + 3n + 7 \le 5n^2 + 3n^2 + 7n^2 = 15n^2$$
3. Choosing $c = 15$ and $n_0 = 1$ satisfies $0 \le f(n) \le 15n^2$ for every $n \ge 1$.

<div class="example-answer-box">
🎯 **Verified Result:** $f(n) = O(n^2)$ with $c = 15$ and $n_0 = 1$.
</div>
</example>

<example level="hard" title="Hard: Solving Recurrences with the Master Theorem">
**Question:**
Solve the following recurrences using the Master Theorem ($T(n) = aT(n/b) + f(n)$):
(a) $T(n) = 4T(n/2) + n$
(b) $T(n) = 2T(n/2) + n\log n$
(c) $T(n) = 3T(n/4) + n\log n$

**Step-by-Step Solution:**
1. **(a) $T(n) = 4T(n/2) + n$:** Here $a = 4, b = 2 \implies \log_2 4 = 2$, and $f(n) = n^1$ ($k = 1$). Since $\log_b a = 2 > k = 1$, **Case 1** applies: $T(n) = \Theta(n^2)$.
2. **(b) $T(n) = 2T(n/2) + n\log n$:** Here $a = 2, b = 2 \implies \log_2 2 = 1$, and $f(n) = n^1 \log^1 n$ ($k = 1, p = 1$). Since $\log_b a = k = 1$ and $p > -1$, **Case 2** applies: $T(n) = \Theta(n \log^2 n)$.
3. **(c) $T(n) = 3T(n/4) + n\log n$:** Here $a = 3, b = 4 \implies \log_4 3 \approx 0.792 < k = 1$. Regularity holds since $3\left(\frac{n}{4}\log\frac{n}{4}\right) \le \frac{3}{4}n\log n$ ($c = \frac{3}{4} < 1$). **Case 3** applies: $T(n) = \Theta(n\log n)$.

<div class="example-answer-box">
🎯 **Verified Result:** (a) $\Theta(n^2)$, (b) $\Theta(n\log^2 n)$, (c) $\Theta(n\log n)$
</div>
</example>