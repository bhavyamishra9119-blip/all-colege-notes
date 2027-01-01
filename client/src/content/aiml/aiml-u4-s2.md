> 🟢 **EXAM WEIGHTAGE:** 26 - 30 Marks | Strictly Aligned with Official 2026–27 Curriculum


#### 3.3 Smart Devices (IoT, Wearables & Edge Machine Learning)

How ML Powers Everyday Smart Devices: Embeds lightweight trained models directly onto
device microchips (Edge ML / TinyML — Tiny Machine Learning for microcontrollers) or syncs sensor streams with cloud ML models for instant
intelligent response.
- **Major Smart-Device Applications:** 
Voice Assistants & Smart Speakers (Alexa, Siri, Google Assistant): Wake-word detection
on device + Automatic Speech Recognition (ASR) + Natural Language Understanding (NLU).
- **Smartphones:** Face/fingerprint biometric unlock, computational night-mode photography, real-
time spam call blocking, and adaptive battery optimization.
Smart Wearables (Smartwatches & Fitness Bands): Classify walking/running/sleeping
activities, detect irregular heartbeats (atrial fibrillation), and trigger automatic fall-detection SOS
alerts.
Smart Homes & Thermostats (e.g., Nest): Learn household occupancy schedules
automatically to adjust HVAC (Heating, Ventilation, and Air Conditioning) heating/cooling and cut electricity consumption without manual
programming.

1. **Recommendation Systems**
- **Inputs:** Clicks, Ratings, History
- **Engines:** 
Content | Collab. | Hybrid
- **Examples:** 
Netflix, Amazon, Spotify

2. **Automation**
- **Inputs:** Cameras, LiDAR (Light Detection and Ranging), Sensors
- **ML Tasks:** 
Defect Vision, Fault Pred.
- **Examples:** 
Self-Driving, Smart Robots

3. **Smart Devices (IoT)**
- **Inputs:** Voice, Heart Rate, Temp
- **Deployment:** 
On-Device Edge ML + Cloud
- **Examples:** 
Alexa, Watch, Smart AC (Air Conditioner)

> 🖼️ **Figure 4: Summary Map of Core Machine Learning Application Areas**

Recommendation
Type
How It Works Strength Limitation
Content-Based Matches item features to
user’s past likes
No data needed from
other users
Narrow "filter bubble"
suggestions
Collaborative Finds users with similar
rating patterns
Discovers fresh,
unexpected items
Cold-Start problem for
new users/items
Hybrid Combines Content +
Collaborative signals
Highest accuracy &
solves cold start
Higher engineering &
compute cost


### 4. Machine Learning Workflow & Model Development Lifecycle


#### 4.1 The 8-Stage End-to-End ML Development Lifecycle

Stage 1 — Problem Formulation & Goal Definition
Translate a business or engineering need into a clear ML task (Supervised vs. Unsupervised;
Classification vs. Regression).
Select the exact success metric before modeling (e.g., 95% Recall for medical screening or low
RMSE for price forecasting).
Stage 2 — Data Collection & Integration
Gather relevant, representative raw data from databases, CSV (Comma-Separated Values) logs, APIs (Application Programming Interfaces), web scrapers, or IoT
sensors.
- **Golden Rule:** "Garbage In, Garbage Out (GIGO)" — model quality never exceeds the quality of
its underlying data.
Stage 3 — Data Exploration (EDA — Exploratory Data Analysis) & Data Preprocessing (60–70% of Project Time)
- **Handle Missing Values:** Impute gaps using mean, median, or mode, or remove severely
corrupted rows.
- **Remove Duplicates & Outliers:** Prevent noisy extreme values from skewing learned parameters.
- **Encode Categorical Text:** Convert text labels (e.g., Red/Blue/Green) into numeric form via Label
Encoding or One-Hot Encoding.
- **Feature Scaling:** Normalize ([0, 1]) or Standardize (mean μ = 0, standard deviation σ = 1) numerical columns so large-scale
values (e.g., Salary) do not overpower small-scale ones (e.g., Age).
Stage 4 — Feature Engineering & Feature Selection
Create informative domain variables (e.g., deriving BMI — Body Mass Index — from Height & Weight) to expose clearer
patterns to the model.
Drop irrelevant or redundant columns to reduce complexity, avoid noise, and speed up training.
Stage 5 — Dataset Splitting (Preventing Data Leakage)
- **Training Set (~70%):** Used by the algorithm to learn internal weights or decision rules.
- **Validation Set (~15%):** Used to compare candidate algorithms and tune hyperparameters.
- **Test Set (~15%):** Held strictly untouched until the very end to measure unbiased real-world
performance.
Stage 6 — Model Selection & Training
Start with a simple, interpretable baseline model (e.g., Linear or Logistic Regression), then train
more expressive candidates (Decision Trees, Random Forest, SVM) on the training split.

