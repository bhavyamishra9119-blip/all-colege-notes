### 1. Recursion Mechanics & System Call Stack
Recursion occurs when a function invokes itself directly or indirectly. The runtime system allocates an **Activation Record (Stack Frame)** on the call stack containing:
1. Actual parameters
2. Local variables
3. Return memory address to the calling routine

Omission of a valid **base case** causes unbounded recursive expansion, exhausting available stack memory and triggering a runtime **Stack Overflow**.

### 2. Tower of Hanoi
Problem Statement: Move n (total count of) disks from Source Peg S to Destination Peg D using Auxiliary Peg A, subject to:
1. Only one disk can be moved at a time.
2. A larger disk may never be placed on top of a smaller disk.

#### Recursive Algorithm:
```c
void towerOfHanoi(int n, char S, char A, char D) {
    if (n == 1) {
        printf("Move disk 1 from %c to %c
", S, D);
        return;
    }
    towerOfHanoi(n - 1, S, D, A); // Step 1: Move n-1 disks from S to A using D
    printf("Move disk %d from %c to %c
", n, S, D); // Step 2: Move disk n to D
    towerOfHanoi(n - 1, A, S, D); // Step 3: Move n-1 disks from A to D using S
}
```

#### Recurrence Relation & Solution:
Let T(n) denote the total number of moves required for n disks:
T(n) = 2·T(n-1) + 1 with T(1) = 1
Using repeated backward substitution (where Σ denotes summation over step index i from 0 to n - 1):
T(n) = 2¹·T(n-1) + 1 = 2²·T(n-2) + 2 + 1 = ... = Σ_{i=0}^{n-1} 2ⁱ = 2ⁿ - 1
Total moves required: 2ⁿ - 1. Time complexity is strictly Θ(2ⁿ) (where Θ denotes Big-Theta, an asymptotically tight bound).

---

<example level="easy" title="Easy: Tower of Hanoi Move Count and Activation Records">
**Question:**
Calculate the minimum number of disk moves required to solve Tower of Hanoi for $n = 4$ disks, and list the three components stored in each Activation Record (Stack Frame) on the system call stack.

**Step-by-Step Solution:**
1. Using the closed-form solution $T(n) = 2^n - 1$ for $n = 4$:
   $$T(4) = 2^4 - 1 = 16 - 1 = 15\text{ moves}$$
2. Each recursive call pushes an Activation Record containing:
   - Actual parameters
   - Local variables
   - Return memory address to the caller

<div class="example-answer-box">
🎯 **Verified Result:** `15` moves; Activation Record stores parameters, local variables, and return address.
</div>
</example>

<example level="medium" title="Medium: Complete Trace of Tower of Hanoi for n = 3">
**Question:**
Trace all $2^3 - 1 = 7$ disk moves printed by `towerOfHanoi(3, 'S', 'A', 'D')` in exact execution order.

**Step-by-Step Solution:**
1. `towerOfHanoi(2, 'S', 'D', 'A')` runs first:
   - Move 1: `Move disk 1 from S to D`
   - Move 2: `Move disk 2 from S to A`
   - Move 3: `Move disk 1 from D to A`
2. Move largest disk:
   - Move 4: `Move disk 3 from S to D`
3. `towerOfHanoi(2, 'A', 'S', 'D')` runs last:
   - Move 5: `Move disk 1 from A to S`
   - Move 6: `Move disk 2 from A to D`
   - Move 7: `Move disk 1 from S to D`

<div class="example-answer-box">
🎯 **Verified Result:** 7 moves: `S->D`, `S->A`, `D->A`, `S->D`, `A->S`, `A->D`, `S->D`.
</div>
</example>

<example level="hard" title="Hard: Call Stack Space Complexity vs. Exponential Time">
**Question:**
For `towerOfHanoi(n, 'S', 'A', 'D')`:
(a) What is the maximum number of stack frames simultaneously active on the call stack (space complexity)?
(b) For $n = 30$ disks, how long would the algorithm take if a computer executes $10^6$ moves per second?

**Step-by-Step Solution:**
1. **(a) Maximum Stack Depth:** Although the recursion tree has $2^n - 1$ total calls, the first recursive branch `n-1` completes and pops its frames before the second `n-1` branch begins. Thus the maximum call depth is **$n$** frames, giving **$O(n)$** space complexity.
2. **(b) Execution Time for $n = 30$:**
   $$\text{Moves} = 2^{30} - 1 = 1,073,741,823$$
   $$\text{Time} = \frac{1,073,741,823}{10^6\text{ moves/s}} \approx 1073.74\text{ s} \approx 17.9\text{ minutes}$$

<div class="example-answer-box">
🎯 **Verified Result:** Max stack depth is $n$ ($O(n)$ space); $n = 30$ takes $\approx 1073.74\text{ s}$ ($\approx 17.9\text{ min}$).
</div>
</example>


```interactive_lab
{"type":"algo_memory_lab","preset":"recursion_stack","title":"Interactive Recursion Call-Stack Trace Visualizer"}
```
