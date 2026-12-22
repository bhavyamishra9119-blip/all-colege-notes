### 1. Graph Representations: Matrix vs List
For a graph with V vertices and E edges — where (u, v) is an edge between vertices u and v, degree(u) is the number of edges incident to vertex u, O(...) is Big-O (asymptotic upper bound), Θ(...) is Big-Theta (asymptotically tight bound), and ≪ means "much less than":

| Feature | Adjacency Matrix | Adjacency List |
| :--- | :--- | :--- |
| **Data Structure** | 2D Array int adj[V][V] | Array of Linked Lists Node* adj[V] |
| **Space Complexity** | Θ(V²) (Fixed memory) | Θ(V + E) (Optimal for sparse graphs) |
| **Edge Lookup (u, v)** | O(1) direct array index | O(degree(u)) linked traversal |
| **Find All Neighbors** | O(V) scans whole row | O(degree(u)) traverses neighbor list |
| **Best Suited For** | **Dense Graphs** (E ≈ V²) | **Sparse Graphs** (E ≪ V²) |

### 2. Breadth-First Search (BFS)
- **Mechanism:** Level-order exploration using a **FIFO (First-In, First-Out) Queue** and a visited boolean array.
- **Applications:** Shortest path in unweighted graphs, minimum spanning trees, connected components.
- **Time Complexity:** O(V + E) with adjacency list; Space: O(V) queue.

### 3. Depth-First Search (DFS)
- **Mechanism:** Deep path exploration using a **LIFO (Last-In, First-Out) Stack** (or runtime recursion) and backtracking when dead ends are reached.
- **Applications:** Cycle detection in directed/undirected graphs, Topological Sort on a Directed Acyclic Graph (DAG), finding strongly connected components (Kosaraju/Tarjan).
- **Time Complexity:** O(V + E) with adjacency list; Space: O(V) call stack.

---

<example level="easy" title="Easy: Adjacency Matrix vs. Adjacency List Space">
**Question:**
A sparse undirected graph has $V = 1000$ vertices and $E = 2500$ edges. Compare the number of stored entries required by an Adjacency Matrix versus an Adjacency List, and state which representation is optimal.

**Step-by-Step Solution:**
1. **Adjacency Matrix:** Requires $V \times V = 1000 \times 1000 = 1,000,000$ cells ($\Theta(V^2)$).
2. **Adjacency List:** Requires $V = 1000$ head pointers plus $2E = 5000$ edge nodes (for undirected edges), totaling $6,000$ entries ($\Theta(V + E)$).
3. Since $E \ll V^2$, the **Adjacency List** is vastly more memory-efficient.

<div class="example-answer-box">
🎯 **Verified Result:** Matrix: `1,000,000` cells vs. List: `6,000` entries; **Adjacency List** is optimal.
</div>
</example>

<example level="medium" title="Medium: Tracing Breadth-First Search (BFS)">
**Question:**
Consider an undirected graph with vertices `{0, 1, 2, 3, 4}` and edges `(0,1), (0,2), (1,3), (1,4), (2,4)`. Assuming adjacency lists are ordered in ascending vertex order, trace **BFS** starting from vertex `0`.

**Step-by-Step Solution:**