Stage 7 — Model Evaluation & Hyperparameter Tuning
Evaluate on unseen validation/test data using task-specific metrics (Accuracy/F1 — F1-Score — for Classification;
RMSE/R2 — Coefficient of Determination — for Regression).
Tune external settings (Hyperparameters such as tree depth or k in k-NN) via Cross-Validation &
Grid Search to prevent Underfitting and Overfitting.
Stage 8 — Deployment, Monitoring & Retraining (Maintenance Loop)
Deploy the validated model into production (REST — Representational State Transfer — API, cloud service, or embedded edge chip).
Continuously monitor for Data Drift (live real-world data gradually diverging from training data)
and retrain periodically to preserve accuracy.

1. **Problem Definition**

2. **Data Collection**

3. **Cleaning & Preprocessing**

4. **Feature Engineering**

5. **Train/Val/Test Split**

6. **Model Training**

7. **Evaluation & Tuning**

8. **Deploy & Monitor**
Drift Retraining
- **Standard Dataset Split:** Training Set (70%) Val 15% Test 15%
- **Iterative Lifecycle:** Model quality is continuously validated & updated as live data evolves



<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 SUPERVISED LEARNING: CLASSIFICATION VS. REGRESSION</div>
</div>

| Attribute | Classification | Regression |
| :--- | :--- | :--- |
| **Target Variable Type** | **Discrete / Categorical Classes** (Finite labels) | **Continuous / Numerical Quantity** (Infinite real values) |
| **Mathematical Nature** | Maps input vector to class probabilities $P(Y=k \mid X)$ for class $k$ | Maps input vector to real-valued scalar $\hat{y} \in \mathbb{R}$ (where $\in$ means "belongs to" and $\mathbb{R}$ is the set of real numbers) |
| **Visual Output Model** | **Decision Boundary** partitioning feature space | **Best-Fit Regression Line / Curve / Hyperplane** |
| **Evaluation Metrics** | Accuracy, Precision, Recall, F1-Score, ROC-AUC (Receiver Operating Characteristic – Area Under Curve) | Mean Squared Error (MSE), RMSE, Mean Absolute Error (MAE), $R^2$ |
| **Example Problems** | Cancer detection (Malignant/Benign), Sentiment analysis | Predicting stock price, estimating house value, temperature |
| **Representative Algorithms**| Logistic Regression, Support Vector Machines, Random Forest | Linear Regression, Polynomial Regression, Ridge, Lasso |



#### 4.2 Crucial Lifecycle Pitfalls: Underfitting vs. Optimal Fit vs. Overfitting

- **Underfitting (High Bias):** Model is too simple to capture underlying patterns → performs poorly
on both Training AND Test data. Fix: Use a richer model, add better features, train longer.
- **Optimal Fit (Good Generalization):** Captures true underlying signal while ignoring random noise
→ achieves low error on both Training AND unseen Test data.
- **Overfitting (High Variance):** Model memorizes training data and its random noise → performs
nearly 100% on Training data but poorly on unseen Test data. Fix: Add more training data,
apply Regularization, prune deep trees, or reduce unnecessary features.
(a) Underfitting
Too simple (High Bias)
(b) Optimal Fit (Ideal)
Generalizes well!
(c) Overfitting
Memorizes noise (High Var.)



