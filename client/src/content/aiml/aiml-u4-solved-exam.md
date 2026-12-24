> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

### 8. Unsupervised ML: Introduction to Association Algorithms

#### 8.1 What Is Association Rule Mining?

- **Definition:** An unsupervised data-mining technique that discovers strong `IF–THEN` co-occurrence relationships among items in large transactional databases (**Market Basket Analysis**).
- **Rule Format:** $X \rightarrow Y$, where $X$ is the **Antecedent** (`IF`), $Y$ is the **Consequent** (`THEN`), and $X \cap Y = \emptyset$ ($\cap$ = set intersection, $\emptyset$ = empty set—meaning $X$ and $Y$ share no items).
- **Classic Example:** $\{\text{Bread}\} \rightarrow \{\text{Butter}\}$ means shoppers who put Bread into their basket also have a high likelihood of buying Butter in the same transaction.

#### 8.2 The Three Mathematical Metrics Evaluating Every Association Rule

Let $N$ be the total number of transactions and $\cup$ denote set union:

1. **Support (Popularity / Frequency):** Fraction of all transactions containing both $X$ and $Y$:
   $$\text{Support}(X \rightarrow Y) = \frac{\text{Count}(X \cup Y)}{N}$$
2. **Confidence (Rule Reliability / Conditional Probability):** Fraction of transactions containing $X$ that also contain $Y$:
   $$\text{Confidence}(X \rightarrow Y) = \frac{\text{Support}(X \cup Y)}{\text{Support}(X)}$$
3. **Lift (True Association Strength):** Ratio of observed confidence to expected random chance:
   $$\text{Lift}(X \rightarrow Y) = \frac{\text{Confidence}(X \rightarrow Y)}{\text{Support}(Y)} = \frac{\text{Support}(X \cup Y)}{\text{Support}(X) \times \text{Support}(Y)}$$
   - **$\text{Lift} > 1$:** Positive association (buying $X$ increases the likelihood of buying $Y$).
   - **$\text{Lift} = 1$:** Independent (pure coincidence—no real link).
   - **$\text{Lift} < 1$:** Negative association (substitute goods—buying $X$ makes $Y$ less likely).

#### 8.3 Worked Step-by-Step Association Example (Market Basket Calculation)

| Transaction ID | Items Purchased ($N = 5$) |
| :--- | :--- |
| **T1** | Milk, Bread, Butter |
| **T2** | Milk, Bread |
| **T3** | Milk, Eggs |
| **T4** | Bread, Butter |
| **T5** | Milk, Bread, Butter, Eggs |

- **Step-by-Step Evaluation for Rule $\{\text{Bread}\} \rightarrow \{\text{Butter}\}$:**
  - **Individual Counts:** $\text{Count}(\text{Bread}) = 4 \Rightarrow \text{Support}(\text{Bread}) = \frac{4}{5} = 0.80$; $\text{Count}(\text{Butter}) = 3 \Rightarrow \text{Support}(\text{Butter}) = \frac{3}{5} = 0.60$.
  - **Combined Count:** $\text{Count}(\text{Bread} \cup \text{Butter}) = 3$ (Transactions T1, T4, T5).
  - **Support ($\{\text{Bread}\} \rightarrow \{\text{Butter}\}$):** $\frac{3}{5} = 0.60$ ($60\%$).
  - **Confidence ($\{\text{Bread}\} \rightarrow \{\text{Butter}\}$):** $\frac{3}{4} = 0.75$ ($75\%$).
  - **Lift ($\{\text{Bread}\} \rightarrow \{\text{Butter}\}$):** $\frac{0.75}{0.60} = 1.25 > 1$ $\rightarrow$ **Strong positive association!**

#### 8.4 Major Association Algorithms (Apriori & FP-Growth)

- **1. Apriori Algorithm (Level-Wise Frequent Itemset Mining):**
  - **Apriori Principle (Anti-Monotone Pruning Rule):** If an itemset is infrequent (below minimum support), then all of its supersets must also be infrequent and can be pruned immediately—saving huge computation.
  - **4-Step Apriori Execution:**
    1. Set user thresholds: Minimum Support ($\text{min\_sup}$) and Minimum Confidence ($\text{min\_conf}$).
    2. Scan the database (DB) to count 1-itemsets; discard items below $\text{min\_sup}$ to keep Frequent 1-itemsets ($L_1$).
    3. Join frequent $k$-itemsets to form candidate $(k+1)$-itemsets ($C_{k+1}$), prune infrequent subsets, and scan support repeatedly until no frequent itemsets remain.
    4. Generate all strong rules $X \rightarrow Y$ from the final frequent itemsets whose $\text{Confidence} \ge \text{min\_conf}$.