<step-diagrams title="Breadth-First Search (BFS) Level-Order Trace" badge="4 STEPS">
  <step label="1. Start at 0" summary="Mark 0 visited, enqueue 0 → Queue: [0], Output: 0">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="100" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="165" y1="36" x2="235" y2="100" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="95" y1="100" x2="55" y2="166" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="95" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="235" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="165" cy="36" r="19" fill="#fff7ed" stroke="#ea580c" stroke-width="2.6"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#c2410c">0</text>
      <circle cx="95" cy="100" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="95" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">1</text>
      <circle cx="235" cy="100" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="235" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">2</text>
      <circle cx="55" cy="166" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="55" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">3</text>
      <circle cx="175" cy="166" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="175" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">4</text>
      <rect x="296" y="20" width="266" height="160" rx="9" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <text x="429" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#9a3412">INIT: SOURCE = 0 (LEVEL 0)</text>
      <text x="314" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">• Mark visited[0] = true</text>
      <text x="314" y="98" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#c2410c">• Queue: [ 0 ]</text>
      <rect x="314" y="122" width="230" height="38" rx="6" fill="#ffffff" stroke="#fdba74"/>
      <text x="429" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">BFS Order: 0</text>
    </svg>
  </step>
  <step label="2. Dequeue 0" summary="Visit neighbors 1, 2 of 0 → Queue: [1, 2], Output: 0, 1, 2">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="100" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="165" y1="36" x2="235" y2="100" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="95" y1="100" x2="55" y2="166" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="95" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-width="2"/>
      <line x1="235" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="165" cy="36" r="19" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#14532d">0</text>
      <circle cx="95" cy="100" r="18" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="95" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">1</text>
      <circle cx="235" cy="100" r="18" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="235" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">2</text>
      <circle cx="55" cy="166" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="55" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">3</text>
      <circle cx="175" cy="166" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="175" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">4</text>
      <rect x="296" y="20" width="266" height="160" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="429" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">DEQUEUE 0 → EXPAND LEVEL 1</text>
      <text x="314" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">• Neighbors of 0: 1, 2 (unvisited)</text>
      <text x="314" y="98" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">• Enqueue 1, 2 → Queue: [ 1, 2 ]</text>
      <rect x="314" y="122" width="230" height="38" rx="6" fill="#ffffff" stroke="#93c5fd"/>
      <text x="429" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">BFS Order: 0, 1, 2</text>
    </svg>
  </step>
  <step label="3. Dequeue 1" summary="From 1, discover unvisited 3, 4 (0 already visited) → Queue: [2, 3, 4], Output: 0, 1, 2, 3, 4">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="100" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="165" y1="36" x2="235" y2="100" stroke="#16a34a" stroke-width="2.2"/>
      <line x1="95" y1="100" x2="55" y2="166" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="95" y1="100" x2="175" y2="166" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="235" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-width="2"/>
      <circle cx="165" cy="36" r="19" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#14532d">0</text>
      <circle cx="95" cy="100" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="95" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">1</text>
      <circle cx="235" cy="100" r="18" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="235" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">2</text>
      <circle cx="55" cy="166" r="18" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="55" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">3</text>
      <circle cx="175" cy="166" r="18" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="175" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">4</text>
      <rect x="296" y="20" width="266" height="160" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="429" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">DEQUEUE 1 → EXPAND LEVEL 2</text>
      <text x="314" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">• 0 visited; 3, 4 are unvisited</text>
      <text x="314" y="98" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">• Queue: [ 2, 3, 4 ]</text>
      <rect x="314" y="122" width="230" height="38" rx="6" fill="#ffffff" stroke="#93c5fd"/>
      <text x="429" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">BFS Order: 0, 1, 2, 3, 4</text>
    </svg>
  </step>
  <step label="4. Finish Queue" summary="2, 3, 4 have no unvisited neighbors → Queue empty. Final BFS: 0, 1, 2, 3, 4">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="100" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="165" y1="36" x2="235" y2="100" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="95" y1="100" x2="55" y2="166" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="95" y1="100" x2="175" y2="166" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="235" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.8"/>
      <circle cx="165" cy="36" r="19" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#14532d">0</text>
      <text x="206" y="40" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">L0</text>
      <circle cx="95" cy="100" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="95" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">1</text>
      <circle cx="235" cy="100" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="235" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">2</text>
      <text x="262" y="104" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">L1</text>
      <circle cx="55" cy="166" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="55" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">3</text>
      <circle cx="175" cy="166" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="175" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">4</text>
      <text x="202" y="170" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">L2</text>
      <rect x="296" y="20" width="266" height="160" rx="9" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="429" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">BFS COMPLETE</text>
      <text x="314" y="74" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">• Dequeue 2, 3, 4: all visited</text>
      <text x="314" y="96" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#15803d">• Queue: [ ] (Empty)</text>
      <rect x="314" y="120" width="230" height="42" rx="6" fill="#ffffff" stroke="#86efac"/>
      <text x="429" y="145" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">Final BFS: 0, 1, 2, 3, 4</text>
    </svg>
  </step>
</step-diagrams>