<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 BIAS-VARIANCE TRADEOFF: UNDERFITTING VS. OPTIMAL FIT VS. OVERFITTING</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="200" viewBox="0 0 760 200" xmlns="http://www.w3.org/2000/svg">
      <!-- Underfitting -->
      <rect x="20" y="15" width="220" height="170" rx="8" fill="#f8fafc" stroke="#dc2626" stroke-width="1.5"/>
      <text x="130" y="38" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#dc2626" text-anchor="middle">Underfitting (High Bias)</text>
      <!-- Diagram -->
      <line x1="40" y1="140" x2="210" y2="140" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="50" y1="50" x2="50" y2="150" stroke="#cbd5e1" stroke-width="1"/>
      <path d="M 60 130 L 200 65" fill="none" stroke="#dc2626" stroke-width="2"/>
      <text x="130" y="160" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Model Too Simple (Underfit)</text>
      <text x="130" y="175" font-family="Inter, sans-serif" font-size="9" fill="#dc2626" text-anchor="middle">High Train Error &amp; High Test Error</text>

      <!-- Optimal Fit -->
      <rect x="270" y="15" width="220" height="170" rx="8" fill="#f8fafc" stroke="#16a34a" stroke-width="1.5"/>
      <text x="380" y="38" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#166534" text-anchor="middle">Optimal Fit (Just Right)</text>
      <!-- Diagram -->
      <line x1="290" y1="140" x2="460" y2="140" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="300" y1="50" x2="300" y2="150" stroke="#cbd5e1" stroke-width="1"/>
      <path d="M 310 135 Q 380 60, 450 75" fill="none" stroke="#16a34a" stroke-width="2.5"/>
      <text x="380" y="160" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Balances Bias &amp; Variance</text>
      <text x="380" y="175" font-family="Inter, sans-serif" font-size="9" fill="#166534" text-anchor="middle">Low Train Error &amp; Low Test Error</text>

      <!-- Overfitting -->
      <rect x="520" y="15" width="220" height="170" rx="8" fill="#f8fafc" stroke="#2563eb" stroke-width="1.5"/>
      <text x="630" y="38" font-family="Inter, sans-serif" font-size="12" font-weight="700" fill="#1e40af" text-anchor="middle">Overfitting (High Variance)</text>
      <!-- Diagram -->
      <line x1="540" y1="140" x2="710" y2="140" stroke="#cbd5e1" stroke-width="1"/>
      <line x1="550" y1="50" x2="550" y2="150" stroke="#cbd5e1" stroke-width="1"/>
      <path d="M 560 130 Q 575 60, 590 120 T 630 70 T 670 125 T 700 65" fill="none" stroke="#2563eb" stroke-width="2"/>
      <text x="630" y="160" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#0f172a" text-anchor="middle">Memorizes Training Noise</text>
      <text x="630" y="175" font-family="Inter, sans-serif" font-size="9" fill="#1e40af" text-anchor="middle">Zero Train Error, Huge Test Error!</text>
    </svg>
  </div>
</div>

| Model State | Bias Level | Variance Level | Training Error | Testing Error | Corrective Engineering Action |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Underfitting** | **High Bias** | Low Variance | High | High | Increase model complexity, engineer polynomial features, reduce regularization |
| **Optimal Fit** | **Low Bias** | **Low Variance** | Low | Low | Model generalizes cleanly to unseen real-world data |
| **Overfitting** | Low Bias | **High Variance** | Near Zero ($0\%$) | **Very High** | Add Regularization ($L_1$ Lasso / $L_2$ Ridge), collect more data, apply Dropout, prune decision trees |




## PART II: SUPERVISED MACHINE LEARNING (CLASSIFICATION & REGRESSION)

- **5. Supervised ML:** Introduction to Classification Algorithms


#### 5.1 What Is Classification?

- **Definition:** A supervised learning task where the model predicts a discrete categorical class
label for a given input example by learning a Decision Boundary separating different classes in
feature space.
Three Common Types of Classification:
- **Binary Classification (2 Classes):** Output is Yes/No or 0/1 (e.g., Fraud vs. Genuine; Disease
Positive vs. Negative; Pass vs. Fail).
Multi-Class Classification (3+ Mutually Exclusive Classes): Input belongs to exactly one of
K categories (e.g., Handwritten Digit 0–9; Sentiment: Positive / Neutral / Negative).
- **Multi-Label Classification:** One input can receive multiple labels simultaneously (e.g., a movie
tagged as both Action AND Sci-Fi).

#### 5.2 Six Core Classification Algorithms (Beginner-Friendly Breakdown)


##### 1. Logistic Regression (Probabilistic Linear Classifier)

