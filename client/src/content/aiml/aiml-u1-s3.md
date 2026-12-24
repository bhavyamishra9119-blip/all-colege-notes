> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

### 6. AI Applications Across Industries

#### 6.1 AI in Healthcare

- **Medical Imaging & Early Diagnostics:** Computer Vision (CV) models such as Convolutional Neural Networks (CNNs) scan X-rays, Computed Tomography (CT) scans, Magnetic Resonance Imaging (MRI), and retinal images to spot tumors, fractures, and diabetic retinopathy early and consistently.
- **Drug Discovery & Genomics:** Deep Learning (DL) models (including protein-folding predictors) screen millions of molecular compounds in weeks instead of years, slashing Research and Development (R&D) costs.
- **Predictive Analytics & Patient Monitoring:** Machine Learning (ML) models analyze Electronic Health Records (EHR) and Intensive Care Unit (ICU) vitals to warn doctors hours before sepsis, cardiac arrest, or readmission.
- **Robotic-Assisted Surgery & Virtual Triage:** Robotic assistants stabilize delicate micro-incisions, while Natural Language Processing (NLP) symptom checkers route patients to the right specialist 24/7.

#### 6.2 AI in Agriculture (Smart / Precision Farming)

- **Crop Disease & Pest Detection:** Drones and smartphone cameras running CV inspect leaf photos to catch blights, fungal infections, and pest outbreaks early for targeted treatment.
- **Precision Irrigation & Soil Monitoring:** Internet of Things (IoT) moisture and NPK (Nitrogen, Phosphorus, Potassium) soil sensors combined with ML predict exact water and fertilizer needs—cutting water waste by 30–40%.
- **Automated Weeding & Smart Tractors:** Vision-guided sprayers apply herbicide strictly onto weeds instead of healthy crops, reducing chemical runoff and labor shortages.
- **Yield Forecasting & Price Advisory:** Satellite imagery and weather-based ML models forecast harvest volume and advise farmers on optimal sowing windows and market pricing.

#### 6.3 AI in Finance & Banking

- **Real-Time Fraud Detection:** Anomaly-detection ML evaluates every credit card or Unified Payments Interface (UPI) transaction in milliseconds (checking location, amount, and merchant pattern) to block fraud instantly.
- **Algorithmic & Quantitative Trading:** Trading engines combine historical price series and live financial news sentiment (NLP) to execute orders in microseconds.
- **Credit Scoring & Loan Underwriting:** Assesses borrower repayment probability using multi-dimensional financial signals, making loan approvals faster and more accurate.
- **Regulatory Compliance (RegTech) & Robo-Advisors:** RegTech (Regulatory Technology) models flag Anti-Money Laundering (AML) patterns automatically, while robo-advisors build personalized low-cost investment portfolios.

#### 6.4 AI in Smart Cities

- **Intelligent Traffic Management:** CV traffic cameras count live vehicle density at intersections and adapt green-light timings dynamically, reducing congestion and emergency delays.
- **Smart Energy Grids & Street Lighting:** Predictive ML balances solar/wind power supply against city demand and dims or brightens LED (Light-Emitting Diode) streetlights based on pedestrian movement.
- **Public Safety & Disaster Response:** Automated anomaly detection alerts responders to road crashes, fires, or crowd surges while forecasting urban floods and Air Quality Index (AQI) spikes.
- **Smart Waste & Water Management:** Bin fill-level sensors optimize garbage-truck routes, and acoustic/pressure AI quickly pinpoints underground water pipe leaks.

**Table 6: Cross-Industry AI Applications Summary Matrix**

| Industry | Signature AI Applications | Primary AI Domains Used | Key Measurable Benefit |
| :--- | :--- | :--- | :--- |
| **Healthcare** | Radiology diagnosis, drug discovery, ICU risk alerts | Computer Vision, Deep Learning, NLP | Earlier disease detection, lower mortality |
| **Agriculture** | Leaf disease detection, smart irrigation, yield prediction | Computer Vision, ML, IoT Sensors | Higher crop yield, less water/pesticide waste |
| **Finance** | Fraud blocking, credit scoring, algorithmic trading | Machine Learning, NLP (Sentiment) | Millisecond fraud prevention, lower default risk |
| **Smart Cities** | Adaptive traffic lights, smart grids, waste routing | Computer Vision, ML, Optimization | Lower commute times, energy and carbon savings |

### 7. Key AI Use Cases: Virtual Assistants, Autonomous Systems & Chatbots

#### 7.1 Virtual Assistants

- **Definition:** A Virtual Assistant (e.g., Apple Siri, Amazon Alexa, Google Assistant) is a voice- and text-enabled personal AI agent that understands natural commands, calls device or cloud Application Programming Interfaces (APIs), and executes everyday tasks (alarms, smart lights, messages, weather).

**Six-Stage End-to-End Voice Working Pipeline:**

1. **Wake-Word Detection:** A lightweight on-device neural network listens locally for a trigger phrase (*"Hey Siri"*, *"Alexa"*).
2. **ASR (Automatic Speech Recognition):** Converts spoken audio waves into raw text transcripts.
3. **NLU (Natural Language Understanding):** Extracts what the user wants (**Intent**) and specific parameters (**Entities**).
4. **Dialog & Skill Execution:** Calls the matching backend service or API (Calendar, Smart Home IoT, Weather API).
5. **NLG (Natural Language Generation):** Composes a clear, natural-language confirmation sentence.
6. **TTS (Text-to-Speech Synthesis):** Converts the text reply back into human-like spoken audio.

#### 7.2 Autonomous Systems

