> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

## PART II: KNOWLEDGE REPRESENTATION (LOGICAL, PROCEDURAL, NETWORK & STRUCTURED)

### 5. Logical Representation Scheme: Propositional & Predicate Calculus, Unification & Resolution

#### 5.1 What Is Knowledge Representation (KR)?

- **Definition:** Knowledge Representation (KR) is the study of how real-world facts, beliefs, rules, and relationships are encoded into formal symbols inside a computer so an AI agent can reason and deduce new conclusions automatically.
- **Four Properties of a Good KR Scheme:**
  1. **Representational Adequacy:** Can express all facts needed by the domain.
  2. **Inferential Adequacy:** Can derive new valid knowledge from existing facts.
  3. **Inferential Efficiency:** Guides the reasoning search quickly toward useful conclusions.
  4. **Acquisitional Efficiency:** Makes it easy to add, update, or debug knowledge without breaking existing rules.

#### 5.2 Propositional Calculus (Propositional Logic — PL)

- **Core Idea:** Represents declarative statements (**Propositions**) as atomic symbols ($P, Q, R$) that are strictly either `TRUE` ($T$) or `FALSE` ($F$).
- **Five Logical Connectives:**
  - **Negation ($\neg P$):** `NOT P` — flips the truth value ($T \leftrightarrow F$).
  - **Conjunction ($P \land Q$):** `P AND Q` — true only when both $P$ and $Q$ are true.
  - **Disjunction ($P \lor Q$):** `P OR Q` — false only when both $P$ and $Q$ are false.
  - **Implication ($P \rightarrow Q$):** `IF P THEN Q` (equivalent to $\neg P \lor Q$) — false only when $P$ is True and $Q$ is False.
  - **Biconditional ($P \leftrightarrow Q$):** `P IF AND ONLY IF Q` — true whenever $P$ and $Q$ share the same truth value.
- **Major Limitation of PL:** Cannot look inside statements to represent objects, properties, or *"All / Some"* rules (saying *"All humans are mortal"* in PL would require billions of separate symbols).

#### 5.3 Predicate Calculus (First-Order Logic — FOL)

- **Core Upgrade Over PL:** First-Order Logic (FOL) breaks statements into Objects, Predicates, Functions, and Quantifiers—giving dramatically higher expressive power.
- **Building Blocks of FOL:**
  - **Constants:** Specific named objects (`Socrates`, `John`, `Apple`).
  - **Variables:** Placeholders for unknown objects ($x, y, z$).
  - **Predicates:** Return True or False about objects (`Human(Socrates)`, `Loves(John, Mary)`).
  - **Functions:** Map one object to another object (`FatherOf(John)`).
- **Universal Quantifier ($\forall x$ — "For ALL $x$"):** Usually paired with implication ($\rightarrow$): *"All humans are mortal"* $\Rightarrow \forall x\, (\text{Human}(x) \rightarrow \text{Mortal}(x))$.
- **Existential Quantifier ($\exists x$ — "There EXISTS at least one $x$"):** Usually paired with conjunction ($\land$): *"Some student loves AI"* $\Rightarrow \exists x\, (\text{Student}(x) \land \text{Loves}(x, \text{AI}))$.

#### 5.4 Unification (Pattern Matching in Predicate Logic)

- **Definition:** Unification is the mechanical algorithm that compares two FOL expressions and finds a variable substitution $\theta$ that makes both expressions identical.
- **Most General Unifier (MGU):** The simplest valid substitution that makes the fewest unnecessary commitments (leaving variables as general as possible).
- **Worked Unification Examples:**
  - **Success:** Unify `Knows(John, x)` and `Knows(y, Bill)` $\rightarrow$ MGU $\theta = \{ y/\text{John},\; x/\text{Bill} \}$ (both become `Knows(John, Bill)`).
  - **Failure (Predicate Mismatch):** `Loves(x, y)` vs. `Hates(John, Mary)` $\rightarrow$ **FAIL** (different predicate names).
  - **Failure (Occurs Check):** `P(x)` vs. `P(f(x))` $\rightarrow$ **FAIL** (a variable $x$ cannot unify with a function containing itself).

#### 5.5 Resolution (Automated Theorem Proving by Refutation)

- **Resolution Inference Rule:** Given two disjunction clauses containing complementary literals ($P$ and $\neg P$), cancel them out and merge the remaining terms:
  $$(A \lor P) \text{ and } (\neg P \lor B) \vdash (A \lor B)$$
  where $\vdash$ means *"derives."*
