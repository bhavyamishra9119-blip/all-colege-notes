> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

#### 3.2 Computer Vision (Continued): Final Stage & Core Tasks

5. **Decision / Action:** Triggers a real-world response based on visual understanding (e.g., unlocking a phone via Face ID or braking for a pedestrian).

- **Four Core Computer Vision Tasks:**
  - **Image Classification:** Assigns one label to an entire image (e.g., `"Tumor Detected"` vs. `"Normal"`).
  - **Object Detection:** Finds multiple objects with rectangular bounding boxes and class labels (e.g., cars, cyclists, and traffic lights in one frame).
  - **Semantic Segmentation:** Classifies every individual pixel to trace exact object outlines.
  - **OCR (Optical Character Recognition):** Extracts editable text from scanned documents or vehicle license plates.

#### 3.3 Expert Systems

- **Definition:** An Expert System (ES) is knowledge-based software that mimics the decision-making of a human specialist (such as a doctor, geologist, or engineer) by reasoning over explicit facts and `IF–THEN` rules.

**Six Core Architectural Components:**

1. **Knowledge Base (KB):** The long-term memory storing domain facts and heuristic `IF <condition> THEN <action>` rules.
2. **Inference Engine (IE):** The reasoning processor that matches user inputs against KB rules using logical chaining.
3. **Working Memory (Fact Base):** Temporary session memory holding facts supplied during the current consultation.
4. **User Interface (UI):** Accepts plain-language queries or symptoms and displays final recommendations.
5. **Explanation Facility:** Answers *"Why did you ask this?"* and *"How did you reach this conclusion?"* by tracing fired rules—vital for medical and legal trust.
6. **Knowledge Acquisition Module:** Software tool used by Knowledge Engineers to extract rules from human experts and update the KB.

- **Worked Medical Rule-Based Trace:**
  - **Rule R1:** `IF (fever == HIGH) AND (cough == YES) THEN (suspect = RESPIRATORY_INFECTION)`
  - **Rule R2:** `IF (suspect == RESPIRATORY_INFECTION) AND (chest_xray == FLUID) THEN (diagnosis = PNEUMONIA)`
  - **Input Facts:** `fever = HIGH`, `cough = YES`, `chest_xray = FLUID`
  - **Step 1:** Match inputs against R1 $\rightarrow$ R1 fires $\rightarrow$ adds `suspect = RESPIRATORY_INFECTION`.
  - **Step 2:** Match updated facts against R2 $\rightarrow$ R2 fires $\rightarrow$ concludes `diagnosis = PNEUMONIA`.
- **Classic Historical Examples:** **MYCIN** (bacterial blood infection diagnosis), **DENDRAL** (chemical molecular identification), and **PROSPECTOR** (mineral ore exploration).

**Table 3: Inference Mechanisms — Forward Chaining vs. Backward Chaining**

| Parameter | Forward Chaining (Data-Driven) | Backward Chaining (Goal-Driven) |
| :--- | :--- | :--- |
| **Direction of Reasoning** | **Bottom-Up:** Known facts $\rightarrow$ fire rules $\rightarrow$ reach conclusions | **Top-Down:** Hypothesis/goal $\rightarrow$ work backward to verify facts |
| **Trigger Question** | *"Given these facts, what can we conclude?"* | *"Is hypothesis X true? Which facts prove X?"* |
| **Best Suited For** | Monitoring, planning, sensor alerts, scheduling | Medical diagnosis (MYCIN), troubleshooting, theorem proving |

**Core Domain Pipelines Comparison (NLP, Computer Vision & Expert Systems):**

```mermaid
flowchart LR
    subgraph NLP["A. NLP Pipeline"]
        N1["Raw Text"] --> N2["Lexical & Syntax"] --> N3["Semantic & Discourse"] --> N4["Intent / NLG"]
    end
    subgraph CV["B. Computer Vision Pipeline"]
        C1["Camera / Image"] --> C2["Pre-Processing"] --> C3["Feature Extraction"] --> C4["Detect & Act"]
    end
    subgraph ES["C. Expert System Architecture"]
        E1["User Query"] <--> E2["UI + Explanation"] <--> E3["Inference Engine"] <--> E4["Knowledge Base"]
    end

    style N1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style N4 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style C1 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style C4 fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style E1 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style E4 fill:#dcfce7,stroke:#16a34a,color:#14532d
```

### 4. Difference Between AI, Machine Learning, and Deep Learning