- **2. FP-Growth (Frequent Pattern Growth — Faster Alternative):**
  - Compresses the transaction database into a compact **FP-Tree** (Frequent Pattern Tree) in just 2 database scans without generating massive candidate sets—much faster than Apriori on huge retail databases.
- **Real-World Applications:** Supermarket shelf placement and cross-selling bundles, Amazon *"Frequently Bought Together"* widgets, web clickstream optimization, and symptom–drug co-occurrence analysis.

```mermaid
flowchart LR
    A1["1. Scan DB: Count Items"] --> A2["2. Prune Rare: Sup at least minSup"]
    A2 --> A3["3. Join Sets: Build Pairs / Triples"]
    A3 -->|Repeat Until No Frequent Sets Left| A2
    A3 --> A4["4. Build Strong Rules (Conf at least minConf)"]

    style A1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style A2 fill:#fef3c7,stroke:#d97706,color:#92400e
    style A3 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style A4 fill:#dcfce7,stroke:#16a34a,color:#14532d
```

**Comparison: Unsupervised Clustering vs. Association Rule Mining**

| Feature | Clustering (Unsupervised) | Association Rule Mining (Unsupervised) |
| :--- | :--- | :--- |
| **Primary Goal** | Group similar objects/rows into homogeneous clusters | Discover `IF–THEN` co-occurrence rules among items |
| **Typical Input Data** | Numeric feature vectors (age, income, coordinates) | Transactional itemsets (shopping baskets) |
| **Key Output** | Cluster labels ($C_1, C_2, \dots, C_K$) or Dendrogram | Ranked rules $X \rightarrow Y$ with Support, Confidence, Lift |
| **Core Algorithms** | K-Means, Hierarchical Clustering, DBSCAN | Apriori, FP-Growth, Eclat (Equivalence Class Clustering and bottom-up Lattice Traversal) |
| **Classic Example** | Grouping shoppers into Budget vs. Premium tiers | *"75% of customers buying Bread also buy Butter"* |

### 9. Quick Exam-Revision Cheat Sheet (AIML Unit–4 Summary)

| Syllabus Topic | Must-Memorize Formula / Definition | High-Yield Exam Tip |
| :--- | :--- | :--- |
| **ML Overview** | Tom Mitchell: Improves on Task ($T$) with Experience ($E$) measured by Performance ($P$) | Contrast Traditional ($\text{Data}+\text{Rules} \rightarrow \text{Answers}$) vs. ML ($\text{Data}+\text{Answers} \rightarrow \text{Model}$) |
| **3 Learning Modes** | Supervised (Labeled), Unsupervised (Unlabeled), Reinforcement (Agent + Rewards) | Draw the RL (Reinforcement Learning) Agent–Environment Action/State/Reward loop |
| **Application Areas** | Recommendations (Content/Collab/Hybrid), Automation (Vision/Maintenance), Smart Devices (Edge ML) | Mention Cold-Start problem in Collaborative Filtering and Edge ML in wearables |
| **ML Lifecycle (8 Stages)** | Define $\rightarrow$ Collect $\rightarrow$ Clean $\rightarrow$ Feature Eng. $\rightarrow$ Split (70/15/15) $\rightarrow$ Train $\rightarrow$ Tune $\rightarrow$ Deploy | Explain Underfitting (High Bias) vs. Overfitting (High Variance) and Data Drift |
| **Classification** | Discrete classes; Accuracy, Precision $\frac{TP}{TP+FP}$, Recall $\frac{TP}{TP+FN}$, $F_1$ | Remember: Logistic Regression is a Classification algorithm using Sigmoid |
| **Regression** | Continuous numeric values; $\hat{y} = mx + c$; MAE, MSE, RMSE, $R^2$ | Distinguish Simple (1 feature), Multiple (2+ features), and Polynomial (curved) |
| **Clustering** | K-Means (5-step centroid loop + Elbow), Hierarchical (Dendrogram), DBSCAN (Density/Noise) | State: High Intra-Cluster similarity + Low Inter-Cluster similarity |
| **Association Rules** | Support, Confidence, $\text{Lift} = \frac{\text{Conf}(X\rightarrow Y)}{\text{Sup}(Y)}$; Apriori & FP-Growth | $\text{Lift} > 1$ = Positive link; $\text{Lift} = 1$ = Independent; $\text{Lift} < 1$ = Negative link |

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **Supervised learning trains on labeled data (inputs + targets); Unsupervised learning discovers hidden patterns in unlabeled data.**
> - **High Bias causes Underfitting (model too simple); High Variance causes Overfitting (model memorizes noise).**

> âš ï¸ **MISTAKES TO AVOID:**
>
> - **Data leakage: Evaluating machine learning models on training data rather than an isolated test set.**
> - **Confusing correlation with causation in feature importance.**
