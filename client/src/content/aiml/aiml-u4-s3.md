> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 5.2 Core Classification Algorithms (Continued)

- **5. Naive Bayes Classifier (Probabilistic Bayes' Theorem):**
  - **Core Idea:** Applies Bayes' Theorem ($P(C \mid X) \propto P(X \mid C) \cdot P(C)$, where $C$ is the class label, $X$ is the feature vector, and $\propto$ means *"is proportional to"*) while making the "naive" assumption that features are conditionally independent.
  - **Strength:** Ultra-fast even on huge vocabularies—the classic baseline for **Spam Filtering** and **Text Classification**.
- **6. Support Vector Machine (SVM — Maximum-Margin Classifier):**
  - **Core Idea:** Finds the optimal separating line or plane (**Hyperplane**) that maximizes the safety gap (**Margin**) between the closest boundary points (**Support Vectors**) of each class. Uses the **Kernel Trick** to separate non-linear data cleanly.

```mermaid
flowchart LR
    subgraph DT["A. Decision Tree"]
        D1["Score at least 70?"] -->|Yes| D2["PASS"]
        D1 -->|No| D3["FAIL"]
    end
    subgraph KNN["B. k-NN (k = 3)"]
        K1["Query Point (?)"] --> K2["2 Blue vs 1 Orange Neighbors"] --> K3["Predict: Blue"]
    end
    subgraph SVM["C. SVM Max Margin"]
        S1["Support Vectors"] --> S2["Widest Separating Hyperplane"]
    end

    style D2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style D3 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style K3 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style S2 fill:#faf5ff,stroke:#9333ea,color:#581c87
```

#### 5.3 Evaluating Classification Models: Confusion Matrix & Key Metrics

- **The 4 Confusion Matrix Outcomes:**
  - **True Positive ($TP$):** Actually Positive, predicted Positive (Correct hit).
  - **True Negative ($TN$):** Actually Negative, predicted Negative (Correct rejection).
  - **False Positive ($FP$ — Type I Error):** Actually Negative, falsely predicted Positive (False Alarm).
  - **False Negative ($FN$ — Type II Error):** Actually Positive, missed as Negative (Dangerous Miss in medicine).
- **Core Classification Metrics** *(Worked Example: $TP = 40$, $TN = 45$, $FP = 5$, $FN = 10$)*:
  - **Accuracy:** Overall fraction of correct predictions:
    $$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN} = \frac{40 + 45}{100} = 85.0\%$$
  - **Precision (Positive Purity):** Fraction of predicted positives that are truly positive (crucial for Spam Filters):
    $$\text{Precision} = \frac{TP}{TP + FP} = \frac{40}{40 + 5} = 88.9\%$$
  - **Recall / Sensitivity (Capture Rate):** Fraction of actual positives caught (crucial for Cancer Screening):
    $$\text{Recall} = \frac{TP}{TP + FN} = \frac{40}{40 + 10} = 80.0\%$$
  - **F1-Score (Harmonic Mean):** Balances Precision and Recall (best for imbalanced datasets):
    $$F_1 = \frac{2 \times \text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}} = 84.2\%$$

**Comparison of Core Supervised Classification Algorithms**

| Algorithm | Core Idea | Key Advantage | Main Limitation |
| :--- | :--- | :--- | :--- |
| **Logistic Regression** | Sigmoid probability threshold | Fast, simple, and interpretable | Struggles with non-linear boundaries |
| **Decision Tree** | Hierarchical feature splits | Easy visual `IF–THEN` rules | Prone to overfitting if too deep |
| **Random Forest** | Majority vote across many trees | Very high accuracy and robustness | Less interpretable; heavier memory |
| **k-NN (k-Nearest Neighbors)** | Vote of $k$ closest neighbors | Zero training time; intuitive | Slow prediction on huge datasets |
| **Naive Bayes** | Bayes conditional probability | Blazing fast for text and spam | Assumes independent features |
| **SVM** | Maximum-margin hyperplane | Excels in high dimensions | Slow to train on millions of rows |

### 6. Supervised ML: Introduction to Regression Algorithms

#### 6.1 What Is Regression?

- **Definition:** A supervised learning task that models the mathematical relationship between independent input feature(s) $X$ and a **continuous numerical output** $Y$.
- **Goal:** Fit a smooth line or curve through training points that minimizes vertical prediction errors (**Residuals:** $e_i = y_i - \hat{y}_i$, where $y_i$ is actual and $\hat{y}_i$ is predicted).

#### 6.2 Five Important Regression Algorithms

