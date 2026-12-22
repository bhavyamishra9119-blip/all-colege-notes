> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

<div class="visual-enrichment-card">
  <div class="visual-card-header">🗺️ INTELLIGENT AGENT ARCHITECTURE &amp; PEAS FEEDBACK FLOWCHART</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 760 286" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="flow-arrow-aiml-u1-s2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
        <marker id="flow-arrow-aiml-u1-s2-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
        </marker>
        <marker id="flow-arrow-aiml-u1-s2-orange" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#ea580c"/>
        </marker>
      </defs>
      <rect x="0" y="0" width="760" height="286" rx="8" fill="#f8fafc"/>

      <!-- Agent Core Dashed Boundary -->
      <rect x="218" y="16" width="522" height="148" rx="10" fill="none" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="5,4"/>
      <text x="479" y="34" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#0f172a" text-anchor="middle">AGENT CORE (SENSE → THINK → ACT)</text>

      <!-- Environment -->
      <rect x="20" y="52" width="144" height="88" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2"/>
      <text x="92" y="75" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#7c2d12" text-anchor="middle">ENVIRONMENT</text>
      <text x="92" y="94" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a" text-anchor="middle">External World State</text>
      <text x="92" y="110" font-family="Inter, sans-serif" font-size="9" fill="#7c2d12" text-anchor="middle">Tasks &amp; Constraints</text>
      <text x="92" y="125" font-family="Inter, sans-serif" font-size="9" fill="#7c2d12" text-anchor="middle">Observable Signals</text>

      <!-- Percept Arrow -->
      <line x1="164" y1="96" x2="224" y2="96" stroke="#2563eb" stroke-width="2.2" marker-end="url(#flow-arrow-aiml-u1-s2)"/>
      <text x="193" y="86" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">Percept</text>

      <!-- Sensors -->
      <rect x="230" y="52" width="134" height="88" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="297" y="75" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">SENSORS</text>
      <text x="297" y="94" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a" text-anchor="middle">Cameras &amp; Mics</text>
      <text x="297" y="110" font-family="Inter, sans-serif" font-size="9" fill="#1e3a8a" text-anchor="middle">Network &amp; Inputs</text>
      <text x="297" y="125" font-family="Inter, sans-serif" font-size="9" fill="#1e3a8a" text-anchor="middle">Measure State</text>

      <line x1="364" y1="96" x2="395" y2="96" stroke="#2563eb" stroke-width="2.2" marker-end="url(#flow-arrow-aiml-u1-s2)"/>

      <!-- Agent Function -->
      <rect x="401" y="46" width="166" height="100" rx="8" fill="#faf5ff" stroke="#9333ea" stroke-width="2"/>
      <text x="484" y="68" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#581c87" text-anchor="middle">AGENT FUNCTION</text>
      <text x="484" y="88" font-family="Inter, sans-serif" font-size="11" font-weight="700" fill="#0f172a" text-anchor="middle">f(P*) : P* → A</text>
      <text x="484" y="106" font-family="Inter, sans-serif" font-size="9" fill="#581c87" text-anchor="middle">Maps Percept Sequence</text>
      <text x="484" y="121" font-family="Inter, sans-serif" font-size="9" fill="#581c87" text-anchor="middle">to Optimal Action</text>

      <line x1="567" y1="96" x2="598" y2="96" stroke="#2563eb" stroke-width="2.2" marker-end="url(#flow-arrow-aiml-u1-s2)"/>

      <!-- Actuators -->
      <rect x="604" y="52" width="124" height="88" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="666" y="75" font-family="Inter, sans-serif" font-size="11.5" font-weight="700" fill="#14532d" text-anchor="middle">ACTUATORS</text>
      <text x="666" y="94" font-family="Inter, sans-serif" font-size="9.5" fill="#0f172a" text-anchor="middle">Motors &amp; Arms</text>
      <text x="666" y="110" font-family="Inter, sans-serif" font-size="9" fill="#14532d" text-anchor="middle">Screens &amp; APIs</text>
      <text x="666" y="125" font-family="Inter, sans-serif" font-size="9" fill="#14532d" text-anchor="middle">Exert Control</text>

      <!-- Action Feedback Loop back to Environment -->
      <path d="M 666 140 L 666 186 L 92 186 L 92 145" fill="none" stroke="#16a34a" stroke-width="2.2" marker-end="url(#flow-arrow-aiml-u1-s2-green)"/>
      <rect x="275" y="175" width="210" height="20" rx="4" fill="#ecfdf5" stroke="#16a34a" stroke-width="1"/>
      <text x="380" y="189" font-family="Inter, sans-serif" font-size="9.5" font-weight="700" fill="#14532d" text-anchor="middle">Action (Updates Environment)</text>

      <!-- PEAS Feedback Arrow from Environment/Action Loop -->
      <path d="M 484 214 L 484 151" fill="none" stroke="#ea580c" stroke-width="1.8" stroke-dasharray="4,3" marker-end="url(#flow-arrow-aiml-u1-s2-orange)"/>
      <text x="546" y="207" font-family="Inter, sans-serif" font-size="8.5" font-weight="700" fill="#7c2d12" text-anchor="middle">PEAS Utility Feedback</text>

      <!-- PEAS Row -->
      <rect x="20" y="216" width="170" height="54" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
      <text x="105" y="236" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#1e3a8a" text-anchor="middle">P: Performance</text>
      <text x="105" y="254" font-family="Inter, sans-serif" font-size="9" fill="#0f172a" text-anchor="middle">Objective Utility Metric</text>

      <rect x="203" y="216" width="170" height="54" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.5"/>
      <text x="288" y="236" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#7c2d12" text-anchor="middle">E: Environment</text>
      <text x="288" y="254" font-family="Inter, sans-serif" font-size="9" fill="#0f172a" text-anchor="middle">Physical or Digital Space</text>

      <rect x="386" y="216" width="170" height="54" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="471" y="236" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#14532d" text-anchor="middle">A: Actuators</text>
      <text x="471" y="254" font-family="Inter, sans-serif" font-size="9" fill="#0f172a" text-anchor="middle">Output Control Devices</text>

      <rect x="569" y="216" width="171" height="54" rx="6" fill="#faf5ff" stroke="#9333ea" stroke-width="1.5"/>
      <text x="654.5" y="236" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#581c87" text-anchor="middle">S: Sensors</text>
      <text x="654.5" y="254" font-family="Inter, sans-serif" font-size="9" fill="#0f172a" text-anchor="middle">Input State Instruments</text>
    </svg>
  </div>