- **Nested Subset Relationship:** Deep Learning (DL) $\subset$ Machine Learning (ML) $\subset$ Artificial Intelligence (AI), where $\subset$ means *"is a subset of."* Every DL model is ML, and every ML model is AI—but not all AI uses ML (for example, rule-based Expert Systems are AI without ML).
- **1. Artificial Intelligence (Broadest Umbrella):** Any technique letting computers mimic intelligent behavior—spanning static `IF–THEN` rules, search algorithms, ML, and DL.
- **2. Machine Learning (Subset of AI):** Algorithms that learn statistical patterns from historical data without hand-coded rules, typically requiring human **Manual Feature Engineering** (picking key attributes like petal length or word count).
  - **Supervised Learning:** Learns from labeled data (e.g., Spam vs. Not Spam).
  - **Unsupervised Learning:** Finds patterns in unlabeled data (e.g., Customer Clustering).
  - **Reinforcement Learning (RL):** Learns via trial-and-error rewards (e.g., Game Playing, Robotics).
- **3. Deep Learning (Specialized Subset of ML):** Uses multi-layered Artificial Neural Networks (ANNs) to perform **Automatic Feature Extraction** directly from raw unstructured data (images, audio, text), thriving on massive datasets and Graphics Processing Units (GPUs) / Tensor Processing Units (TPUs).

- **Worked Analogy — Recognizing a Cat in an Image:**
  1. **Rule-Based AI:** Human writes rigid rules (`IF pointy_ears AND whiskers AND tail THEN cat`), which fail easily under odd angles or lighting.
  2. **Traditional ML:** Human manually extracts numeric edge/shape/color features, then trains a classifier like a Decision Tree or Support Vector Machine (SVM) on thousands of labeled photos.
  3. **Deep Learning:** Feeds raw pixels straight into a Deep CNN; early layers detect edges, middle layers detect ears/eyes, and deep layers recognize `"Cat"` with $>98\%$ accuracy.

```mermaid
flowchart TD
    AI["Artificial Intelligence (AI): Rules, Logic, Search, Expert Systems"] --> ML["Machine Learning (ML): Learns from Data (Manual Features)"]
    ML --> DL["Deep Learning (DL): Multi-Layer Neural Nets (Auto Features)"]

    style AI fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style ML fill:#fef3c7,stroke:#d97706,color:#92400e
    style DL fill:#dcfce7,stroke:#16a34a,color:#14532d
```

```chart
{
  "title": "Performance vs. Training Data Volume (AI vs. ML vs. DL)",
  "xLabel": "Training Data Volume (Relative Scale)",
  "yLabel": "Accuracy / Performance (%)",
  "series": [
    { "name": "Rule-Based AI", "points": [[1, 55], [2, 58], [4, 60], [6, 61], [8, 61], [10, 61]] },
    { "name": "Traditional ML", "points": [[1, 50], [2, 68], [4, 78], [6, 82], [8, 83], [10, 84]] },
    { "name": "Deep Learning", "points": [[1, 35], [2, 55], [4, 76], [6, 88], [8, 95], [10, 98]] }
  ],
  "footer": "Traditional ML leads on small data; Deep Learning scales best on massive datasets."
}
```

**Table 4: Comparison Matrix — AI vs. Machine Learning vs. Deep Learning**

| Comparison Parameter | Artificial Intelligence (AI) | Machine Learning (ML) | Deep Learning (DL) |
| :--- | :--- | :--- | :--- |
| **Core Goal** | Simulate human intelligence and decision-making | Learn predictive patterns from structured data | Learn hierarchical representations via deep neural nets |
| **Feature Extraction** | Hand-crafted rules and logic | Manual (engineered by human experts) | Automatic (learned end-to-end by hidden layers) |
| **Data Requirement** | Works even with small rule/fact sets | Performs well on small-to-medium datasets | Requires massive labeled/unlabeled datasets |
| **Hardware Needed** | Standard CPU (Central Processing Unit) | Standard CPU usually sufficient | High-performance GPUs / TPUs required |
| **Training Time** | Minimal (rule writing takes time) | Short (seconds to minutes) | Long (hours to weeks on clusters) |
| **Interpretability** | High (transparent logic rules) | Moderate to High (e.g., Decision Trees) | Low (often acts as a "Black Box") |
| **Best Data Type** | Symbolic facts and logical rules | Tabular / structured spreadsheets | Unstructured data (Images, Audio, Video, Text) |
| **Typical Algorithms** | A* (A-star) Search, Minimax, Expert Rules | Linear Regression, SVM, Random Forest, K-Means | CNN, RNN/LSTM (Recurrent Neural Net / Long Short-Term Memory), Transformers (GPT — Generative Pre-trained Transformer) |

### 5. Characteristics of Intelligent Systems

