### 1. The Binary Search Tree (BST) Invariant Property
For every node X in a Binary Search Tree (where key(...) denotes the stored comparison value):
key(LeftSubtree(X)) < key(X) < key(RightSubtree(X))

### 2. BST Traversal Orders
- **Inorder (Left, Root, Right):** Recursively traverses left, visits root, traverses right. **Crucial Property:** Inorder traversal of a BST always yields keys in strictly ascending sorted order!
- **Preorder (Root, Left, Right):** Used for creating tree duplicates / prefix serialization.
- **Postorder (Left, Right, Root):** Used for deleting trees / evaluating expression trees bottom-up.

### 3. BST Node Deletion (The 3 Canonical Cases)
1. **Case 1 (Leaf Node):** Target node has zero children. Simply set parent's reference to NULL and free(node).
2. **Case 2 (Node with One Child):** Bypass the node by linking its parent directly to its sole child.
3. **Case 3 (Node with Two Children):**
   - Find the node's **Inorder Successor** (smallest key in right subtree, i.e., leftmost node in right child) OR **Inorder Predecessor** (largest key in left subtree).
   - Copy the successor's data value into the target node.
   - Recursively delete the inorder successor (which is guaranteed to have at most 1 child!).

---

<example level="easy" title="Easy: BST Construction and Inorder/Preorder Traversals">
**Question:**
Insert the keys `[50, 30, 70, 20, 40, 60, 80]` sequentially into an initially empty Binary Search Tree (BST), and list its **Inorder** and **Preorder** traversals.

**Step-by-Step Solution:**
1. `50` becomes root; `30 < 50` (left), `70 > 50` (right).
2. `20, 40` attach as left/right children of `30`; `60, 80` attach as left/right children of `70`.
3. **Inorder (Left, Root, Right):** `20, 30, 40, 50, 60, 70, 80` (strictly sorted).
4. **Preorder (Root, Left, Right):** `50, 30, 20, 40, 70, 60, 80`.

<div class="example-answer-box">
🎯 **Verified Result:** Inorder: `20, 30, 40, 50, 60, 70, 80`; Preorder: `50, 30, 20, 40, 70, 60, 80`.
</div>
</example>

<example level="medium" title="Medium: Postorder Traversal and Case-3 BST Deletion">
**Question:**
For the BST from the previous example (root `50`, left subtree `30 -> (20, 40)`, right subtree `70 -> (60, 80)`):
(a) Write the **Postorder** traversal.
(b) Delete node `30` (Case 3: two children) using its **Inorder Successor** and describe the updated left subtree.

**Step-by-Step Solution:**
1. **(a) Postorder (Left, Right, Root):** `20, 40, 30, 60, 80, 70, 50`.
2. **(b) Deleting `30`:**
   - The Inorder Successor of `30` is the smallest key in its right subtree, which is `40`.
   - Copy `40` into node `30`, then delete the original leaf `40` (Case 1).
   - Updated left subtree of `50`: root `40` with left child `20` and right child `NULL`.

<div class="example-answer-box">
🎯 **Verified Result:** Postorder: `20, 40, 30, 60, 80, 70, 50`; updated left subtree: `40 -> (20, NULL)`.
</div>
</example>

<example level="hard" title="Hard: BST Reconstruction and Root Deletion via Inorder Predecessor">
**Question:**
Reconstruct the unique BST from:
- **Preorder:** `45, 25, 15, 35, 65, 55, 75`
- **Inorder:** `15, 25, 35, 45, 55, 65, 75`
Then delete the root `45` using its **Inorder Predecessor**, and verify the resulting tree's Inorder traversal.

**Step-by-Step Solution:**
1. **Reconstruction:** Preorder's first element `45` is the root. Splitting Inorder at `45` gives left subtree `{15, 25, 35}` (root `25`, children `15, 35`) and right subtree `{55, 65, 75}` (root `65`, children `55, 75`).
2. **Deleting root `45` via Inorder Predecessor:**
   - The Inorder Predecessor of `45` is the largest key in its left subtree: `35`.
   - Replace `45` with `35`, then delete leaf `35`.
3. **Verification:** New root is `35` with left child `25` (left `15`) and right child `65` (`55, 75`). Its Inorder traversal is `15, 25, 35, 55, 65, 75`.

<div class="example-answer-box">
🎯 **Verified Result:** New root is `35`; verified Inorder traversal: `15, 25, 35, 55, 65, 75`.
</div>
</example>