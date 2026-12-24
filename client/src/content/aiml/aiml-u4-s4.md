> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

**Comparison Example: Classification vs. Regression**

| Comparison Dimension | Classification | Regression |
| :--- | :--- | :--- |
| **Example Questions** | *"Is this email Spam?"* / *"Which digit is this?"* | *"What is the house price?"* / *"How many units sold?"* |

## PART III: UNSUPERVISED MACHINE LEARNING (CLUSTERING & ASSOCIATION)

### 7. Unsupervised ML: Introduction to Clustering Algorithms

#### 7.1 What Is Clustering?

- **Definition:** Clustering is an unsupervised learning technique that groups an unlabeled dataset into meaningful subsets called **Clusters** based on mathematical similarity (distance).
- **Two Golden Properties of Good Clusters:**
  - **High Intra-Cluster Similarity:** Data points inside the same cluster are very close to each other.
  - **Low Inter-Cluster Similarity:** Data points in different clusters are well separated and distinct.
- **Real-World Uses:** Customer segmentation, news/document grouping, image color compression, gene clustering, and outlier spotting.

#### 7.2 Three Major Clustering Algorithms Explained From Scratch

- **A. K-Means Clustering (Centroid / Partition-Based — Most Famous):**
  - **Goal:** Partition data into $K$ non-overlapping clusters, each represented by its geometric center called a **Centroid** ($\mu_k$).
  - **Step-by-Step K-Means Algorithm:**
    1. **Choose $K$:** Pick the desired cluster count $K$ (often via the **Elbow Method**, plotting Within-Cluster Sum of Squares [WCSS] vs. $K$ and picking the sharp bend).
    2. **Initialize Centroids:** Randomly choose $K$ starting points as initial centroids.
    3. **Assignment Step:** Measure Euclidean distance from every point to all $K$ centroids and assign each point to its nearest centroid.
    4. **Update Step:** Recompute each centroid as the exact mathematical mean of all points assigned to it.
    5. **Convergence Check:** Repeat Steps 3 and 4 until centroids stop moving (or cluster assignments stop changing).
  - **Strengths & Limits:** Fast and scalable, but requires specifying $K$ upfront, struggles with non-spherical shapes, and is sensitive to outliers.
- **B. Hierarchical Clustering (Tree / Dendrogram-Based):**
  - **Core Idea:** Builds a nested hierarchy of clusters shown as an inverted tree called a **Dendrogram**—does not need $K$ upfront.
  - **Agglomerative (Bottom-Up — Most Common):** Starts with every point as its own cluster $\rightarrow$ repeatedly merges the two closest clusters until one root cluster remains.
  - **Divisive (Top-Down):** Starts with all points in one cluster $\rightarrow$ recursively splits clusters apart down to single points.
  - **Cutting the Dendrogram:** Drawing a horizontal line across the tallest vertical gap determines the natural number of clusters $K$.
- **C. DBSCAN (Density-Based Spatial Clustering of Applications with Noise):**
  - **Core Idea:** Groups densely packed points (using radius $\varepsilon$ and minimum neighbors $\text{MinPts}$) and automatically flags isolated sparse points as **Noise / Outliers**.
  - **Major Advantage:** Discovers arbitrarily curved or ring-shaped clusters without needing $K$ upfront and handles outliers naturally.

```mermaid
flowchart LR
    K1["1. Pick K Centers"] --> K2["2. Assign Nearest Points"] --> K3["3. Recompute Cluster Mean"] --> K4{"4. Centroids Converged?"}
    K4 -->|No| K2
    K4 -->|Yes| K5["Stop: Final K Clusters"]

    style K1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style K4 fill:#fef3c7,stroke:#d97706,color:#92400e
    style K5 fill:#dcfce7,stroke:#16a34a,color:#14532d
```

```chart
{
  "title": "Elbow Method Curve for Picking Optimal K (WCSS vs. Number of Clusters)",
  "xLabel": "Number of Clusters (K)",
  "yLabel": "WCSS (Within-Cluster Sum of Squares)",
  "series": [
    { "name": "WCSS", "points": [[1, 950], [2, 420], [3, 140], [4, 110], [5, 92], [6, 80]] }
  ],
  "footer": "Sharp elbow bend at K = 3 indicates the optimal cluster count."
}
```

**Comparison of Clustering Algorithms**

| Clustering Algorithm | Needs $K$ Upfront? | Cluster Shape & Outliers | Best Used For |
| :--- | :--- | :--- | :--- |
| **K-Means** | Yes (fixed $K$) | Spherical / convex; sensitive to outliers | Large numerical datasets, customer tiers |
| **Hierarchical** | No (cut dendrogram) | Nested tree groups; moderate sensitivity | Small/medium taxonomy and biology trees |
| **DBSCAN** | No (uses $\varepsilon$, $\text{MinPts}$) | Any arbitrary shape; flags Noise cleanly | Spatial maps, GPS (Global Positioning System) hotspots, anomaly detection |