- **Definition:** An Intelligent System (formalized as a **Rational Intelligent Agent**) is a hardware or software entity that senses its environment, processes percepts to choose rational actions, and acts back on the environment to reach its goals.

**Eight Essential Characteristics of an Intelligent System:**

1. **Perception:** Gathers raw data from the physical or digital world via sensors (cameras, microphones, Global Positioning System — GPS, Application Programming Interfaces — APIs) and interprets it meaningfully.
2. **Learning & Adaptation:** Improves accuracy and behavior over time from new data, feedback, and past mistakes without manual reprogramming.
3. **Reasoning & Inference:** Applies deductive, inductive, or probabilistic logic to draw new conclusions from incomplete facts.
4. **Problem Solving & Planning:** Evaluates candidate paths and builds a multi-step action plan from the current state to a goal state.
5. **Autonomy:** Operates independently with minimal human supervision, adapting dynamically to unexpected changes.
6. **Goal-Directed Rationality:** Consistently chooses actions that maximize an explicit Performance Measure (e.g., shortest travel time, highest diagnostic accuracy).
7. **Knowledge Representation:** Stores facts, rules, and relationships in structured internal formats (graphs, rules, neural weights) for quick retrieval.
8. **Handling Uncertainty & Natural Interaction:** Makes sensible probabilistic decisions despite noisy or missing sensor inputs and communicates smoothly via speech, text, or dashboards.

- **The PEAS Framework:** Before building any intelligent agent, engineers specify its task environment using four pillars: **P**erformance Measure, **E**nvironment, **A**ctuators, and **S**ensors.

```mermaid
flowchart LR
    ENV["Environment: Roads, Users, Markets, Hospital Data"] -->|Percepts Raw Inputs| SEN["1. Sensors: Cameras, Mic, GPS, APIs"]
    SEN --> THK["2. Cognitive Core: KR, Reasoning, Learning, Goal Utility"]
    THK -->|Best Action| ACT["3. Actuators: Motors, Display, Brakes, API Calls"]
    ACT -->|Actions Output Effects| ENV

    style ENV fill:#fff7ed,stroke:#ea580c,color:#7c2d12
    style SEN fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style THK fill:#faf5ff,stroke:#9333ea,color:#581c87
    style ACT fill:#ecfdf5,stroke:#16a34a,color:#14532d
```

**Table 5: Worked PEAS Specifications for Classic Intelligent Systems**

| PEAS Element | Autonomous Self-Driving Car | Medical Diagnosis System | Customer Support Chatbot |
| :--- | :--- | :--- | :--- |
| **P – Performance Measure** | Safety, legal compliance, fast and smooth trip | Accurate diagnosis, low cost, minimal false negatives | Query resolution rate, fast reply, user satisfaction |
| **E – Environment** | Roads, traffic signals, pedestrians, weather | Patient records, symptoms, lab tests, medical staff | Website/app chat interface, customer database |
| **A – Actuators** | Steering, accelerator, brakes, turn signals, horn | Screen display of diagnosis, test/drug suggestions | Text/voice replies, ticket creation, API triggers |
| **S – Sensors** | Cameras, LiDAR, Radar, GPS, speedometer, sonar | Keyboard symptom entry, lab reports, MRI scans | User text input, button clicks, account history |

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
>
> - **Modern AI defines intelligence primarily as Acting Rationally (maximizing expected utility), rather than acting humanly.**
> - **PEAS stands for Performance measure, Environment, Actuators, and Sensors.**

> âš ï¸ **MISTAKES TO AVOID:**
>
> - **Believing that the Turing Test requires physical embodiment (it is strictly text-terminal based to prevent visual bias).**
> - **Confusing Artificial General Intelligence (AGI) with Narrow/Weak AI.**

---

### Graded Worked Examples

<example level="easy" title="Easy: Designing a PEAS Specification for an Automated Drone">
**Question:**
Formulate the complete **PEAS** (Performance measure, Environment, Actuators, Sensors) specification for an **Autonomous Agricultural Crop-Spraying Drone**.

**Step-by-Step Solution:**
1. **P — Performance Measure:** Maximize weed/pest coverage accuracy, minimize chemical/pesticide waste, avoid crop damage, maximize battery efficiency, and ensure zero collisions.
2. **E — Environment:** Open agricultural fields, crops, weeds, wind gusts, trees/power lines, variable sunlight, and changing terrain elevation.
3. **A — Actuators:** Four brushless rotor motors (flight control), precision spray nozzles/pumps, gimbal stabilizer, and status LED (Light-Emitting Diode)/telemetry transmitter.
4. **S — Sensors:** Multispectral/RGB cameras, LiDAR/ultrasonic altitude sensors, GPS module, Inertial Measurement Unit (IMU), and wind-speed/tank-level sensors.

