> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

## Unit-I: Programming Fundamentals & Introduction to C

```mermaid
flowchart TD
    Root["UNIT-I: Programming Fundamentals & C"]
    P1["Part 1: Problem Solving Techniques"]
    P2["Part 2: Introduction to C Programming"]

    T1["1. Problem Definition & Classification"]
    T2["2. Logic & Reasoning Paradigms"]
    T3["3. Algorithms, Flowcharts & Pseudocode"]
    T4["4. Dry Run, Debugging & Complexity"]

    T5["5. Languages & Translators"]
    T6["6. C Structure, Syntax & Semantics"]
    T7["7. Virtual Memory Layout"]
    T8["8. I/O Functions & Code Style"]

    Root --> P1
    Root --> P2

    P1 --> T1
    T1 --> T2
    T2 --> T3
    T3 --> T4

    P2 --> T5
    T5 --> T6
    T6 --> T7
    T7 --> T8

    style Root fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style P1 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style P2 fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style T1 fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style T2 fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style T3 fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style T4 fill:#eff6ff,stroke:#3b82f6,color:#1e3a8a
    style T5 fill:#faf5ff,stroke:#a855f7,color:#581c87
    style T6 fill:#faf5ff,stroke:#a855f7,color:#581c87
    style T7 fill:#faf5ff,stroke:#a855f7,color:#581c87
    style T8 fill:#faf5ff,stroke:#a855f7,color:#581c87
```

---

### 1. Problem Solving Techniques

#### 1.1 Introduction to Problem Solving

- **Definition:** Problem solving in computer science is the step-by-step process of understanding a task, designing a clear logical recipe, writing it in a programming language, and verifying that it gives the right answer for every valid input.
- **Software Development Life Cycle (SDLC):** The standard six-phase engineering workflow used to take a problem from an idea to working software:
  1. **Problem Definition & Analysis:** Identify exact inputs (what is given), required outputs (what is needed), rules, and edge cases (unusual inputs like `0` or negative numbers).
  2. **Solution Design (Planning):** Plan the logic using stepwise refinement (breaking big tasks into small steps), algorithms, flowcharts, and pseudocode—independent of any programming language.
  3. **Coding (Implementation):** Translate the planned logic into C source code following exact grammar rules.
  4. **Compilation & Execution:** Convert human-readable C code into binary machine instructions using a compiler and run it on sample inputs.
  5. **Testing & Debugging:** Run the program on normal, boundary, and invalid test inputs to find and fix syntax, runtime, and logical bugs.
  6. **Documentation & Maintenance:** Add helpful comments, usage guides, and updates as requirements evolve.
- **Core Engineering Principle:** Never jump straight into typing code; planning and tracing on paper first eliminates roughly 80% of logical bugs early.

#### 1.2 Computational Problem & Its Classification

- **Computational Problem:** A clearly specified input-to-output task that a computer can solve mechanically by following an algorithm (step-by-step procedure).
- **Well-Defined vs. Ill-Defined Problems:**
  - **Well-Defined Problem:** Has an exact starting state, explicit rules, and a verifiable goal (e.g., sort an array of $N$ integers—where $N$ is the count of elements—in ascending order). Computers solve these directly.
  - **Ill-Defined Problem:** Has vague goals or missing rules (e.g., "make this website look nice"); humans must first turn it into measurable rules before coding.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 TAXONOMY OF COMPUTATIONAL PROBLEMS &amp; LOGIC PARADIGMS</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="200" viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg">
      <rect x="20" y="15" width="720" height="170" rx="8" fill="#f8fafc" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="380" y="38" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#1e40af" text-anchor="middle">5 Major Classes of Computational Problems</text>
      <g transform="translate(35, 55)">
        <rect x="0" y="0" width="130" height="65" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
        <text x="65" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#1e40af" text-anchor="middle">1. Decision</text>
        <text x="65" y="42" font-family="Inter, sans-serif" font-size="9" fill="#1e3a8a" text-anchor="middle">Answers YES / NO</text>
        <text x="65" y="55" font-family="Inter, sans-serif" font-size="8.5" fill="#475569" text-anchor="middle">Is N Prime?</text>

        <rect x="140" y="0" width="130" height="65" rx="6" fill="#fef3c7" stroke="#d97706" stroke-width="1.5"/>
        <text x="205" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#92400e" text-anchor="middle">2. Search</text>
        <text x="205" y="42" font-family="Inter, sans-serif" font-size="9" fill="#78350f" text-anchor="middle">Finds valid solution</text>
        <text x="205" y="55" font-family="Inter, sans-serif" font-size="8.5" fill="#475569" text-anchor="middle">Linear / Binary search</text>

        <rect x="280" y="0" width="130" height="65" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.5"/>
        <text x="345" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#166534" text-anchor="middle">3. Counting</text>
        <text x="345" y="42" font-family="Inter, sans-serif" font-size="9" fill="#14532d" text-anchor="middle">Counts valid configs</text>
        <text x="345" y="55" font-family="Inter, sans-serif" font-size="8.5" fill="#475569" text-anchor="middle">Permutations / Subsets</text>

        <rect x="420" y="0" width="130" height="65" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
        <text x="485" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#991b1b" text-anchor="middle">4. Optimization</text>
        <text x="485" y="42" font-family="Inter, sans-serif" font-size="9" fill="#991b1b" text-anchor="middle">Finds BEST solution</text>
        <text x="485" y="55" font-family="Inter, sans-serif" font-size="8.5" fill="#475569" text-anchor="middle">Shortest Path / TSP</text>

        <rect x="560" y="0" width="130" height="65" rx="6" fill="#f3e8ff" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="625" y="25" font-family="Inter, sans-serif" font-size="11" font-weight="bold" fill="#6b21a8" text-anchor="middle">5. Function</text>
        <text x="625" y="42" font-family="Inter, sans-serif" font-size="9" fill="#6b21a8" text-anchor="middle">Computes output y</text>
        <text x="625" y="55" font-family="Inter, sans-serif" font-size="8.5" fill="#475569" text-anchor="middle">y = f(x) [e.g. Factorial]</text>
      </g>
      <text x="380" y="155" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#0f172a" text-anchor="middle">Reasoning: Deductive (General Rule -> Specific Fact) vs. Inductive (Specific Observations -> General Pattern)</text>
    </svg>
  </div>