### 8. Unsupervised ML: Introduction to Association Algorithms

#### 8.1 What Is Association Rule Mining?

- **Definition:** An unsupervised data-mining technique that finds strong `IF–THEN` co-occurrence relationships among items in transactional databases (popularly called **Market Basket Analysis**).
- **Rule Format:** $X \rightarrow Y$, where $X$ is the **Antecedent** (`IF`), $Y$ is the **Consequent** (`THEN`), and $X \cap Y = \emptyset$ ($\cap$ = set intersection, $\emptyset$ = empty set—meaning $X$ and $Y$ share no common items).
- **Classic Example:** $\{\text{Bread}\} \rightarrow \{\text{Butter}\}$ means shoppers who put Bread in their cart also tend to buy Butter in the same trip.

#### 8.2 The Three Mathematical Metrics Evaluating Every Association Rule

Let $N$ be the total number of transactions and $\cup$ denote set union:

1. **Support (Popularity / Frequency):** Fraction of all transactions containing both $X$ and $Y$:
   $$\text{Support}(X \rightarrow Y) = \frac{\text{Count}(X \cup Y)}{N}$$
2. **Confidence (Rule Reliability / Conditional Probability):** Fraction of transactions containing $X$ that also contain $Y$:
   $$\text{Confidence}(X \rightarrow Y) = \frac{\text{Support}(X \cup Y)}{\text{Support}(X)}$$
3. **Lift (True Association Strength):** Ratio of observed confidence to expected random chance:
   $$\text{Lift}(X \rightarrow Y) = \frac{\text{Confidence}(X \rightarrow Y)}{\text{Support}(Y)} = \frac{\text{Support}(X \cup Y)}{\text{Support}(X) \times \text{Support}(Y)}$$
   - **$\text{Lift} > 1$:** Positive association (buying $X$ genuinely raises the chance of buying $Y$).
   - **$\text{Lift} = 1$:** Independent (pure coincidence—no real link).
   - **$\text{Lift} < 1$:** Negative association (substitute goods—buying $X$ makes $Y$ less likely).

#### 8.3 Worked Step-by-Step Association Example (Market Basket Dataset)

| Transaction ID | Items Purchased ($N = 5$) |
| :--- | :--- |
| **T1** | Milk, Bread, Butter |
| **T2** | Milk, Bread |
| **T3** | Milk, Eggs |
| **T4** | Bread, Butter |
| **T5** | Milk, Bread, Butter, Eggs |

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **Supervised learning trains on labeled data (inputs + targets); Unsupervised learning discovers hidden patterns in unlabeled data.**
> - **High Bias causes Underfitting (model too simple); High Variance causes Overfitting (model memorizes noise).**

> ⚠️ **MISTAKES TO AVOID:**
>
> - **Data leakage: Evaluating machine learning models on training data rather than an isolated test set.**
> - **Confusing correlation with causation in feature importance.**

---

### Graded Worked Examples

<example level="easy" title="Easy: Selecting the Right Clustering Algorithm (K-Means vs. Hierarchical vs. DBSCAN)">
**Question:**
Recommend the best clustering algorithm (**K-Means**, **Hierarchical**, or **DBSCAN**) for each scenario and justify your choice:
1. Segmenting $2{,}000{,}000$ e-commerce customers into $K = 5$ spending tiers based on annual spend and visit frequency.
2. Clustering GPS coordinates of city potholes into arbitrarily shaped road-corridor clusters while automatically ignoring isolated GPS noise points.
3. Building a nested evolutionary taxonomy tree of $80$ plant species without knowing the number of clusters $K$ beforehand.

**Step-by-Step Solution:**
1. **$2{,}000{,}000$ customers into $K = 5$ tiers $\rightarrow$ K-Means:**
   - *Why:* Fast and scalable on large numerical datasets when $K$ is known upfront and clusters are roughly spherical.
2. **GPS potholes with arbitrary road shapes + noise $\rightarrow$ DBSCAN:**
   - *Why:* Discovers non-spherical curved clusters using $(\varepsilon, \text{MinPts})$ and naturally flags isolated points as Noise/Outliers.
3. **Nested taxonomy of $80$ species without $K$ $\rightarrow$ Hierarchical Clustering (Agglomerative):**
   - *Why:* Produces a visual Dendrogram tree showing nested relationships at every similarity level without requiring $K$ upfront.

<div class="example-answer-box">
🎯 **Verified Result:** (1) K-Means; (2) DBSCAN; (3) Hierarchical Clustering.
</div>
</example>