- **Contradiction / Empty Clause ($\square$):** If two unit clauses cancel completely ($P$ and $\neg P$), they produce the Empty Clause $\square$ (meaning `FALSE` / contradiction).

**5-Step Resolution Refutation Algorithm (Proof by Contradiction):**

1. **Convert KB to CNF (Conjunctive Normal Form):** Eliminate $\rightarrow$ using $\neg A \lor B$, push $\neg$ inward via De Morgan's laws, drop $\forall$, Skolemize $\exists$, and distribute $\lor$ over $\land$.
2. **Negate the Goal:** Add $\neg \text{Goal}$ into the clause set.
3. **Unify & Resolve:** Pick two clauses with complementary literals (using Unification in FOL) and cancel them to create a new clause.
4. **Repeat Until $\square$:** Keep resolving clauses until the Empty Clause ($\square$) appears.
5. **Conclude Proof:** Deriving $\square$ proves $\neg \text{Goal}$ causes a contradiction—so the original Goal is $100\%$ proved true.

```mermaid
flowchart TD
    S1["1. Convert KB Rules to CNF"] --> S2["2. Add Negated Goal"]
    S2 --> S3["3. Unify & Cancel Complementary Literals"]
    S3 --> S4["4. Derive Empty Clause (Contradiction = Proved)"]

    C1["C1: not Human(x) OR Mortal(x)"] --> R1["Resolve with x = Socrates"]
    NG["Negated Goal: not Mortal(Socrates)"] --> R1
    R1 --> C3["C3: not Human(Socrates)"]
    C2["C2: Human(Socrates)"] --> R2["Resolve Complementary Literals"]
    C3 --> R2
    R2 --> BOX["Empty Clause: Goal Mortal(Socrates) Proved!"]

    style S1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style S4 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style C1 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style NG fill:#fef3c7,stroke:#d97706,color:#92400e
    style BOX fill:#dcfce7,stroke:#16a34a,color:#14532d
```

**Comparison: Propositional Calculus (PL) vs. Predicate Calculus (FOL)**

| Feature | Propositional Calculus (PL) | Predicate Calculus (FOL) |
| :--- | :--- | :--- |
| **Basic Unit** | Whole indivisible proposition ($P, Q$) | Predicates, Objects, Functions (`Human(x)`) |
| **Quantifiers ($\forall, \exists$)** | Not supported | Fully supported |
| **Expressive Power** | Low (cannot generalize across objects) | Very High (models complex relations cleanly) |
| **Unification Needed?** | No (exact symbol match only) | Yes (MGU binds variables during Resolution) |

### 6. Procedural Representation Scheme: Production Systems & Types

#### 6.1 What Is Procedural Representation & a Production System?

- **Procedural Knowledge Representation:** Encodes knowledge as actionable *"Know-How"* steps or `IF–THEN` rules showing how to move from one state to a better state (unlike static *"Know-What"* facts).
- **Production System:** A foundational AI architecture that stores procedural knowledge as a modular set of independent **Production Rules**.

**Four Essential Components of Every Production System:**

1. **Global Database (Working Memory):** Holds the current problem state and active facts, updated dynamically whenever a rule fires.
2. **Set of Production Rules (Rule Base):** Stores condition–action pairs written as `IF Condition (LHS — Left-Hand Side) THEN Action (RHS — Right-Hand Side)`.
3. **Control Strategy (Inference Engine):** Chooses which matching rule fires next when multiple rules trigger at once (**Conflict Resolution** by specificity, recency, or priority) and stops at the goal.
4. **Rule Applier:** Executes the selected rule's action to update Working Memory.

- **Classic Water Jug Example:** State $= (x, y)$ where $x$ is liters in the 4-L (4-liter) jug and $y$ is liters in the 3-L jug:
  - **Rule 1:** `IF (x < 4) THEN (4, y)` (fill the 4-L jug).
  - **Rule 2:** `IF (x + y >= 4 AND y > 0) THEN (4, y - (4 - x))` (pour from 3-L into 4-L until full).

#### 6.2 The Four Types of Production Systems

1. **Monotonic Production System:** Firing a rule never prevents any previously applicable rule from firing later—facts are only added, never invalidated (e.g., proving geometry theorems).
2. **Non-Monotonic Production System:** Firing a rule can invalidate or disable previously valid rules (e.g., chess moves, robot block stacking, revising assumptions).
3. **Partially Commutative Production System:** If a sequence of rules transforms state $X$ into state $Y$, then any allowable permutation (reordering) of those exact same rules also transforms $X$ into $Y$—ideal for robot assembly or chemical mixing.
4. **Commutative Production System:** Both **Monotonic** and **Partially Commutative**—rules can fire in any arbitrary order, stay valid, and reach the exact same final state (e.g., mathematical theorem proving).

