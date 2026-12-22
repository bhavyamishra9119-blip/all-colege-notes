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

<step-diagrams title="BST Construction &amp; Traversals" badge="3 STEPS">
  <step label="1. Root &amp; Level 1" summary="50 becomes root; 30 < 50 attaches left, 70 > 50 attaches right.">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="290" y1="42" x2="175" y2="100" stroke="#2563eb" stroke-width="2.2"/>
      <line x1="290" y1="42" x2="405" y2="100" stroke="#9333ea" stroke-width="2.2"/>
      <text x="218" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1d4ed8">30 &lt; 50</text>
      <text x="362" y="64" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#6b21a8">70 &gt; 50</text>
      <line x1="175" y1="100" x2="115" y2="154" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.6"/>
      <line x1="175" y1="100" x2="235" y2="154" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.6"/>
      <line x1="405" y1="100" x2="345" y2="154" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.6"/>
      <line x1="405" y1="100" x2="465" y2="154" stroke="#cbd5e1" stroke-dasharray="4 3" stroke-width="1.6"/>
      <circle cx="115" cy="154" r="16" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <circle cx="235" cy="154" r="16" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <circle cx="345" cy="154" r="16" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <circle cx="465" cy="154" r="16" fill="#ffffff" stroke="#cbd5e1" stroke-dasharray="4 3"/>
      <circle cx="290" cy="42" r="20" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="290" y="47" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">50</text>
      <circle cx="175" cy="100" r="19" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <text x="175" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">30</text>
      <circle cx="405" cy="100" r="19" fill="#faf5ff" stroke="#9333ea" stroke-width="2.2"/>
      <text x="405" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#581c87">70</text>
      <text x="290" y="188" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#475569">Root = 50; Left &lt; Root &lt; Right</text>
    </svg>
  </step>
  <step label="2. Full BST" summary="20, 40 attach under 30; 60, 80 attach under 70 to complete the balanced BST.">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="290" y1="38" x2="175" y2="96" stroke="#0f172a" stroke-width="2"/>
      <line x1="290" y1="38" x2="405" y2="96" stroke="#0f172a" stroke-width="2"/>
      <line x1="175" y1="96" x2="115" y2="154" stroke="#16a34a" stroke-width="2"/>
      <line x1="175" y1="96" x2="235" y2="154" stroke="#16a34a" stroke-width="2"/>
      <line x1="405" y1="96" x2="345" y2="154" stroke="#9333ea" stroke-width="2"/>
      <line x1="405" y1="96" x2="465" y2="154" stroke="#9333ea" stroke-width="2"/>
      <circle cx="290" cy="38" r="20" fill="#eff6ff" stroke="#2563eb" stroke-width="2.4"/>
      <text x="290" y="43" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">50</text>
      <circle cx="175" cy="96" r="19" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.2"/>
      <text x="175" y="101" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">30</text>
      <circle cx="405" cy="96" r="19" fill="#faf5ff" stroke="#9333ea" stroke-width="2.2"/>
      <text x="405" y="101" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#581c87">70</text>
      <circle cx="115" cy="154" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="115" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#14532d">20</text>
      <circle cx="235" cy="154" r="18" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="235" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#14532d">40</text>
      <circle cx="345" cy="154" r="18" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>
      <text x="345" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#581c87">60</text>
      <circle cx="465" cy="154" r="18" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>
      <text x="465" y="159" text-anchor="middle" font-family="Inter, sans-serif" font-size="12.5" font-weight="800" fill="#581c87">80</text>
      <rect x="135" y="176" width="310" height="20" rx="5" fill="#eff6ff" stroke="#93c5fd"/>
      <text x="290" y="190" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#1e3a8a">Balanced BST built from [50, 30, 70, 20, 40, 60, 80]</text>
    </svg>
  </step>
  <step label="3. Traversals" summary="Inorder (L-Root-R) visits 20, 30, 40, 50, 60, 70, 80 (sorted); Preorder (Root-L-R) visits 50 first.">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="165" y1="36" x2="95" y2="88" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="165" y1="36" x2="235" y2="88" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="95" y1="88" x2="55" y2="142" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="95" y1="88" x2="135" y2="142" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="235" y1="88" x2="195" y2="142" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="235" y1="88" x2="275" y2="142" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="165" cy="36" r="16" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="165" y="41" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">50</text>
      <circle cx="95" cy="88" r="16" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="95" y="93" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">30</text>
      <circle cx="235" cy="88" r="16" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>
      <text x="235" y="93" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#581c87">70</text>
      <circle cx="55" cy="142" r="15" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="55" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">20</text>
      <circle cx="135" cy="142" r="15" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.8"/>
      <text x="135" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">40</text>
      <circle cx="195" cy="142" r="15" fill="#faf5ff" stroke="#9333ea" stroke-width="1.8"/>
      <text x="195" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#581c87">60</text>
      <circle cx="275" cy="142" r="15" fill="#faf5ff" stroke="#9333ea" stroke-width="1.8"/>
      <text x="275" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#581c87">80</text>
      <text x="55" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#15803d">#1</text>
      <text x="95" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#15803d">#2</text>
      <text x="135" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#15803d">#3</text>
      <text x="192" y="40" text-anchor="start" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#1d4ed8">#4</text>
      <text x="195" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#6b21a8">#5</text>
      <text x="235" y="114" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#6b21a8">#6</text>
      <text x="275" y="172" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#6b21a8">#7</text>
      <rect x="314" y="24" width="248" height="72" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="438" y="46" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">INORDER (Left, Root, Right)</text>
      <text x="438" y="68" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#15803d">20, 30, 40, 50, 60, 70, 80</text>
      <text x="438" y="85" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#166534">Always strictly sorted!</text>
      <rect x="314" y="110" width="248" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="438" y="132" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1e3a8a">PREORDER (Root, Left, Right)</text>
      <text x="438" y="154" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1d4ed8">50, 30, 20, 40, 70, 60, 80</text>
    </svg>
  </step>