</div>

**Table 1: Classification of Computational Problems by Nature of Solution**

| Problem Category | Formal Goal / Output | Classic Computing Examples |
| :--- | :--- | :--- |
| **1. Decision Problem** | Answers a strict YES / NO (True / False) question | Is integer $N$ prime? Is calendar year $Y$ a leap year? Does target key $K$ exist in an array? |
| **2. Search Problem** | Finds at least one valid solution, index, or path | Find the index of search key $X$ in a list; find a valid path out of a maze |
| **3. Optimization Problem** | Finds the best (minimum or maximum) solution | Find the shortest route between two cities; maximize profit within a budget (Knapsack) |
| **4. Counting Problem** | Counts total valid solutions or matching items | Count vowels in a string; count total prime numbers between $1$ and $N$ |
| **5. Function Problem** | Computes a single unique output for each valid input | Compute factorial $N!$ ($1 \times 2 \times \dots \times N$); find quadratic roots; convert Celsius to Fahrenheit |

- **Classification by Solvability & Efficiency:**
  - **Solvable (Decidable) vs. Unsolvable (Undecidable):** A problem is *decidable* if an algorithm exists that always stops with the right answer (e.g., sorting); it is *undecidable* if no general algorithm can ever solve it (e.g., the Halting Problem).
  - **Tractable (Class P) vs. Intractable:** *Tractable* problems run in reasonable polynomial time such as $O(n)$ or $O(n^2)$—where Big-O notation $O(\dots)$ measures worst-case step growth as input size $n$ grows—whereas *intractable* problems take exponential time such as $O(2^n)$ and become unusable for large inputs.

#### 1.3 Logic & Its Types

- **Logic:** The formal set of rules used to evaluate truth values and draw valid conclusions, allowing computers to make exact decisions.
- **Five Types of Logic in Computer Science:**
  1. **Propositional (Boolean) Logic:** Evaluates statements that are strictly True (`1`) or False (`0`) using connectives: AND ($\land$), OR ($\lor$), NOT ($\neg$), Implication ($\to$), and Biconditional ($\leftrightarrow$). Forms the basis of C's `&&` (logical AND), `||` (logical OR), and `!` (logical NOT).
  2. **Predicate (First-Order) Logic:** Adds variables, properties like $\text{IsEven}(x)$, and quantifiers: Universal ($\forall$, "for all") and Existential ($\exists$, "there exists"). Used in loop verification and database queries.
  3. **Deductive Logic (Top-Down):** Moves from a general rule to a guaranteed specific fact (e.g., all even numbers are divisible by 2; 14 is even; therefore 14 is divisible by 2).
  4. **Inductive Logic (Bottom-Up):** Observes specific cases to prove a general rule (e.g., mathematical induction used to prove loops and recursion).
  5. **Fuzzy Logic (Multi-Valued):** Allows partial truth values between $0.0$ and $1.0$ (e.g., "warm = 0.7"), used in appliance controllers and Artificial Intelligence (AI), unlike C's strict binary logic.

**Table 2: Boolean Logic Truth Table (for Boolean propositions $P$ and $Q$)**

