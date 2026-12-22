> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum


## PART II: KNOWLEDGE REPRESENTATION (LOGICAL, PROCEDURAL,

NETWORK & STRUCTURED)

### 5. Logical Representation Scheme: Propositional & Predicate Calculus,

Unification & Resolution

### 5.1 What Is Knowledge Representation (KR)?

- **Definition:** The study of how facts, beliefs, rules, and relationships about the real world are
encoded into formal symbols inside a computer so an AI agent can reason and deduce new
conclusions automatically.
Four Properties of a Good KR Scheme: (1) Representational Adequacy (can express all needed
facts), (2) Inferential Adequacy (can derive new knowledge), (3) Inferential Efficiency (guides
search swiftly), and (4) Acquisitional Efficiency (easy to add/update knowledge).

### 5.2 Propositional Calculus (Propositional Logic — PL)

- **Core Idea:** Represents declarative statements (Propositions) as atomic symbols (P, Q, R) that
are strictly either TRUE (T) or FALSE (F).
- **Five Logical Connectives:** 
- **Negation (¬P):** NOT P (flips truth value).
- **Conjunction (P ∧  Q):** P AND Q (true only if both true).
- **Disjunction (P ∨  Q):** P OR Q (false only if both false).
- **Implication (P → Q):** IF P THEN Q (equivalent to ¬P ∨  Q; false only when P is True and Q is
False!).
- **Biconditional (P ↔ Q):** P IF AND ONLY IF Q (true when both share the same truth value).
Major Limitation of Propositional Logic: Cannot express internal objects, properties, or general
"All / Some" statements (e.g., to say "All humans are mortal", PL would need billions of separate
symbols!).

### 5.3 Predicate Calculus (First-Order Logic — FOL)

- **Core Upgrade Over PL:** Breaks statements into Objects (Constants/Variables), Predicates
(Relations/Properties), Functions, and Quantifiers — giving immense expressive power!
- **Building Blocks of FOL:** 
- **Constants:** Specific objects (Socrates, John, Apple).
- **Variables:** Placeholders for unknown objects (x, y, z).
- **Predicates:** Return True/False about objects (Human(Socrates), Loves(John, Mary)).
- **Functions:** Map an object to another object (FatherOf(John)).
Universal Quantifier (∀ x — "For ALL x"): Usually paired with →: "All humans are mortal" ⇒
∀ x (Human(x) → Mortal(x)).
Fundamentals of

Existential Quantifier (∃ x — "There EXISTS at least one x"): Usually paired with ∧: "Some
student loves AI" ⇒  ∃ x (Student(x) ∧  Loves(x, AI)).

### 5.4 Unification (Pattern Matching in Predicate Logic)

- **Definition:** The mechanical algorithm that takes two Predicate Logic expressions and finds a
Substitution (θ) of variables that makes both expressions strictly identical!
- **Most General Unifier (MGU):** The simplest substitution making the fewest unnecessary
commitments (leaves variables as general as possible).
- **Worked Unification Examples:** 
- **Example 1 (Success):** Unify Knows(John, x) and Knows(y, Bill) → MGU θ = { y/John,
x/Bill } (both become Knows(John, Bill)).
Example 2 (Failure — Predicate Mismatch): Loves(x, y) vs. Hates(John, Mary) → FAIL.
- **Example 3 (Failure — Occurs Check):** P(x) vs. P(f(x)) → FAIL (a variable x cannot unify
with a function containing itself!).

### 5.5 Resolution (Automated Theorem Proving by Refutation)

Core Rule (Resolution Inference Rule): Given two disjunction clauses containing
complementary literals (P and ¬P), cancel them out and merge the rest:
(A ∨  P) and (¬P ∨  B)  ⊢ (derives)  (A ∨  B).
If two unit clauses cancel completely (P and ¬P), they yield the Empty Clause (□ =
Contradiction / FALSE)!
5-Step Resolution Refutation Algorithm (Proof by Contradiction):

### 1. Convert all Knowledge Base facts/rules into Conjunctive Normal Form (CNF) (eliminate → via

¬A ∨  B, push ¬ inward via De Morgan, drop ∀, Skolemize ∃, distribute ∨ over ∧).

### 2. Negate the Goal you want to prove (¬Goal) and add it into the clause set!


### 3. Pick two clauses with complementary literals (using Unification in FOL) and resolve them to

produce a new clause.

### 4. Repeat Step 3 until the Empty Clause (□) is derived.


### 5. Deriving □ proves ¬Goal causes a contradiction → therefore the Original Goal is 100%

PROVED TRUE!
Resolution Refutation Steps

### 1. Convert KB (Knowledge Base) Rules to CNF


### 2. Add Negated Goal (¬Goal)


### 3. Unify & Cancel Literals


### 4. Empty Clause (□) ⇒  PROVED

- **Worked Proof:** Prove Mortal(Socrates)
- **Clause C1:** ¬Human(x) ∨  Mortal(x) ¬Goal: ¬Mortal(Socrates)
{x/Socrates}
- **Clause C3:** ¬Human(Socrates) Clause C2: Human(S)
□ Contradiction ⇒  Proved!
Fundamentals of