<example level="medium" title="Medium: Step-by-Step 1D K-Means Clustering Iteration">
**Question:**
Given 1D data points $X = \{2, 4, 10, 12, 20, 30\}$ and $K = 2$ with initial centroids $\mu_1 = 3$ and $\mu_2 = 15$:
1. Perform **one Assignment Step** (assign each point to its nearest centroid).
2. Perform **one Update Step** (recompute new centroids $\mu_1', \mu_2'$).
3. Perform a **second Assignment Step** and check if K-Means has **converged**.

**Step-by-Step Solution:**
1. **Iteration 1 — Assignment Step** ($\mu_1 = 3, \mu_2 = 15$):
   - $x=2$: $|2-3|=1 < |2-15|=13 \Rightarrow C_1$
   - $x=4$: $|4-3|=1 < |4-15|=11 \Rightarrow C_1$
   - $x=10$: $|10-3|=7 > |10-15|=5 \Rightarrow C_2$
   - $x=12$: $|12-3|=9 > |12-15|=3 \Rightarrow C_2$
   - $x=20$: $|20-3|=17 > |20-15|=5 \Rightarrow C_2$
   - $x=30$: $|30-3|=27 > |30-15|=15 \Rightarrow C_2$
   - Clusters: $C_1 = \{2, 4\}$, $C_2 = \{10, 12, 20, 30\}$.
2. **Iteration 1 — Update Step:**
   - $\mu_1' = \frac{2 + 4}{2} = 3.0$
   - $\mu_2' = \frac{10 + 12 + 20 + 30}{4} = \frac{72}{4} = 18.0$
3. **Iteration 2 — Assignment Step** ($\mu_1' = 3.0, \mu_2' = 18.0$):
   - $x=2, 4 \Rightarrow C_1$
   - $x=10$: $|10-3|=7 < |10-18|=8 \Rightarrow$ **moves to $C_1$!**
   - $x=12$: $|12-3|=9 > |12-18|=6 \Rightarrow C_2$
   - $x=20, 30 \Rightarrow C_2$
   - New clusters: $C_1 = \{2, 4, 10\}$, $C_2 = \{12, 20, 30\}$. Since assignments changed, **not yet converged** (one more update gives $\mu_1'' = 5.33, \mu_2'' = 20.67$, after which assignments stabilize).

<div class="example-answer-box">
🎯 **Verified Result:** After Update 1: $\mu_1' = 3.0, \mu_2' = 18.0$; Iteration 2 shifts $x=10$ to $C_1$, so convergence is not yet reached.
</div>
</example>

<example level="hard" title="Hard: Computing Support, Confidence, and Lift for Association Rules">
**Question:**
Using the $N = 5$ Market Basket transactions from Section 8.3:
- `T1`: {Milk, Bread, Butter}
- `T2`: {Milk, Bread}
- `T3`: {Milk, Eggs}
- `T4`: {Bread, Butter}
- `T5`: {Milk, Bread, Butter, Eggs}

Evaluate the association rule **$\{\text{Bread}\} \rightarrow \{\text{Butter}\}$** by computing its **Support**, **Confidence**, and **Lift**, and interpret whether buying Bread genuinely increases the likelihood of buying Butter.

**Step-by-Step Solution:**
1. **Count Itemset Occurrences ($N = 5$):**
   - `Count(Bread)` $= 4$ (in T1, T2, T4, T5) $\Rightarrow \text{Support}(\text{Bread}) = \frac{4}{5} = 0.80$
   - `Count(Butter)` $= 3$ (in T1, T4, T5) $\Rightarrow \text{Support}(\text{Butter}) = \frac{3}{5} = 0.60$
   - `Count(Bread ∪ Butter)` $= 3$ (in T1, T4, T5)
2. **Support:**
   $$\text{Support}(\text{Bread} \rightarrow \text{Butter}) = \frac{3}{5} = 0.60\; (60\%)$$
3. **Confidence:**
   $$\text{Confidence}(\text{Bread} \rightarrow \text{Butter}) = \frac{\text{Support}(\text{Bread} \cup \text{Butter})}{\text{Support}(\text{Bread})} = \frac{0.60}{0.80} = 0.75\; (75\%)$$
4. **Lift:**
   $$\text{Lift}(\text{Bread} \rightarrow \text{Butter}) = \frac{\text{Confidence}(\text{Bread} \rightarrow \text{Butter})}{\text{Support}(\text{Butter})} = \frac{0.75}{0.60} = 1.25$$
5. **Interpretation:** Since $\text{Lift} = 1.25 > 1$, there is a **positive association**—customers who buy Bread are $1.25\times$ more likely to buy Butter than a random customer.

<div class="example-answer-box">
🎯 **Verified Result:** Support $= 0.60\;(60\%)$, Confidence $= 0.75\;(75\%)$, Lift $= 1.25 > 1$ (Positive Association).
</div>
</example>