</div>


### 5. Decision / Action: Triggering downstream action (e.g., unlocking a smartphone via Face ID or

braking for a pedestrian).
- **Four Core Computer Vision Tasks:** 
- **Image Classification:** Assigns a single label to an entire image (e.g., "Tumor Detected" vs.
"Normal").
- **Object Detection:** Locates multiple objects with rectangular bounding boxes and class labels
(e.g., detecting cars, cyclists, and traffic lights simultaneously).
- **Semantic Segmentation:** Classifies every individual pixel in the image to trace exact object
boundaries.
OCR (Optical Character Recognition): Extracts editable text from scanned documents or
vehicle license plates.

### 3.3 Expert Systems

- **Definition:** An Expert System is a knowledge-based AI software program designed to emulate
the decision-making ability of a specialized human domain expert (such as a doctor, geologist, or
engineer) by reasoning over an explicit database of facts and IF–THEN production rules.
Six Core Architectural Components of an Expert System:

- **1. Knowledge Base (KB):** The "brain" storing domain-specific facts and heuristic rules written in

IF <condition> THEN <action/conclusion> format.

- **2. Inference Engine (IE):** The reasoning processor that matches user inputs against Knowledge

Base rules to derive new conclusions using logical chaining.

- **3. Working Memory (Fact Base):** Temporary workspace holding facts supplied by the user

during the current consultation session.

- **4. User Interface (UI):** Accepts user queries/symptoms in plain language and displays final

diagnoses or recommendations.

- **5. Explanation Facility:** Justifies "Why did you ask this?" and "How did you reach this

conclusion?" by tracing the exact rules fired (vital for medical/legal trust).

### 6. Knowledge Acquisition Module: Tool used by Knowledge Engineers to extract expertise from

human specialists and update the Knowledge Base.
Worked Inference Example (Medical Rule-Based Trace):
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML (Artificial Intelligence and Machine Learning)