- **Definition:** An Autonomous System (e.g., Waymo/Tesla self-driving cars, autonomous delivery drones, warehouse robots, Mars rovers) is an embodied cyber-physical AI that perceives complex environments, makes safety-critical decisions in real time, and executes physical motion without continuous human control.

**Four-Stage Autonomous Control Loop (Sense $\rightarrow$ Perceive $\rightarrow$ Plan $\rightarrow$ Act):**

1. **Sense (Sensor Fusion):** Combines Cameras (colors and signs), LiDAR (Light Detection and Ranging — 3D laser depth maps), Radar (speed in fog/rain), and GPS/IMU (Global Positioning System / Inertial Measurement Unit).
2. **Perceive (World Modeling):** Deep Learning CV detects lanes, traffic signals, and pedestrians while predicting nearby vehicle trajectories.
3. **Plan (Decision & Path Planning):** Computes a collision-free, traffic-law-compliant path and speed profile in real time.
4. **Act (Control Execution):** Sends smooth control signals to physical actuators (steering motor, throttle, hydraulic brakes).

- **SAE (Society of Automotive Engineers) Six Levels of Driving Autonomy:**
  - **Level 0 (No Automation):** Human handles all steering, braking, and monitoring.
  - **Level 1 (Driver Assistance):** Single automated aid like adaptive cruise control.
  - **Level 2 (Partial Automation):** Car controls steering and acceleration, but human monitors constantly.
  - **Level 3 (Conditional Automation):** Car drives in defined zones; human takes over when alerted.
  - **Level 4 (High Automation):** Full self-driving inside approved geofenced areas.
  - **Level 5 (Full Automation):** Drives anywhere in all conditions; no steering wheel needed.

#### 7.3 Chatbots

- **Definition:** A Chatbot is conversational AI software that simulates human-like text or voice dialogue over websites, messaging apps, or support portals (e.g., bank help bots, order trackers, ChatGPT).

**Three Generations / Types of Chatbots:**

1. **Rule-Based (Menu / Decision-Tree) Chatbots:** Rely on fixed keyword matching and predefined button menus; fast for Frequently Asked Questions (FAQs) but break on unexpected phrasing.
2. **AI / NLP-Powered (Retrieval & Intent) Chatbots:** Use ML and NLP to classify Intents and extract Entities, handling typos, synonyms, and multi-turn conversation state.
3. **Generative AI (LLM-Powered) Chatbots:** Built on large Transformer models capable of open-ended reasoning, coding, summarization, and fluent dialogue across any topic.

- **Worked Chatbot NLU Parsing Example:**
  - **User Message:** *"Book a train ticket from Delhi to Jaipur tomorrow morning."*
  - **Detected Intent:** `BOOK_TRAIN_TICKET`
  - **Extracted Entities:** `{ origin: "Delhi", destination: "Jaipur", date: "Tomorrow", slot: "Morning" }`
  - **Action Triggered:** Query Railway API $\rightarrow$ Return available trains to user.

```mermaid
flowchart LR
    subgraph VA["A. Virtual Assistant & AI Chatbot Pipeline"]
        V1["1. Wake / ASR (Speech to Text)"] --> V2["2. NLU (Intent & Entities)"] --> V3["3. Dialog & APIs (Context / DB)"] --> V4["4. NLG Reply"] --> V5["5. TTS / Chat UI"]
    end
    subgraph AS["B. Autonomous System Closed-Loop"]
        A1["1. Sensor Fusion (LiDAR, Radar, Cam)"] --> A2["2. Perception (CV Objects & Lanes)"] --> A3["3. Path Planning (Safe Trajectory)"] --> A4["4. Control & Act (Steer, Brake)"]
        A4 -->|Real-Time Environment Feedback| A1
    end

    style V1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style V5 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style A1 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style A4 fill:#dcfce7,stroke:#16a34a,color:#14532d
```

**Table 7: Comparison Matrix — Virtual Assistants vs. Chatbots vs. Autonomous Systems**

| Feature | Virtual Assistants | Chatbots | Autonomous Systems |
| :--- | :--- | :--- | :--- |
| **Primary Interface** | Voice-first (plus screen/IoT control) | Text-first in websites or messaging apps | Physical world via sensors and mechanical actuators |
| **Task Scope** | Broad personal and smart-device tasks | Focused conversational Q&A and support | Real-time physical navigation and motion control |
| **Core AI Domains** | ASR, NLP/NLU, TTS, API orchestration | NLP (Intent/Entity), Dialog Mgmt, LLMs | CV, Sensor Fusion, RL (Reinforcement Learning), Planning |
| **Safety Criticality** | Low (convenience and productivity) | Low-to-Moderate (accuracy and privacy) | Extremely High (human life and physical safety) |
| **Examples** | Siri, Amazon Alexa, Google Assistant | Bank support bots, IRCTC (Indian Railway Catering and Tourism Corporation) AskDISHA, ChatGPT | Waymo Robo-taxi, Autonomous Drones, Warehouse Robots |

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

<example level="easy" title="Easy: Identifying SAE Driving Autonomy Levels & AI Domains">
**Question:**
Match each real-world system to its primary **AI Domain(s)** and, where applicable, its **SAE Driving Autonomy Level (0–5)**:
1. A smartphone voice assistant that sets an alarm when you say *"Hey Siri, set an alarm for 6 AM."*
2. A highway car feature that controls steering and acceleration simultaneously, but requires the driver to keep hands ready and monitor the road at all times.
3. A bank system that blocks a suspicious â‚¹85,000 card swipe in 12 milliseconds.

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
