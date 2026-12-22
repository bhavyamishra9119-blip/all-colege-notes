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
1. **(a) DFS Trace:**
   - Visit `0` $\to$ recurse on first neighbor `1` $\to$ recurse on `3` (all neighbors visited, backtrack to `1`).
   - From `1`, recurse on `4` $\to$ recurse on `2` (neighbors `0, 4` visited, backtrack all the way).
   - DFS order: `0, 1, 3, 4, 2`.
2. **(b) Shortest Path:** BFS explores vertices in strictly non-decreasing order of edge distance from the source (level $0$, level $1$, level $2$, ...), so the first time it reaches any target vertex $v$ it is guaranteed to be via a minimum-edge path. DFS plunges deep along the first branch and may reach $v$ via a longer path first.

<div class="example-answer-box">
🎯 **Verified Result:** DFS order: `0, 1, 3, 4, 2`; BFS guarantees shortest unweighted paths due to level-order exploration.
</div>
</example>