```mermaid
flowchart LR
    WM["Working Memory (Current State)"] -->|1. Match| CS["Control Strategy (Inference Engine)"]
    RB["Rule Base (IF to THEN)"] -->|1. Match| CS
    CS -->|2. Resolve Conflict| RA["3. Act (Rule Applier)"]
    RA -->|Update State| WM

    style WM fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style RB fill:#fef3c7,stroke:#d97706,color:#92400e
    style CS fill:#faf5ff,stroke:#9333ea,color:#581c87
    style RA fill:#dcfce7,stroke:#16a34a,color:#14532d
```

**Table: 2×2 Classification of the Four Production System Types**

| Commutativity | Monotonic (Rules Stay Valid) | Non-Monotonic (Rules Can Invalidate) |
| :--- | :--- | :--- |
| **Partially Commutative** | **Commutative:** Theorem Proving | **Non-Monotonic + Partially Commutative:** Robot Navigation |
| **Not Partially Commutative** | **Monotonic Only:** Chemical Synthesis | **Non-Monotonic Only:** Chess, 8-Puzzle |

### 7. Network Representation Scheme: Semantic Networks & Conceptual Graphs

#### 7.1 Semantic Networks (Associative Networks)

- **Definition:** A graphical knowledge representation modeling facts as a directed labeled graph made of **Nodes** and **Directed Arcs**.
- **Nodes (Ovals/Boxes):** Represent objects, concepts, classes, or events (e.g., `Animal`, `Bird`, `Sparrow`, `Tweety`).
- **Directed Arcs (Labeled Arrows):** Represent semantic relationships linking nodes together:
  - **IS-A (Instance Link):** Connects a specific individual to its class (`Tweety --IS-A--> Sparrow`).
  - **AKO (A-Kind-Of / Subclass Link):** Connects a subclass to a superclass (`Sparrow --AKO--> Bird --AKO--> Animal`).
  - **HAS-A / CAN / COLOR:** Connects a class or object to its attributes or abilities (`Bird --HAS-A--> Wings`; `Bird --CAN--> Fly`).

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **A* search is guaranteed optimal and complete if the heuristic function $h(n)$ is admissible (never overestimates true cost to goal).**
> - **Breadth-First Search (BFS) uses a FIFO (First-In, First-Out) Queue and is optimal for uniform step costs; Depth-First Search (DFS) uses a LIFO (Last-In, First-Out) Stack.**

> âš ï¸ **MISTAKES TO AVOID:**
>
> - **Designing an inadmissible heuristic in A* search (causes sub-optimal path selection).**
> - **Failing to maintain a visited/explored set in graph search, leading to infinite loops in cyclic state spaces.**

---

### Graded Worked Examples

<example level="easy" title="Easy: Translating English Statements into First-Order Logic (FOL)">
**Question:**
Convert the following three English sentences into **First-Order Predicate Logic (FOL)** using the predicates `Student(x)`, `Course(y)`, `Enrolled(x, y)`, and `Passes(x, y)`:
1. *"Every student is enrolled in at least one course."*
2. *"Some student passes AI."*
3. *"Riya is a student who does not pass AI."*

**Step-by-Step Solution:**
1. *"Every student is enrolled in at least one course"*:
   $$\forall x \, (\text{Student}(x) \rightarrow \exists y \, (\text{Course}(y) \land \text{Enrolled}(x, y)))$$
2. *"Some student passes AI"*:
   $$\exists x \, (\text{Student}(x) \land \text{Passes}(x, \text{AI}))$$
3. *"Riya is a student who does not pass AI"*:
   $$\text{Student}(\text{Riya}) \land \neg \text{Passes}(\text{Riya}, \text{AI})$$

<div class="example-answer-box">
🎯 **Verified Result:** (1) $\forall x (\text{Student}(x) \rightarrow \exists y (\text{Course}(y) \land \text{Enrolled}(x, y)))$; (2) $\exists x (\text{Student}(x) \land \text{Passes}(x, \text{AI}))$; (3) $\text{Student}(\text{Riya}) \land \neg \text{Passes}(\text{Riya}, \text{AI})$.
</div>
</example>

<example level="medium" title="Medium: Computing Most General Unifiers (MGU) in Predicate Logic">
**Question:**
Find the **Most General Unifier (MGU)** $\theta$ for each pair of FOL atomic expressions, or state why unification **FAILS**:
1. $P(x, f(y))$ and $P(\text{John}, f(\text{Mary}))$
2. $Q(x, g(x))$ and $Q(y, y)$
3. $R(x, a, y)$ and $R(b, z, h(z))$

