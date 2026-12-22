> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum


### 6. AI Applications Across Industries


#### 6.1 AI in Healthcare

Medical Imaging & Early Diagnostics: Computer Vision (CNNs) analyzes X-rays, CT (Computed Tomography) scans,
MRIs, and retinal scans to detect tumors, fractures, tuberculosis, and diabetic retinopathy earlier
and with greater consistency.
- **Drug Discovery & Genomics:** Deep Learning models (such as protein-folding predictors) screen
millions of molecular compounds in weeks instead of years, slashing R&D (Research and Development) costs.
Predictive Analytics & Patient Monitoring: ML models analyze Electronic Health Records
(EHR) and ICU (Intensive Care Unit) vitals to predict sepsis, cardiac arrest, or hospital readmission hours in advance.
Robotic-Assisted Surgery & Virtual Triage: Precision surgical assistants stabilize micro-
incisions, while NLP symptom-checkers route patients to appropriate specialists 24×7.

#### 6.2 AI in Agriculture (Smart / Precision Farming)

- **Crop Disease & Pest Detection:** Drones and smartphone cameras running Computer Vision
inspect leaf imagery to identify blights, fungal infections, and locust infestations early, enabling
targeted treatment.
Precision Irrigation & Soil Health Monitoring: IoT (Internet of Things) moisture/NPK (Nitrogen, Phosphorus, Potassium) sensors paired with ML predict
exact crop water and fertilizer needs—reducing water waste by up to 30–40%.
Automated Weeding & Autonomous Tractors: Vision-guided sprayers apply herbicide strictly
on weeds rather than healthy crops, cutting chemical runoff and labor shortages.
- **Yield Forecasting & Price Advisory:** Satellite imagery and weather-based ML models forecast
harvest volume and advise farmers on optimal sowing dates and market pricing.

#### 6.3 AI in Finance & Banking

- **Real-Time Fraud Detection:** Anomaly-detection ML models evaluate every credit card or UPI (Unified Payments Interface)
transaction in milliseconds (checking location, amount, merchant pattern) to block fraudulent
charges instantly.
- **Algorithmic & Quantitative Trading:** Automated trading engines analyze historical price time-
series and live financial news sentiment (NLP) to execute trades at microsecond latency.
- **Credit Scoring & Loan Underwriting:** Evaluates borrower repayment probability using multi-
dimensional financial signals, making loan approvals faster and more accurate.
Regulatory Compliance (RegTech — Regulatory Technology) & Robo-Advisors: Monitors Anti-Money Laundering (AML)
patterns automatically and offers personalized low-cost investment portfolio management.
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML


#### 6.4 AI in Smart Cities

- **Intelligent Traffic Management:** Computer Vision traffic cameras count real-time vehicle density
at intersections and dynamically optimize signal timings, reducing congestion and emergency-
vehicle delays.
Smart Energy Grids & Street Lighting: Predictive ML balances renewable solar/wind supply
against city electricity demand and dims/brightens LED streetlights automatically based on
pedestrian movement.
- **Public Safety & Disaster Response:** Automated anomaly detection alerts emergency
responders to road accidents, fires, or crowd surges, while forecasting urban floods and Air Quality Index
(AQI) spikes.
- **Smart Waste & Water Management:** Fill-level sensors inside municipal bins optimize garbage-
truck collection routes; acoustic/pressure AI detects underground municipal pipe leaks rapidly.

> 📊 **Table 6: Cross-Industry AI Applications Summary Matrix**

Industry Signature AI Applications
Primary AI Domains
Used Key Measurable Benefit
Healthcare Radiology diagnosis, drug
discovery, ICU risk alerts
Computer Vision, Deep
Learning, NLP
Earlier disease detection, lower
mortality
Agriculture Leaf disease detection, smart
irrigation, yield prediction
Computer Vision, ML, IoT
Sensors
Higher crop yield, reduced
water/pesticide waste
Finance Fraud blocking, credit scoring,
algorithmic trading
Machine Learning, NLP
(Sentiment)
Millisecond fraud prevention,
lower default risk
Smart
Cities
Adaptive traffic lights, smart grids,
waste routing
Computer Vision, ML,
Optimization
Lower commute times, energy
& carbon savings