- **Rule R1:** IF (fever == HIGH) AND (cough == YES) THEN (suspect =
RESPIRATORY_INFECTION)
- **Rule R2:** IF (suspect == RESPIRATORY_INFECTION) AND (chest_xray == FLUID) THEN
(diagnosis = PNEUMONIA)
- **Input Facts:** fever = HIGH, cough = YES, chest_xray = FLUID
- **Forward Chaining Trace:** 
- **Step 1:** Match Input Facts against R1 -> Fires R1 -> Adds fact: suspect =
RESPIRATORY_INFECTION
- **Step 2:** Match updated facts against R2 -> Fires R2 -> Conclusion: diagnosis =
PNEUMONIA
- **Classic Historical Examples:** MYCIN (diagnosed bacterial blood infections and recommended
antibiotics), DENDRAL (identified chemical molecular structures from mass spectrometry), and
PROSPECTOR (mineral exploration).

> 📊 **Table 3: Inference Mechanisms in Expert Systems — Forward Chaining vs. Backward Chaining**

Parameter Forward Chaining (Data-Driven) Backward Chaining (Goal-Driven)
Direction of
Reasoning
- **Bottom-Up:** Starts from known facts →
fires matching rules → reaches
conclusions.
- **Top-Down:** Starts from a hypothesis/goal →
works backward to verify required facts.
Trigger
Question
"Given these current facts, what can we
conclude?"
"Is hypothesis X true? Which conditions prove
X?"
Best Suited For Monitoring, planning, sensor alerts,
scheduling
Medical diagnosis (MYCIN), troubleshooting,
theorem proving
(A) Natural Language Processing (NLP) Pipeline:
Raw Text/Speech 1. Lexical 2. Syntactic 3. Semantic 4–5. Discourse Intent / NLG
(B) Computer Vision (CV) Processing Pipeline:
Camera / Image Pre-Processing Feature Extraction Detect / Classify Visual Action
(C) Expert System Block Architecture:
Non-Expert
User Query
User Interface
+ Explanation
Inference Engine
Forward / Backward
Knowledge Base
IF–THEN Rules
Human Expert
& Knowledge Eng.



<div class="visual-enrichment-card">
  <div class="visual-card-header">📊 INTELLIGENT AGENT ARCHITECTURE & THE PEAS FRAMEWORK</div>
  <div class="visual-diagram-container">
    <svg width="100%" height="220" viewBox="0 0 760 220" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <marker id="agentArrow" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
          <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
        </marker>
      </defs>
      <!-- Agent Box -->
      <rect x="220" y="30" width="320" height="110" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
      <text x="380" y="55" font-family="Inter, sans-serif" font-size="14" font-weight="bold" fill="#1e40af" text-anchor="middle">INTELLIGENT AGENT</text>
      <!-- Sensors & Actuators inside agent -->
      <rect x="240" y="70" width="120" height="45" rx="4" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="300" y="90" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af" text-anchor="middle">Sensors</text>
      <text x="300" y="104" font-family="Inter, sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">(Cameras, LiDAR, GPS)</text>

      <rect x="400" y="70" width="120" height="45" rx="4" fill="#ffffff" stroke="#3b82f6" stroke-width="1.5"/>
      <text x="460" y="90" font-family="Inter, sans-serif" font-size="10.5" font-weight="bold" fill="#1e40af" text-anchor="middle">Actuators</text>
      <text x="460" y="104" font-family="Inter, sans-serif" font-size="8.5" fill="#64748b" text-anchor="middle">(Steering, Motors, Screen)</text>

      <!-- Environment Box -->
      <rect x="120" y="170" width="520" height="40" rx="6" fill="#f1f5f9" stroke="#64748b" stroke-width="1.5"/>
      <text x="380" y="195" font-family="Inter, sans-serif" font-size="12" font-weight="bold" fill="#334155" text-anchor="middle">ENVIRONMENT (Physical World, Roads, Web, Users)</text>

      <!-- Sensor arrow from Env to Sensors -->
      <path d="M 180 170 L 180 92 L 235 92" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#agentArrow)"/>
      <text x="170" y="130" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#2563eb" text-anchor="middle">Percepts</text>

      <!-- Actuator arrow from Actuators to Env -->
      <path d="M 525 92 L 580 92 L 580 170" fill="none" stroke="#16a34a" stroke-width="2" marker-end="url(#agentArrow)"/>
      <text x="590" y="130" font-family="Inter, sans-serif" font-size="10" font-weight="bold" fill="#166534" text-anchor="middle">Actions</text>
    </svg>
  </div>
</div>