**Step-by-Step Solution:**
1. **Pair 1:** $P(x, f(y))$ vs. $P(\text{John}, f(\text{Mary}))$
   - Match arg 1: $x / \text{John}$.
   - Match arg 2: $f(y)$ vs. $f(\text{Mary}) \Rightarrow y / \text{Mary}$.
   - **MGU:** $\theta = \{x/\text{John},\; y/\text{Mary}\}$.
2. **Pair 2:** $Q(x, g(x))$ vs. $Q(y, y)$
   - Match arg 1: $x / y$ (substitute $x \to y$ everywhere).
   - Now arg 2 becomes $g(y)$ vs. $y$.
   - Since $y$ appears inside $g(y)$, the **Occurs Check fails** ($y$ cannot unify with a function containing itself).
   - **Result:** **FAIL (Occurs Check)**.
3. **Pair 3:** $R(x, a, y)$ vs. $R(b, z, h(z))$
   - Arg 1: $x / b$.
   - Arg 2: $z / a$.
   - Arg 3: $y / h(z) \Rightarrow y / h(a)$ after substituting $z/a$.
   - **MGU:** $\theta = \{x/b,\; z/a,\; y/h(a)\}$.

<div class="example-answer-box">
🎯 **Verified Result:** (1) $\theta = \{x/\text{John}, y/\text{Mary}\}$; (2) FAIL (Occurs Check); (3) $\theta = \{x/b, z/a, y/h(a)\}$.
</div>
</example>

<example level="hard" title="Hard: Complete Resolution Refutation Proof in First-Order Logic">
**Question:**
Given the following Knowledge Base:
1. All students who study hard pass the exam: $\forall x \, (\text{Student}(x) \land \text{StudiesHard}(x) \rightarrow \text{Passes}(x))$
2. Anyone who passes the exam is happy: $\forall y \, (\text{Passes}(y) \rightarrow \text{Happy}(y))$
3. Aman is a student: $\text{Student}(\text{Aman})$
4. Aman studies hard: $\text{StudiesHard}(\text{Aman})$

Prove **Happy(Aman)** using **Resolution Refutation** (convert to CNF, negate the goal, unify, and derive $\square$).

**Step-by-Step Solution:**
1. **Convert KB to Conjunctive Normal Form (CNF):**
   - Clause C1 (from 1, using $A \land B \rightarrow C \equiv \neg A \lor \neg B \lor C$, where $\equiv$ denotes logical equivalence):
     $$\neg \text{Student}(x) \lor \neg \text{StudiesHard}(x) \lor \text{Passes}(x)$$
   - Clause C2 (from 2):
     $$\neg \text{Passes}(y) \lor \text{Happy}(y)$$
   - Clause C3: $\text{Student}(\text{Aman})$
   - Clause C4: $\text{StudiesHard}(\text{Aman})$
2. **Negate the Goal and Add to Clause Set:**
   - Clause C5 ($\neg \text{Goal}$): $\neg \text{Happy}(\text{Aman})$
3. **Resolution Steps:**
   - Resolve **C2** and **C5** with $\theta_1 = \{y/\text{Aman}\}$:
     $\text{Happy}(y)$ and $\neg \text{Happy}(\text{Aman})$ cancel $\Rightarrow$ **C6:** $\neg \text{Passes}(\text{Aman})$.
   - Resolve **C1** and **C6** with $\theta_2 = \{x/\text{Aman}\}$:
     $\text{Passes}(x)$ and $\neg \text{Passes}(\text{Aman})$ cancel $\Rightarrow$ **C7:** $\neg \text{Student}(\text{Aman}) \lor \neg \text{StudiesHard}(\text{Aman})$.
   - Resolve **C7** and **C3**:
     $\neg \text{Student}(\text{Aman})$ and $\text{Student}(\text{Aman})$ cancel $\Rightarrow$ **C8:** $\neg \text{StudiesHard}(\text{Aman})$.
   - Resolve **C8** and **C4**:
     $\neg \text{StudiesHard}(\text{Aman})$ and $\text{StudiesHard}(\text{Aman})$ cancel $\Rightarrow$ **$\square$ (Empty Clause / Contradiction)**.
4. Since $\neg \text{Happy}(\text{Aman})$ leads to a contradiction, **Happy(Aman)** is proved true.

<div class="example-answer-box">
🎯 **Verified Result:** Empty clause $\square$ derived in 4 resolution steps; **Happy(Aman)** is proved by refutation.
</div>
</example>