- **Core Idea:** Despite having "Regression" in its name, it is strictly a Classification algorithm. It
passes a linear weighted sum through the S-shaped Sigmoid Function: P(y = 1) = 1 / (1 + e−(w·x + b)) (where e ≈ 2.718 is Euler's number, w is the weight vector, x is the input vector, and b is the bias), outputting a probability between 0 and 1.
- **Decision Rule:** If P ≥ 0.5 → Class 1; else → Class 0. Fast, interpretable baseline for binary tasks.

##### 1b. Neural Networks: Forward Pass, Backpropagation & Activations (Exam Essential)
- **Forward Pass:** Inputs $(x_1, x_2)$ multiply by weights ($w_{11}, w_{12}, w_{21}, w_{22}$) to compute hidden pre-activations $z_j = \sum w_{ij} x_i + b_j$, pass through activation $h_j = \sigma(z_j)$, and produce output prediction $\hat{y}$ and Loss $L(\hat{y}, y)$.
- **Backpropagation (Chain Rule Gradient Flow):** Propagates loss gradients backward from output to input layers ($\frac{\partial L}{\partial w_{ij}} = \frac{\partial L}{\partial \hat{y}} \cdot \frac{\partial \hat{y}}{\partial h_j} \cdot \frac{\partial h_j}{\partial z_j} \cdot x_i$) to update weights via Gradient Descent: $w_{ij} \leftarrow w_{ij} - \eta \frac{\partial L}{\partial w_{ij}}$.

| Activation Function | Formula $f(z)$ | Derivative $f'(z)$ | Key Advantage / Risk |
| :--- | :--- | :--- | :--- |
| **Sigmoid ($\sigma$)** | $\frac{1}{1 + e^{-z}}$ | $\sigma(z)(1 - \sigma(z))$ | Smooth $[0,1]$ probability; **Vanishing Gradient** (max $f'=0.25$) |
| **ReLU** | $\max(0, z)$ | $1$ for $z > 0$; $0$ for $z \le 0$ | Fast deep convergence; **Dying ReLU** when $z \le 0$ |

##### 2. Decision Tree Classifier (Rule-Splitting Tree)

- **Core Idea:** Recursively splits the dataset at internal nodes using the best feature question
(measured by Gini Impurity or Information Gain / Entropy) until leaf nodes assign a final class
label.
- **Strength:** Easy to read like a flowchart (transparent rules) and requires no feature scaling.

##### 3. Random Forest (Ensemble of Decision Trees)

- **Core Idea:** Builds many independent Decision Trees on random subsets of data and features
(Bagging) and combines their predictions via Majority Voting — drastically reducing overfitting
and boosting accuracy.
##### 4. k-Nearest Neighbors (k-NN — Instance-Based / Lazy Learner)
- **Core Idea:** Stores the training dataset; when a new point arrives, computes its distance (e.g.,
Euclidean distance) to all points, finds the k closest neighbors, and assigns the majority class
among them.
- **Practical Tip:** Requires feature scaling; choosing an odd k (e.g., k = 3, 5) avoids tie votes in
binary tasks.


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

<example level="easy" title="Easy: Diagnosing Underfitting vs. Optimal Fit vs. Overfitting">
**Question:**
Three candidate models are trained to predict student exam scores:
- **Model A:** Training Error $= 28\%$, Test Error $= 30\%$
- **Model B:** Training Error $= 0.5\%$, Test Error $= 26\%$
- **Model C:** Training Error $= 4\%$, Test Error $= 5\%$

Identify which model is **Underfitting**, **Overfitting**, and **Optimal Fit**, and state one corrective action for each flawed model.

**Step-by-Step Solution:**
1. **Model A (Train $28\%$, Test $30\%$) $\rightarrow$ Underfitting (High Bias):**
   - Both training and test errors are high; the model is too simple to capture the underlying pattern.
   - *Fix:* Increase model complexity, add informative features, or reduce regularization.
2. **Model B (Train $0.5\%$, Test $26\%$) $\rightarrow$ Overfitting (High Variance):**
   - Near-zero training error but huge test error; the model memorized training noise.
   - *Fix:* Collect more training data, apply $L_1/L_2$ regularization, or prune deep trees.
3. **Model C (Train $4\%$, Test $5\%$) $\rightarrow$ Optimal Fit:**
   - Low training error and low test error with a tiny generalization gap ($1\%$).

<div class="example-answer-box">
🎯 **Verified Result:** Model A = Underfitting (High Bias); Model B = Overfitting (High Variance); Model C = Optimal Fit.
</div>
</example>

<example level="medium" title="Medium: Feature Scaling (Min-Max & Z-Score) and Logistic Regression Prediction">
**Question:**
**(a)** In a dataset, `Age` has values $[20, 30, 40]$ (mean $\mu = 30$, std $\sigma = 8.165$). Compute the **Min-Max normalized** value in $[0, 1]$ and the **Z-score standardized** value for `Age = 35`.
**(b)** A Logistic Regression model has weights $w \cdot x + b = 1.386$. Compute the predicted probability $P(y = 1) = \frac{1}{1 + e^{-(w \cdot x + b)}}$ and classify the sample (threshold $0.5$).

**Step-by-Step Solution:**
1. **Part (a) — Feature Scaling for `Age = 35`:**
   - *Min-Max Normalization* ($\min = 20, \max = 40$):
     $$x_{\text{norm}} = \frac{35 - 20}{40 - 20} = \frac{15}{20} = 0.75$$
   - *Z-Score Standardization* ($\mu = 30, \sigma = 8.165$):
     $$z = \frac{35 - 30}{8.165} = \frac{5}{8.165} \approx 0.612$$
2. **Part (b) — Logistic Regression Sigmoid:**
   - Given $z = w \cdot x + b = 1.386$, note $e^{-1.386} \approx 0.250$:
     $$P(y = 1) = \frac{1}{1 + e^{-1.386}} = \frac{1}{1 + 0.250} = \frac{1}{1.250} = 0.80$$
   - Since $0.80 \ge 0.50$, the model predicts **Class 1**.

<div class="example-answer-box">
🎯 **Verified Result:** (a) Min-Max $= 0.75$, Z-score $\approx 0.612$; (b) $P(y=1) = 0.80 \Rightarrow$ **Class 1**.
</div>
</example>

<example level="hard" title="Hard: Computing k-NN Classification & Decision Tree Entropy / Information Gain">
**Question:**
**(a) k-NN:** A 2D dataset has 4 labeled points: $P_1(1,1)\text{: Red}$, $P_2(2,2)\text{: Red}$, $P_3(4,4)\text{: Blue}$, $P_4(5,3)\text{: Blue}$. Classify query point $Q(2,3)$ using **$k = 3$ Nearest Neighbors** (Euclidean distance).
**(b) Decision Tree:** A parent node has $10$ samples: $6$ `Pass` and $4$ `Fail`. Compute the **Entropy** $H(S) = -p_+\log_2 p_+ - p_-\log_2 p_-$ (where $p_+$ and $p_-$ are the proportions of `Pass` and `Fail` samples in node $S$). (Use $\log_2(0.6) \approx -0.737$, $\log_2(0.4) \approx -1.322$).

**Step-by-Step Solution:**
1. **Part (a) — k-NN ($k = 3$) for $Q(2,3)$:**
   - $d(Q, P_1) = \sqrt{(2-1)^2 + (3-1)^2} = \sqrt{1 + 4} = \sqrt{5} \approx 2.24$ (`Red`)
   - $d(Q, P_2) = \sqrt{(2-2)^2 + (3-2)^2} = \sqrt{0 + 1} = 1.00$ (`Red`)
   - $d(Q, P_3) = \sqrt{(2-4)^2 + (3-4)^2} = \sqrt{4 + 1} = \sqrt{5} \approx 2.24$ (`Blue`)
   - $d(Q, P_4) = \sqrt{(2-5)^2 + (3-3)^2} = \sqrt{9 + 0} = 3.00$ (`Blue`)
   - The $k = 3$ nearest neighbors are $P_2\text{ (Red, 1.00)}$, $P_1\text{ (Red, 2.24)}$, and $P_3\text{ (Blue, 2.24)}$.
   - Majority vote: $2\text{ Red}$ vs. $1\text{ Blue}$ $\Rightarrow$ **$Q(2,3)$ is classified as Red**.
2. **Part (b) — Decision Tree Entropy:**
   - $p_+ = \frac{6}{10} = 0.6$, $p_- = \frac{4}{10} = 0.4$.
   - $$H(S) = -\big(0.6 \times (-0.737) + 0.4 \times (-1.322)\big) = -(-0.4422 - 0.5288) = 0.971\text{ bits}$$

<div class="example-answer-box">
🎯 **Verified Result:** (a) $Q(2,3)$ classified as **Red** ($2$ Red vs $1$ Blue); (b) Parent Entropy $H(S) \approx 0.971\text{ bits}$.
</div>
</example>