1. Initialize `visited[0] = true`, `queue = [0]`, output: `0`.
2. Dequeue `0`: neighbors `1, 2` are unvisited $\to$ mark visited, enqueue `1, 2` (`queue = [1, 2]`).
3. Dequeue `1`: neighbor `0` visited; `3, 4` unvisited $\to$ mark visited, enqueue `3, 4` (`queue = [2, 3, 4]`).
4. Dequeue `2`: neighbors `0, 4` already visited.
5. Dequeue `3`, then `4`: all neighbors already visited.

<div class="example-answer-box">
🎯 **Verified Result:** BFS traversal order: `0, 1, 2, 3, 4`
</div>
</example>

<example level="hard" title="Hard: Tracing DFS and Unweighted Shortest-Path Guarantee">
**Question:**
Using the same undirected graph (`{0, 1, 2, 3, 4}`, edges `(0,1), (0,2), (1,3), (1,4), (2,4)`, ascending neighbor order):
(a) Trace **DFS** starting from vertex `0`.
(b) Explain why **BFS** guarantees the shortest path in unweighted graphs whereas **DFS** does not.

**Step-by-Step Solution:**

<step-diagrams title="Depth-First Search (DFS) Call Stack Trace" badge="4 STEPS">
  <step label="1. Dive 0→1→3" summary="Visit 0, plunge to first neighbor 1, then 3. Stack: [0, 1, 3], Order: 0, 1, 3">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="100" stroke="#2563eb" stroke-width="2.6"/>
      <line x1="165" y1="36" x2="235" y2="100" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="95" y1="100" x2="55" y2="166" stroke="#ea580c" stroke-width="2.6"/>
      <line x1="95" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="235" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-width="1.8"/>
      <circle cx="165" cy="36" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">0</text>
      <circle cx="95" cy="100" r="18" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="95" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">1</text>
      <circle cx="235" cy="100" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="235" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">2</text>
      <circle cx="55" cy="166" r="18" fill="#fff7ed" stroke="#ea580c" stroke-width="2.6"/>
      <text x="55" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">3</text>
      <circle cx="175" cy="166" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="175" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">4</text>
      <rect x="296" y="20" width="266" height="160" rx="9" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <text x="429" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#9a3412">DEEP DIVE: 0 → 1 → 3</text>
      <text x="314" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">• Recurse on smallest neighbor</text>
      <text x="314" y="98" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#c2410c">• Call Stack: [ 0, 1, 3 ]</text>
      <rect x="314" y="122" width="230" height="38" rx="6" fill="#ffffff" stroke="#fdba74"/>
      <text x="429" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">DFS Order: 0, 1, 3</text>
    </svg>
  </step>
  <step label="2. Backtrack → 4" summary="3 has no unvisited neighbors → backtrack to 1, recurse to 4. Stack: [0, 1, 4], Order: 0, 1, 3, 4">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="100" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="165" y1="36" x2="235" y2="100" stroke="#cbd5e1" stroke-width="1.8"/>
      <line x1="95" y1="100" x2="55" y2="166" stroke="#16a34a" stroke-width="2"/>
      <line x1="95" y1="100" x2="175" y2="166" stroke="#ea580c" stroke-width="2.6"/>
      <line x1="235" y1="100" x2="175" y2="166" stroke="#cbd5e1" stroke-width="1.8"/>
      <circle cx="165" cy="36" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">0</text>
      <circle cx="95" cy="100" r="18" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="95" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">1</text>
      <circle cx="235" cy="100" r="18" fill="#ffffff" stroke="#94a3b8" stroke-width="1.8"/>
      <text x="235" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="700" fill="#475569">2</text>
      <circle cx="55" cy="166" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <text x="55" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">3</text>
      <circle cx="175" cy="166" r="18" fill="#fff7ed" stroke="#ea580c" stroke-width="2.6"/>
      <text x="175" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">4</text>
      <rect x="296" y="20" width="266" height="160" rx="9" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
      <text x="429" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#581c87">BACKTRACK TO 1 → VISIT 4</text>
      <text x="314" y="74" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a">• 3 pops; from 1 recurse to 4</text>
      <text x="314" y="98" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#6b21a8">• Call Stack: [ 0, 1, 4 ]</text>
      <rect x="314" y="122" width="230" height="38" rx="6" fill="#ffffff" stroke="#d8b4fe"/>
      <text x="429" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#581c87">DFS Order: 0, 1, 3, 4</text>
    </svg>
  </step>
  <step label="3. Dive 4 → 2" summary="From 4, unvisited neighbor 2 is discovered (edge 4–2). Stack: [0, 1, 4, 2], Order: 0, 1, 3, 4, 2">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="100" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="165" y1="36" x2="235" y2="100" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.8"/>
      <line x1="95" y1="100" x2="55" y2="166" stroke="#16a34a" stroke-width="2"/>
      <line x1="95" y1="100" x2="175" y2="166" stroke="#2563eb" stroke-width="2.4"/>
      <line x1="235" y1="100" x2="175" y2="166" stroke="#ea580c" stroke-width="2.6"/>
      <circle cx="165" cy="36" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">0</text>
      <circle cx="95" cy="100" r="18" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="95" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">1</text>
      <circle cx="235" cy="100" r="18" fill="#fff7ed" stroke="#ea580c" stroke-width="2.6"/>
      <text x="235" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">2</text>
      <circle cx="55" cy="166" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <text x="55" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">3</text>
      <circle cx="175" cy="166" r="18" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="175" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">4</text>
      <rect x="296" y="20" width="266" height="160" rx="9" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="429" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">DEEP REACH: 4 → 2</text>
      <text x="314" y="74" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">• 4 reaches 2 via 3-edge path</text>
      <text x="314" y="98" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">• Call Stack: [ 0, 1, 4, 2 ]</text>
      <rect x="314" y="122" width="230" height="38" rx="6" fill="#ffffff" stroke="#93c5fd"/>
      <text x="429" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">DFS Order: 0, 1, 3, 4, 2</text>
    </svg>
  </step>
  <step label="4. Unwind &amp; Compare" summary="2's neighbors (0, 4) are visited → stack unwinds completely. Final DFS: 0, 1, 3, 4, 2">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="100" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="165" y1="36" x2="235" y2="100" stroke="#ea580c" stroke-dasharray="4 3" stroke-width="2"/>
      <line x1="95" y1="100" x2="55" y2="166" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="95" y1="100" x2="175" y2="166" stroke="#16a34a" stroke-width="2.4"/>
      <line x1="235" y1="100" x2="175" y2="166" stroke="#16a34a" stroke-width="2.4"/>
      <circle cx="165" cy="36" r="19" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#14532d">0</text>
      <circle cx="95" cy="100" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="95" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">1</text>
      <circle cx="235" cy="100" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="235" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">2</text>
      <circle cx="55" cy="166" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="55" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">3</text>
      <circle cx="175" cy="166" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="175" y="171" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">4</text>
      <rect x="296" y="20" width="266" height="160" rx="9" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="429" y="44" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">BFS vs DFS SHORTEST PATH</text>
      <text x="314" y="72" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">• BFS: 0 → 2 (1 edge, shortest)</text>
      <text x="314" y="94" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#c2410c">• DFS: 0→1→4→2 (3 edges)</text>
      <text x="314" y="114" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#475569">Dashed 0–2 unused by DFS</text>
      <rect x="314" y="128" width="230" height="36" rx="6" fill="#ffffff" stroke="#86efac"/>
      <text x="429" y="150" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Final DFS: 0, 1, 3, 4, 2</text>
    </svg>
  </step>
</step-diagrams>

1. **(a) DFS Trace:**
   - Visit `0` $\to$ recurse on first neighbor `1` $\to$ recurse on `3` (all neighbors visited, backtrack to `1`).
   - From `1`, recurse on `4` $\to$ recurse on `2` (neighbors `0, 4` visited, backtrack all the way).
   - DFS order: `0, 1, 3, 4, 2`.
2. **(b) Shortest Path:** BFS explores vertices in strictly non-decreasing order of edge distance from the source (level $0$, level $1$, level $2$, ...), so the first time it reaches any target vertex $v$ it is guaranteed to be via a minimum-edge path. DFS plunges deep along the first branch and may reach $v$ via a longer path first.

<div class="example-answer-box">
🎯 **Verified Result:** DFS order: `0, 1, 3, 4, 2`; BFS guarantees shortest unweighted paths due to level-order exploration.
</div>
</example>