- **7. Key AI Use Cases:** Virtual Assistants, Autonomous Systems &

Chatbots

#### 7.1 Virtual Assistants

- **Definition:** A Virtual Assistant (e.g., Apple Siri, Amazon Alexa, Google Assistant) is an AI-
powered, voice- and text-enabled personal software agent capable of understanding natural
commands, accessing device/cloud APIs, and executing multi-domain everyday tasks (setting
alarms, controlling smart lights, sending messages, playing music, fetching weather).
Six-Stage End-to-End Voice Working Pipeline:

- **1. Wake-Word Detection:** Lightweight on-device neural network listens locally for trigger phrase

("Hey Siri", "Alexa").

2. **ASR (Automatic Speech Recognition):** Converts acoustic sound waves into raw text transcripts.

3. **NLU (Intent & Entity Extraction):** Identifies what the user wants (Intent) and specific parameters (Entities).
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML


- **4. Dialog & Skill Execution:** Calls the relevant backend service/API (Calendar, Smart Home IoT,

Weather API).

- **5. NLG (Response Formulation):** Composes a concise natural-language confirmation sentence.


6. **TTS (Text-to-Speech Synthesis):** Converts the text reply into human-like spoken audio.


#### 7.2 Autonomous Systems

- **Definition:** An Autonomous System (e.g., Self-Driving Cars like Waymo/Tesla Autopilot,
Autonomous Delivery Drones, Amazon Warehouse Kiva Robots, Mars Rovers) is an
embodied cyber-physical AI system capable of perceiving complex real-world environments,
making real-time safety-critical decisions, and executing physical motion without continuous
human intervention.
Four-Stage Autonomous Control Loop (Sense → Perceive → Plan → Act):

- **1. Sense (Sensor Fusion):** Combines complementary sensors—Cameras (colors/signs), LiDAR

(precise 3D laser depth map), Radar (speed in fog/rain), and GPS/IMU (localization).

- **2. Perceive (World Modeling):** Deep Learning CV detects lanes, traffic lights, pedestrians, and

predicts other vehicles' trajectories.

3. **Plan (Decision & Path Planning):** Computes a collision-free, traffic-law-compliant trajectory and velocity profile in real time.

- **4. Act (Control Execution):** Sends smooth continuous electrical signals to physical actuators

(steering motor, throttle, hydraulic brakes).
SAE (Society of Automotive Engineers) Six Levels of Driving Autonomy (Exam Bonus Fact): Level 0 (No Automation) → Level 1
- **(Driver Assistance:** Cruise Control) → Level 2 (Partial: Steering + Acceleration, human monitors)
- **→ Level 3 (Conditional:** car drives in defined zones, human takes over on alert) → Level 4 (High:
full self-driving inside geofenced areas) → Level 5 (Full Autonomy: everywhere, no steering wheel
required).

#### 7.3 Chatbots

- **Definition:** A Chatbot is a conversational AI software program designed to simulate human-like
text or voice dialogues with users over messaging apps, websites, or customer-support portals
(e.g., banking support bots, e-commerce order trackers, ChatGPT).
Three Generations / Types of Chatbots:

1. **Rule-Based (Menu / Decision-Tree) Chatbots:** Rely on fixed keyword matching and predefined button flows. Fast and predictable for FAQs (Frequently Asked Questions), but break immediately if the user phrases a question unexpectedly.

2. **AI / NLP-Powered (Retrieval & Intent) Chatbots:** Use Machine Learning and NLP to classify user Intents and extract Entities, handling typos, synonyms, and multi-turn conversation context.
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML


3. **Generative AI (LLM-Powered) Chatbots:** Built on large Transformer models capable of open- ended reasoning, code generation, summarization, and dynamic human-like dialogue across virtually any topic.
- **Worked Chatbot NLU Parsing Example:** 
- **User Message:** "Book a train ticket from Delhi to Jaipur tomorrow morning."
-> Detected Intent:   BOOK_TRAIN_TICKET
-> Extracted Entities: { origin: "Delhi", destination: "Jaipur", date:
- **"Tomorrow", slot:** "Morning" }
-> Action Triggered:  Query Railway API -> Return available trains to user.
(A) Virtual Assistant & AI Chatbot Pipeline (Voice Adds ASR + TTS; Text Chatbots Start at NLU):

1. **Wake/ASR:** Speech → Text

2. **NLU Engine:** Intent + Entities

3. **Dialog & APIs:** Context / Action / DB

4. **NLG Reply:** Text Response

5. **TTS / UI**

Voice or Chat Out
(B) Autonomous System Closed-Loop Architecture (Self-Driving Vehicle / Drone / Robot):

1. **Sensor Fusion:** LiDAR, Radar, Cam

2. **Perception (CV):** Objects, Lanes, Map

3. **Path Planning:** Safe Trajectory / Rules

4. **Control & Act**

Steer, Brake, Throttle
Continuous Real-Time Environmental Feedback Loop

> 🖼️ **Figure 7: Working pipelines for (A) Voice Virtual Assistants & Chatbots and (B) Closed-Loop Autonomous**

Systems.

> 📊 **Table 7: Comparison Matrix — Virtual Assistants vs. Chatbots vs. Autonomous Systems**

Feature Virtual Assistants Chatbots Autonomous Systems
Primary
Interface
Voice-first (plus
screen/IoT integration)
Text-first inside websites /
messaging apps
Physical world via sensors &
mechanical actuators
Task Scope Broad personal & smart-
device tasks
Focused conversational Q&A
/ customer support
Real-time physical navigation &
control
Core AI
Domains
ASR, NLP/NLU, TTS,
API orchestration
NLP (Intent/Entity), Dialog
Mgmt, LLMs
Computer Vision, Sensor Fusion,
RL (Reinforcement Learning), Planning
Safety
Criticality
Low (convenience /
productivity)
Low-to-Moderate (accuracy /
privacy)
Extremely High (human life &
physical safety)
Examples Siri, Amazon Alexa,
Google Assistant
Bank support bots, IRCTC (Indian Railway Catering and Tourism Corporation)
AskDISHA, ChatGPT
Waymo Robo-taxi, Autonomous
Drones, Warehouse Robots
- **Unit-I:** Foundations of Artificial Intelligence • Fundamentals of AIML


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

<example level="easy" title="Easy: Identifying SAE Driving Autonomy Levels & AI Domains">
**Question:**
Match each real-world system to its primary **AI Domain(s)** and, where applicable, its **SAE Driving Autonomy Level (0–5)**:
1. A smartphone voice assistant that sets an alarm when you say *"Hey Siri, set an alarm for 6 AM."*
2. A highway car feature that controls steering and acceleration simultaneously, but requires the driver to keep hands ready and monitor the road at all times.
3. A bank system that blocks a suspicious ₹85,000 card swipe in 12 milliseconds.

**Step-by-Step Solution:**
1. **Smartphone Voice Assistant:** Uses **Wake-Word Detection**, **ASR (Automatic Speech Recognition)**, **NLU (Intent/Entity Extraction)**, **NLG**, and **TTS** (all within **NLP & Speech AI**).
2. **Highway Steering + Acceleration with Human Supervision:** Controls both lateral (steering) and longitudinal (acceleration) motion simultaneously while requiring continuous human monitoring $\rightarrow$ **SAE Level 2 (Partial Automation)**, powered by **Computer Vision & Sensor Fusion**.
3. **Bank Card Fraud Blocker:** Evaluates transaction amount, merchant, and location in milliseconds $\rightarrow$ **Machine Learning (Anomaly Detection)** in **Finance**.

