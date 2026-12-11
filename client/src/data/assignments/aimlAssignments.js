export default {
  "aiml-u1-s1": [
    {
      id: "aiml-u1-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Who coined the term \"Artificial Intelligence\" and at which landmark event?",
      ans: "John McCarthy coined the term \"Artificial Intelligence\" in **1956** at the **Dartmouth Summer Research Project on Artificial Intelligence** (Dartmouth Conference), organized alongside Marvin Minsky, Nathaniel Rochester, and Claude Shannon."
    },
    {
      id: "aiml-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "State the four foundational perspectives of Artificial Intelligence defined by Russell and Norvig.",
      ans: "Russell and Norvig classify AI definitions along two axes (Thought vs. Behavior, and Human-Centered vs. Rational-Centered):\n1. **Thinking Humanly** (Cognitive Modeling): Replicating how the human mind thinks.\n2. **Thinking Rationally** (Laws of Thought): Using formal logic to draw guaranteed valid conclusions.\n3. **Acting Humanly** (Turing Test Approach): Exhibiting observable behavior indistinguishable from a human.\n4. **Acting Rationally** (Rational Agent Approach): Selecting actions that maximize expected performance toward goals (dominant modern AI paradigm)."
    },
    {
      id: "aiml-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "List the four core capabilities a machine must possess to pass Alan Turing's Imitation Game (1950).",
      ans: "Because the Turing Test is conducted over a text-only terminal, passing it requires:\n1. **Natural Language Processing (NLP)** to communicate fluently in human language.\n2. **Knowledge Representation** to store facts and information.\n3. **Automated Reasoning** to use stored knowledge to answer questions and draw conclusions.\n4. **Machine Learning** to adapt to new circumstances and detect patterns."
    },
    {
      id: "aiml-u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Differentiate between Artificial Narrow Intelligence (ANI) and Artificial General Intelligence (AGI) with one example each.",
      ans: "- **Artificial Narrow Intelligence (ANI / Weak AI):** Designed and trained for a single, specific task and cannot transfer skills to unrelated domains. *Example:* IBM Deep Blue (chess) or Siri (voice commands).\n- **Artificial General Intelligence (AGI / Strong AI):** Hypothetical/theoretical AI capable of human-level reasoning, learning, and problem-solving across any intellectual domain. *Example:* No real-world AGI system exists today."
    },
    {
      id: "aiml-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Classify AI systems based on Functionality into four types, giving a brief explanation and example for each.",
      ans: "Based on Functionality, AI is classified into four types:\n1. **Reactive Machines:** Stateless systems that analyze only the present state without memory of past episodes. *Example:* IBM Deep Blue.\n2. **Limited Memory:** Systems that use historical training data and recent short-term observations to make predictions. *Example:* Self-driving cars (tracking nearby vehicle speeds), ChatGPT.\n3. **Theory of Mind (Under Research):** Future systems capable of understanding human beliefs, emotions, desires, and social intentions.\n4. **Self-Aware AI (Hypothetical):** Theoretical systems possessing genuine consciousness, sentience, and internal self-awareness."
    },
    {
      id: "aiml-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Compare Human Intelligence and Artificial Intelligence across four parameters: Substrate, Processing Speed, Generalization, and Fatigue.",
      ans: "| Parameter | Human Intelligence | Artificial Intelligence |\n| :--- | :--- | :--- |\n| **Substrate** | Biological neurons ($10^{11}$ neurons, $10^{14}$ synapses) | Digital silicon microprocessors (GPUs, TPUs) |\n| **Processing Speed** | Slow electrochemical conduction ($\\approx 100\\text{ m/s}$) | High-frequency silicon/optical speed (GHz clocks) |\n| **Generalization** | High commonsense, intuition, and cross-domain transfer | Brittle; struggles with out-of-distribution tasks |\n| **Fatigue** | Prone to fatigue, stress, and emotional bias | Operates $24/7/365$ with zero fatigue and exact repeatability |"
    },
    {
      id: "aiml-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Trace the five stages of the NLP pipeline on the input: \"Aarav bought a phone. He loves it.\"",
      ans: "1. **Lexical Analysis:** Tokenizes into `[\"Aarav\", \"bought\", \"a\", \"phone\", \"He\", \"loves\", \"it\"]`, removes stop-word `a`, and lemmatizes `bought` $\\rightarrow$ `buy`, `loves` $\\rightarrow$ `love`.\n2. **Syntactic Analysis:** Assigns POS tags (`Aarav/NNP`, `bought/VBD`, `phone/NN`, `He/PRP`, `loves/VBZ`, `it/PRP`) and builds parse trees confirming valid Subject-Verb-Object grammar.\n3. **Semantic Analysis:** Extracts literal meaning: `buy(agent=Aarav, object=phone)` and `love(agent=He, object=it)`.\n4. **Discourse Integration:** Performs coreference resolution across sentences: `\"He\"` $\\rightarrow$ `\"Aarav\"` and `\"it\"` $\\rightarrow$ `\"a phone\"`.\n5. **Pragmatic Analysis:** Interprets real-world sentiment/intent: positive customer satisfaction toward the purchased phone."
    },
    {
      id: "aiml-u1-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Explain what caused the First AI Winter (1974–1980) and the Second AI Winter (1987–1993), and how AI recovered after 1997.",
      ans: "- **First AI Winter (1974–1980):** Triggered by severe funding cuts after early symbolic AI systems suffered from **combinatorial explosion** on real-world problems and hardware lacked sufficient memory and speed.\n- **Second AI Winter (1987–1993):** Following the 1980–1987 Expert Systems boom (MYCIN, XCON), hand-coded rule bases proved brittle, expensive to maintain, and collapsed under specialized LISP hardware failures.\n- **Recovery (1997–Present):** AI shifted from hand-coded rules to **data-driven statistical Machine Learning** (IBM Deep Blue in 1997, Watson in 2011) and later **Deep Learning & GPUs** (AlexNet 2012, AlphaGo 2016, Transformers 2017)."
    },
    {
      id: "aiml-u1-s1-q9",
      level: "hard",
      marks: "6M",
      q: "A Computer Vision system captures a $1280 \\times 720$ **RGB color image** with 8-bit intensity values ($0$–$255$) per channel. (a) Calculate the total number of numerical entries in the 3D pixel matrix and its uncompressed size in Megabytes ($1\\text{ MB} = 1024^2\\text{ bytes}$). (b) How much memory is saved if converted to an 8-bit Grayscale image?",
      ans: "**Step 1 — RGB 3D Matrix Size:**\n- Spatial pixels $= 1280 \\times 720 = 921{,}600\\text{ pixels}$.\n- RGB has $3$ channels (R, G, B), so total matrix entries $= 921{,}600 \\times 3 = 2{,}764{,}800\\text{ values}$.\n- At $1\\text{ byte}$ per 8-bit value, uncompressed RGB size $= 2{,}764{,}800\\text{ bytes}$.\n- In MB: $\\frac{2{,}764{,}800}{1{,}048{,}576} \\approx 2.637\\text{ MB}$.\n\n**Step 2 — Grayscale 2D Matrix Size & Savings:**\n- Grayscale has $1$ channel, so size $= 921{,}600\\text{ bytes} = \\frac{921{,}600}{1{,}048{,}576} \\approx 0.879\\text{ MB}$.\n- Memory saved $= 2{,}764{,}800 - 921{,}600 = 1{,}843{,}200\\text{ bytes} \\approx 1.758\\text{ MB}$ ($66.67\\%$ reduction)."
    },
    {
      id: "aiml-u1-s1-q10",
      level: "hard",
      marks: "6M",
      q: "In a Turing Test trial of $25$ independent 5-minute conversations, the human interrogator correctly identifies the AI $16$ times and mistakes the AI for a human in the remaining trials. (a) Compute the deception rate and state whether it passes Turing's $30\\%$ benchmark. (b) Explain why the test uses a text-only teletype wall and why passing it corresponds to \"Acting Humanly\" rather than \"Thinking Rationally\".",
      ans: "**Step 1 — Deception Rate Calculation:**\n- Total trials $= 25$; AI identified $= 16$; Interrogator fooled $= 25 - 16 = 9$ times.\n- Deception Rate $= \\frac{9}{25} \\times 100\\% = 36\\%$.\n- Since $36\\% \\ge 30\\%$, the system **passes** Turing's 1950 benchmark.\n\n**Step 2 — Design & Philosophical Justification:**\n- **Text-only teletype wall:** Eliminates physical appearance, voice, and hardware bias so intelligence is judged purely on conversational reasoning.\n- **Acting Humanly vs. Thinking Rationally:** The Turing Test evaluates *external observable behavior* compared to a human (including human-like hesitation or humor), rather than internal adherence to formal mathematical logic (Thinking Rationally)."
    }
  ],
  "aiml-u1-s2": [
    {
      id: "aiml-u1-s2-q1",
      level: "easy",
      marks: "1M",
      q: "What does the acronym PEAS stand for in the context of Intelligent Agents?",
      ans: "**PEAS** stands for **P**erformance measure, **E**nvironment, **A**ctuators, and **S**ensors."
    },
    {
      id: "aiml-u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Write the mathematical definition of an Agent Function and explain how an Intelligent Agent interacts with its environment.",
      ans: "An Agent Function is a mathematical mapping $f: P^* \\rightarrow A$, which maps the entire **percept sequence** ($P^*$) received so far to an **action** ($A$). The agent perceives its environment through **Sensors** (receiving percepts) and acts back upon the environment through **Actuators** to maximize its performance measure."
    },
    {
      id: "aiml-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Distinguish between Image Classification, Object Detection, and Semantic Segmentation in Computer Vision.",
      ans: "1. **Image Classification:** Assigns a single label to the entire image (e.g., \"Tumor Detected\").\n2. **Object Detection:** Locates multiple objects within an image using bounding boxes and class labels.\n3. **Semantic Segmentation:** Classifies every individual pixel in the image to trace exact object boundaries."
    },
    {
      id: "aiml-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "State the nested subset relationship between AI, Machine Learning (ML), and Deep Learning (DL) and give one example of AI that is NOT ML.",
      ans: "The nested relationship is $\\text{Deep Learning} \\subset \\text{Machine Learning} \\subset \\text{Artificial Intelligence}$. Every DL model is ML, and every ML model is AI, but not all AI uses ML. *Example of non-ML AI:* A rule-based **Expert System** (like MYCIN) or **A* Search**."
    },
    {
      id: "aiml-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Formulate the complete PEAS specification for an Autonomous Self-Driving Taxi.",
      ans: "- **P (Performance Measure):** Safety, passenger arrival speed, legal compliance, fuel/energy efficiency, and ride comfort.\n- **E (Environment):** City roadways, traffic signals, pedestrians, other vehicles, lane markings, and weather conditions.\n- **A (Actuators):** Steering wheel, accelerator, brakes, turn signals, headlights, and horn.\n- **S (Sensors):** Cameras, LiDAR, Radar, Sonar, GPS, speedometer, and odometer."
    },
    {
      id: "aiml-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Compare AI, Machine Learning, and Deep Learning across four parameters: Feature Extraction, Data Requirement, Hardware Dependency, and Interpretability.",
      ans: "| Parameter | Artificial Intelligence (Rule-Based) | Machine Learning (Traditional) | Deep Learning |\n| :--- | :--- | :--- | :--- |\n| **Feature Extraction** | Hand-crafted rules & logic | Manual (engineered by humans) | Automatic (learned end-to-end by hidden layers) |\n| **Data Requirement** | Works with small rules/facts | Small-to-medium datasets | Massive labeled/unlabeled datasets |\n| **Hardware** | Standard CPU | Standard CPU | High-performance GPUs / TPUs |\n| **Interpretability** | High (transparent logic) | Moderate to High (e.g., Decision Trees) | Low (Black Box) |"
    },
    {
      id: "aiml-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "List and briefly explain any four essential characteristics of an Intelligent System.",
      ans: "1. **Perception:** Gathering raw data from the environment via sensors and interpreting it meaningfully.\n2. **Learning & Adaptation:** Improving accuracy and behavior automatically from new data and past mistakes without manual reprogramming.\n3. **Reasoning & Inference:** Applying deductive, inductive, or probabilistic logic to derive conclusions from incomplete facts.\n4. **Goal-Directed Rationality:** Consistently choosing actions that maximize an explicit Performance Measure."
    },
    {
      id: "aiml-u1-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Given the rules R1: `IF (fever == HIGH) AND (cough == YES) THEN (suspect = RESPIRATORY_INFECTION)` and R2: `IF (suspect == RESPIRATORY_INFECTION) AND (chest_xray == FLUID) THEN (diagnosis = PNEUMONIA)`, trace Forward Chaining for `fever = HIGH, cough = YES, chest_xray = FLUID`.",
      ans: "**Step 1 (Initial Working Memory):** `{fever = HIGH, cough = YES, chest_xray = FLUID}`.\n**Step 2 (Cycle 1):** Match Working Memory against R1. Both `fever == HIGH` and `cough == YES` hold $\\rightarrow$ **R1 fires**, adding `suspect = RESPIRATORY_INFECTION`.\n**Step 3 (Cycle 2):** Match updated Working Memory against R2. Both `suspect == RESPIRATORY_INFECTION` and `chest_xray == FLUID` hold $\\rightarrow$ **R2 fires**, concluding `diagnosis = PNEUMONIA`."
    },
    {
      id: "aiml-u1-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Design a PEAS specification for an **Automated Medical Diagnosis System**, and explain how each of the 6 core architectural components of an Expert System would operate within it.",
      ans: "**Part 1 — PEAS Specification:**\n- **P:** Diagnostic accuracy, minimal false negatives, low cost, patient recovery.\n- **E:** Patient, hospital records, lab test staff, medical guidelines.\n- **A:** Screen display of diagnosis, test/drug recommendations, alert notifications.\n- **S:** Keyboard entry of symptoms, lab reports, pathology/MRI scans.\n\n**Part 2 — Six Architectural Components:**\n1. **Knowledge Base (KB):** Stores clinical `IF-THEN` production rules and medical facts.\n2. **Inference Engine (IE):** Applies Forward/Backward chaining to match patient symptoms against KB rules.\n3. **Working Memory:** Holds current patient symptoms and lab values for the active session.\n4. **User Interface:** Accepts clinician inputs and outputs ranked diagnoses.\n5. **Explanation Facility:** Answers `WHY` a test is requested and `HOW` a diagnosis was reached by tracing fired rules.\n6. **Knowledge Acquisition Module:** Allows knowledge engineers and doctors to update/validate clinical rules."
    },
    {
      id: "aiml-u1-s2-q10",
      level: "hard",
      marks: "6M",
      q: "An e-commerce company wants to build: (a) a strict GST tax-compliance checker with 120 legal rules requiring audit trails, (b) a customer churn predictor from a 10,000-row tabular CRM dataset, and (c) a defect detector from 400,000 raw camera images on a factory line. Recommend Rule-Based AI, Traditional ML, or Deep Learning for each and justify using feature extraction, data volume, hardware, and interpretability.",
      ans: "1. **(a) GST Tax-Compliance Checker $\\rightarrow$ Rule-Based AI (Expert System):**\n   - *Justification:* Logic is deterministic ($120$ explicit rules), needs $100\\%$ legal auditability (`HOW/WHY`), works with zero training dataset on a standard CPU.\n2. **(b) Customer Churn Predictor $\\rightarrow$ Traditional ML (e.g., Random Forest / Logistic Regression):**\n   - *Justification:* Medium-sized structured tabular data ($10{,}000$ rows) with human-engineered features (tenure, spend). Trains fast on CPU and offers high interpretability.\n3. **(c) Factory Defect Detector $\\rightarrow$ Deep Learning (CNN):**\n   - *Justification:* Massive unstructured image dataset ($400{,}000$ photos) where manual feature engineering is infeasible; CNNs automatically learn hierarchical visual features using GPUs."
    }
  ],
  "aiml-u1-s3": [
    {
      id: "aiml-u1-s3-q1",
      level: "easy",
      marks: "1M",
      q: "What are the four stages of the closed-loop Autonomous System control pipeline?",
      ans: "The four stages are: **1. Sense** (Sensor Fusion) $\\rightarrow$ **2. Perceive** (World Modeling) $\\rightarrow$ **3. Plan** (Decision & Path Planning) $\\rightarrow$ **4. Act** (Control Execution)."
    },
    {
      id: "aiml-u1-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Give two real-world applications of AI in Healthcare and two in Precision Agriculture.",
      ans: "- **Healthcare:** (1) Medical imaging diagnostics (CNNs detecting tumors in X-rays/MRIs); (2) ICU predictive analytics for early sepsis/cardiac arrest alerts.\n- **Agriculture:** (1) Drone/camera crop disease and pest detection; (2) Precision irrigation using IoT soil moisture sensors + ML (cutting water waste by $30$–$40\\%$)."
    },
    {
      id: "aiml-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Differentiate between Rule-Based Chatbots and Generative AI (LLM-Powered) Chatbots.",
      ans: "- **Rule-Based Chatbots:** Rely on fixed keyword matching and predefined decision-tree buttons; fast for simple FAQs but fail on unexpected phrasing.\n- **Generative AI Chatbots:** Built on large Transformer models (LLMs) capable of open-ended reasoning, summarization, code generation, and dynamic multi-turn conversation across topics."
    },
    {
      id: "aiml-u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Explain the roles of ASR and TTS in a Voice Virtual Assistant pipeline.",
      ans: "- **ASR (Automatic Speech Recognition):** Converts raw acoustic speech waves from the user into a text transcript.\n- **TTS (Text-to-Speech Synthesis):** Converts the assistant's generated natural-language text reply back into human-like spoken audio."
    },
    {
      id: "aiml-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Trace the six-stage Virtual Assistant pipeline for the voice command: \"Hey Alexa, what is the weather in Pune tomorrow?\"",
      ans: "1. **Wake-Word Detection:** On-device neural net detects \"Hey Alexa\".\n2. **ASR:** Converts audio into text `\"what is the weather in Pune tomorrow\"`.\n3. **NLU (Intent & Entity Extraction):** Extracts `Intent = GET_WEATHER` and `Entities = {city: \"Pune\", date: \"tomorrow\"}`.\n4. **Dialog & Skill Execution:** Queries the backend Weather API with `Pune` and `tomorrow`.\n5. **NLG:** Formats the API data into a sentence: *\"Tomorrow in Pune, expect sunny skies with a high of 31°C.\"*\n6. **TTS:** Synthesizes the text response into spoken audio output."
    },
    {
      id: "aiml-u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Describe four major applications of AI in Finance & Banking and Smart Cities (two each).",
      ans: "- **Finance & Banking:**\n  1. *Real-Time Fraud Detection:* Anomaly-detection ML evaluates card/UPI transactions in milliseconds to block fraud.\n  2. *Credit Scoring & Underwriting:* Evaluates multi-dimensional borrower signals for faster, more accurate loan approvals.\n- **Smart Cities:**\n  1. *Intelligent Traffic Management:* CV traffic cameras count vehicle density and dynamically optimize signal timings.\n  2. *Smart Energy Grids:* Predictive ML balances solar/wind supply against city demand and dims/brightens LED streetlights."
    },
    {
      id: "aiml-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Explain SAE Driving Autonomy Levels 0 through 5, highlighting the key difference between Level 2, Level 3, and Level 4.",
      ans: "- **Level 0:** No automation (human controls everything).\n- **Level 1:** Driver assistance (e.g., adaptive cruise control OR lane centering).\n- **Level 2 (Partial Automation):** Car controls both steering and acceleration simultaneously, but the human must monitor the road continuously.\n- **Level 3 (Conditional Automation):** Car drives itself in defined zones; human does not monitor continuously but must take over on alert.\n- **Level 4 (High Automation):** Full self-driving inside geofenced areas without human intervention.\n- **Level 5 (Full Automation):** Complete autonomy everywhere under all conditions; no steering wheel required."
    },
    {
      id: "aiml-u1-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Why do Autonomous Vehicles use Sensor Fusion (Cameras + LiDAR + Radar + GPS/IMU) instead of relying solely on cameras?",
      ans: "Each sensor has complementary strengths and individual blind spots:\n- **Cameras:** Capture high-resolution color, lane lines, and traffic signs, but fail in heavy glare, darkness, or fog.\n- **LiDAR:** Builds precise 3D laser depth maps of obstacles, but is affected by heavy rain/snow.\n- **Radar:** Measures exact velocity and distance reliably in fog, rain, and darkness, though at lower spatial resolution.\n- **GPS/IMU:** Provides global localization and motion tracking.\n**Sensor Fusion** combines all streams so the vehicle maintains accurate perception even if one modality degrades."
    },
    {
      id: "aiml-u1-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Compare Virtual Assistants, Chatbots, and Autonomous Systems across four dimensions: Primary Interface, Task Scope, Core AI Domains, and Safety Criticality, with one concrete example for each.",
      ans: "| Feature | Virtual Assistants | Chatbots | Autonomous Systems |\n| :--- | :--- | :--- | :--- |\n| **Primary Interface** | Voice-first (plus screen/IoT) | Text-first in apps/websites | Physical world via sensors & actuators |\n| **Task Scope** | Broad personal & smart-device tasks | Focused Q&A / customer support | Real-time physical navigation & control |\n| **Core AI Domains** | ASR, NLU, TTS, API orchestration | NLP (Intent/Entity), Dialog Mgmt, LLMs | Computer Vision, Sensor Fusion, RL, Planning |\n| **Safety Criticality** | Low (convenience) | Low-to-Moderate (accuracy/privacy) | Extremely High (human life & physical safety) |\n| **Example** | Siri / Amazon Alexa | Bank support bot / IRCTC AskDISHA | Waymo Robo-taxi / Delivery Drone |"
    },
    {
      id: "aiml-u1-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Design an AI/NLP Chatbot NLU & Dialog specification for a University Exam Portal supporting queries like \"Show my AIML marks for Semester 1\" and \"When is the Data Structures exam?\". Show the Intents, Entities, backend API actions, and explain how a Generative LLM fallback improves over a pure Rule-Based bot.",
      ans: "**Step 1 — Intent & Entity Schema:**\n- Query 1: `\"Show my AIML marks for Semester 1\"` $\\rightarrow$ `Intent: GET_MARKS`, `Entities: {subject: \"AIML\", semester: \"1\"}` $\\rightarrow$ Action: `GET /api/results?sem=1&sub=AIML`.\n- Query 2: `\"When is the Data Structures exam?\"` $\\rightarrow$ `Intent: GET_EXAM_SCHEDULE`, `Entities: {subject: \"Data Structures\"}` $\\rightarrow$ Action: `GET /api/schedule?sub=DS`.\n\n**Step 2 — Why Generative LLM Fallback Improves Reliability:**\nA pure rule-based bot breaks on typos, synonyms (*\"grade\"* instead of *\"marks\"*), or multi-part questions (*\"Can I retake AIML if I missed sem 1?\"*). An AI/NLP + LLM fallback handles paraphrasing, maintains multi-turn context, and synthesizes policy answers from university handbooks."
    }
  ],
  "aiml-u2-s1": [
    {
      id: "aiml-u2-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Which data structure is used for the Frontier (Open List) in Breadth-First Search (BFS) and Depth-First Search (DFS)?",
      ans: "**BFS** uses a **FIFO Queue** (First-In, First-Out), whereas **DFS** uses a **LIFO Stack** (Last-In, First-Out, or recursion call stack)."
    },
    {
      id: "aiml-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "List the five formal components required to formulate a State-Space Search problem.",
      ans: "1. **Initial State ($S_0$):** The starting configuration of the agent.\n2. **Actions / Operators:** Legal moves available from any state $s$.\n3. **Transition Model (Successor Function):** Maps $(s, a) \\rightarrow s'$, the resulting state.\n4. **Goal Test:** Checks whether a state satisfies the target condition.\n5. **Path Cost ($g(n)$):** Numerical sum of step costs from $S_0$ to node $n$."
    },
    {
      id: "aiml-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Define the four standard metrics used to evaluate any search algorithm.",
      ans: "1. **Completeness:** Is it guaranteed to find a solution if one exists?\n2. **Optimality:** Does it guarantee finding the lowest-cost (shortest) solution?\n3. **Time Complexity:** Number of nodes generated/expanded (in terms of branching factor $b$, goal depth $d$, max depth $m$).\n4. **Space Complexity:** Maximum number of nodes stored simultaneously in memory."
    },
    {
      id: "aiml-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Distinguish between the Frontier (Open List) and the Explored Set (Closed List) in graph search.",
      ans: "- **Frontier (Open List):** Stores generated nodes waiting to be expanded next.\n- **Explored Set (Closed List):** Stores already-visited states to prevent revisiting them and falling into infinite loops in cyclic graphs."
    },
    {
      id: "aiml-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Compare Breadth-First Search (BFS) and Depth-First Search (DFS) on Completeness, Optimality, Time Complexity, and Space Complexity.",
      ans: "| Metric | BFS | DFS |\n| :--- | :--- | :--- |\n| **Completeness** | **Yes** (if branching factor $b$ is finite) | **No** (can get trapped in infinite depth loops) |\n| **Optimality** | **Yes** (if all step costs are equal / uniform) | **No** (may find a deeper non-optimal path first) |\n| **Time Complexity** | $O(b^d)$ | $O(b^m)$ |\n| **Space Complexity** | $O(b^d)$ (exponential RAM usage) | $O(b \\cdot m)$ (linear, memory-efficient) |"
    },
    {
      id: "aiml-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Consider a tree with root `A`, children of `A`: `B, C`, children of `B`: `D, E`, children of `C`: `F, G`. Trace the exact node expansion order for BFS and DFS (left-to-right) when `G` is the goal.",
      ans: "- **BFS (FIFO Queue):**\n  1. Expand `A` $\\rightarrow$ Queue: `[B, C]`\n  2. Expand `B` $\\rightarrow$ Queue: `[C, D, E]`\n  3. Expand `C` $\\rightarrow$ Queue: `[D, E, F, G]`\n  4. Expand `D`, `E`, `F`, then `G` (Goal!).\n  - **BFS Order:** `A -> B -> C -> D -> E -> F -> G`.\n- **DFS (LIFO Stack, pushing right-to-left so left child is popped first):**\n  1. Pop `A` $\\rightarrow$ Stack: `[B, C]`\n  2. Pop `B` $\\rightarrow$ Stack: `[D, E, C]`\n  3. Pop `D` (leaf), pop `E` (leaf), pop `C` $\\rightarrow$ Stack: `[F, G]`\n  4. Pop `F` (leaf), pop `G` (Goal!).\n  - **DFS Order:** `A -> B -> D -> E -> C -> F -> G`."
    },
    {
      id: "aiml-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "If a search tree has uniform branching factor $b = 4$ and the shallowest goal is at depth $d = 5$, calculate the worst-case number of nodes stored in memory by BFS ($O(b^d)$) vs. DFS ($O(b \\cdot m)$) assuming maximum depth $m = 10$.",
      ans: "- **BFS Space Complexity:** $b^d = 4^5 = 1{,}024$ nodes (and up to $1 + 4 + 16 + 64 + 256 + 1024 = 1{,}365$ total nodes if all levels are counted).\n- **DFS Space Complexity:** $b \\cdot m = 4 \\times 10 = 40$ nodes.\n- **Conclusion:** DFS uses $\\frac{1024}{40} = 25.6\\times$ less memory here, illustrating why BFS exhausts RAM quickly on deep search trees."
    },
    {
      id: "aiml-u2-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Formulate the classic 8-Puzzle problem using all 5 formal components of State-Space Search.",
      ans: "1. **Initial State ($S_0$):** Any given $3 \\times 3$ grid configuration of tiles `1`–`8` and blank `0`.\n2. **Actions:** Slide the blank tile `0` `{Up, Down, Left, Right}` (within grid bounds).\n3. **Transition Model:** Swaps `0` with the adjacent tile in the chosen direction, yielding a new $3 \\times 3$ board state.\n4. **Goal Test:** Current board matches the target configuration (e.g., `1 2 3 / 4 5 6 / 7 8 0`).\n5. **Path Cost:** Each tile slide has step cost $1$; total path cost $g(n)$ equals the number of moves."
    },
    {
      id: "aiml-u2-s1-q9",
      level: "hard",
      marks: "6M",
      q: "A weighted directed graph has edges: `S -> A (1)`, `S -> B (10)`, `A -> C (1)`, `C -> G (1)`, `B -> G (1)`. (a) Which path does BFS find from `S` to `G` and what is its total cost? (b) Is BFS optimal on this weighted graph? Explain why or why not.",
      ans: "**Step 1 — BFS Trace (FIFO Queue):**\n- Depth 0: `S`\n- Depth 1: `A` (cost 1), `B` (cost 10)\n- Depth 2: `A` expands `C` (cost 2); `B` expands `G` (cost $10 + 1 = 11$).\n- BFS stops at `G` via `S -> B -> G` at depth 2 with total cost $= 11$.\n\n**Step 2 — Optimality Analysis:**\n- The true lowest-cost path is `S -> A -> C -> G` with cost $1 + 1 + 1 = 3$ (depth 3).\n- **No, BFS is NOT optimal** on graphs with non-uniform edge weights because BFS minimizes the *number of edges (depth)* rather than the *sum of edge weights*."
    },
    {
      id: "aiml-u2-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Explain why standard DFS can fail on an infinite or cyclic graph, and show how adding a Closed List (Explored Set) or Depth-Limited Search resolves the failure. Compare the memory requirement of Iterative Deepening DFS (IDDFS) vs. BFS.",
      ans: "- **Failure Mode:** Without a Closed List or depth bound, DFS follows a cycle (e.g., `A -> B -> A`) or an infinite branch endlessly, making it **incomplete**.\n- **Fixes:**\n  1. *Graph Search with Closed List:* Tracks visited states so cycles are never re-expanded.\n  2. *Depth-Limited Search:* Cuts off exploration at depth limit $l$, preventing infinite descent.\n- **IDDFS vs. BFS:** Iterative Deepening DFS runs depth-limited DFS for $l = 0, 1, 2, \\dots, d$. It achieves **completeness and optimality** (for unit step costs) like BFS while keeping **DFS's linear space complexity $O(b \\cdot d)$** instead of BFS's exponential $O(b^d)$."
    }
  ],
  "aiml-u2-s2": [
    {
      id: "aiml-u2-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Write the evaluation function $f(n)$ used by the A* Search algorithm and define each term.",
      ans: "$f(n) = g(n) + h(n)$, where:\n- $g(n)$ = exact actual path cost from the Start state to node $n$.\n- $h(n)$ = heuristic estimated remaining cost from node $n$ to the Goal.\n- $f(n)$ = estimated total cost of the cheapest solution passing through node $n$."
    },
    {
      id: "aiml-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "When is a heuristic function $h(n)$ called admissible?",
      ans: "A heuristic $h(n)$ is **admissible** if it **never overestimates** the true minimum remaining cost $h^*(n)$ from node $n$ to the goal: $0 \\le h(n) \\le h^*(n)$ for all nodes $n$ (with $h(\\text{Goal}) = 0$)."
    },
    {
      id: "aiml-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Name the three classic drawbacks (pitfalls) of Hill Climbing Search.",
      ans: "1. **Local Maxima:** A peak lower than the true Global Maximum where all neighbors are worse.\n2. **Plateau:** A flat region where all neighboring states have identical $h(n)$ values.\n3. **Ridge:** A narrow diagonal crest that cannot be climbed using single axis-aligned steps."
    },
    {
      id: "aiml-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "How does Bidirectional Search reduce the time complexity of state-space search?",
      ans: "Bidirectional Search runs a forward search from the Start and a backward search from the Goal simultaneously until the two frontiers meet in the middle, reducing search cost from $O(b^d)$ down to **$O(b^{d/2})$**."
    },
    {
      id: "aiml-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Compare Data-Driven (Forward) Search and Goal-Driven (Backward) Search across Starting State, Reasoning Flow, Efficiency Rule, and Classic Applications.",
      ans: "| Dimension | Data-Driven Search (Forward) | Goal-Driven Search (Backward) |\n| :--- | :--- | :--- |\n| **Starting State** | Known initial facts / data | Specific hypothesis or goal state |\n| **Reasoning Flow** | Bottom-up (Facts $\\rightarrow$ Rules $\\rightarrow$ Conclusions) | Top-down (Goal $\\rightarrow$ Sub-goals $\\rightarrow$ Facts) |\n| **Efficiency Rule** | Faster when forward branching factor is smaller | Faster when backward branching factor is smaller |\n| **Applications** | Monitoring, planning, sensor alerts | Medical diagnosis, theorem proving, debugging |"
    },
    {
      id: "aiml-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "For the 8-Puzzle, Current State = `1 2 3 / 4 5 0 / 7 8 6` and Goal State = `1 2 3 / 4 5 6 / 7 8 0`. Compute both $h_1(n)$ (misplaced tiles, excluding `0`) and $h_2(n)$ (sum of Manhattan distances).",
      ans: "- **Misplaced Tiles ($h_1$):** Tiles `1, 2, 3, 4, 5, 7, 8` are in their goal positions. Only tile `6` is misplaced (at row 3, col 3 instead of row 2, col 3). Thus, **$h_1(n) = 1$**.\n- **Manhattan Distance ($h_2$):** Tile `6` is $1$ vertical step away from `(row 2, col 3)`: $|3-2| + |3-3| = 1$. All other tiles have distance $0$. Thus, **$h_2(n) = 1$**."
    },
    {
      id: "aiml-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Compare Greedy Best-First Search, A* Search, and Hill Climbing in terms of evaluation formula, completeness, optimality, and memory usage.",
      ans: "| Algorithm | Evaluation Formula | Complete? | Optimal? | Key Memory Note |\n| :--- | :--- | :--- | :--- | :--- |\n| **Greedy Best-First** | $f(n) = h(n)$ | No (in trees) | No | Stores frontier in Priority Queue |\n| **A* Search** | $f(n) = g(n) + h(n)$ | Yes | Yes (if $h$ admissible) | Stores Open/Closed sets in RAM |\n| **Hill Climbing** | Local neighbor $h(n)$ | No | No | Tiny $O(1)$ memory (no tree stored) |"
    },
    {
      id: "aiml-u2-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Trace A* Search on the graph: `S -> A (1)`, `S -> B (4)`, `A -> G (5)`, `B -> G (1)` with heuristics $h(S)=5, h(A)=4, h(B)=1, h(G)=0$.",
      ans: "1. **Start at `S`:** $f(S) = 0 + 5 = 5$. Expand `S` $\\rightarrow$ Open List: `A [g=1, h=4, f=5]`, `B [g=4, h=1, f=5]`.\n2. **Pop `A` ($f=5$):** Generates `G` via `A` with $g = 1+5 = 6, h = 0 \\Rightarrow f = 6$. Open List: `B [f=5]`, `G [f=6]`.\n3. **Pop `B` ($f=5$):** Generates `G` via `B` with $g = 4+1 = 5, h = 0 \\Rightarrow f = 5$. Open List: `G [f=5]`.\n4. **Pop `G` ($f=5$):** Goal reached! **Optimal Path: `S -> B -> G` with Total Cost $= 5$**."
    },
    {
      id: "aiml-u2-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Consider the directed graph: `S -> A (2)`, `S -> B (5)`, `A -> C (4)`, `B -> G (1)`, `C -> G (3)` with heuristics $h(S)=5, h(A)=4, h(B)=1, h(C)=2, h(G)=0$. (a) Trace A* Search step-by-step. (b) Trace Greedy Best-First Search ($f(n)=h(n)$) and compare the resulting path costs.",
      ans: "**Part (a) — A* Search ($f = g + h$):**\n1. Start `S`: $f(S) = 0+5=5$. Expand `S` $\\rightarrow$ Open: `A [g=2, h=4, f=6]`, `B [g=5, h=1, f=6]`.\n2. Pop `A` ($f=6$): Generates `C [g=6, h=2, f=8]`. Open: `B [f=6]`, `C [f=8]`.\n3. Pop `B` ($f=6$): Generates `G [g=5+1=6, h=0, f=6]`. Open: `G [f=6]`, `C [f=8]`.\n4. Pop `G` ($f=6$): Goal reached! **A* Path: `S -> B -> G`, Cost $= 6$**.\n\n**Part (b) — Greedy Best-First Search ($f = h$):**\n1. Expand `S` $\\rightarrow$ Open: `A [h=4]`, `B [h=1]`.\n2. Pop `B` (lowest $h=1$) $\\rightarrow$ Generates `G [h=0]`.\n3. Pop `G`: **Greedy Path: `S -> B -> G`, Cost $= 6$** (matches A* here, though Greedy is not guaranteed optimal in general)."
    },
    {
      id: "aiml-u2-s2-q10",
      level: "hard",
      marks: "6M",
      q: "Show with a concrete counterexample graph why an **inadmissible heuristic** ($h(n) > h^*(n)$) causes A* Search to return a sub-optimal path.",
      ans: "**Counterexample Graph:**\n- Edges: `S -> A (1)`, `A -> G (1)` (optimal path `S -> A -> G` has true cost $2$); and `S -> G (5)` (sub-optimal direct edge of cost $5$).\n- Suppose $h(S) = 0$, $h(G) = 0$, and we set an **inadmissible** heuristic $h(A) = 10$ (since $h^*(A) = 1 < 10$, it overestimates).\n\n**A* Trace:**\n1. Expand `S` $\\rightarrow$ Open List: `A [f = 1 + 10 = 11]`, `G [f = 5 + 0 = 5]`.\n2. A* pops the lowest $f$-value, which is `G [f = 5]`, and immediately terminates!\n3. **Result:** A* returns `S -> G` (cost $5$) instead of the optimal `S -> A -> G` (cost $2$), proving admissibility ($h(n) \\le h^*(n)$) is required for A* optimality."
    }
  ],
  "aiml-u2-s3": [
    {
      id: "aiml-u2-s3-q1",
      level: "easy",
      marks: "1M",
      q: "List the four desirable properties of a good Knowledge Representation (KR) scheme.",
      ans: "1. **Representational Adequacy** (ability to represent all needed knowledge)\n2. **Inferential Adequacy** (ability to derive new knowledge)\n3. **Inferential Efficiency** (ability to guide inference swiftly)\n4. **Acquisitional Efficiency** (ease of adding and updating knowledge)"
    },
    {
      id: "aiml-u2-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Why is First-Order Predicate Logic (FOL) preferred over Propositional Logic (PL) for general AI knowledge bases?",
      ans: "Propositional Logic treats statements as indivisible True/False symbols ($P, Q$) and cannot express objects, properties, relations, or quantifiers. FOL supports **Objects, Predicates, Functions, and Quantifiers ($\\forall, \\exists$)**, allowing compact generalization (e.g., $\\forall x (\\text{Human}(x) \\rightarrow \\text{Mortal}(x))$)."
    },
    {
      id: "aiml-u2-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Find the Most General Unifier (MGU) for `Knows(John, x)` and `Knows(y, Bill)`, and explain why `P(x)` and `P(f(x))` fail to unify.",
      ans: "- **`Knows(John, x)` and `Knows(y, Bill)`:** MGU $\\theta = \\{y/\\text{John},\\; x/\\text{Bill}\\}$, making both `Knows(John, Bill)`.\n- **`P(x)` and `P(f(x))`:** Fails the **Occurs Check** because variable $x$ cannot be unified with a term `f(x)` that contains $x$ itself (would cause infinite recursion)."
    },
    {
      id: "aiml-u2-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What are the four essential components of a Production System?",
      ans: "1. **Global Database (Working Memory)** holding current problem state.\n2. **Set of Production Rules (Rule Base)** in `IF-THEN` form.\n3. **Control Strategy (Inference Engine)** with Conflict Resolution.\n4. **Rule Applier** that executes the chosen rule to update Working Memory."
    },
    {
      id: "aiml-u2-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Translate the following English sentences into First-Order Logic (FOL):\n1. \"Every student takes at least one course.\"\n2. \"No student fails every exam.\"\n3. \"Riya is a student who passes AI.\"",
      ans: "1. $\\forall x\\, (\\text{Student}(x) \\rightarrow \\exists y\\, (\\text{Course}(y) \\land \\text{Takes}(x, y)))$\n2. $\\forall x\\, (\\text{Student}(x) \\rightarrow \\neg \\forall y\\, (\\text{Exam}(y) \\rightarrow \\text{Fails}(x, y)))$ (equivalently $\\forall x\\, (\\text{Student}(x) \\rightarrow \\exists y\\, (\\text{Exam}(y) \\land \\neg\\text{Fails}(x, y)))$)\n3. $\\text{Student}(\\text{Riya}) \\land \\text{Passes}(\\text{Riya}, \\text{AI})$"
    },
    {
      id: "aiml-u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Convert the FOL formula $\\forall x\\, (P(x) \\rightarrow (Q(x) \\land \\exists y\\, R(x, y)))$ into Conjunctive Normal Form (CNF) step-by-step.",
      ans: "1. **Eliminate implication ($A \\rightarrow B \\equiv \\neg A \\lor B$):**\n   $\\forall x\\, (\\neg P(x) \\lor (Q(x) \\land \\exists y\\, R(x, y)))$\n2. **Negation is already inward.**\n3. **Skolemize $\\exists y$ (depends on $\\forall x$, so replace $y$ with Skolem function $f(x)$):**\n   $\\forall x\\, (\\neg P(x) \\lor (Q(x) \\land R(x, f(x))))$\n4. **Drop universal quantifier $\\forall x$:**\n   $\\neg P(x) \\lor (Q(x) \\land R(x, f(x)))$\n5. **Distribute $\\lor$ over $\\land$:**\n   $(\\neg P(x) \\lor Q(x)) \\land (\\neg P(x) \\lor R(x, f(x)))$\n- **Final CNF Clauses:** $C_1: \\neg P(x) \\lor Q(x)$ and $C_2: \\neg P(x) \\lor R(x, f(x))$."
    },
    {
      id: "aiml-u2-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Compare the four types of Production Systems: Monotonic, Non-Monotonic, Partially Commutative, and Commutative, with one example of each.",
      ans: "1. **Monotonic:** Applying a rule never invalidates previously applicable rules (facts are only added). *Example:* Geometry theorem proving.\n2. **Non-Monotonic:** Applying a rule can disable previously valid rules. *Example:* Chess, 8-Puzzle.\n3. **Partially Commutative:** Any valid permutation of a rule sequence transforming $X \\rightarrow Y$ yields the same state $Y$. *Example:* Robot assembly / chemical mixing.\n4. **Commutative:** Both Monotonic AND Partially Commutative (rules apply in any order to reach the same result). *Example:* Pure mathematical theorem proving."
    },
    {
      id: "aiml-u2-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Use Resolution Refutation to prove `Mortal(Socrates)` from the premises:\n1. $\\forall x\\, (\\text{Human}(x) \\rightarrow \\text{Mortal}(x))$\n2. $\\text{Human}(\\text{Socrates})$",
      ans: "1. **Convert to CNF:**\n   - $C_1: \\neg\\text{Human}(x) \\lor \\text{Mortal}(x)$\n   - $C_2: \\text{Human}(\\text{Socrates})$\n2. **Negate the Goal:**\n   - $C_3: \\neg\\text{Mortal}(\\text{Socrates})$\n3. **Resolve $C_1$ and $C_3$** with MGU $\\theta = \\{x/\\text{Socrates}\\}$:\n   - $C_4: \\neg\\text{Human}(\\text{Socrates})$\n4. **Resolve $C_4$ and $C_2$:**\n   - $\\square$ (Empty Clause / Contradiction).\n- **Conclusion:** Since $\\neg\\text{Mortal}(\\text{Socrates})$ yields a contradiction, **`Mortal(Socrates)` is proved true**."
    },
    {
      id: "aiml-u2-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Given the knowledge base:\n1. $\\forall x\\, (\\text{Dog}(x) \\rightarrow \\text{Animal}(x))$\n2. $\\forall x\\, (\\text{Animal}(x) \\rightarrow \\text{Breathes}(x))$\n3. $\\text{Dog}(\\text{Bruno})$\nUse **CNF conversion** and **Resolution Refutation** to prove `Breathes(Bruno)`.",
      ans: "**Step 1 — Convert Premises to CNF:**\n- $C_1: \\neg\\text{Dog}(x) \\lor \\text{Animal}(x)$\n- $C_2: \\neg\\text{Animal}(y) \\lor \\text{Breathes}(y)$\n- $C_3: \\text{Dog}(\\text{Bruno})$\n\n**Step 2 — Add Negated Goal:**\n- $C_4: \\neg\\text{Breathes}(\\text{Bruno})$\n\n**Step 3 — Resolution Refutation:**\n1. Resolve $C_2$ and $C_4$ with $\\theta_1 = \\{y/\\text{Bruno}\\}$ $\\rightarrow C_5: \\neg\\text{Animal}(\\text{Bruno})$.\n2. Resolve $C_1$ and $C_5$ with $\\theta_2 = \\{x/\\text{Bruno}\\}$ $\\rightarrow C_6: \\neg\\text{Dog}(\\text{Bruno})$.\n3. Resolve $C_6$ and $C_3$ $\\rightarrow \\square$ (Empty Clause).\n\n**Verified Result:** Deriving $\\square$ proves `Breathes(Bruno)`."
    },
    {
      id: "aiml-u2-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Solve the Water Jug Problem (4-Liter jug $x$, 3-Liter jug $y$, start $(0,0)$, goal $(2, y)$) using Production Rules. Write the four key rules used and trace the shortest sequence of states to reach $(2, 0)$.",
      ans: "**Production Rules:**\n- $R_1$: `IF (y < 3) THEN (x, 3)` (Fill 3-L jug)\n- $R_2$: `IF (x + y >= 4 AND y > 0) THEN (4, y - (4 - x))` (Pour 3-L into 4-L until full)\n- $R_3$: `IF (x > 0) THEN (0, y)` (Empty 4-L jug)\n- $R_4$: `IF (x + y <= 4 AND y > 0) THEN (x + y, 0)` (Pour all of 3-L into 4-L)\n\n**State Trace:**\n1. Start: $(0, 0)$\n2. Apply $R_1$: $(0, 3)$\n3. Apply $R_4$: $(3, 0)$\n4. Apply $R_1$: $(3, 3)$\n5. Apply $R_2$: $(4, 2)$\n6. Apply $R_3$: $(0, 2)$\n7. Apply $R_4$: **$(2, 0)$ — Goal Reached in 6 steps!**"
    }
  ],
  "aiml-u2-s4": [
    {
      id: "aiml-u2-s4-q1",
      level: "easy",
      marks: "1M",
      q: "What is the Golden Bipartite Rule in John Sowa's Conceptual Graphs (CG)?",
      ans: "In a Conceptual Graph, arrows can **only** connect a **Concept Node (`[...]`)** to a **Relation Node (`(...)`)** or vice versa — never Concept-to-Concept or Relation-to-Relation directly."
    },
    {
      id: "aiml-u2-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Differentiate between `IS-A` and `AKO` (A-Kind-Of) arcs in a Semantic Network with one example.",
      ans: "- **`IS-A` (Instance Link):** Connects a specific individual instance to its class (e.g., `Tweety --IS-A--> Sparrow`).\n- **`AKO` (Subclass Link):** Connects a subclass to a superclass (e.g., `Sparrow --AKO--> Bird`)."
    },
    {
      id: "aiml-u2-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Define Slots, Fillers, and Demons in Marvin Minsky's Frames.",
      ans: "- **Slots:** Named attributes of a frame (e.g., `Wheels`, `Color`).\n- **Fillers:** Values assigned to those slots (e.g., `4`, `Red`).\n- **Demons (Procedural Attachments):** Mini-procedures attached to slots that execute automatically, such as `IF-NEEDED` (computes a missing value on demand) or `IF-ADDED` (validates a newly entered value)."
    },
    {
      id: "aiml-u2-s4-q4",
      level: "easy",
      marks: "2M",
      q: "List the six standard components of a Schank & Abelson Script.",
      ans: "1. **Entry Conditions**\n2. **Props**\n3. **Roles**\n4. **Track**\n5. **Scenes**\n6. **Results**"
    },
    {
      id: "aiml-u2-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Consider a Semantic Network: `Animal --CAN--> Breathe`, `Bird --AKO--> Animal`, `Bird --HAS--> Wings`, `Bird --CAN--> Fly`, `Penguin --AKO--> Bird`, `Penguin --CANNOT--> Fly`, `Pingu --IS-A--> Penguin`. Using property inheritance and exception overriding, determine whether Pingu can Breathe, has Wings, and can Fly.",
      ans: "1. **Can Pingu Breathe?** Traverse `Pingu -> Penguin -> Bird -> Animal`. No overriding exception exists $\\rightarrow$ **Yes**.\n2. **Does Pingu have Wings?** Traverse `Pingu -> Penguin -> Bird`. No overriding exception exists $\\rightarrow$ **Yes**.\n3. **Can Pingu Fly?** At `Penguin`, the local exception link `Penguin --CANNOT--> Fly` **overrides** the inherited default `Bird --CAN--> Fly` $\\rightarrow$ **No (Cannot Fly)**."
    },
    {
      id: "aiml-u2-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Compare Semantic Networks and Conceptual Graphs across Graph Type, Representation of Relations, Link to Predicate Logic, and Best Use Case.",
      ans: "| Feature | Semantic Network | Conceptual Graph (CG) |\n| :--- | :--- | :--- |\n| **Graph Type** | General directed labeled graph | Strict Bipartite graph (`[Box]` + `(Oval)`) |\n| **Relations** | Labels written directly on arrows | Dedicated oval Relation Nodes (`AGNT`, `OBJ`) |\n| **Link to FOL** | Informal / ad-hoc | Exact formal 1-to-1 mapping to FOL |\n| **Best Use Case** | Taxonomies, ontologies & inheritance | Natural Language Understanding (NLU) |"
    },
    {
      id: "aiml-u2-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Represent the sentence \"Bruno the dog eats a bone\" as a linear Bipartite Conceptual Graph and write its equivalent First-Order Logic (FOL) formula.",
      ans: "- **Linear Conceptual Graph:**\n  `[DOG: Bruno] <- (AGNT) <- [EAT] -> (OBJ) -> [BONE]`\n- **Equivalent FOL:**\n  $$\\exists x\\, \\exists y\\, (\\text{Dog}(\\text{Bruno}) \\land \\text{Eat}(x) \\land \\text{Bone}(y) \\land \\text{Agent}(x, \\text{Bruno}) \\land \\text{Object}(x, y))$$"
    },
    {
      id: "aiml-u2-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Design a Frame for `StudentRecord` containing an inheritance slot (`AKO`), a `Default` value for `AttendanceStatus`, and an `IF-NEEDED` demon to compute `Percentage` from `MarksObtained` and `MaxMarks`.",
      ans: "```\nFrame: StudentRecord\n  AKO: Person\n  Name: (Type: String)\n  AttendanceStatus: (Default: \"Active\")\n  MarksObtained: (Type: Numeric, Range: 0..500)\n  MaxMarks: (Default: 500)\n  Percentage: (IF-NEEDED Demon: return (MarksObtained / MaxMarks) * 100)\n```\nFor example, if `MarksObtained = 425` and `MaxMarks` defaults to `500`, the `IF-NEEDED` demon computes $\\frac{425}{500} \\times 100 = 85\\%$."
    },
    {
      id: "aiml-u2-s4-q9",
      level: "hard",
      marks: "6M",
      q: "Represent the sentence \"A student writes code on a laptop in the lab\" as (a) a Bipartite Conceptual Graph in linear notation and (b) its equivalent First-Order Logic (FOL) formula.",
      ans: "**Step 1 — Concepts and Relations:**\n- Concepts: `[STUDENT]`, `[WRITE]`, `[CODE]`, `[LAPTOP]`, `[LAB]`\n- Relations: `(AGNT)` (Agent), `(OBJ)` (Object), `(INST)` (Instrument), `(LOC)` (Location)\n\n**Step 2 — Linear Bipartite CG:**\n`[WRITE] - (AGNT) -> [STUDENT], (OBJ) -> [CODE], (INST) -> [LAPTOP], (LOC) -> [LAB]`\n\n**Step 3 — Equivalent FOL Formula:**\n$$\\exists x\\, \\exists y\\, \\exists z\\, \\exists w\\, \\exists v\\, \\big(\\text{Student}(x) \\land \\text{Write}(y) \\land \\text{Code}(z) \\land \\text{Laptop}(w) \\land \\text{Lab}(v) \\land \\text{Agent}(y, x) \\land \\text{Object}(y, z) \\land \\text{Instrument}(y, w) \\land \\text{Location}(y, v)\\big)$$"
    },
    {
      id: "aiml-u2-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Design a complete 6-component Schank & Abelson Script for **\"Visiting a Doctor at a Clinic\"** and explain how it allows an AI story-understanding system to infer unstated facts.",
      ans: "**`VISIT_DOCTOR` Script:**\n1. **Entry Conditions:** Patient feels unwell and has appointment/clinic access.\n2. **Props:** Appointment slip, thermometer, stethoscope, prescription pad, medicine.\n3. **Roles:** Patient, Receptionist, Nurse, Doctor.\n4. **Track:** General Outpatient Clinic.\n5. **Scenes:**\n   - *Scene 1 (Registration):* Patient checks in at reception $\\rightarrow$ waits in lobby.\n   - *Scene 2 (Vitals):* Nurse measures temperature and blood pressure.\n   - *Scene 3 (Consultation):* Doctor examines patient $\\rightarrow$ diagnoses $\\rightarrow$ writes prescription.\n   - *Scene 4 (Exit):* Patient pays fee $\\rightarrow$ leaves clinic.\n6. **Results:** Patient receives diagnosis/prescription; clinic receives consultation fee.\n\n**Inference Power:** If a story simply states *\"Amit went to the clinic and got a prescription,\"* the script lets the AI automatically infer he registered at reception, had vitals checked, and was examined by a doctor."
    }
  ],
  "aiml-u3-s1": [
    {
      id: "aiml-u3-s1-q1",
      level: "easy",
      marks: "1M",
      q: "Write the \"Golden Equation\" comparing Traditional Software and an Expert System.",
      ans: "- **Traditional Software** $= \\text{Data} + \\text{Algorithms}$\n- **Expert System** $= \\text{Knowledge Base} + \\text{Inference Engine}$"
    },
    {
      id: "aiml-u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Give Edward Feigenbaum's formal definition of an Expert System.",
      ans: "Edward Feigenbaum defines an Expert System as: *\"An intelligent computer program that uses knowledge and inference procedures to solve problems that are difficult enough to require significant human expertise for their solution.\"*"
    },
    {
      id: "aiml-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Name four landmark historical Expert Systems and state the domain of each.",
      ans: "1. **DENDRAL (1965):** Organic chemistry (identifying molecular structures from mass-spectrometry data).\n2. **MYCIN (1972):** Medicine (diagnosing bacterial blood infections and recommending antibiotic dosages).\n3. **PROSPECTOR (1978):** Geology (locating mineral ore deposits).\n4. **XCON / R1 (1980):** Computer engineering (configuring custom VAX hardware orders)."
    },
    {
      id: "aiml-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "What is the role of the Working Memory (Fact Base) in an Expert System?",
      ans: "Working Memory is the temporary, session-specific workspace that holds dynamic facts supplied by the user (e.g., `Temperature = 102°F`) and intermediate conclusions deduced by the Inference Engine during the current consultation."
    },
    {
      id: "aiml-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Compare a Conventional Computer Program and an Expert System across four dimensions: Primary Focus, Separation of Concerns, Explanation Capability, and Handling Incomplete Data.",
      ans: "| Attribute | Conventional Program | Expert System |\n| :--- | :--- | :--- |\n| **Primary Focus** | Numeric calculation & data processing | Knowledge, heuristics & symbolic reasoning |\n| **Separation of Concerns** | Knowledge and control logic hardcoded together | Strict separation: Knowledge Base $\\neq$ Inference Engine |\n| **Explanation Capability** | None (black-box output) | Built-in Explanation Facility (`HOW` & `WHY`) |\n| **Incomplete Data** | Fails or crashes on missing inputs | Graceful degradation via Certainty Factors ($CF \\in [-1, +1]$) |"
    },
    {
      id: "aiml-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Explain the difference between `HOW` and `WHY` queries in an Expert System's Explanation Facility, with a short medical example.",
      ans: "- **`WHY` Query (Asked by user *during* consultation):** When the system asks *\"Does the patient have a sore throat?\"*, the user asks `WHY?`. The Explanation Facility displays the current rule/goal being pursued (e.g., *\"To check Rule R1 for Bacterial Infection\"*).\n- **`HOW` Query (Asked *after* conclusion):** When the system concludes `Bacterial Infection`, the user asks `HOW?`. The facility traces back the exact chain of fired rules and Working Memory facts that led to that diagnosis."
    },
    {
      id: "aiml-u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Compare a Human Expert and an Expert System across four factors: Availability, Consistency, Transferability, and Cost/Adaptability.",
      ans: "1. **Availability:** Human experts are perishable (retire, sleep, leave); an ES is permanent and available $24/7$ globally.\n2. **Consistency:** Human judgment varies with fatigue, mood, or stress; an ES is $100\\%$ consistent for identical inputs.\n3. **Transferability:** Human expertise takes years to teach; an ES can be copied and deployed to thousands of terminals instantly.\n4. **Adaptability (Human edge):** Humans handle novel common-sense situations creatively, whereas an ES is brittle outside its narrow domain."
    },
    {
      id: "aiml-u3-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Define Production Rules, Heuristics, and Symbolic Processing in the context of Expert Systems, giving one concrete example of a production rule with a Certainty Factor.",
      ans: "- **Production Rules:** Knowledge encoded as `IF <Condition> THEN <Action/Conclusion>` pairs.\n- **Heuristics:** Experience-based rules of thumb that quickly guide toward good solutions when exact algorithms are too slow or unavailable.\n- **Symbolic Processing:** Manipulating conceptual symbols (words, facts, relations) rather than just raw arithmetic.\n- **Example Rule:** `IF (Fever > 101°F) AND (Sore_Throat = Yes) THEN (Suspect = Bacterial_Infection, CF = 0.75)`."
    },
    {
      id: "aiml-u3-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Draw/describe the complete 6-component Architecture of an Expert System and trace how data flows when a non-expert user queries an automotive fault-diagnosis ES.",
      ans: "**Six Core Components & Flow:**\n1. **User Interface (UI):** Accepts user symptoms (*\"Engine clicks rapidly, headlights dim\"*) in plain language/GUI.\n2. **Working Memory:** Stores current session facts `{starter_clicks = YES, headlights = DIM}`.\n3. **Knowledge Base (KB):** Stores domain `IF-THEN` rules authored by mechanics/knowledge engineers.\n4. **Inference Engine (IE):** Matches Working Memory facts against KB rules (using Forward/Backward chaining and Conflict Resolution) to deduce `fault = DEAD_BATTERY`.\n5. **Explanation Facility:** Logs every fired rule so the user can ask `WHY` a question was asked or `HOW` the fault was diagnosed.\n6. **Knowledge Acquisition Module:** Editor used by the Knowledge Engineer and Domain Expert to add/update rules without modifying the Inference Engine."
    },
    {
      id: "aiml-u3-s1-q10",
      level: "hard",
      marks: "6M",
      q: "In MYCIN-style Certainty Factors ($CF \\in [-1, +1]$), two independent rules support the same hypothesis $H$ with $CF_1 = 0.6$ and $CF_2 = 0.5$. Compute the combined Certainty Factor using MYCIN's positive combination formula $CF_{\\text{comb}}(CF_1, CF_2) = CF_1 + CF_2(1 - CF_1)$, and explain why modularity makes updating rules in an ES easier than in conventional code.",
      ans: "**Step 1 — Certainty Factor Combination:**\n- Given $CF_1 = 0.6 > 0$ and $CF_2 = 0.5 > 0$:\n  $$CF_{\\text{comb}} = 0.6 + 0.5(1 - 0.6) = 0.6 + 0.5(0.4) = 0.6 + 0.2 = 0.80$$\n- Confidence in hypothesis $H$ increases from $0.60$ to $0.80$ (remaining bounded $\\le 1.0$).\n\n**Step 2 — Why ES Modularity Simplifies Maintenance:**\nBecause domain rules in the Knowledge Base are strictly separated from the control logic in the Inference Engine, adding a new diagnostic rule or adjusting $CF$ values requires editing only the declarative rule file—no control-flow refactoring or recompilation of the reasoning engine is needed."
    }
  ],
  "aiml-u3-s2": [
    {
      id: "aiml-u3-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Who are the three members of the Expert System Triad?",
      ans: "The Expert System Triad consists of: **1. Domain Expert**, **2. Knowledge Engineer**, and **3. End User**."
    },
    {
      id: "aiml-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "State the primary direction of reasoning for Forward Chaining and Backward Chaining.",
      ans: "- **Forward Chaining (Data-Driven / Bottom-Up):** Starts from known facts in Working Memory $\\rightarrow$ matches `IF` antecedents $\\rightarrow$ deduces new conclusions.\n- **Backward Chaining (Goal-Driven / Top-Down):** Starts from a target hypothesis/goal $\\rightarrow$ matches `THEN` consequents $\\rightarrow$ works backward to verify supporting facts."
    },
    {
      id: "aiml-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Give one classic real-world Expert System example for Forward Chaining and one for Backward Chaining.",
      ans: "- **Forward Chaining:** **XCON / R1** (DEC computer hardware configuration) and **OPS5**.\n- **Backward Chaining:** **MYCIN** (bacterial blood infection diagnosis) and **PROLOG**."
    },
    {
      id: "aiml-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Briefly distinguish between the Diagnosis and Design problem areas in Expert Systems, with one example each.",
      ans: "- **Diagnosis:** Identifying internal faults or root causes from observable symptoms (e.g., **MYCIN** for medical infections).\n- **Design:** Configuring components or layouts that satisfy strict technical, cost, and spatial constraints (e.g., **XCON/R1** for computer hardware)."
    },
    {
      id: "aiml-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Compare Forward Chaining and Backward Chaining across four criteria: Starting Point, Rule Matching Phase, Questioning Strategy, and Ideal Problem Types.",
      ans: "| Criterion | Forward Chaining | Backward Chaining |\n| :--- | :--- | :--- |\n| **Starting Point** | Known facts in Working Memory | Specific hypothesis / goal to prove |\n| **Rule Matching Phase** | Matches `IF` antecedents | Matches `THEN` consequents |\n| **Questioning Strategy** | May generate many unneeded deductions | Asks only questions strictly relevant to the goal |\n| **Ideal Problem Types** | Monitoring, planning, configuration (XCON) | Medical diagnosis (MYCIN), troubleshooting |"
    },
    {
      id: "aiml-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Explain the distinct responsibilities of each member of the Expert System Triad (Domain Expert, Knowledge Engineer, End User) during system development.",
      ans: "1. **Domain Expert:** Provides deep specialized facts, heuristics, and test-case validation; collaborates in interviews/protocol analysis.\n2. **Knowledge Engineer:** Extracts tacit expertise, selects the KR scheme (`IF-THEN` rules, frames), builds/debugs the Knowledge Base, and configures the Inference Engine.\n3. **End User:** Tests usability, provides feedback on the User Interface and Explanation Facility (`HOW/WHY`), and uses the deployed system in real workflows."
    },
    {
      id: "aiml-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Classify the following four tasks into the 10 classic Expert System Problem Areas: (a) Interpreting mass-spectrometry data in DENDRAL, (b) Alerting ICU nurses when vitals cross safe limits, (c) Adaptive student tutoring in GUIDON, (d) Scheduling factory production steps.",
      ans: "- **(a) Mass-spectrometry analysis (DENDRAL):** **Interpretation** (inferring meaning from raw sensor data).\n- **(b) ICU vital-sign alerts:** **Monitoring** (comparing live signals against safe thresholds).\n- **(c) Adaptive tutoring (GUIDON):** **Instruction** (diagnosing student misconceptions and adapting lessons).\n- **(d) Factory production scheduling:** **Planning** (generating an ordered action sequence to meet objectives)."
    },
    {
      id: "aiml-u3-s2-q8",
      level: "medium",
      marks: "4M",
      q: "List four Critical Success Factors for an Expert System project under Domain Feasibility and Technical Excellence.",
      ans: "**Domain Feasibility:**\n1. *Narrow, Well-Bounded Domain:* Avoids broad common-sense scope.\n2. *Heuristic & Symbolic Nature:* Relies on judgment/rules rather than pure heavy calculus.\n**Technical Excellence:**\n3. *Transparent Explanation Facility:* Provides `HOW/WHY` audit trails for user trust.\n4. *Incremental Prototyping:* Starts with a small $20$–$50$ rule prototype, validates early, and expands iteratively."
    },
    {
      id: "aiml-u3-s2-q9",
      level: "hard",
      marks: "6M",
      q: "Given the rules:\n- $R_1$: `A AND B -> C`\n- $R_2$: `C AND D -> E`\n- $R_3$: `E -> Flu`\nInitial facts: `A, B, D`.\nTrace **both** Forward Chaining (bottom-up) and Backward Chaining (top-down to prove `Flu`), showing the exact Working Memory / sub-goal stack at every step.",
      ans: "**1. Forward Chaining (Data-Driven):**\n- Initial WM: `{A, B, D}`.\n- Cycle 1: `A, B` match $R_1$ $\\rightarrow$ fire $R_1$ $\\rightarrow$ WM: `{A, B, D, C}`.\n- Cycle 2: `C, D` match $R_2$ $\\rightarrow$ fire $R_2$ $\\rightarrow$ WM: `{A, B, D, C, E}`.\n- Cycle 3: `E` matches $R_3$ $\\rightarrow$ fire $R_3$ $\\rightarrow$ **`Flu` concluded!**\n\n**2. Backward Chaining (Goal-Driven):**\n- Goal: `Flu`. Match $R_3$ (`E -> Flu`) $\\rightarrow$ Sub-goal: `E`.\n- Match $R_2$ (`C AND D -> E`) $\\rightarrow$ Sub-goals: `C`, `D` (`D` is true in WM; need `C`).\n- Match $R_1$ (`A AND B -> C`) $\\rightarrow$ Sub-goals: `A`, `B` (both true in WM).\n- All sub-goals verified $\\rightarrow$ `C` true $\\rightarrow$ `E` true $\\rightarrow$ **`Flu` proved!**"
    },
    {
      id: "aiml-u3-s2-q10",
      level: "hard",
      marks: "6M",
      q: "A bank proposes building an Expert System to replace its entire general legal department (covering corporate M&A, criminal law, HR disputes, and tax). Evaluate this proposal using the ES Feasibility Flowchart (Narrow Domain, Heuristic Task, Expert Cooperation, Payoff/Stability) and recommend whether it is a GO or NO-GO.",
      ans: "**Feasibility Audit:**\n1. **Narrow & Well-Bounded Domain? FAIL:** Covering all legal domains (M&A, criminal, HR, tax) is massive and requires broad human common sense and open-ended interpretation.\n2. **Reasonably Stable Knowledge? PARTIAL FAIL:** Tax and corporate regulations change frequently, causing high maintenance cost.\n3. **Expert Cooperation & Verifiable Cases? PARTIAL FAIL:** Multi-area legal disputes often have ambiguous interpretations without single agreed answers.\n\n**Recommendation: NO-GO** as a single broad system. Either defer/use human counsel, or **re-scope** into a narrow, high-payoff sub-domain (e.g., an automated KYC/AML compliance rule checker with $50$–$100$ well-defined rules)."
    }
  ],
  "aiml-u3-s3": [
    {
      id: "aiml-u3-s3-q1",
      level: "easy",
      marks: "1M",
      q: "What is Feigenbaum's \"Knowledge Acquisition Bottleneck\"?",
      ans: "Coined by Edward Feigenbaum, it refers to the fact that **extracting, structuring, and verifying knowledge from human experts** is the slowest, most expensive, and most error-prone stage in building an Expert System."
    },
    {
      id: "aiml-u3-s3-q2",
      level: "easy",
      marks: "2M",
      q: "List the four levels of the DIKW Hierarchy in order from lowest to highest.",
      ans: "1. **Data** (raw unorganized symbols/numbers, e.g., `103.4`)\n2. **Information** (contextualized data, e.g., `Patient temp is 103.4°F`)\n3. **Knowledge** (actionable rules/patterns, e.g., `Temp > 102°F with chills -> acute infection`)\n4. **Wisdom** (ethical judgment & strategic foresight)"
    },
    {
      id: "aiml-u3-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Differentiate between Explicit Knowledge and Tacit Knowledge.",
      ans: "- **Explicit Knowledge:** Formalized knowledge written down in textbooks, manuals, and SOPs (easy to capture).\n- **Tacit Knowledge:** Subconscious, intuitive expertise living in a veteran's mind (*Polanyi's Paradox: \"We know more than we can tell\"*; hardest to extract)."
    },
    {
      id: "aiml-u3-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What is Protocol Analysis (Think-Aloud Method) in Knowledge Acquisition?",
      ans: "Protocol Analysis is a manual KA technique where the domain expert solves a realistic problem while **speaking every thought aloud**; the session is recorded, transcribed, and analyzed by the Knowledge Engineer to uncover hidden tacit heuristics."
    },
    {
      id: "aiml-u3-s3-q5",
      level: "medium",
      marks: "4M",
      q: "List and briefly explain the 5 core stages of the Knowledge Engineering (KE) process.",
      ans: "1. **Knowledge Acquisition:** Eliciting raw expertise from human experts, manuals, and databases.\n2. **Knowledge Validation:** Testing rules against historical cases to ensure consistency, completeness, and zero contradictions.\n3. **Knowledge Representation:** Encoding validated knowledge into `IF-THEN` rules, frames, or logic.\n4. **Inferencing:** Configuring the Inference Engine (Forward/Backward chaining) to derive conclusions.\n5. **Explanation & Justification:** Implementing `HOW/WHY` trace facilities so users trust the output."
    },
    {
      id: "aiml-u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Classify the following four statements by Knowledge Scope Type (`Declarative`, `Procedural`, `Heuristic`, `Meta-Knowledge`, `Structural`):\n1. \"Normal human body temperature is 98.6°F.\"\n2. \"Piston is part-of Engine.\"\n3. \"Check high-probability common faults before rare ones.\"\n4. \"To reset server: stop service -> clear cache -> restart.\"",
      ans: "1. **Declarative Knowledge** (static \"know-what\" fact).\n2. **Structural Knowledge** (relationship linking concepts via `part-of`).\n3. **Meta-Knowledge** (knowledge about how to select/order other knowledge).\n4. **Procedural Knowledge** (step-by-step \"know-how\" action sequence)."
    },
    {
      id: "aiml-u3-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Compare four types of Expert Systems: Rule-Based ES, Fuzzy ES, Case-Based Reasoning (CBR), and Hybrid ES.",
      ans: "| ES Type | Knowledge Representation | Key Advantage | Typical Application |\n| :--- | :--- | :--- | :--- |\n| **Rule-Based** | `IF-THEN` production rules | Clear logic & explanations | Medical diagnosis (MYCIN) |\n| **Fuzzy ES** | Fuzzy sets & membership curves | Handles linguistic vagueness (*warm, fast*) | AC/HVAC & auto-transmission |\n| **Case-Based (CBR)** | Library of past problem cases | No explicit rule writing needed | IT helpdesk, legal advice |\n| **Hybrid ES** | Combined (e.g., Rules + ANN) | Balances data learning + explainability | Financial trading, robotics |"
    },
    {
      id: "aiml-u3-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Compare Unstructured, Structured, and Semi-Structured Interviews as manual Knowledge Acquisition methods.",
      ans: "- **Unstructured Interview:** Open-ended conversation with no rigid script; best in early meetings to map domain boundaries and build rapport.\n- **Structured Interview:** Planned, goal-focused questionnaire targeting specific rules, thresholds, and edge cases; yields systematic, verifiable knowledge.\n- **Semi-Structured Interview:** Hybrid combining a prepared topic checklist with flexible follow-up probing."
    },
    {
      id: "aiml-u3-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Categorize the root causes of the Knowledge Acquisition Bottleneck into Expert-Related, Knowledge Engineer-Related, and Domain-Related difficulties (two each), and prescribe one concrete mitigation strategy for each difficulty.",
      ans: "- **Expert-Related:**\n  1. *Tacit Expertise (Polanyi's Paradox):* Mitigate using **Protocol Analysis (Think-Aloud)** and **Direct Observation**.\n  2. *Fear of Job Replacement:* Mitigate by positioning the ES as an **assistant** handling routine cases.\n- **Knowledge Engineer-Related:**\n  3. *Vocabulary / Jargon Gap:* Mitigate by studying domain manuals beforehand and building a **shared glossary**.\n  4. *Modeling / Interviewing Errors:* Mitigate using **Structured Interviews** and incremental prototyping.\n- **Domain-Related:**\n  5. *Multi-Expert Conflicts:* Mitigate using the **Delphi Method** or designating one **Lead Domain Authority**.\n  6. *Dynamic / Evolving Rules:* Mitigate via **modular KB design** and scheduled periodic audits."
    },
    {
      id: "aiml-u3-s3-q10",
      level: "hard",
      marks: "6M",
      q: "You are tasked with building an **Automated ICU Sepsis Alert Expert System** with 50 initial rules. Outline a complete 5-Stage Knowledge Engineering Plan (Acquisition, Validation, Representation, Inferencing, Explanation & Maintenance).",
      ans: "1. **Stage 1 — Knowledge Acquisition:** Begin with Unstructured Interviews of ICU physicians, then conduct **Protocol Analysis** on real sepsis cases and **Structured Interviews** to lock exact thresholds (e.g., `Lactate > 2.0`, `HR > 90`). Use the **Delphi Method** if clinicians disagree.\n2. **Stage 2 — Knowledge Validation:** Test the $50$ rules on $30$ historical ICU patient records to eliminate contradictions, dead-end rules, and false alarms.\n3. **Stage 3 — Knowledge Representation:** Store patient/organ relationships in **Frames** and clinical triggers as modular **`IF-THEN` rules** with Certainty Factors.\n4. **Stage 4 — Inferencing:** Use **Forward Chaining** (data-driven on live vitals streams) guided by **Meta-Knowledge** to evaluate critical vitals first.\n5. **Stage 5 — Explanation & Maintenance:** Provide `HOW/WHY` traces for every alert so doctors trust the warning, and schedule quarterly KB audits to incorporate updated clinical guidelines."
    }
  ],
  "aiml-u4-s1": [
    {
      id: "aiml-u4-s1-q1",
      level: "easy",
      marks: "1M",
      q: "State Tom Mitchell's (1997) formal definition of Machine Learning.",
      ans: "A computer program is said to learn from **Experience ($E$)** with respect to some class of **Tasks ($T$)** and **Performance Measure ($P$)**, if its performance at tasks in $T$, as measured by $P$, improves with experience $E$."
    },
    {
      id: "aiml-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Contrast Traditional Programming with Machine Learning in terms of Inputs and Outputs.",
      ans: "- **Traditional Programming:** $\\text{Input Data} + \\text{Hand-Crafted Rules} \\Rightarrow \\text{Output Answers}$.\n- **Machine Learning:** $\\text{Input Data} + \\text{Historical Output Answers} \\Rightarrow \\text{Learned Model (Discovered Rules)}$."
    },
    {
      id: "aiml-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "What is the standard Train / Validation / Test split ratio, and why must the Test set remain strictly untouched until final evaluation?",
      ans: "The standard split is **70% Training**, **15% Validation** (for hyperparameter tuning), and **15% Test**. Keeping the Test set strictly untouched prevents **Data Leakage**, ensuring an unbiased measurement of real-world generalization."
    },
    {
      id: "aiml-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "What is Data Drift in deployed ML systems, and what does the GIGO principle mean?",
      ans: "- **Data Drift:** Gradual divergence of live production input data from the historical training distribution, degrading model accuracy over time.\n- **GIGO (Garbage In, Garbage Out):** Model quality can never exceed the quality, cleanliness, and representativeness of its underlying training data."
    },
    {
      id: "aiml-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Formulate Tom Mitchell's $(T, P, E)$ specification for: (a) an Email Spam Filter, and (b) an Autonomous Chess-Playing Agent.",
      ans: "- **(a) Email Spam Filter:**\n  - *Task ($T$):* Classifying incoming emails as Spam or Not Spam (Ham).\n  - *Performance ($P$):* Accuracy / F1-score on newly arrived emails.\n  - *Experience ($E$):* Historical database of emails labeled by users as Spam/Ham.\n- **(b) Autonomous Chess Agent:**\n  - *Task ($T$):* Playing chess games.\n  - *Performance ($P$):* Percentage of games won against opponents.\n  - *Experience ($E$):* Playing practice games against itself or recorded grandmaster games."
    },
    {
      id: "aiml-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Compare Supervised Learning, Unsupervised Learning, and Reinforcement Learning across Training Data Format, Objective, Feedback Mechanism, and Standard Algorithms.",
      ans: "| Attribute | Supervised Learning | Unsupervised Learning | Reinforcement Learning |\n| :--- | :--- | :--- | :--- |\n| **Data Format** | Labeled $\\{X, Y\\}$ | Unlabeled $\\{X\\}$ | Environment States $S$, Actions $A$, Rewards $R$ |\n| **Objective** | Learn mapping $Y = f(X)$ | Discover hidden clusters/patterns | Maximize cumulative reward $\\sum \\gamma^t R_t$ |\n| **Feedback** | Direct error feedback per sample | No teacher/supervisory signal | Delayed reward/penalty |\n| **Algorithms** | Logistic Reg., DT, SVM, k-NN | K-Means, Hierarchical, PCA, Apriori | Q-Learning, DQN, Policy Gradients |"
    },
    {
      id: "aiml-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Compare Content-Based, Collaborative Filtering, and Hybrid Recommendation Systems, highlighting the Cold-Start problem and Filter Bubble limitation.",
      ans: "- **Content-Based:** Matches item attributes to a user's past likes. *Strength:* Needs no other users' data. *Limitation:* Narrow **\"filter bubble\"** suggestions.\n- **Collaborative Filtering:** Finds users with similar rating patterns. *Strength:* Discovers fresh, unexpected items. *Limitation:* **Cold-Start problem** for new users/items with no ratings.\n- **Hybrid:** Combines Content + Collaborative signals for highest accuracy and mitigates cold-start, at higher engineering cost."
    },
    {
      id: "aiml-u4-s1-q8",
      level: "medium",
      marks: "4M",
      q: "Describe four essential tasks performed during Stage 3 (EDA & Data Preprocessing) of the ML lifecycle.",
      ans: "1. **Handling Missing Values:** Imputing gaps with mean, median, or mode, or dropping corrupted rows.\n2. **Removing Duplicates & Outliers:** Preventing extreme noisy values from skewing learned weights.\n3. **Encoding Categorical Features:** Converting text categories into numbers via Label Encoding or One-Hot Encoding.\n4. **Feature Scaling:** Normalizing ($[0,1]$) or Standardizing ($\\mu=0, \\sigma=1$) numeric columns so large-scale features (e.g., Salary) do not dominate small-scale ones (e.g., Age)."
    },
    {
      id: "aiml-u4-s1-q9",
      level: "hard",
      marks: "6M",
      q: "Outline all 8 Stages of the End-to-End Machine Learning Lifecycle for building a **Hospital Readmission Predictor**, specifying key actions at each stage.",
      ans: "1. **Problem Formulation:** Define binary classification (Readmitted within 30 days: Yes/No); select Recall/F1-score as target metric.\n2. **Data Collection:** Gather EHR records, lab results, and discharge summaries.\n3. **EDA & Preprocessing:** Impute missing lab values, remove duplicates, One-Hot encode diagnosis codes, scale vitals.\n4. **Feature Engineering:** Derive clinical features like `BMI` and `length_of_stay`; drop irrelevant IDs.\n5. **Dataset Splitting:** Split $70\\%$ Train / $15\\%$ Val / $15\\%$ Test (stratified by patient to prevent leakage).\n6. **Model Training:** Train baseline Logistic Regression, then Random Forest / Gradient Boosting.\n7. **Evaluation & Tuning:** Tune hyperparameters via Cross-Validation on Validation set; verify final unbiased Recall on Test set.\n8. **Deployment & Monitoring:** Deploy as hospital EHR API; monitor for **Data Drift** and retrain quarterly."
    },
    {
      id: "aiml-u4-s1-q10",
      level: "hard",
      marks: "6M",
      q: "Why does Edge ML (TinyML) embed lightweight ML models directly onto Smart Devices (like smartwatches and voice speakers) instead of sending all raw sensor data to the cloud? Discuss latency, privacy, bandwidth, and give two concrete examples.",
      ans: "- **Ultra-Low Latency:** Life-critical or instant actions (e.g., smartwatch fall-detection SOS, wake-word detection) cannot wait for a cloud round-trip.\n- **Privacy & Security:** Sensitive biometrics (continuous heart rate, always-on microphone audio) stay locally on the device.\n- **Bandwidth & Offline Reliability:** Works even without Wi-Fi/cellular connectivity and saves cloud data-transfer costs.\n- **Examples:** (1) On-device **wake-word detection** (\"Hey Siri\" / \"Alexa\"); (2) **Smartwatch atrial fibrillation / fall detection** running quantized classifiers directly on low-power microcontrollers."
    }
  ],
  "aiml-u4-s2": [
    {
      id: "aiml-u4-s2-q1",
      level: "easy",
      marks: "1M",
      q: "Why is Logistic Regression a Classification algorithm despite having \"Regression\" in its name?",
      ans: "Logistic Regression passes a linear weighted sum $z = w \\cdot x + b$ through the **Sigmoid function** $\\sigma(z) = \\frac{1}{1 + e^{-z}}$ to output a class probability $P(y=1) \\in (0, 1)$, which is thresholded (e.g., $P \\ge 0.5$) to predict a **discrete class label**."
    },
    {
      id: "aiml-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish between High Bias (Underfitting) and High Variance (Overfitting) in terms of Training Error and Test Error.",
      ans: "- **Underfitting (High Bias):** Model is too simple $\\rightarrow$ **High Training Error** AND **High Test Error**.\n- **Overfitting (High Variance):** Model memorizes training noise $\\rightarrow$ **Near-zero Training Error** but **Very High Test Error**."
    },
    {
      id: "aiml-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "What are Support Vectors and the Margin in a Support Vector Machine (SVM)?",
      ans: "- **Support Vectors:** The closest training data points from each class lying right on the edge of the separating boundary.\n- **Margin:** The perpendicular safety gap between the separating hyperplane and the closest Support Vectors; SVM maximizes this margin for optimal generalization."
    },
    {
      id: "aiml-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Why is an odd value of $k$ (e.g., $k=3, 5$) preferred in binary k-Nearest Neighbors (k-NN) classification, and why does k-NN require feature scaling?",
      ans: "- **Odd $k$:** Prevents tie votes when taking a majority vote between two classes.\n- **Feature Scaling:** k-NN relies on Euclidean distance; without scaling, large-magnitude features (e.g., Salary in lakhs) completely overwhelm small-magnitude features (e.g., Age)."
    },
    {
      id: "aiml-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Given `Age` values $[20, 30, 40]$ with mean $\\mu = 30$ and std $\\sigma = 8.165$, compute both the **Min-Max normalized** value in $[0, 1]$ and the **Z-score standardized** value for `Age = 35`.",
      ans: "- **Min-Max Normalization** ($\\min = 20, \\max = 40$):\n  $$x_{\\text{norm}} = \\frac{35 - 20}{40 - 20} = \\frac{15}{20} = 0.75$$\n- **Z-Score Standardization** ($\\mu = 30, \\sigma = 8.165$):\n  $$z = \\frac{35 - 30}{8.165} = \\frac{5}{8.165} \\approx 0.612$$"
    },
    {
      id: "aiml-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "A medical classifier evaluated on $200$ patients yields $TP = 50, TN = 130, FP = 10, FN = 10$. Compute Accuracy, Precision, Recall, and F1-Score.",
      ans: "- **Accuracy:** $\\frac{TP + TN}{TP + TN + FP + FN} = \\frac{50 + 130}{200} = \\frac{180}{200} = 90.0\\%$\n- **Precision:** $\\frac{TP}{TP + FP} = \\frac{50}{50 + 10} = \\frac{50}{60} \\approx 83.33\\%$\n- **Recall:** $\\frac{TP}{TP + FN} = \\frac{50}{50 + 10} = \\frac{50}{60} \\approx 83.33\\%$\n- **F1-Score:** $\\frac{2 \\times 0.8333 \\times 0.8333}{0.8333 + 0.8333} = 83.33\\%$"
    },
    {
      id: "aiml-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "A Simple Linear Regression model $\\hat{y} = 2x + 1$ is tested on $(1, 4), (2, 5), (3, 6)$. Compute MAE, MSE, RMSE, and $R^2$ Score.",
      ans: "1. **Predictions & Residuals ($e_i = y_i - \\hat{y}_i$):**\n   - $x=1$: $\\hat{y}_1 = 3$, $e_1 = 4 - 3 = 1$\n   - $x=2$: $\\hat{y}_2 = 5$, $e_2 = 5 - 5 = 0$\n   - $x=3$: $\\hat{y}_3 = 7$, $e_3 = 6 - 7 = -1$\n2. **Error Metrics:**\n   - $\\text{MAE} = \\frac{|1| + |0| + |-1|}{3} = \\frac{2}{3} \\approx 0.667$\n   - $\\text{MSE} = \\frac{1^2 + 0^2 + (-1)^2}{3} = \\frac{2}{3} \\approx 0.667$\n   - $\\text{RMSE} = \\sqrt{\\frac{2}{3}} \\approx 0.816$\n3. **$R^2$ Score:** $\\bar{y} = 5$, $TSS = (4-5)^2+(5-5)^2+(6-5)^2 = 2$, $RSS = 2 \\Rightarrow R^2 = 1 - \\frac{2}{2} = 0.0$."
    },
    {
      id: "aiml-u4-s2-q8",
      level: "medium",
      marks: "4M",
      q: "Explain how a Random Forest reduces overfitting compared to a single deep Decision Tree, and state the difference between $L_1$ (Lasso) and $L_2$ (Ridge) regularization in regression.",
      ans: "- **Random Forest vs. Single Decision Tree:** A single deep Decision Tree has High Variance (memorizes noise). Random Forest trains many independent trees on random bootstrap samples of rows and random feature subsets (**Bagging**) and aggregates them via majority vote (or averaging), cancelling out individual tree variance.\n- **Ridge ($L_2$) vs. Lasso ($L_1$):** Both add a weight penalty to prevent overfitting; **Ridge ($L_2$)** shrinks weights smoothly toward zero, while **Lasso ($L_1$)** can shrink useless feature weights all the way to **exact zero** (performing automatic feature selection)."
    },
    {
      id: "aiml-u4-s2-q9",
      level: "hard",
      marks: "6M",
      q: "A 2D dataset has 4 points: $P_1(1,1)\\text{: Red}$, $P_2(2,2)\\text{: Red}$, $P_3(4,4)\\text{: Blue}$, $P_4(5,3)\\text{: Blue}$. (a) Classify $Q(2,3)$ using $k = 3$ Nearest Neighbors (Euclidean distance). (b) For a Decision Tree node with $10$ samples ($6$ Pass, $4$ Fail), compute Entropy $H(S)$ using $\\log_2(0.6) \\approx -0.737$ and $\\log_2(0.4) \\approx -1.322$.",
      ans: "**Part (a) — k-NN ($k=3$) for $Q(2,3)$:**\n- $d(Q, P_1) = \\sqrt{(2-1)^2 + (3-1)^2} = \\sqrt{5} \\approx 2.24$ (Red)\n- $d(Q, P_2) = \\sqrt{(2-2)^2 + (3-2)^2} = 1.00$ (Red)\n- $d(Q, P_3) = \\sqrt{(2-4)^2 + (3-4)^2} = \\sqrt{5} \\approx 2.24$ (Blue)\n- $d(Q, P_4) = \\sqrt{(2-5)^2 + (3-3)^2} = 3.00$ (Blue)\n- Top $3$ nearest neighbors: $P_2$ (Red), $P_1$ (Red), $P_3$ (Blue) $\\Rightarrow$ $2$ Red vs. $1$ Blue $\\Rightarrow$ **$Q(2,3)$ is classified as Red**.\n\n**Part (b) — Decision Tree Entropy:**\n- $p_+ = 0.6, p_- = 0.4$.\n- $H(S) = -(0.6 \\times (-0.737) + 0.4 \\times (-1.322)) = -(-0.4422 - 0.5288) = 0.971\\text{ bits}$."
    },
    {
      id: "aiml-u4-s2-q10",
      level: "hard",
      marks: "6M",
      q: "A Naive Bayes spam filter is trained on $100$ emails ($40$ Spam, $60$ Ham). The word `\"free\"` appears in $32$ Spam and $6$ Ham emails; `\"meeting\"` appears in $4$ Spam and $30$ Ham emails. Compute the unnormalized posterior scores for `Spam` and `Ham` on a new email containing both `\"free\"` and `\"meeting\"`, and determine the predicted class.",
      ans: "**Step 1 — Priors:**\n- $P(\\text{Spam}) = \\frac{40}{100} = 0.40$, $\\quad P(\\text{Ham}) = \\frac{60}{100} = 0.60$.\n\n**Step 2 — Conditional Likelihoods:**\n- $P(\\text{\"free\"} \\mid \\text{Spam}) = \\frac{32}{40} = 0.80$, $\\quad P(\\text{\"meeting\"} \\mid \\text{Spam}) = \\frac{4}{40} = 0.10$.\n- $P(\\text{\"free\"} \\mid \\text{Ham}) = \\frac{6}{60} = 0.10$, $\\quad P(\\text{\"meeting\"} \\mid \\text{Ham}) = \\frac{30}{60} = 0.50$.\n\n**Step 3 — Unnormalized Posterior Scores:**\n- $\\text{Score}(\\text{Spam}) = 0.40 \\times 0.80 \\times 0.10 = 0.032$\n- $\\text{Score}(\\text{Ham}) = 0.60 \\times 0.10 \\times 0.50 = 0.030$\n\n**Verified Result:** Since $0.032 > 0.030$, the email is classified as **Spam**."
    }
  ],
  "aiml-u4-s3": [
    {
      id: "aiml-u4-s3-q1",
      level: "easy",
      marks: "1M",
      q: "State the two golden properties of good clusters in Unsupervised Clustering.",
      ans: "1. **High Intra-Cluster Similarity:** Points within the same cluster are very close/similar to each other.\n2. **Low Inter-Cluster Similarity:** Points in different clusters are well-separated and distinct."
    },
    {
      id: "aiml-u4-s3-q2",
      level: "easy",
      marks: "2M",
      q: "What is the Elbow Method used for in K-Means Clustering, and what quantity is plotted on the y-axis?",
      ans: "The **Elbow Method** is used to select the optimal number of clusters **$K$**. It plots **WCSS (Within-Cluster Sum of Squares)** on the y-axis against $K$ on the x-axis, and chooses the $K$ at the sharp \"elbow\" bend where adding more clusters yields diminishing returns."
    },
    {
      id: "aiml-u4-s3-q3",
      level: "easy",
      marks: "2M",
      q: "Distinguish between Agglomerative and Divisive Hierarchical Clustering.",
      ans: "- **Agglomerative (Bottom-Up):** Starts with each point as its own singleton cluster and repeatedly merges the two closest clusters until one root cluster remains.\n- **Divisive (Top-Down):** Starts with all points in one cluster and recursively splits them apart down to individual points."
    },
    {
      id: "aiml-u4-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What are the two hyperparameters of DBSCAN, and how does DBSCAN treat isolated sparse points?",
      ans: "DBSCAN uses **$\\varepsilon$ (epsilon radius)** and **$\\text{MinPts}$ (minimum neighbors)**. Isolated sparse points that do not belong to any dense neighborhood are automatically labeled as **Noise / Outliers**."
    },
    {
      id: "aiml-u4-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Write the 5-step K-Means Clustering algorithm clearly.",
      ans: "1. **Choose $K$:** Select the number of clusters $K$ (e.g., via Elbow Method).\n2. **Initialize Centroids:** Randomly select $K$ starting points as initial centroids $\\mu_1, \\dots, \\mu_K$.\n3. **Assignment Step:** Compute Euclidean distance from every point to all $K$ centroids and assign each point to its nearest centroid.\n4. **Update Step:** Recompute each centroid $\\mu_k$ as the mean of all points assigned to cluster $k$.\n5. **Convergence Check:** Repeat Steps 3 and 4 until centroids stop moving (or cluster assignments no longer change)."
    },
    {
      id: "aiml-u4-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Compare K-Means, Hierarchical Clustering, and DBSCAN across four criteria: Needs $K$ Upfront, Cluster Shape, Outlier Handling, and Best Use Case.",
      ans: "| Algorithm | Needs $K$ Upfront? | Cluster Shape | Outlier Handling | Best Use Case |\n| :--- | :--- | :--- | :--- | :--- |\n| **K-Means** | Yes | Spherical / convex | Sensitive to outliers | Large numeric datasets, customer tiers |\n| **Hierarchical** | No (cut dendrogram) | Nested tree groups | Moderate sensitivity | Small/medium taxonomies & biology |\n| **DBSCAN** | No (uses $\\varepsilon, \\text{MinPts}$) | Any arbitrary shape | Excellent (flags Noise) | Spatial maps, GPS hotspots, anomalies |"
    },
    {
      id: "aiml-u4-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Given 1D points $X = \\{2, 4, 10, 12, 20, 30\\}$ and $K = 2$ with initial centroids $\\mu_1 = 3, \\mu_2 = 15$, perform one Assignment Step and one Update Step.",
      ans: "- **Assignment Step:**\n  - $2$: $|2-3|=1 < |2-15|=13 \\Rightarrow C_1$\n  - $4$: $|4-3|=1 < |4-15|=11 \\Rightarrow C_1$\n  - $10$: $|10-3|=7 > |10-15|=5 \\Rightarrow C_2$\n  - $12$: $|12-3|=9 > |12-15|=3 \\Rightarrow C_2$\n  - $20$: $|20-3|=17 > |20-15|=5 \\Rightarrow C_2$\n  - $30$: $|30-3|=27 > |30-15|=15 \\Rightarrow C_2$\n  - Clusters: $C_1 = \\{2, 4\\}$, $C_2 = \\{10, 12, 20, 30\\}$.\n- **Update Step:**\n  - $\\mu_1' = \\frac{2+4}{2} = 3.0$\n  - $\\mu_2' = \\frac{10+12+20+30}{4} = \\frac{72}{4} = 18.0$."
    },
    {
      id: "aiml-u4-s3-q8",
      level: "medium",
      marks: "4M",
      q: "Recommend the best clustering algorithm (K-Means, Hierarchical, or DBSCAN) for: (a) clustering GPS pothole locations along curved roads with noisy outliers, and (b) building an evolutionary taxonomy of 60 plant species without knowing $K$. Justify both.",
      ans: "- **(a) GPS Potholes along curved roads + noise $\\rightarrow$ DBSCAN:** Discovers arbitrarily curved/non-spherical clusters using $(\\varepsilon, \\text{MinPts})$ and naturally filters isolated GPS errors as Noise.\n- **(b) Plant species taxonomy without $K$ $\\rightarrow$ Hierarchical Clustering (Agglomerative):** Builds a visual Dendrogram showing nested similarity levels without requiring $K$ upfront; $K$ can be chosen afterward by cutting the tallest vertical gap."
    },
    {
      id: "aiml-u4-s3-q9",
      level: "hard",
      marks: "6M",
      q: "Cluster the 2D points $A(1,1), B(2,1), C(4,3), D(5,4)$ using K-Means ($K=2$) starting with centroids $\\mu_1 = A(1,1)$ and $\\mu_2 = C(4,3)$. Perform two complete iterations (Assignment + Update) and check for convergence.",
      ans: "**Iteration 1 (Assignment with $\\mu_1=(1,1), \\mu_2=(4,3)$):**\n- $A(1,1)$: $d(\\mu_1)=0, d(\\mu_2)=\\sqrt{13}\\approx 3.61 \\Rightarrow C_1$\n- $B(2,1)$: $d(\\mu_1)=1, d(\\mu_2)=\\sqrt{8}\\approx 2.83 \\Rightarrow C_1$\n- $C(4,3)$: $d(\\mu_1)=3.61, d(\\mu_2)=0 \\Rightarrow C_2$\n- $D(5,4)$: $d(\\mu_1)=5, d(\\mu_2)=\\sqrt{2}\\approx 1.41 \\Rightarrow C_2$\n- Clusters: $C_1 = \\{A, B\\}$, $C_2 = \\{C, D\\}$.\n\n**Iteration 1 (Update):**\n- $\\mu_1' = (\\frac{1+2}{2}, \\frac{1+1}{2}) = (1.5, 1.0)$\n- $\\mu_2' = (\\frac{4+5}{2}, \\frac{3+4}{2}) = (4.5, 3.5)$\n\n**Iteration 2 (Assignment with $\\mu_1'=(1.5,1.0), \\mu_2'=(4.5,3.5)$):**\n- $A(1,1)$: closer to $\\mu_1'$ ($0.5$ vs $4.30$) $\\Rightarrow C_1$\n- $B(2,1)$: closer to $\\mu_1'$ ($0.5$ vs $3.54$) $\\Rightarrow C_1$\n- $C(4,3)$: closer to $\\mu_2'$ ($0.71$ vs $3.20$) $\\Rightarrow C_2$\n- $D(5,4)$: closer to $\\mu_2'$ ($0.71$ vs $4.61$) $\\Rightarrow C_2$\n- Assignments did not change $\\Rightarrow$ **Converged!** Final clusters: $C_1=\\{A,B\\}, C_2=\\{C,D\\}$."
    },
    {
      id: "aiml-u4-s3-q10",
      level: "hard",
      marks: "6M",
      q: "Compute the Within-Cluster Sum of Squares (WCSS) for the final converged 1D clusters $C_1 = \\{2, 4, 10\\}$ ($\\mu_1 = 5.33$) and $C_2 = \\{12, 20, 30\\}$ ($\\mu_2 = 20.67$), and explain two structural limitations of K-Means that make it unsuitable for ring-shaped or outlier-heavy datasets.",
      ans: "**Step 1 — WCSS Calculation:**\n- For $C_1 = \\{2, 4, 10\\}, \\mu_1 = \\frac{16}{3} \\approx 5.33$:\n  $\\text{WCSS}_1 = (2 - 5.33)^2 + (4 - 5.33)^2 + (10 - 5.33)^2 = 11.09 + 1.77 + 21.81 = 34.67$.\n- For $C_2 = \\{12, 20, 30\\}, \\mu_2 = \\frac{62}{3} \\approx 20.67$:\n  $\\text{WCSS}_2 = (12 - 20.67)^2 + (20 - 20.67)^2 + (30 - 20.67)^2 = 75.17 + 0.45 + 87.05 = 162.67$.\n- **Total WCSS** $= 34.67 + 162.67 = 197.34$.\n\n**Step 2 — Two Structural Limitations:**\n1. **Spherical Bias:** K-Means assigns points by straight-line Euclidean distance to centroids, splitting concentric rings or crescent shapes incorrectly.\n2. **Outlier Sensitivity:** Because centroids are arithmetic *means*, a single extreme outlier pulls the centroid heavily away from the true cluster core."
    }
  ],
  "aiml-u4-s4": [
    {
      id: "aiml-u4-s4-q1",
      level: "easy",
      marks: "1M",
      q: "Write the standard format of an Association Rule and state the disjointness condition between $X$ and $Y$.",
      ans: "An Association Rule is written as **$X \\rightarrow Y$** (where $X$ is the Antecedent [IF] and $Y$ is the Consequent [THEN]), subject to **$X \\cap Y = \\emptyset$** (the itemsets must be disjoint)."
    },
    {
      id: "aiml-u4-s4-q2",
      level: "easy",
      marks: "2M",
      q: "Write the mathematical formulas for Support, Confidence, and Lift of an association rule $X \\rightarrow Y$.",
      ans: "- $\\text{Support}(X \\rightarrow Y) = \\frac{\\text{Count}(X \\cup Y)}{N}$\n- $\\text{Confidence}(X \\rightarrow Y) = \\frac{\\text{Support}(X \\cup Y)}{\\text{Support}(X)}$\n- $\\text{Lift}(X \\rightarrow Y) = \\frac{\\text{Confidence}(X \\rightarrow Y)}{\\text{Support}(Y)} = \\frac{\\text{Support}(X \\cup Y)}{\\text{Support}(X) \\times \\text{Support}(Y)}$"
    },
    {
      id: "aiml-u4-s4-q3",
      level: "easy",
      marks: "2M",
      q: "Interpret what $\\text{Lift} > 1$, $\\text{Lift} = 1$, and $\\text{Lift} < 1$ indicate for an association rule $X \\rightarrow Y$.",
      ans: "- **$\\text{Lift} > 1$:** Positive association (buying $X$ genuinely increases the probability of buying $Y$).\n- **$\\text{Lift} = 1$:** Independent (pure coincidence; no real link).\n- **$\\text{Lift} < 1$:** Negative association (substitute goods; buying $X$ makes $Y$ less likely)."
    },
    {
      id: "aiml-u4-s4-q4",
      level: "easy",
      marks: "2M",
      q: "State the Apriori Principle (Anti-Monotonicity Property) used in the Apriori Algorithm.",
      ans: "The **Apriori Principle** states that **all non-empty subsets of a frequent itemset must also be frequent** (equivalently, if an itemset is infrequent, all of its supersets are guaranteed to be infrequent and can be pruned immediately)."
    },
    {
      id: "aiml-u4-s4-q5",
      level: "medium",
      marks: "4M",
      q: "Given $N = 5$ transactions: `T1:{Milk, Bread, Butter}`, `T2:{Milk, Bread}`, `T3:{Milk, Eggs}`, `T4:{Bread, Butter}`, `T5:{Milk, Bread, Butter, Eggs}`. Evaluate the rule `{Bread} -> {Butter}` by computing Support, Confidence, and Lift.",
      ans: "1. **Counts ($N = 5$):**\n   - `Count(Bread)` $= 4 \\Rightarrow \\text{Support}(\\text{Bread}) = \\frac{4}{5} = 0.80$\n   - `Count(Butter)` $= 3 \\Rightarrow \\text{Support}(\\text{Butter}) = \\frac{3}{5} = 0.60$\n   - `Count(Bread, Butter)` $= 3$ (T1, T4, T5)\n2. **Metrics:**\n   - $\\text{Support} = \\frac{3}{5} = 0.60$ ($60\\%$)\n   - $\\text{Confidence} = \\frac{0.60}{0.80} = 0.75$ ($75\\%$)\n   - $\\text{Lift} = \\frac{0.75}{0.60} = 1.25 > 1$ (positive association!)."
    },
    {
      id: "aiml-u4-s4-q6",
      level: "medium",
      marks: "4M",
      q: "Using the same $5$ transactions (`T1:{Milk, Bread, Butter}`, `T2:{Milk, Bread}`, `T3:{Milk, Eggs}`, `T4:{Bread, Butter}`, `T5:{Milk, Bread, Butter, Eggs}`), evaluate `{Milk} -> {Eggs}` for Support, Confidence, and Lift, and interpret the Lift value.",
      ans: "1. **Counts ($N = 5$):**\n   - `Count(Milk)` $= 4 \\Rightarrow \\text{Support}(\\text{Milk}) = 0.80$\n   - `Count(Eggs)` $= 2$ (T3, T5) $\\Rightarrow \\text{Support}(\\text{Eggs}) = \\frac{2}{5} = 0.40$\n   - `Count(Milk, Eggs)` $= 2$ (T3, T5)\n2. **Metrics:**\n   - $\\text{Support} = \\frac{2}{5} = 0.40$ ($40\\%$)\n   - $\\text{Confidence} = \\frac{0.40}{0.80} = 0.50$ ($50\\%$)\n   - $\\text{Lift} = \\frac{0.50}{0.40} = 1.25 > 1$ (buying Milk increases the chance of buying Eggs by $25\\%$, even though Confidence is only $50\\%$)."
    },
    {
      id: "aiml-u4-s4-q7",
      level: "medium",
      marks: "4M",
      q: "Why can high Confidence alone be misleading in Market Basket Analysis, and how does Lift solve this problem? Illustrate with a brief numerical example.",
      ans: "If consequent $Y$ is already bought in $90\\%$ of all baskets ($\\text{Support}(Y) = 0.90$), a rule $X \\rightarrow Y$ can have $85\\%$ Confidence purely by chance—even though buying $X$ actually *reduces* the likelihood of buying $Y$! **Lift** divides Confidence by $\\text{Support}(Y)$: $\\text{Lift} = \\frac{0.85}{0.90} = 0.944 < 1$, immediately revealing that $X$ and $Y$ are negatively associated."
    },
    {
      id: "aiml-u4-s4-q8",
      level: "medium",
      marks: "4M",
      q: "Explain the two-step process of the Apriori Algorithm (Frequent Itemset Generation and Association Rule Generation) and how Candidate Pruning works.",
      ans: "1. **Step 1 — Frequent Itemset Generation:** Iteratively find all itemsets whose Support $\\ge \\text{min\\_support}$ ($L_1 \\rightarrow C_2 \\rightarrow L_2 \\rightarrow C_3 \\dots$). Before counting $C_k$ in the database, **Candidate Pruning** uses the Apriori Principle to discard any $k$-itemset that has an infrequent $(k-1)$-subset.\n2. **Step 2 — Rule Generation:** For each frequent itemset $F$, generate all non-empty rules $X \\rightarrow (F - X)$ and retain those with $\\text{Confidence} \\ge \\text{min\\_confidence}$."
    },
    {
      id: "aiml-u4-s4-q9",
      level: "hard",
      marks: "6M",
      q: "Run the **Apriori Algorithm** on the $4$ transactions below with $\\text{min\\_support} = 50\\%$ ($\\text{count} \\ge 2$) and $\\text{min\\_confidence} = 70\\%$:\n- `T1`: `{A, B, C}`\n- `T2`: `{A, C}`\n- `T3`: `{A, D}`\n- `T4`: `{B, E, F}`\nFind all frequent itemsets ($L_1, L_2$) and list all strong association rules.",
      ans: "**Step 1 — $C_1$ and $L_1$ ($\\text{min\\_count} = 2$):**\n- Counts: `A: 3, B: 2, C: 2, D: 1, E: 1, F: 1`.\n- Prune `D, E, F` ($<2$). Frequent 1-itemsets **$L_1 = \\{\\{A\\}, \\{B\\}, \\{C\\}\\}$**.\n\n**Step 2 — $C_2$ and $L_2$:**\n- Candidate pairs from $L_1$: `{A, B}` (count 1), `{A, C}` (count 2), `{B, C}` (count 1).\n- Frequent 2-itemsets **$L_2 = \\{\\{A, C\\}\\}$** (support $= \\frac{2}{4} = 50\\%$). No $C_3$ possible.\n\n**Step 3 — Strong Rules from `{A, C}` ($\\text{min\\_conf} = 70\\%$):**\n- `A -> C`: $\\text{Conf} = \\frac{2}{3} = 66.7\\% < 70\\%$ (Rejected).\n- `C -> A`: $\\text{Conf} = \\frac{2}{2} = 100\\% \\ge 70\\%$ (**Strong Rule!**)."
    },
    {
      id: "aiml-u4-s4-q10",
      level: "hard",
      marks: "6M",
      q: "Using the $5$ Market Basket transactions (`T1:{Milk, Bread, Butter}`, `T2:{Milk, Bread}`, `T3:{Milk, Eggs}`, `T4:{Bread, Butter}`, `T5:{Milk, Bread, Butter, Eggs}`), test the candidate 3-itemset rule `{Milk, Bread} -> {Butter}` by computing Support, Confidence, and Lift, and state whether it passes $\\text{min\\_support} = 40\\%$ and $\\text{min\\_confidence} = 70\\%$.",
      ans: "1. **Counts ($N = 5$):**\n   - `Count(Milk, Bread)` $= 3$ (T1, T2, T5) $\\Rightarrow \\text{Support}(\\{\\text{Milk, Bread}\\}) = \\frac{3}{5} = 0.60$.\n   - `Count(Butter)` $= 3$ (T1, T4, T5) $\\Rightarrow \\text{Support}(\\{\\text{Butter}\\}) = \\frac{3}{5} = 0.60$.\n   - `Count(Milk, Bread, Butter)` $= 2$ (T1, T5).\n2. **Metrics:**\n   - $\\text{Support} = \\frac{2}{5} = 0.40$ ($40\\% \\ge 40\\%$, passes).\n   - $\\text{Confidence} = \\frac{2}{3} \\approx 66.67\\% < 70\\%$ (fails $\\text{min\\_confidence}$!).\n   - $\\text{Lift} = \\frac{0.6667}{0.60} \\approx 1.11 > 1$.\n\n**Verified Result:** Support $= 40\\%$, Confidence $= 66.67\\%$, Lift $= 1.11$; the rule **fails** the $70\\%$ confidence threshold."
    }
  ]
};
