> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

Comparison
Dimension
Classification Regression
Example Questions "Is this email Spam?" / "Which digit is
this?"
"What is the house price?" / "How many
units sold?"

## PART III: UNSUPERVISED MACHINE LEARNING (CLUSTERING & ASSOCIATION)

- **7. Unsupervised ML:** Introduction to Clustering Algorithms


#### 7.1 What Is Clustering?

- **Definition:** An unsupervised learning technique that groups an unlabeled dataset into
meaningful subsets called Clusters based purely on mathematical similarity (distance).
Two Golden Properties of Good Clusters:
- **High Intra-Cluster Similarity:** Data points inside the same cluster are very close/similar to
each other.
- **Low Inter-Cluster Similarity:** Data points in different clusters are well-separated and distinct.
- **Real-World Uses:** Customer segmentation for targeted marketing, document/news grouping,
image color compression, biological gene clustering, and fraud/outlier spotting.

#### 7.2 Three Major Clustering Algorithms Explained From Scratch

A. K-Means Clustering (Centroid / Partition-Based — Most Famous)
- **Goal:** Partition data into exactly K non-overlapping clusters, each represented by its geometric
center called a Centroid (μk).
Step-by-Step K-Means Algorithm (Memorize These 5 Steps!):

- **1. Step 1 — Choose K:** Decide the desired number of clusters K (often chosen using the Elbow

Method, plotting Within-Cluster Sum of Squares [WCSS] vs. K and picking the sharp "elbow"
bend).

2. **Step 2 — Initialize Centroids:** Randomly pick K starting points as initial cluster centroids.


- **3. Step 3 — Assignment Step:** Calculate Euclidean distance from every data point to all K

centroids and assign each point to its nearest centroid.

- **4. Step 4 — Update Step:** Recompute each cluster’s centroid as the exact mathematical mean

(average) of all points assigned to it.

- **5. Step 5 — Convergence Check:** Repeat Steps 3 & 4 until centroids stop moving (or

assignments no longer change).
- **Strengths & Limits:** Very fast and scalable, but requires choosing K upfront, struggles with non-
spherical shapes, and is sensitive to outliers.

B. Hierarchical Clustering (Tree / Dendrogram-Based)
- **Core Idea:** Builds a multi-level nested hierarchy of clusters visualized as an inverted tree called a
Dendrogram — does NOT require specifying K in advance!
- **Two Approaches:** 
Agglomerative (Bottom-Up — Most Common): Starts with every data point as its own single
cluster → repeatedly merges the two closest clusters until all points form one single root
cluster.
- **Divisive (Top-Down):** Starts with all data in one huge cluster → recursively splits clusters apart
down to individual points.
- **Cutting the Dendrogram:** Drawing a horizontal line across the tallest vertical gap in the
dendrogram determines the natural number of clusters K.
C. DBSCAN (Density-Based Spatial Clustering of Applications with Noise)
- **Core Idea:** Groups together points packed closely in high-density regions (controlled by radius ε
and minimum neighbors MinPts) and automatically labels sparse isolated points as Noise /
Outliers.
- **Major Advantage:** Discovers arbitrarily curved/ring-shaped clusters without needing K
beforehand and handles outliers naturally.

**1. Pick K Centers → 2. Assign Nearest → 3. Recompute Mean → 4. Converged? Stop**

(a) K-Means (K = 3)
×
×
×
(b) Elbow Method (Pick K)
Elbow (K=3)
Number of Clusters (K)
(c) Dendrogram Tree
A      B         C      D       E

> 🖼️ **Figure 9: K-Means Iterative Loop, Optimal K Elbow Curve, and Hierarchical Dendrogram**

Clustering
Algorithm
Needs K
Upfront?
Cluster
Shape
Outlier
Handling
Best Used For
K-Means Yes (fixed K) Spherical /
convex
Sensitive to
outliers
Large numerical datasets,
customer tiers
Hierarchical No (cut
dendrogram)
Nested tree
groups
Moderate
sensitivity
Small/medium taxonomy &
biology trees
DBSCAN No (uses ε,
MinPts)
Any arbitrary
shape
Excellent (flags
Noise)
Spatial maps, GPS (Global Positioning System) hotspots,
anomaly detection


- **8. Unsupervised ML:** Introduction to Association Algorithms


#### 8.1 What Is Association Rule Mining?

- **Definition:** An unsupervised data-mining technique that discovers strong, interesting IF–THEN
co-occurrence relationships among items in huge transactional databases (popularly called
Market Basket Analysis).
- **Rule Format:** X → Y (where X is the Antecedent [IF], Y is the Consequent [THEN], and X ∩ Y
= ∅, meaning X and Y share no common items, with ∩ = set intersection and ∅ = empty set).
- **Classic Example:** {Bread} → {Butter} means customers who put Bread into their shopping
cart also have a high likelihood of buying Butter in the same transaction.

#### 8.2 The Three Mathematical Metrics Evaluating Every Association Rule

Core Association Rule Formulas (Total Transactions = N):

1. **Support (Popularity / Frequency):** Fraction of all transactions containing both X and Y (where ∪ denotes set union):

Support(X → Y) = Count(X ∪  Y)
N

2. **Confidence (Rule Reliability / Conditional Probability):** Fraction of transactions with X that also contain Y:
Confidence(X → Y) = Support(X ∪  Y)
Support(X)

3. **Lift (True Association Strength):** Ratio of observed confidence to expected random chance:

Lift(X → Y) = Confidence(X → Y)
Support(Y)  = Support(X ∪  Y)
Support(X) × Support(Y)
Lift > 1: Positive association (buying X genuinely increases probability of buying Y).
Lift = 1: Independent (pure coincidence — no real link).
Lift < 1: Negative association (substitute goods — buying X makes Y less likely).

#### 8.3 Worked Step-by-Step Association Example (Market Basket Calculation)

Transaction ID Items Purchased (N = 5)
T1 Milk, Bread, Butter
T2 Milk, Bread
T3 Milk, Eggs
T4 Bread, Butter
T5 Milk, Bread, Butter, Eggs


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