<div class="example-answer-box">
🎯 **Verified Result:** PEAS mapped cleanly across Performance (coverage & safety), Environment (fields & weather), Actuators (rotors & nozzles), and Sensors (cameras, LiDAR, GPS, IMU).
</div>
</example>

<example level="medium" title="Medium: Forward Chaining vs. Backward Chaining Trace in an Expert System">
**Question:**
Consider the following Expert System Knowledge Base:
- **R1:** `IF (battery_voltage < 11.5V) THEN (battery_status = WEAK)`
- **R2:** `IF (battery_status == WEAK) AND (starter_clicks == YES) THEN (fault = DEAD_BATTERY)`
- **R3:** `IF (fault == DEAD_BATTERY) THEN (action = JUMP_START)`

Given initial facts in Working Memory: `battery_voltage = 10.8V`, `starter_clicks = YES`.
Trace **Forward Chaining** to find the recommended action, and explain how **Backward Chaining** would verify the hypothesis `action = JUMP_START`.

**Step-by-Step Solution:**
1. **Forward Chaining (Data-Driven):**
   - *Cycle 1 (Match):* `battery_voltage = 10.8V` satisfies `< 11.5V` $\rightarrow$ **R1 fires**, adding `battery_status = WEAK` to Working Memory.
   - *Cycle 2 (Match):* Now `battery_status == WEAK` AND `starter_clicks == YES` are both true $\rightarrow$ **R2 fires**, adding `fault = DEAD_BATTERY`.
   - *Cycle 3 (Match):* `fault == DEAD_BATTERY` is true $\rightarrow$ **R3 fires**, concluding `action = JUMP_START`.
2. **Backward Chaining (Goal-Driven):**
   - Start with goal `action = JUMP_START`.
   - Look at consequent of **R3**: requires sub-goal `fault = DEAD_BATTERY`.
   - Look at consequent of **R2**: requires sub-goals `battery_status = WEAK` and `starter_clicks = YES` (verified in Working Memory).
   - Look at consequent of **R1**: requires `battery_voltage < 11.5V` (verified: $10.8\text{V} < 11.5\text{V}$).
   - All sub-goals hold $\rightarrow$ Goal `action = JUMP_START` is proved!

<div class="example-answer-box">
🎯 **Verified Result:** Both Forward Chaining (R1 $\rightarrow$ R2 $\rightarrow$ R3) and Backward Chaining (R3 $\leftarrow$ R2 $\leftarrow$ R1) conclude `action = JUMP_START`.
</div>
</example>

<example level="hard" title="Hard: Selecting Between Rule-Based AI, Traditional ML, and Deep Learning">
**Question:**
A hospital wants to deploy three different software modules:
- **Module A:** Automated drug-interaction checker based on $150$ strict FDA (Food and Drug Administration) clinical rules that must provide exact legal audit explanations.
- **Module B:** Patient readmission risk predictor using a tabular spreadsheet of $4{,}000$ patients and $18$ structured clinical features (age, blood pressure, BMI — Body Mass Index, etc.).
- **Module C:** Automated tumor segmentation from $500{,}000$ raw 3D MRI brain scans.

Recommend the optimal paradigm (**Rule-Based AI**, **Traditional ML**, or **Deep Learning**) for each module and justify your choice using feature extraction, data volume, hardware, and interpretability criteria.

**Step-by-Step Solution:**
1. **Module A $\rightarrow$ Rule-Based AI (Expert System):**
   - *Justification:* Rules are explicit, deterministic, and small ($150$ rules). Requires $100\%$ auditability via an Explanation Facility (`HOW/WHY`), which black-box neural networks lack. Runs on a standard CPU.
2. **Module B $\rightarrow$ Traditional Machine Learning (e.g., Random Forest / Logistic Regression):**
   - *Justification:* Data is structured/tabular and medium-sized ($4{,}000$ rows, $18$ human-engineered features). Traditional ML outperforms Deep Learning on small/medium tabular datasets, trains in seconds on CPU, and retains moderate-to-high interpretability.
3. **Module C $\rightarrow$ Deep Learning (e.g., 3D Convolutional Neural Network — U-Net):**
   - *Justification:* Data is massive ($500{,}000$ scans) and unstructured (raw 3D voxels). Manual feature engineering is infeasible; Deep Learning performs automatic hierarchical feature extraction from raw pixels/voxels and scales on GPUs/TPUs.

<div class="example-answer-box">
🎯 **Verified Result:** Module A = Rule-Based Expert System; Module B = Traditional ML; Module C = Deep Learning (CNN).
</div>
</example>