| PEAS Element | Autonomous Self-Driving Taxi | Automated Medical Diagnosis System | E-Commerce Recommendation Bot |
| :--- | :--- | :--- | :--- |
| **P – Performance Measure** | Safety, passenger arrival speed, legal compliance, comfort | Correct diagnosis, minimal false negatives, patient recovery | Click-through rate, sales revenue, user retention |
| **E – Environment** | City roadways, pedestrians, weather, traffic lights | Patient history, symptoms, lab tests, medical staff | Website browsing history, user cart, item catalog |
| **A – Actuators** | Steering wheel, accelerator, brakes, headlights, turn signals | Screen display, prescription generation, test referral | Personalized carousel, email notifications, discounts |
| **S – Sensors** | Cameras, Sonar, LiDAR, Radar, GPS (Global Positioning System), speedometer | Keyboard keyboard input, digital pathology images, vitals | User click stream, search query logs, purchase history |


and (C) Expert Systems.
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML (Artificial Intelligence and Machine Learning)


### 4. Difference Between AI, Machine Learning, and Deep Learning

Nested Subset Relationship (Must-Know Rule): Deep Learning (DL) ⊂  Machine Learning
(ML) ⊂  Artificial Intelligence (AI). Every Deep Learning model is a Machine Learning model, and
every Machine Learning model is Artificial Intelligence—but NOT all AI uses Machine Learning
(e.g., rule-based Expert Systems are AI without ML).

### 1. Artificial Intelligence (Broadest Umbrella): Any technique enabling computers to mimic

intelligent behavior—spanning static IF–THEN expert rules, classical search algorithms, Machine
Learning, and Deep Learning.

### 2. Machine Learning (Subset of AI): Algorithms that automatically learn statistical patterns

from historical data to improve performance without being explicitly programmed with hard-
coded rules. Requires human experts to perform Manual Feature Engineering (choosing which
attributes matter—e.g., petal length, email word count).
- **Three Learning Modes:** Supervised Learning (labeled data: Spam vs. Not Spam),
Unsupervised Learning (unlabeled data: Customer Clustering), and Reinforcement Learning
- **(trial-and-error rewards:** Game Playing/Robotics).

### 3. Deep Learning (Specialized Subset of ML): Uses multi-layered Artificial Neural Networks

(ANNs) (many hidden layers → "deep") inspired by the human cortex. Performs Automatic End-
to-End Feature Extraction directly from raw unstructured data (images, audio, text), thriving on
massive datasets and high-compute GPUs/TPUs.
Worked Analogy (Recognizing a Cat in an Image):

- **1. Rule-Based AI:** Human manually codes rigid rules (IF pointy_ears AND whiskers AND

tail THEN cat) — fails easily on unusual angles or lighting.

- **2. Traditional ML:** Human extracts numeric edge/shape/color features manually, then feeds them

to a classifier (e.g., Decision Tree or SVM — Support Vector Machine) trained on thousands of labeled photos.

- **3. Deep Learning:** Feed raw pixels directly into a Deep CNN (Convolutional Neural Network); early layers automatically discover

edges, middle layers discover ears/eyes, and deep layers recognize "Cat" with >98% accuracy.
(A) Nested Subset Hierarchy (AI ⊃  ML ⊃  DL, where ⊃ means "is a superset of")
Artificial Intelligence (AI)
Rules, Logic, Search, Expert Systems
Machine Learning (ML)
Learns from Data (Manual Features)
Deep Learning
Deep Neural Nets
(B) Performance vs. Training Data Volume
Amount of Training Data →
Accuracy / Perf. →
Deep Learning
Traditional ML
Rule-Based AI

> 🖼️ **Figure 5: (A) Nested relationship between AI, Machine Learning, and Deep Learning; (B) Classic scaling curve**

showing why Deep Learning outperforms Traditional ML on large datasets.
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML (Artificial Intelligence and Machine Learning)


> 📊 **Table 4: Comprehensive Exam Comparison Matrix — AI vs. Machine Learning vs. Deep Learning**