1. **Simple Linear Regression (1 Input Feature):** Fits the best straight line $\hat{y} = mx + c$ (or $\hat{y} = \beta_0 + \beta_1 x$), where $m$ ($\beta_1$) is the slope and $c$ ($\beta_0$) is the y-intercept, minimizing squared residuals via Ordinary Least Squares or Gradient Descent (e.g., predicting House Price from Area).
2. **Multiple Linear Regression (2+ Input Features):** Extends linear modeling to multiple inputs: $\hat{y} = \beta_0 + \beta_1 x_1 + \beta_2 x_2 + \dots + \beta_n x_n$ (e.g., House Price from Area, Bedrooms, and Distance).
3. **Polynomial Regression (Curved Non-Linear Trends):** Adds higher powers of $x$: $\hat{y} = \beta_0 + \beta_1 x + \beta_2 x^2 + \dots + \beta_d x^d$ (where $d$ is the degree) to fit curved trends like crop yield vs. rainfall.
4. **Regularized Regression (Ridge $L_2$ & Lasso $L_1$):** Adds a penalty term on large weights to prevent overfitting when many correlated features exist (Lasso can shrink useless weights to zero).
5. **Decision Tree / Random Forest Regression & SVR:** Tree regressors predict the average numeric value in each leaf; **Support Vector Regression (SVR)** fits a curve inside an error tolerance tube.

```mermaid
flowchart LR
    subgraph CLF["A. Classification (Discrete Classes)"]
        C1["Input Features"] --> C2["Decision Boundary"] --> C3["Class A or Class B"]
    end
    subgraph REG["B. Regression (Continuous Line)"]
        R1["Input Features"] --> R2["Best-Fit Line y = mx + c"] --> R3["Numeric Value (Min MSE)"]
    end

    style C2 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style C3 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style R2 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style R3 fill:#dcfce7,stroke:#16a34a,color:#14532d
```

#### 6.3 Regression Evaluation Metrics & Classification vs. Regression Summary

- **Standard Regression Evaluation Formulas** *(where $n$ = sample count, $y_i$ = actual value, $\hat{y}_i$ = predicted value, $\bar{y}$ = mean actual value)*:
  - **Mean Absolute Error (MAE):** Average error magnitude in original units:
    $$\text{MAE} = \frac{1}{n}\sum_{i=1}^{n} |y_i - \hat{y}_i|$$
  - **Mean Squared Error (MSE):** Penalizes large outlier errors heavily:
    $$\text{MSE} = \frac{1}{n}\sum_{i=1}^{n} (y_i - \hat{y}_i)^2$$
  - **Root Mean Squared Error (RMSE):** Easy to interpret in the same units as $Y$:
    $$\text{RMSE} = \sqrt{\text{MSE}}$$
  - **Coefficient of Determination ($R^2$ Score):** Measures proportion of variance explained (closer to $1.0$ means a better fit):
    $$R^2 = 1 - \frac{\sum_{i=1}^{n} (y_i - \hat{y}_i)^2}{\sum_{i=1}^{n} (y_i - \bar{y})^2}$$

**Comparison: Classification vs. Regression**

| Comparison Dimension | Classification | Regression |
| :--- | :--- | :--- |
| **Output Variable Type** | Discrete / categorical class labels | Continuous real numerical quantities |
| **Geometric Goal** | Find an optimal Decision Boundary | Find an optimal Best-Fit Line or Curve |
| **Popular Algorithms** | Logistic Reg., Decision Tree, k-NN, SVM, Naive Bayes | Linear, Multiple, Polynomial, Ridge/Lasso, SVR |
| **Evaluation Metrics** | Accuracy, Precision, Recall, F1-Score, ROC-AUC (Receiver Operating Characteristic – Area Under Curve) | MAE, MSE, RMSE, $R^2$ Score |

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

<example level="easy" title="Easy: Computing Confusion Matrix Metrics (Accuracy, Precision, Recall, F1)">
**Question:**
A medical screening classifier is evaluated on $200$ patients and produces the following Confusion Matrix:
- **True Positives (TP):** $50$
- **True Negatives (TN):** $130$
- **False Positives (FP):** $10$
- **False Negatives (FN):** $10$

Calculate **Accuracy**, **Precision**, **Recall**, and **F1-Score**.

**Step-by-Step Solution:**
1. **Accuracy:**
   $$\text{Accuracy} = \frac{TP + TN}{TP + TN + FP + FN} = \frac{50 + 130}{200} = \frac{180}{200} = 0.90 = 90.0\%$$
2. **Precision:**
   $$\text{Precision} = \frac{TP}{TP + FP} = \frac{50}{50 + 10} = \frac{50}{60} \approx 0.8333 = 83.33\%$$
3. **Recall (Sensitivity):**
   $$\text{Recall} = \frac{TP}{TP + FN} = \frac{50}{50 + 10} = \frac{50}{60} \approx 0.8333 = 83.33\%$$
4. **F1-Score:**
   $$F_1 = \frac{2 \times \text{Precision} \times \text{Recall}}{\text{Precision} + \text{Recall}} = \frac{2 \times 0.8333 \times 0.8333}{0.8333 + 0.8333} = 0.8333 = 83.33\%$$