| $P$ | $Q$ | $\neg P$ (NOT) | $P \land Q$ (AND) | $P \lor Q$ (OR) | $P \to Q$ (Implies) |
| :---: | :---: | :---: | :---: | :---: | :---: |
| False (`0`) | False (`0`) | True (`1`) | False (`0`) | False (`0`) | True (`1`) |
| False (`0`) | True (`1`) | True (`1`) | False (`0`) | True (`1`) | True (`1`) |
| True (`1`) | False (`0`) | False (`0`) | False (`0`) | True (`1`) | False (`0`) |
| True (`1`) | True (`1`) | False (`0`) | True (`1`) | True (`1`) | True (`1`) |

- **De Morgan's Laws (Essential for Simplifying C Conditions, where $\equiv$ means "logically equivalent to"):**
  - **First Law:** $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$ — in C: `!(P && Q) == (!P || !Q)`
  - **Second Law:** $\neg(P \lor Q) \equiv (\neg P) \land (\neg Q)$ — in C: `!(P || Q) == (!P && !Q)`

#### 1.4 Algorithm Design

- **Algorithm:** A finite, step-by-step, unambiguous set of instructions that takes zero or more inputs and produces at least one output to solve a problem.
- **Donald Knuth's Five Essential Characteristics of a Valid Algorithm:**
  1. **Input:** Accepts zero or more clearly specified external values.
  2. **Output:** Produces at least one measurable result related to the input.
  3. **Definiteness (Unambiguity):** Every step has one exact meaning (never write vague instructions like "add a few numbers").
  4. **Finiteness:** Must always terminate after a finite number of steps (no infinite loops).
  5. **Effectiveness (Feasibility):** Every step is simple enough to be carried out accurately in finite time.

> 📝 **Worked Example — Algorithm to Find the Largest of Three Numbers ($A, B, C$, storing the result in `MAX`):**
> 1. **Step 1:** Start.
> 2. **Step 2:** Read three numbers `A`, `B`, and `C`.
> 3. **Step 3:** If `A >= B` and `A >= C`, set `MAX = A` and go to Step 6.
> 4. **Step 4:** Else if `B >= C`, set `MAX = B` and go to Step 6.
> 5. **Step 5:** Else set `MAX = C`.
> 6. **Step 6:** Print `MAX`.
> 7. **Step 7:** Stop.

#### 1.5 Flowchart Creation

- **Flowchart:** A visual diagram of an algorithm using standard geometric shapes connected by directional arrows to show execution order and decision branches.
- **Strict ANSI (American National Standards Institute) Drawing Rules for Exams:**
  - **Single Start:** Every flowchart must have exactly one `Start` oval and at least one `Stop` oval.
  - **Mandatory Arrowheads:** Standard flow goes top-to-bottom and left-to-right, and every connecting line must have an arrowhead.
  - **Decision Diamonds:** A diamond has exactly one incoming arrow and two (or three) clearly labeled outgoing branches (`True`/`False` or `Yes`/`No`).
  - **No Crossing Lines:** Keep lines neat; use circular On-Page Connectors (e.g., `A`) if paths would otherwise cross.

---

#### 💻 Working C Code Example: Euclidean Algorithm for Greatest Common Divisor (GCD)

```c
#include <stdio.h>

int main(void) {
    int a = 48, b = 18;
    int original_a = a, original_b = b;
    int remainder;

    printf("Calculating GCD for %d and %d:\n", a, b);
    while (b != 0) {
        remainder = a % b;
        printf("  Step: a = %2d, b = %2d, remainder = %2d\n", a, b, remainder);
        a = b;
        b = remainder;
    }
    printf("Greatest Common Divisor (GCD) of %d and %d is: %d\n",
           original_a, original_b, a);
    return 0;
}
```

**Console Output:**
```text
Calculating GCD for 48 and 18:
  Step: a = 48, b = 18, remainder = 12
  Step: a = 18, b = 12, remainder =  6
  Step: a = 12, b =  6, remainder =  0
Greatest Common Divisor (GCD) of 48 and 18 is: 6
```

- **Walkthrough & Execution Notes:** Guaranteed logarithmic convergence $O(\log(\min(a,b)))$—where $\log$ is the logarithm and $\min(a,b)$ is the smaller of $a$ and $b$—proving Knuth's Finiteness criterion because remainders strictly shrink to `0`.

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> - **Language Independence:** Identical algorithm logic works across C, C++, Python, or Java.
> - **Arrowheads Required:** Flowcharts must use directional arrows; plain lines lose exam marks.

> ⚠️ **MISTAKES TO AVOID:**
> - **Infinite Loops:** Failing to shrink or advance loop state violates Knuth's Finiteness property.
> - **Wrong Flowchart Shapes:** Never use rectangles for decisions (always diamonds) or input/output (always parallelograms).