Comparison
Parameter
Artificial Intelligence
(AI) Machine Learning (ML) Deep Learning (DL)
Core Goal Simulate human
intelligence & decision-
making
Learn predictive patterns
from structured data
Learn complex representations
via deep neural nets
Feature
Extraction
Hand-crafted rules & logic Manual (engineered by
human experts)
Automatic (learned end-to-
end by hidden layers)
Data
Requirement
Works even with small
rules/facts
Performs well on small-to-
medium datasets
Requires massive
labeled/unlabeled datasets
Hardware
Dependency
Standard CPU (Central Processing Unit) sufficient Standard CPU usually sufficient
High-performance GPUs /
TPUs required
Training Time Minimal (coding rules
takes time)
Short (seconds to minutes) Long (hours to weeks on
clusters)
Interpretability High (transparent logic
rules)
Moderate to High (e.g.,
Decision Trees)
Low (often acts as a "Black
Box")
Best Data Type Symbolic facts, logical
rules
Tabular / structured
spreadsheets
Unstructured data (Images,
Audio, Video, Text)
Typical
Algorithms
A* (A-star) Search, Minimax,
Expert Rules
Linear Regression, SVM,
Random Forest, K-Means
CNN, RNN/LSTM (Recurrent Neural Network / Long Short-Term Memory),
Transformers (GPT — Generative Pre-trained Transformer)

### 5. Characteristics of Intelligent Systems

- **Definition:** An Intelligent System (formalized in AI as a Rational Intelligent Agent) is a
hardware or software entity that perceives its surrounding environment via sensors, processes
information internally to make rational decisions, and acts back upon the environment via
actuators to achieve defined goals.
Eight Essential Characteristics of an Intelligent System (Full-Marks Exam List):

- **1. Perception:** Ability to gather raw data from the physical or digital world through sensors

(cameras, microphones, GPS, APIs — Application Programming Interfaces, text inputs) and interpret it meaningfully.

- **2. Learning & Adaptation:** Improves accuracy and behavior automatically over time from new

data, feedback, or past mistakes without manual reprogramming.

- **3. Reasoning & Inference:** Applies deductive, inductive, or probabilistic logic to draw new

conclusions from incomplete or implicit facts.

- **4. Problem Solving & Planning:** Evaluates multiple candidate paths and constructs a multi-step

action plan to move from a current state to a desired goal state.

- **5. Autonomy:** Operates independently with minimal or zero continuous human supervision,

adjusting dynamically to unexpected environmental changes.

- **6. Goal-Directed Rationality:** Consistently selects actions that maximize an explicit Performance

Measure (e.g., minimum travel time, maximum diagnostic accuracy).
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML (Artificial Intelligence and Machine Learning)


- **7. Knowledge Representation:** Organizes facts, rules, and relationships in structured internal

formats (knowledge graphs, rules, neural weights) for rapid retrieval.

### 8. Handling Uncertainty & Natural Interaction: Makes sensible probabilistic decisions despite

noisy or missing sensor data, and communicates seamlessly via human-friendly interfaces
(speech, text, visual dashboards).
The PEAS Framework (Specifying Any Intelligent System): Before engineering an intelligent
system, AI designers define its task environment using four pillars: Performance Measure,
Environment, Actuators, and Sensors.
INTELLIGENT SYSTEM (RATIONAL AGENT)

### 1. SENSORS2. THINK (Cognitive Core)

• Knowledge Representation
• Reasoning & Inference
• Learning & Adaptation
• Goal Planning & Utility
- **Decision:** Choose Best Action 3. ACTUATORS
ENVIRONMENT
(Physical Roads,
Users, Markets,
Hospital Data)
Percepts
(Raw Inputs)
Actions
(Output Effects)

> 🖼️ **Figure 6: Closed-loop Sense–Think–Act architecture showing how an Intelligent System perceives, reasons,**

learns, and acts on its environment.

> 📊 **Table 5: Worked PEAS Specifications for Classic Intelligent Systems**

Intelligent
System
P — Performance
Measure E — Environment A — Actuators S — Sensors
Medical
Diagnosis
System
Accurate diagnosis,
low cost, minimal
false negatives
Patient, hospital
records, lab test
staff
Screen display of
diagnosis, test/drug
recommendations
Keyboard entry of
symptoms, lab
reports, MRI scans
Autonomous
Self-Driving
Car
Safety, legal
compliance, fast &
smooth trip
Roads, traffic
signals,
pedestrians,
weather
Steering, accelerator,
brakes, turn signals,
horn
Cameras, LiDAR,
Radar, GPS,
speedometer, sonar
Customer
Support
Chatbot
Query resolution
rate, fast response,
user satisfaction
Website/app chat
interface, customer
database
Text/voice replies, ticket
creation, API triggers
User text input,
button clicks,
account history
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML (Artificial Intelligence and Machine Learning)


> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
> - **Modern AI defines intelligence primarily as Acting Rationally (maximizing expected utility), rather than acting humanly.**
> - **PEAS stands for Performance measure, Environment, Actuators, and Sensors.**

> ⚠️ **MISTAKES TO AVOID:**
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