> 🖼️ **Figure 6: Resolution Refutation Steps and Complete Worked Predicate-Logic Proof Tree**

Feature Propositional Calculus (PL) Predicate Calculus (FOL)
Basic Unit Whole indivisible proposition (P, Q) Predicates, Objects, Functions (Human(x))
Quantifiers (∀ , ∃) Not supported Fully supported
Expressive Power Low (cannot generalize across objects) Very High (models complex relations cleanly)
Unification Needed? No (exact symbol match only) Yes (MGU binds variables during Resolution)

### 6. Procedural Representation Scheme: Production Systems & Types


### 6.1 What Is Procedural Representation & a Production System?

Procedural Knowledge Representation: Encodes knowledge as actionable "Know-How"
procedures or IF–THEN rules describing how to transform a current state into a better state
(contrasting with static "Know-What" facts).
- **Production System:** A foundational AI architecture that represents procedural knowledge as a
collection of independent Production Rules.
The 4 Essential Components of Every Production System:
1. 1. Global Database (Working Memory): Holds the current state of the problem and active
facts (updated dynamically whenever a rule fires).
2. 2. Set of Production Rules (Rule Base): Collection of condition–action pairs (IF Condition
(LHS — Left-Hand Side) THEN Action (RHS — Right-Hand Side)).
3. 3. Control Strategy (Inference Engine): Decides which matching rule to apply next when
multiple rules trigger simultaneously (Conflict Resolution — e.g., specificity, recency, priority)
and stops when the goal is achieved.
- **4. 4. Rule Applier:** Executes the winning rule’s action to modify Working Memory.
Classic Example (Water Jug Problem): State = (x, y) for 4-L (4-liter) & 3-L jugs (where x and y are the water volumes in the 4-L and 3-L jugs); Rule 1: IF (x < 4)
- **THEN (4, y) (fill 4-L jug); Rule 2:** IF (x + y ≥ 4 AND y > 0) THEN (4, y − (4 − x)) (pour
from 3-L into 4-L until full).

### 6.2 The Four Different Types of Production Systems (High-Yield Exam Topic!)


### 1. Monotonic Production System:

Applying one rule NEVER prevents any other previously applicable rule from firing later —
facts are only added, never invalidated (e.g., proving geometry theorems).

### 2. Non-Monotonic Production System:

Applying a rule CAN invalidate or disable other previously valid rules (e.g., chess moves,
robot block stacking, or revising an assumption when new evidence arrives).
Fundamentals of


### 3. Partially Commutative Production System:

If a sequence of rules transforms state X into state Y, then any valid permutation
(reordering) of those exact same rules that is allowable ALSO transforms X into the exact
same state Y!
- **Benefit:** Ideal for irreversible real-world actions (like robot assembly or chemical mixing)
because order mistakes don’t trap you in wrong final states.

### 4. Commutative Production System:

A system that is BOTH Monotonic AND Partially Commutative — rules can be applied in any
arbitrary order and will always remain valid and yield the exact same final state (e.g., pure
mathematical theorem proving).
(a) Production System Control Cycle
Rule Base
(IF → THEN)
Working Memory
(Current State)
Control Strategy (Inference Cycle)

### 1. Match → 2. Resolve → 3. Act

(b) 4 Types of Production Systems
Monotonic Non-Monotonic
Commutative
(Theorem Proving)
Partially Comm.
(Robot Navigation)
Monotonic Only
(Chem. Synthesis)
Non-Monotonic
(Chess, 8-Puzzle)
Part.
Comm.
Not
Comm.

> 🖼️ **Figure 7: Production System Architecture and 2×2 Classification of Production System Types**


### 7. Network Representation Scheme: Semantic Networks & Conceptual

Graphs

### 7.1 Semantic Networks (Associative Networks)

- **Definition:** A graphical knowledge representation where knowledge is modeled as a directed
- **labeled graph consisting of:** 
Nodes (Ovals/Boxes): Represent objects, concepts, classes, or events (e.g., Animal, Bird,
Sparrow, Tweety).
- **Directed Arcs (Labeled Arrows):** Represent semantic relationships linking nodes together.
- **Standard Relationship Arcs:** 
- **IS-A (Instance link):** Connects a specific individual to its class (Tweety —IS-A→ Sparrow).
AKO (A-Kind-Of / Subclass link): Connects a subclass to a superclass (Sparrow —AKO→
Bird —AKO→ Animal).
HAS-A / CAN / COLOR: Connects a class or object to its attributes/capabilities (Bird —HAS→
Wings; Bird —CAN→ Fly).
Fundamentals of


> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
> - **A* search is guaranteed optimal and complete if the heuristic function h(n) is admissible (never overestimates true cost to goal).**
> - **Breadth-First Search (BFS) uses a FIFO Queue and is optimal for uniform step costs; Depth-First Search (DFS) uses a LIFO Stack.**

> ⚠️ **MISTAKES TO AVOID:**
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