</step-diagrams>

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

<step-diagrams title="Case-3 BST Deletion of Node 30" badge="3 STEPS">
  <step label="1. Locate Target 30" summary="Node 30 has two children (20 and 40) → Case-3 Deletion applies.">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="220" y1="38" x2="125" y2="94" stroke="#0f172a" stroke-width="2"/>
      <line x1="220" y1="38" x2="315" y2="94" stroke="#0f172a" stroke-width="2"/>
      <line x1="125" y1="94" x2="75" y2="152" stroke="#dc2626" stroke-width="2"/>
      <line x1="125" y1="94" x2="175" y2="152" stroke="#dc2626" stroke-width="2"/>
      <line x1="315" y1="94" x2="265" y2="152" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="315" y1="94" x2="365" y2="152" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="220" cy="38" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <text x="220" y="43" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">50</text>
      <circle cx="125" cy="94" r="20" fill="#fef2f2" stroke="#dc2626" stroke-width="2.6"/>
      <text x="125" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#991b1b">30</text>
      <text x="72" y="92" text-anchor="end" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#dc2626">TARGET</text>
      <circle cx="315" cy="94" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="315" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">70</text>
      <circle cx="75" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="75" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">20</text>
      <circle cx="175" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="175" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">40</text>
      <circle cx="265" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="265" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">60</text>
      <circle cx="365" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="365" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">80</text>
      <rect x="404" y="28" width="160" height="146" rx="9" fill="#fef2f2" stroke="#dc2626" stroke-width="1.5"/>
      <text x="484" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#991b1b">CASE-3 DELETION</text>
      <text x="484" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Node 30 has 2 children</text>
      <text x="484" y="98" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">(left: 20, right: 40).</text>
      <text x="484" y="128" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#b91c1c">Need Inorder Successor</text>
      <text x="484" y="144" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#7f1d1d">from right subtree!</text>
    </svg>
  </step>
  <step label="2. Copy Successor" summary="Smallest key in 30's right subtree is 40. Copy 40 into node 30.">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="220" y1="38" x2="125" y2="94" stroke="#0f172a" stroke-width="2"/>
      <line x1="220" y1="38" x2="315" y2="94" stroke="#0f172a" stroke-width="2"/>
      <line x1="125" y1="94" x2="75" y2="152" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="125" y1="94" x2="175" y2="152" stroke="#16a34a" stroke-width="2"/>
      <line x1="315" y1="94" x2="265" y2="152" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="315" y1="94" x2="365" y2="152" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="220" cy="38" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <text x="220" y="43" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">50</text>
      <circle cx="125" cy="94" r="20" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <text x="125" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#c2410c">40</text>
      <circle cx="315" cy="94" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="315" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">70</text>
      <circle cx="75" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="75" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">20</text>
      <circle cx="175" cy="152" r="17" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="175" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">40</text>
      <path d="M 190 138 Q 204 106 150 94" fill="none" stroke="#16a34a" stroke-width="2.2" stroke-dasharray="4 3"/>
      <polygon points="146,94 154,90 153,99" fill="#16a34a"/>
      <text x="206" y="114" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#15803d">copy 40</text>
      <circle cx="265" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="265" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">60</text>
      <circle cx="365" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="365" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">80</text>
      <rect x="404" y="28" width="160" height="146" rx="9" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <text x="484" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">REPLACE WITH 40</text>
      <text x="484" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Inorder Successor = 40</text>
      <text x="484" y="100" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#475569">(min of right subtree)</text>
      <text x="484" y="130" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#c2410c">Overwrite 30 with 40;</text>
      <text x="484" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#9a3412">next: delete leaf 40</text>
    </svg>
  </step>
  <step label="3. Delete Leaf 40" summary="Original leaf 40 is deleted (Case 1). Left subtree of 50 is now 40 → (20, NULL).">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <line x1="220" y1="38" x2="125" y2="94" stroke="#0f172a" stroke-width="2"/>
      <line x1="220" y1="38" x2="315" y2="94" stroke="#0f172a" stroke-width="2"/>
      <line x1="125" y1="94" x2="75" y2="152" stroke="#16a34a" stroke-width="2"/>
      <line x1="125" y1="94" x2="175" y2="152" stroke="#fca5a5" stroke-dasharray="4 3" stroke-width="1.6"/>
      <line x1="315" y1="94" x2="265" y2="152" stroke="#0f172a" stroke-width="1.8"/>
      <line x1="315" y1="94" x2="365" y2="152" stroke="#0f172a" stroke-width="1.8"/>
      <circle cx="220" cy="38" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2.2"/>
      <text x="220" y="43" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">50</text>
      <circle cx="125" cy="94" r="20" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="125" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#14532d">40</text>
      <circle cx="315" cy="94" r="19" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="315" y="99" text-anchor="middle" font-family="Inter, sans-serif" font-size="13" font-weight="800" fill="#1e3a8a">70</text>
      <circle cx="75" cy="152" r="17" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="75" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#14532d">20</text>
      <circle cx="175" cy="152" r="17" fill="#fef2f2" stroke="#fca5a5" stroke-dasharray="4 3" stroke-width="1.6"/>
      <text x="175" y="156" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#dc2626">NULL</text>
      <circle cx="265" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="265" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">60</text>
      <circle cx="365" cy="152" r="17" fill="#ffffff" stroke="#64748b" stroke-width="1.8"/>
      <text x="365" y="157" text-anchor="middle" font-family="Inter, sans-serif" font-size="12" font-weight="800" fill="#0f172a">80</text>
      <rect x="404" y="28" width="160" height="146" rx="9" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="484" y="54" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">UPDATED BST</text>
      <text x="484" y="80" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a">Leaf 40 freed (Case 1)</text>
      <text x="484" y="106" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#15803d">Left subtree: 40 → (20, NULL)</text>
      <text x="484" y="136" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#166534">Inorder: 20, 40, 50, 60, 70, 80</text>
    </svg>
  </step>
</step-diagrams>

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