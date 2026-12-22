> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum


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

Key Superpower — Property Inheritance (With Exceptions!):
A child node automatically inherits all properties of its parent classes (e.g., Tweety inherits
Has Wings from Bird and Breathes from Animal without duplicating data!).
- **Exception Overriding:** If Penguin —AKO→ Bird has a local link Penguin —CANNOT→ Fly, the
more specific local property overrides the inherited default!
- **Advantages & Limitations:** Intuitive visual clarity, saves memory via inheritance; Limitations:
Hard to express complex logical quantifiers (∀ , ∃) or negation cleanly, and multiple inheritance can
cause ambiguity.

### 7.2 Conceptual Graphs (CG — John Sowa, 1984)

- **Definition:** A formally grounded bipartite directed graph (extending Semantic Networks so every
graph maps cleanly to First-Order Predicate Logic!).
Strict Bipartite Structure (Two Distinct Node Types — Must Draw Correctly in Exams!):

### 1. Concept Nodes (Drawn as RECTANGLES [...]): Represent entities, attributes, states, or

- **actions in [Type:** Referent] format (e.g., [DOG: Bruno], [EAT], [BONE]).

### 2. Conceptual Relation Nodes (Drawn as OVALS/CIRCLES (...)): Represent exact

semantic roles linking concepts (e.g., (AGNT) = Agent who performs action, (OBJ) = Object
acted upon, (LOC) = Location, (INST) = Instrument).
- **Golden Bipartite Rule:** An arrow can ONLY connect a Concept Box to a Relation Oval (or Oval to
Box) — NEVER connect Box-to-Box or Oval-to-Oval directly!
- **Example Sentence:** "Bruno the dog eats a bone" →
- **Linear Notation:** [DOG: Bruno] ← (AGNT) ← [EAT] → (OBJ) → [BONE].
- **Equivalent FOL:** ∃ x ∃ y (Dog(Bruno) ∧  Eat(x) ∧  Bone(y) ∧  Agent(x, Bruno) ∧  Object(x, y)).
(a) Semantic Network (Inheritance)
Animal Breathes
CAN
Bird
AKO
Wings
HAS-A
Tweety
IS-A
Yellow
COLOR
(b) Conceptual Graph (Bipartite)
"Bruno the dog eats a bone"
EAT
AGNT OBJ
- **DOG:** Bruno BONE

> 🖼️ **Figure 8: Network Knowledge Representation — Semantic Network vs. Bipartite Conceptual Graph**

Fundamentals of

Feature Semantic Network Conceptual Graph (CG)
Graph Type General directed labeled graph Strict Bipartite graph (Boxes + Ovals)
How Relations Are
Drawn
Labels written directly on arrows Dedicated oval Relation Nodes (AGNT,
OBJ)
Link to Predicate Logic Informal / ad-hoc Exact formal 1-to-1 mapping to FOL
Best Used For Taxonomies, ontologies &
inheritance
Natural Language Understanding (NLU)

### 8. Structured Representation Scheme: Scripts, Frames, and Objects


### 8.1 Frames (Marvin Minsky, 1975)

- **Definition:** A Frame is a structured record-like knowledge template representing a stereotyped
object, concept, or situation using a collection of attribute–value pairs called Slots and Fillers.
- **Key Features of Frames:** 
- **Slots & Fillers:** Each slot stores an attribute (e.g., Wheels: 4, Fuel: Petrol).
- **Facets & Default Values:** Slots can store default assumptions (used when data is missing!),
allowed value ranges, and Procedural Attachments (Demons) — mini-programs triggered
automatically (IF-NEEDED to compute a missing value, IF-ADDED to validate a newly stored
value).
- **Class & Instance Hierarchy:** Supports AKO / IS-A inheritance just like Semantic Networks.

### 8.2 Scripts (Roger Schank & Robert Abelson, 1977)

- **Definition:** A Script is a specialized frame-like structure designed specifically to represent a
stereotypical sequence of events in time (e.g., Eating at a Restaurant, Visiting a Doctor, or
Boarding a Flight).
- **Why Scripts Are Powerful:** They allow an AI story-understanding system to infer unstated
missing facts automatically (if a story says "Raj ate at a restaurant and left", the Restaurant Script
lets the AI deduce he sat at a table, ordered from a menu, and paid the bill!).
The 6 Standard Components of Any Script (Must Memorize for Exams!):
- **1. 1. Entry Conditions:** Facts that must be true before the script starts (e.g., Customer is hungry
& has money).
- **2. 2. Props:** Physical objects involved (Tables, Menu, Food, Bill, Tip).
- **3. 3. Roles:** People participating (Customer, Waiter, Chef, Cashier).
- **4. 4. Track:** Specific variation of the script (e.g., Fast-Food vs. Fine-Dining restaurant).
- **5. 5. Scenes:** Ordered sequence of sub-events (Scene 1: Entering → Scene 2: Ordering →
- **Scene 3:** Eating → Scene 4: Exiting/Paying).
- **6. 6. Results:** Final facts true after the script ends (Customer is no longer hungry; Restaurant has
more money).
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

<example level="easy" title="Easy: Property Inheritance & Exception Overriding in Semantic Networks">
**Question:**
Consider a Semantic Network with these links:
- `Animal --CAN--> Breathe`
- `Bird --AKO--> Animal`, `Bird --HAS--> Wings`, `Bird --CAN--> Fly`
- `Ostrich --AKO--> Bird`, `Ostrich --CANNOT--> Fly`
- `Ozzy --IS-A--> Ostrich`

