> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

**Comparison: Semantic Networks vs. Conceptual Graphs (CG)**

| Feature | Semantic Network | Conceptual Graph (CG) |
| :--- | :--- | :--- |
| **Graph Type** | General directed labeled graph | Strict bipartite graph (Boxes + Ovals) |
| **How Relations Are Drawn** | Labels written directly on arrows | Dedicated oval Relation Nodes (`AGNT`, `OBJ`) |
| **Link to Predicate Logic** | Informal / ad-hoc | Exact formal 1-to-1 mapping to FOL (First-Order Logic) |
| **Best Used For** | Taxonomies, ontologies, and inheritance | Natural Language Understanding (NLU) |

### 8. Structured Representation Scheme: Scripts, Frames, and Objects

#### 8.1 Frames (Marvin Minsky, 1975)

- **Definition:** A Frame is a structured, record-like knowledge template representing a stereotyped object, concept, or situation using attribute–value pairs called **Slots** and **Fillers**.
- **Key Features of Frames:**
  - **Slots & Fillers:** Each slot holds an attribute and value (e.g., `Wheels: 4`, `Fuel: Petrol`).
  - **Facets & Default Values:** Slots store default assumptions (used when data is missing), allowed ranges, and **Procedural Attachments (Demons)**—mini-programs triggered automatically (`IF-NEEDED` computes a missing value; `IF-ADDED` validates a newly entered value).
  - **Class & Instance Hierarchy:** Supports `AKO` (A-Kind-Of) and `IS-A` inheritance just like Semantic Networks.

#### 8.2 Scripts (Roger Schank & Robert Abelson, 1977)

- **Definition:** A Script is a specialized frame-like structure designed to represent a stereotypical sequence of events over time (e.g., eating at a restaurant, visiting a doctor, or boarding a flight).
- **Why Scripts Are Powerful:** They let an AI story-understanding system infer unstated facts automatically—if a story says *"Raj ate at a restaurant and left,"* the Restaurant Script lets the AI deduce he sat at a table, ordered from a menu, and paid the bill.

**The 6 Standard Components of Any Script:**

1. **Entry Conditions:** Facts that must hold before the script starts (e.g., Customer is hungry and has money).
2. **Props:** Physical objects involved (Tables, Menu, Food, Bill, Tip).
3. **Roles:** People participating (Customer, Waiter, Chef, Cashier).
4. **Track:** Specific variation of the script (e.g., Fast-Food vs. Fine-Dining).
5. **Scenes:** Ordered sequence of sub-events (`Scene 1: Entering` $\rightarrow$ `Scene 2: Ordering` $\rightarrow$ `Scene 3: Eating` $\rightarrow$ `Scene 4: Paying/Exiting`).
6. **Results:** Final facts true after the script ends (Customer is no longer hungry; Restaurant has more money).

#### 8.3 Objects (Object-Oriented Knowledge Representation)

- **Definition:** Evolves the Frame concept into Object-Oriented Programming (OOP) entities that bundle **Data (Attributes/State)** and **Behavior (Methods/Functions)** inside one modular **Object** created from a **Class** blueprint.
- **Four Pillars of Object-Based KR (Knowledge Representation):**
  1. **Encapsulation:** Hides internal data behind controlled methods to prevent accidental corruption.
  2. **Inheritance:** Subclasses automatically inherit attributes and methods from parent classes (`ElectricCar` inherits from `Vehicle`).
  3. **Polymorphism:** The same method call (`start()`) triggers class-specific behavior in different objects.
  4. **Message Passing:** Objects collaborate by sending messages that invoke one another's methods.

```mermaid
flowchart LR
    subgraph SCR["A. Restaurant Script Timeline"]
        SC0["Entry: Hungry + Money"] --> SC1["Scene 1: Enter & Sit"] --> SC2["Scene 2: Order Menu"] --> SC3["Scene 3: Eat Meal"] --> SC4["Scene 4: Pay & Exit"]
    end
    subgraph FRM["B. Frame: Student Record"]
        F1["IS-A: BTech Student | Sem: 1 (Default)"] --> F2["Name: Ananya | Branch: AIML | IF-NEEDED: calcGPA()"]
    end
    subgraph OBJ["C. Object: Car (Encapsulated)"]
        O1["Attributes: brand=EV, speed=60, battery=85%"] --> O2["Methods: start(), accelerate(), charge()"]
    end

    style SC0 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style SC4 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style F1 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style O1 fill:#fff7ed,stroke:#ea580c,color:#7c2d12
```

