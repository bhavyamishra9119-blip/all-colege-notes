### Unit-4 Topic Overview

```mermaid
flowchart LR
  U4["Unit 4: Trees, Binary Search Trees and Graphs"]
  M1["1. Binary Tree Properties and Theorems"]
  M2["2. Binary Search Tree Operations and Traversals"]
  M3["3. Graph Representations and Traversals"]

  S1A["Max Nodes at Level i and Height h"]
  S1B["Minimum Height Formula"]
  S1C["Strictly Binary Relation L = I + 1"]
  S1D["Full, Complete and Perfect Trees"]

  S2A["BST Ordering Invariant"]
  S2B["Inorder, Preorder, Postorder"]
  S2C["BST Deletion: 0, 1, 2 Children"]

  S3A["Adjacency Matrix vs Adjacency List"]
  S3B["Breadth-First Search BFS Queue"]
  S3C["Depth-First Search DFS Stack"]

  U4 --> M1
  U4 --> M2
  U4 --> M3

  M1 --> S1A
  M1 --> S1B
  M1 --> S1C
  M1 --> S1D

  M2 --> S2A
  M2 --> S2B
  M2 --> S2C

  M3 --> S3A
  M3 --> S3B
  M3 --> S3C

  style U4 fill:#1e3a8a,stroke:#60a5fa,stroke-width:2.5px,color:#ffffff
  style M1 fill:#4338ca,stroke:#818cf8,stroke-width:2px,color:#ffffff
  style M2 fill:#0f766e,stroke:#2dd4bf,stroke-width:2px,color:#ffffff
  style M3 fill:#7e22ce,stroke:#c084fc,stroke-width:2px,color:#ffffff
  style S1A fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1B fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1C fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S1D fill:#eef2ff,stroke:#6366f1,stroke-width:1.5px,color:#1e1b4b
  style S2A fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2B fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S2C fill:#f0fdfa,stroke:#14b8a6,stroke-width:1.5px,color:#134e4a
  style S3A fill:#faf5ff,stroke:#a855f7,stroke-width:1.5px,color:#3b0764
  style S3B fill:#faf5ff,stroke:#a855f7,stroke-width:1.5px,color:#3b0764
  style S3C fill:#faf5ff,stroke:#a855f7,stroke-width:1.5px,color:#3b0764
```

---

### 1. Core Mathematical Theorems on Binary Trees
A **Binary Tree** is a hierarchical tree structure in which every node has at most two children (**left** and **right**), starting from a top **root** node; nodes with zero children are **leaf nodes**, and nodes with at least one child are **internal nodes**.

1. **Maximum nodes at level $i$** (root at level $0$):
   $$N_{\max}(i) = 2^i$$
2. **Maximum nodes in a binary tree of height $h$** (where $h$ is the longest root-to-leaf path in edges):
   $$N_{\max} = \sum_{i=0}^{h} 2^i = 2^{h+1} - 1$$
3. **Minimum height of a binary tree with $n$ nodes** (where $\lceil x \rceil$ is the ceiling function rounding up to the nearest integer):
   $$h_{\min} = \lceil \log_2(n + 1) \rceil - 1$$
4. **Strictly Binary Tree Relation:** In any non-empty strictly binary tree, the number of leaf nodes $L$ is always one more than the number of internal nodes with two children $I$:
   $$L = I + 1$$

### 2. Binary Tree Taxonomy
- **Full (Proper) Binary Tree:** Every node has either 0 or 2 children.
- **Complete Binary Tree:** All levels are completely filled except possibly the last, which is filled sequentially from left to right.
- **Perfect Binary Tree:** All internal nodes have 2 children and all leaf nodes reside at the exact same depth.

---

<example level="easy" title="Easy: Maximum Nodes at Level i and Height h">
**Question:**
For a binary tree with root at level $0$, calculate:
(a) the maximum number of nodes at level $i = 4$, and
(b) the maximum total number of nodes in a binary tree of height $h = 4$.

**Step-by-Step Solution:**
1. **(a) Maximum nodes at level $i = 4$:**
   $$N_{\max}(4) = 2^4 = 16$$
2. **(b) Maximum total nodes for height $h = 4$:**
   $$N_{\max} = 2^{h+1} - 1 = 2^{4+1} - 1 = 2^5 - 1 = 31$$

<div class="example-answer-box">
🎯 **Verified Result:** `16` nodes at level 4; `31` total nodes maximum for height 4.
</div>
</example>

<example level="medium" title="Medium: Minimum and Maximum Height for n Nodes">
**Question:**
A binary tree contains $n = 100$ nodes. Calculate its minimum possible height $h_{\min}$ and maximum possible height $h_{\max}$.

**Step-by-Step Solution:**
1. **Minimum height** (achieved by a Complete/Balanced Binary Tree):
   $$h_{\min} = \lceil \log_2(n + 1) \rceil - 1 = \lceil \log_2(101) \rceil - 1$$
   Since $2^6 = 64 < 101 \le 128 = 2^7$, $\lceil \log_2(101) \rceil = 7$:
   $$h_{\min} = 7 - 1 = 6$$
2. **Maximum height** (achieved by a degenerate/skewed tree):
   $$h_{\max} = n - 1 = 100 - 1 = 99$$

<div class="example-answer-box">
🎯 **Verified Result:** $h_{\min} = 6$ and $h_{\max} = 99$
</div>
</example>

<example level="hard" title="Hard: Strictly Binary Tree Leaf-Internal Node Theorem">
**Question:**
A strictly (full/proper) binary tree has $L = 25$ leaf nodes. Calculate:
(a) the number of internal nodes $I$ with two children, and
(b) the total number of nodes $n$ in the tree.
Also state whether every Full Binary Tree is necessarily a Complete Binary Tree.

**Step-by-Step Solution:**
1. **(a) Internal nodes $I$:** By the Strictly Binary Tree theorem $L = I + 1$:
   $$I = L - 1 = 25 - 1 = 24$$
2. **(b) Total nodes $n$:** Since every node in a full binary tree has either $0$ or $2$ children:
   $$n = L + I = 25 + 24 = 49$$
3. **Full vs. Complete:** **No** — a Full Binary Tree can have leaves at different depths with gaps on the left, whereas a Complete Binary Tree must fill the last level strictly from left to right.

<div class="example-answer-box">
🎯 **Verified Result:** $I = 24$, $n = 49$; a Full Binary Tree is not necessarily Complete.
</div>
</example>