---

<example level="easy" title="Easy: Propositional Logic & De Morgan's Law in C">
**Question:**
Write a C program to verify De Morgan's First Law $\neg(P \land Q) \equiv (\neg P) \lor (\neg Q)$ for `P = 1` (True) and `Q = 0` (False), and print both sides of the equivalence.

**Step-by-Step Solution:**
1. In C, boolean logic uses `&&` (AND), `||` (OR), and `!` (NOT), where `0` is False and any non-zero value (`1`) is True.
2. Left-hand side (LHS): `!(P && Q)` = `!(1 && 0)` = `!(0)` = `1`.
3. Right-hand side (RHS): `(!P || !Q)` = `(!1 || !0)` = `(0 || 1)` = `1`.
4. Since both evaluate to `1`, De Morgan's Law holds.

```c
#include <stdio.h>

int main(void) {
    int P = 1, Q = 0;
    int lhs = !(P && Q);
    int rhs = (!P || !Q);

    printf("LHS !(P && Q) = %d\n", lhs);
    printf("RHS (!P || !Q) = %d\n", rhs);
    printf("Law Verified: %s\n", (lhs == rhs) ? "TRUE" : "FALSE");
    return 0;
}
```

**Expected Output:**
```text
LHS !(P && Q) = 1
RHS (!P || !Q) = 1
Law Verified: TRUE
```

<div class="example-answer-box">
🎯 **Verified Result:** Both `!(P && Q)` and `(!P || !Q)` evaluate to `1`, confirming De Morgan's equivalence.
</div>
</example>

<example level="medium" title="Medium: Decision Problem — Leap Year Check Algorithm in C">
**Question:**
Classify the problem "Determine whether a given year $Y$ is a leap year" and write a C program implementing the exact decision algorithm for `Y = 1900` and `Y = 2024`.

**Step-by-Step Solution:**
1. **Classification:** This is a **Decision Problem** because the output is a strict YES/NO (True/False) answer.
2. **Algorithm Rule:** A year $Y$ is a leap year if `(Y % 4 == 0 && Y % 100 != 0) || (Y % 400 == 0)`.
3. For `Y = 1900`: `1900 % 100 == 0` and `1900 % 400 != 0`, so it is **Not a Leap Year**.
4. For `Y = 2024`: `2024 % 4 == 0` and `2024 % 100 != 0`, so it is a **Leap Year**.

```c
#include <stdio.h>

int isLeapYear(int y) {
    return (y % 4 == 0 && y % 100 != 0) || (y % 400 == 0);
}

int main(void) {
    int years[2] = {1900, 2024};
    for (int i = 0; i < 2; i++) {
        printf("%d -> %s\n", years[i], isLeapYear(years[i]) ? "Leap Year" : "Not a Leap Year");
    }
    return 0;
}
```

**Expected Output:**
```text
1900 -> Not a Leap Year
2024 -> Leap Year
```

<div class="example-answer-box">
🎯 **Verified Result:** `1900` is Not a Leap Year (divisible by 100 but not 400), while `2024` is a Leap Year.
</div>
</example>

<example level="hard" title="Hard: Knuth's Finiteness & Euclidean GCD with Step Count">
**Question:**
Write a C program that computes $\gcd(a, b)$ for `a = 1071` and `b = 462` using the Euclidean algorithm, counts the exact number of iterations (proving Knuth's **Finiteness** property), and prints each step.

**Step-by-Step Solution:**
1. Initialize `a = 1071`, `b = 462`, `steps = 0`.
2. Pass 1: `rem = 1071 % 462 = 147`, `a = 462`, `b = 147`, `steps = 1`.
3. Pass 2: `rem = 462 % 147 = 21`, `a = 147`, `b = 21`, `steps = 2`.
4. Pass 3: `rem = 147 % 21 = 0`, `a = 21`, `b = 0`, `steps = 3`.
5. Loop terminates because $b = 0$ (strictly decreasing non-negative remainders guarantee termination in $O(\log(\min(a,b)))$ steps).

```c
#include <stdio.h>

int main(void) {
    int a = 1071, b = 462, steps = 0;
    while (b != 0) {
        int rem = a % b;
        steps++;
        printf("Step %d: %d mod %d = %d\n", steps, a, b, rem);
        a = b;
        b = rem;
    }
    printf("GCD = %d (terminated in %d steps)\n", a, steps);
    return 0;
}
```

**Expected Output:**
```text
Step 1: 1071 mod 462 = 147
Step 2: 462 mod 147 = 21
Step 3: 147 mod 21 = 0
GCD = 21 (terminated in 3 steps)
```

<div class="example-answer-box">
🎯 **Verified Result:** $\gcd(1071, 462) = 21$, terminating in `3` steps.
</div>
</example>