**Comparison of Structured KR Schemes**

| Structured KR Scheme | Primary Focus | Core Structural Units | Typical AI Application |
| :--- | :--- | :--- | :--- |
| **Frames** | Stereotyped static objects and entities | Slots, Fillers, Defaults, and Demons | Scene recognition, expert-system catalogs |
| **Scripts** | Stereotyped time-ordered events | Entry, Props, Roles, Track, Scenes, Results | Story understanding, NLP dialogue systems |
| **Objects** | Modular data + active behavior | Classes, Attributes, Methods, Messages | Simulations, multi-agent systems, modern AI apps |

### 9. Master Comparison of All Four Knowledge Representation Schemes

| KR Scheme | Key Techniques | Main Strength | Main Limitation |
| :--- | :--- | :--- | :--- |
| **1. Logical KR** | Propositional & Predicate Calculus, Unification, Resolution | Mathematically sound, exact, unambiguous proofs | Slow on huge KBs; rigid under uncertainty |
| **2. Procedural KR** | Production Systems (`IF–THEN` rules + Control) | Modular, natural way to express "know-how" steps | Hard to trace rule interactions as rules grow |
| **3. Network KR** | Semantic Networks (SN) & Conceptual Graphs (CG) | Intuitive graphs; compact property inheritance | Weak handling of quantifiers/negation in basic SN |
| **4. Structured KR** | Scripts, Frames, and Objects | Handles default assumptions and event timelines | Brittle when real-world situations break stereotypes |

### 10. Quick Exam-Revision Cheat Sheet (AIML Unit–2 Master Summary)

| Syllabus Topic | Must-Memorize Formula / Fact | High-Yield Exam Tip |
| :--- | :--- | :--- |
| **Searching Basics** | 5 parts: Initial, Actions, Transition, Goal Test, Path Cost | Always evaluate search on Completeness, Optimality, Time, Space |
| **BFS vs. DFS** | **BFS:** Queue, $O(b^d)$ Time/Space; **DFS:** Stack, $O(b \cdot m)$ Space | Draw a 7-node tree and list both visit orders explicitly |
| **Data vs. Goal Search** | Forward (Facts $\rightarrow$ Goal) vs. Backward (Goal $\rightarrow$ Facts) | Pick whichever direction has the smaller branching factor |
| **Heuristic Search** | **A\*:** $f(n) = g(n) + h(n)$; Admissible: $h(n) \le h^*(n)$ | Name the 3 Hill Climbing traps: Local Maxima, Plateau, Ridge |
| **Logic, Unify & Resolve** | $\forall x (\text{Human}(x) \rightarrow \text{Mortal}(x))$; CNF + $\neg\text{Goal} \rightarrow \square$ | Pair $\forall$ with $\rightarrow$, $\exists$ with $\land$; check MGU Occurs Check |
| **Production Systems** | Working Memory + Rule Base + Match–Resolve–Act | Commutative = BOTH Monotonic and Partially Commutative |
| **Network KR** | Semantic Net (`IS-A`/`AKO`) vs. Bipartite Conceptual Graph | Never link Box-to-Box or Oval-to-Oval in a Conceptual Graph |
| **Structured KR** | Frames (Slots/Demons), Scripts (6 parts), Objects (OOP) | Memorize 6 Script parts: Entry, Props, Roles, Track, Scenes, Results |

**Interactive Search Lab (BFS, DFS, UCS & A* Sandbox):**

```interactive_lab
{"type":"aiml_search_lab","defaultAlgo":"astar"}
```

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **A* search is guaranteed optimal and complete if the heuristic function $h(n)$ is admissible (never overestimates true cost to goal).**
> - **Breadth-First Search (BFS) uses a FIFO (First-In, First-Out) Queue and is optimal for uniform step costs; Depth-First Search (DFS) uses a LIFO (Last-In, First-Out) Stack.**

> ⚠️ **MISTAKES TO AVOID:**
>
> - **Designing an inadmissible heuristic in A* search (causes sub-optimal path selection).**
> - **Failing to maintain a visited/explored set in graph search, leading to infinite loops in cyclic state spaces.**