<div class="example-answer-box">
🎯 **Verified Result:** (1) NLP/ASR/NLU/TTS; (2) SAE Level 2 Partial Automation (CV + Sensor Fusion); (3) ML Anomaly Detection (Finance).
</div>
</example>

<example level="medium" title="Medium: End-to-End Chatbot NLU Intent & Entity Parsing">
**Question:**
A university campus chatbot receives the following student query:
> *"Book a shuttle bus from Main Gate to Hostel Block C at 8:30 PM today."*

Identify the **Chatbot Generation** required if the user also says *"Make it 9 PM instead"* in the next turn, and construct the **JSON (JavaScript Object Notation) NLU output** (`intent`, `entities`, `action`) for the first message.

**Step-by-Step Solution:**
1. **Chatbot Generation:** Because the bot must handle multi-turn context (`"Make it 9 PM instead"` refers back to the previous shuttle booking), a **Rule-Based Menu Bot** is insufficient; an **AI/NLP-Powered (Intent + Dialog Management)** or **Generative AI** chatbot is required.
2. **NLU Parsing of Turn 1:**
   - **Intent:** `BOOK_SHUTTLE_BUS`
   - **Entities:**
     - `origin`: `"Main Gate"`
     - `destination`: `"Hostel Block C"`
     - `time`: `"20:30"` (`8:30 PM`)
     - `date`: `"TODAY"`
   - **Action Triggered:** Query Campus Transit API for available shuttles matching route and time, and store booking context in session state for follow-up turns.

<div class="example-answer-box">
🎯 **Verified Result:** Requires **AI/NLP-Powered Chatbot** with Dialog Management; NLU extracts `intent = BOOK_SHUTTLE_BUS` and 4 entities (`origin`, `destination`, `time`, `date`).
</div>
</example>

<example level="hard" title="Hard: Smart City Precision-Irrigation & Traffic-Signal Savings Calculation">
**Question:**
**(a) Agriculture:** A 50-hectare farm uses $12{,}000\text{ m}^3$ of water per month under fixed timer irrigation. After deploying IoT soil-moisture sensors + ML precision irrigation, water consumption drops by $35\%$. How much water (in $\text{m}^3$) is saved over a 4-month growing season?
**(b) Smart Cities:** An intersection handles $1{,}800$ vehicles/hour during peak hours. Fixed traffic signals cause an average delay of $50\text{ seconds/vehicle}$. An AI Computer-Vision adaptive signal reduces average delay by $28\%$. Calculate the total vehicle-hours saved per peak hour across the intersection.

**Step-by-Step Solution:**
1. **Part (a) — Precision Irrigation Water Savings:**
   - Monthly water saved $= 12{,}000 \times 0.35 = 4{,}200\text{ m}^3/\text{month}$.
   - Over a $4$-month season:
     $$\text{Total Water Saved} = 4{,}200 \times 4 = 16{,}800\text{ m}^3$$
2. **Part (b) — Adaptive Traffic Signal Time Savings:**
   - Time saved per vehicle $= 50\text{ s} \times 0.28 = 14\text{ seconds/vehicle}$.
   - Total seconds saved across $1{,}800$ vehicles in one peak hour:
     $$\text{Total Seconds Saved} = 1{,}800 \times 14 = 25{,}200\text{ seconds}$$
   - Convert seconds to hours ($1\text{ hour} = 3{,}600\text{ seconds}$):
     $$\text{Vehicle-Hours Saved} = \frac{25{,}200}{3{,}600} = 7\text{ vehicle-hours per peak hour}$$

<div class="example-answer-box">
🎯 **Verified Result:** (a) $16{,}800\text{ m}^3$ water saved over 4 months; (b) $7\text{ vehicle-hours}$ saved per peak hour.
</div>
</example>