<div class="example-answer-box">
🎯 **Verified Result:** Accuracy $= 90.0\%$, Precision $= 83.33\%$, Recall $= 83.33\%$, F1-Score $= 83.33\%$.
</div>
</example>

<example level="medium" title="Medium: Evaluating a Linear Regression Model (MAE, MSE, RMSE, R²)">
**Question:**
A Simple Linear Regression model $\hat{y} = 2x + 1$ is tested on 3 data points:
- $(x_1=1, y_1=4)$, $(x_2=2, y_2=5)$, $(x_3=3, y_3=6)$.

Compute **MAE**, **MSE**, **RMSE**, and the **$R^2$ Score**.

**Step-by-Step Solution:**
1. **Compute Predictions $\hat{y}_i$ and Residuals $e_i = y_i - \hat{y}_i$:**
   - $x_1 = 1$: $\hat{y}_1 = 2(1)+1 = 3$, $e_1 = 4 - 3 = 1$, $e_1^2 = 1$
   - $x_2 = 2$: $\hat{y}_2 = 2(2)+1 = 5$, $e_2 = 5 - 5 = 0$, $e_2^2 = 0$
   - $x_3 = 3$: $\hat{y}_3 = 2(3)+1 = 7$, $e_3 = 6 - 7 = -1$, $e_3^2 = 1$
2. **MAE, MSE, RMSE:**
   - $\text{MAE} = \frac{|1| + |0| + |-1|}{3} = \frac{2}{3} \approx 0.667$
   - $\text{MSE} = \frac{1 + 0 + 1}{3} = \frac{2}{3} \approx 0.667$
   - $\text{RMSE} = \sqrt{\frac{2}{3}} \approx 0.816$
3. **$R^2$ Score:**
   - Mean actual value $\bar{y} = \frac{4 + 5 + 6}{3} = 5$.
   - Total Sum of Squares: $TSS = (4-5)^2 + (5-5)^2 + (6-5)^2 = 1 + 0 + 1 = 2$.
   - Residual Sum of Squares: $RSS = 1 + 0 + 1 = 2$.
   - $$R^2 = 1 - \frac{RSS}{TSS} = 1 - \frac{2}{2} = 0.0$$
   *(Note: $R^2 = 0$ means this particular line has the same squared error as simply predicting the mean $\bar{y} = 5$!)*

<div class="example-answer-box">
🎯 **Verified Result:** MAE $\approx 0.667$, MSE $\approx 0.667$, RMSE $\approx 0.816$, $R^2 = 0.0$.
</div>
</example>

<example level="hard" title="Hard: Naive Bayes Text Classification & SVM Margin Intuition">
**Question:**
A **Naive Bayes** spam filter is trained on $100$ emails: $40$ `Spam` and $60$ `Ham` (Not Spam).
- The word `"prize"` appears in $30$ of the $40$ Spam emails and $6$ of the $60$ Ham emails.
- The word `"invoice"` appears in $4$ of the $40$ Spam emails and $30$ of the $60$ Ham emails.

Assuming conditional independence, compute the unnormalized posterior scores $P(C) \cdot P(\text{"prize"} \mid C) \cdot P(\text{"invoice"} \mid C)$ for both `Spam` and `Ham` on a new email containing `"prize"` and `"invoice"`, and determine the predicted class.

**Step-by-Step Solution:**
1. **Prior Probabilities:**
   - $P(\text{Spam}) = \frac{40}{100} = 0.40$
   - $P(\text{Ham}) = \frac{60}{100} = 0.60$
2. **Likelihoods:**
   - $P(\text{"prize"} \mid \text{Spam}) = \frac{30}{40} = 0.75$, $\quad P(\text{"invoice"} \mid \text{Spam}) = \frac{4}{40} = 0.10$
   - $P(\text{"prize"} \mid \text{Ham}) = \frac{6}{60} = 0.10$, $\quad P(\text{"invoice"} \mid \text{Ham}) = \frac{30}{60} = 0.50$
3. **Unnormalized Posterior Scores:**
   - $\text{Score}(\text{Spam}) = 0.40 \times 0.75 \times 0.10 = 0.030$
   - $\text{Score}(\text{Ham}) = 0.60 \times 0.10 \times 0.50 = 0.030$
   - Both scores are equal ($0.030 = 0.030$), so the email sits **exactly on the decision boundary** ($P(\text{Spam} \mid X) = 0.50$). In practice, Laplace smoothing or a tie-breaker to `Ham` (to avoid false-positive blocking of legitimate invoices) is applied.

<div class="example-answer-box">
🎯 **Verified Result:** $\text{Score}(\text{Spam}) = 0.030$ and $\text{Score}(\text{Ham}) = 0.030$ ($P(\text{Spam} \mid X) = 0.50$, exact tie on the decision boundary).
</div>
</example>