Using **property inheritance with exception overriding**, determine whether **Ozzy** can: (a) Breathe, (b) Has Wings, and (c) Fly.

**Step-by-Step Solution:**
1. **Can Ozzy Breathe?**
   - Traverse `Ozzy -> Ostrich -> Bird -> Animal`. `Animal --CAN--> Breathe` has no overriding exception along the chain $\rightarrow$ **Yes**.
2. **Does Ozzy have Wings?**
   - Traverse `Ozzy -> Ostrich -> Bird`. `Bird --HAS--> Wings` has no exception $\rightarrow$ **Yes**.
3. **Can Ozzy Fly?**
   - At `Ostrich`, there is a specific local link `Ostrich --CANNOT--> Fly`, which **overrides** the inherited default `Bird --CAN--> Fly` $\rightarrow$ **No (Cannot Fly)**.

<div class="example-answer-box">
🎯 **Verified Result:** Ozzy **can Breathe** and **has Wings** (inherited), but **cannot Fly** (local exception at `Ostrich` overrides `Bird`).
</div>
</example>

<example level="medium" title="Medium: Drawing a Bipartite Conceptual Graph & Converting to FOL">
**Question:**
Represent the sentence *"A student reads a book in the library"* as:
1. A **Bipartite Conceptual Graph (CG)** in linear notation (strictly alternating `[Concept]` boxes and `(Relation)` ovals).
2. Its equivalent **First-Order Predicate Logic (FOL)** formula.

**Step-by-Step Solution:**
1. **Identify Concepts `[...]` and Relations `(...)`:**
   - Concepts: `[STUDENT]`, `[READ]`, `[BOOK]`, `[LIBRARY]`.
   - Relations: `(AGNT)` (Agent), `(OBJ)` (Object), `(LOC)` (Location).
2. **Linear Conceptual Graph (Bipartite Rule: only Box $\leftrightarrow$ Oval):**
   `[STUDENT] <- (AGNT) <- [READ] -> (OBJ) -> [BOOK]`
   `[READ] -> (LOC) -> [LIBRARY]`
   (Compact linear form: `[READ] - (AGNT) -> [STUDENT], (OBJ) -> [BOOK], (LOC) -> [LIBRARY]`).
3. **Equivalent First-Order Logic (FOL):**
   $$\exists x \, \exists y \, \exists z \, \exists w \, \big(\text{Student}(x) \land \text{Read}(y) \land \text{Book}(z) \land \text{Library}(w) \land \text{Agent}(y, x) \land \text{Object}(y, z) \land \text{Location}(y, w)\big)$$

<div class="example-answer-box">
🎯 **Verified Result:** Bipartite CG connects `[READ]` to `[STUDENT]`, `[BOOK]`, `[LIBRARY]` strictly via `(AGNT)`, `(OBJ)`, `(LOC)` ovals; mapped 1-to-1 to existentially quantified FOL.
</div>
</example>

<example level="hard" title="Hard: Designing a Complete Schank & Abelson Script + Frame with Demons">
**Question:**
**(a)** Design a **Script** for *"Boarding a Flight at an Airport"* specifying all **6 standard components** (Entry Conditions, Props, Roles, Track, Scenes, Results).
**(b)** Design a **Frame** for `FlightTicket` with a **Default Value** and an **IF-NEEDED Demon** that computes `TotalFare` from `BaseFare` and `TaxRate`.

**Step-by-Step Solution:**
1. **Part (a) — `BOARD_FLIGHT` Script:**
   - **Entry Conditions:** Passenger has a valid ticket and government ID; flight is scheduled.
   - **Props:** Ticket/Boarding Pass, Passport/ID, Luggage, Security Scanner, Boarding Gate, Seat.
   - **Roles:** Passenger, Check-in Agent, Security Officer, Gate Agent, Flight Attendant.
   - **Track:** Domestic Economy Class.
   - **Scenes:**
     - *Scene 1 (Check-in):* Passenger presents ID $\rightarrow$ drops luggage $\rightarrow$ receives Boarding Pass.
     - *Scene 2 (Security):* Passenger places bags on X-ray belt $\rightarrow$ passes metal detector.
     - *Scene 3 (Boarding):* Gate Agent scans Boarding Pass $\rightarrow$ Passenger walks down jet bridge $\rightarrow$ sits in assigned seat.
   - **Results:** Passenger is seated inside the aircraft; luggage is loaded in cargo hold.
2. **Part (b) — `FlightTicket` Frame:**
   - `Class`: `AKO: TravelDocument`
   - `CabinClass`: `Default: Economy`
   - `BaseFare`: `Type: Numeric (INR — Indian Rupees)`
   - `TaxRate`: `Default: 0.05` ($5\%$)
   - `TotalFare`: `IF-NEEDED Demon: return BaseFare * (1 + TaxRate)` (e.g., if `BaseFare = 4000`, demon computes $4000 \times 1.05 = 4200$).

<div class="example-answer-box">
🎯 **Verified Result:** Complete 6-component `BOARD_FLIGHT` Script constructed, plus `FlightTicket` Frame with `Default: Economy` and `IF-NEEDED` fare-calculation demon.
</div>
</example>

