> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

# Unit-I: Foundations of Artificial Intelligence

```mermaid
flowchart TD
    ROOT["Unit-1: Foundations of AI"] --> T1["1. Core Theory & Types"]
    ROOT --> T2["2. Key Domains & Agents"]
    ROOT --> T3["3. Applications & Use Cases"]

    T1 --> T1A["Definition & Turing Test (1950)"]
    T1 --> T1B["Evolution (1950 to Present)"]
    T1 --> T1C["Capability: ANI, AGI, ASI"]
    T1 --> T1D["4 Functional Types & AI/ML/DL"]

    T2 --> T2A["NLP & Computer Vision (CV)"]
    T2 --> T2B["Expert Systems (KB + IE)"]
    T2 --> T2C["Intelligent System Characteristics"]
    T2 --> T2D["Agent Model & PEAS Criteria"]

    T3 --> T3A["Healthcare & Agriculture"]
    T3 --> T3B["Finance & Smart Cities"]
    T3 --> T3C["Virtual Assistants & Chatbots"]
    T3 --> T3D["Autonomous Systems"]

    style ROOT fill:#1e3a8a,stroke:#60a5fa,color:#ffffff
    style T1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style T2 fill:#faf5ff,stroke:#9333ea,color:#581c87
    style T3 fill:#ecfdf5,stroke:#16a34a,color:#14532d
    style T1A fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style T1B fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style T1C fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style T1D fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style T2A fill:#f3e8ff,stroke:#a855f7,color:#581c87
    style T2B fill:#f3e8ff,stroke:#a855f7,color:#581c87
    style T2C fill:#f3e8ff,stroke:#a855f7,color:#581c87
    style T2D fill:#f3e8ff,stroke:#a855f7,color:#581c87
    style T3A fill:#dcfce7,stroke:#22c55e,color:#14532d
    style T3B fill:#dcfce7,stroke:#22c55e,color:#14532d
    style T3C fill:#dcfce7,stroke:#22c55e,color:#14532d
    style T3D fill:#dcfce7,stroke:#22c55e,color:#14532d
```

### 1. Evolution and Definition of Artificial Intelligence (AI)

#### 1.1 Definition of Artificial Intelligence

- **Core Definition (John McCarthy, 1956):** Artificial Intelligence (AI) is the science and engineering of making intelligent machines—especially computer programs—capable of tasks that normally require human intelligence, such as perception, learning, reasoning, decision-making, and language understanding.
- **Human vs. Artificial Intelligence:** Natural intelligence evolves biologically in living brains through experience, whereas AI replicates cognitive skills artificially using mathematical models, algorithms, data, and silicon hardware.
- **Russell & Norvig's Four Perspectives:** Textbook definitions of AI fall along two axes: **Thought vs. Behavior** (internal reasoning vs. external action) and **Human Performance vs. Rationality** (imitating humans vs. making mathematically optimal decisions).

| Comparison Parameter | Human Intelligence | Artificial Intelligence |
| :--- | :--- | :--- |
| **Processing Substrate** | Biological neurons ($10^{11}$ neurons, $10^{14}$ synapses) | Digital silicon chips (CPUs, GPUs — Graphics Processing Units, TPUs — Tensor Processing Units) |
| **Processing Speed** | Slow electrochemical nerve signals ($\approx 100\text{ m/s}$, where $\approx$ means approximately) | High-frequency electronic/optical speed ($3 \times 10^8\text{ m/s}$, GHz — gigahertz — clocks) |
| **Generalization** | Strong commonsense, intuition, and emotional awareness | Narrow and brittle; struggles outside its trained domain |
| **Fatigue & Repeatability** | Suffers from tiredness, stress, bias, and forgetfulness | Operates 24/7 with zero fatigue and exact repeatability |
| **Scalability** | Cannot clone biological brains across machines | Instant copying of model weights across distributed servers |

**Table 1: The Four Foundational Perspectives of Artificial Intelligence (Russell & Norvig)**

| Dimension | Human-Centered Approach (Empirical) | Rational-Centered Approach (Mathematical) |
| :--- | :--- | :--- |
| **Thought Processes & Reasoning** | **1. Thinking Humanly (Cognitive Modeling):** Replicating how the human mind thinks using cognitive science and neuroscience. | **2. Thinking Rationally (Laws of Thought):** Using formal logic (syllogisms, predicate logic) to derive guaranteed valid conclusions. |
| **External Behavior & Actions** | **3. Acting Humanly (Turing Test Approach):** Building machines whose observable behavior cannot be distinguished from a human's. | **4. Acting Rationally (Rational Agent Approach):** Designing agents that pick actions maximizing expected goal performance (dominant modern paradigm). |

- **The Turing Test (Alan Turing, 1950 — "Imitation Game"):** A practical behavioral test proposed to evaluate whether a machine can exhibit human-level intelligence.
  1. **Setup:** A human judge (interrogator) sits in one room and chats over a text terminal with two hidden respondents—one real human and one machine.
  2. **Pass Criterion:** If the judge cannot reliably tell which respondent is the machine after sustained questioning, the machine passes the test.
  3. **Required Capabilities:** Passing requires Natural Language Processing (NLP — communication), Knowledge Representation (storing facts), Automated Reasoning (answering queries), and Machine Learning (ML — adapting to new patterns).

```mermaid
flowchart LR
    J["Human Judge (Room C)"] ---|Text Questions and Answers| W["Opaque Separator Wall"]
    W ---|Truthful Human Replies| A["Room A: Real Human"]
    W ---|Machine Tries to Imitate| B["Room B: AI System"]

    style J fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style W fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style A fill:#fef3c7,stroke:#d97706,color:#92400e
    style B fill:#dcfce7,stroke:#16a34a,color:#14532d
```

#### 1.2 Evolution and Historical Milestones of AI

- **1943 — First Artificial Neuron Model:** Warren McCulloch and Walter Pitts created the first mathematical model of a biological neuron, planting the seed for neural networks.
- **1950 — Alan Turing's Landmark Paper:** Published *"Computing Machinery and Intelligence,"* asking *"Can machines think?"* and introducing the Turing Test.
- **1956 — Birth of AI (Dartmouth Conference):** John McCarthy (Father of AI), Marvin Minsky, Nathaniel Rochester, and Claude Shannon organized the Dartmouth Summer Workshop and coined the term **"Artificial Intelligence."**
- **1956–1973 — Early Enthusiasm & Symbolic AI:** Produced the Logic Theorist (first theorem-proving program), Arthur Samuel's self-learning Checkers player (coining **"Machine Learning"** in 1959), and Joseph Weizenbaum's **ELIZA** (1966, first chatbot).
- **1974–1980 — First AI Winter:** Funding dried up when slow hardware and rigid rule-based programs failed on real-world combinatorial explosion.
- **1980–1987 — Boom of Expert Systems:** Rule-based Expert Systems like **MYCIN** (blood infection diagnosis) and **XCON** (built for DEC — Digital Equipment Corporation — to configure hardware) succeeded commercially, before high maintenance costs triggered the **Second AI Winter (1987–1993)**.
- **1997–2011 — Statistical ML & Landmark Victories:** AI shifted from hand-coded rules to data-driven ML; **IBM Deep Blue (1997)** beat chess champion Garry Kasparov, and **IBM Watson (2011)** won *Jeopardy!* using NLP.
- **2012–Present — Deep Learning & Generative AI Era:** Powered by GPUs and Big Data, **AlexNet (2012)** sparked Deep Learning (DL) in Computer Vision, **AlphaGo (2016)** mastered Go, and the **Transformer (2017)** enabled modern Large Language Models (LLMs) and Generative AI (GenAI).

```mermaid
flowchart LR
    E1["1950: Turing Test"] --> E2["1956: Dartmouth Conf (AI Coined)"]
    E2 --> E3["1974-1987: Expert Systems & AI Winters"]
    E3 --> E4["1997-2011: Deep Blue & Watson (ML)"]
    E4 --> E5["2012-2017: AlexNet & Transformers (DL)"]
    E5 --> E6["2020-Present: LLMs & GenAI"]

    style E1 fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style E2 fill:#dbeafe,stroke:#2563eb,color:#1e3a8a
    style E3 fill:#fef3c7,stroke:#d97706,color:#92400e
    style E4 fill:#f3e8ff,stroke:#9333ea,color:#581c87
    style E5 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style E6 fill:#ffedd5,stroke:#ea580c,color:#7c2d12
```

### 2. Types of Artificial Intelligence

- **Dual Classification Standard:** AI systems are classified along two independent axes: **(1) Capabilities** (how broadly intelligent the system is compared to humans) and **(2) Functionality** (how the system handles memory, awareness, and interaction).

```mermaid
flowchart TD
    AI["Types of AI"] --> CAP["Type-I: By Capability"]
    AI --> FUN["Type-II: By Functionality"]

    CAP --> C1["ANI: Narrow / Weak AI (Exists Today)"]
    CAP --> C2["AGI: General / Strong AI (Theoretical)"]
    CAP --> C3["ASI: Super AI (Hypothetical)"]

    FUN --> F1["1. Reactive Machines (Stateless)"]
    FUN --> F2["2. Limited Memory (Most Modern AI)"]
    FUN --> F3["3. Theory of Mind (Research)"]
    FUN --> F4["4. Self-Aware AI (Hypothetical)"]

    style AI fill:#1e3a8a,stroke:#60a5fa,color:#ffffff
    style CAP fill:#eff6ff,stroke:#2563eb,color:#1e3a8a
    style FUN fill:#faf5ff,stroke:#9333ea,color:#581c87
    style C1 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style C2 fill:#fef3c7,stroke:#d97706,color:#92400e
    style C3 fill:#fee2e2,stroke:#dc2626,color:#991b1b
    style F1 fill:#dbeafe,stroke:#3b82f6,color:#1e3a8a
    style F2 fill:#dcfce7,stroke:#16a34a,color:#14532d
    style F3 fill:#fef3c7,stroke:#d97706,color:#92400e
    style F4 fill:#fee2e2,stroke:#dc2626,color:#991b1b
```

#### 2.1 Classification Based on Capabilities

- **Artificial Narrow Intelligence (ANI / Weak AI — Exists Today):** Excels at a single specific task (e.g., Siri, spam filters, Chess) and cannot transfer knowledge elsewhere.
- **Artificial General Intelligence (AGI / Strong AI — Theoretical):** Matches human-level reasoning, learning, and skill transfer across any intellectual task.
- **Artificial Super Intelligence (ASI — Hypothetical Future):** Surpasses collective human intellect across science, creativity, and decision-making.

**Table 2: Comparison Matrix — Narrow AI (ANI) vs. General AI (AGI) vs. Super AI (ASI)**

| Feature | Artificial Narrow AI (ANI) | Artificial General AI (AGI) | Artificial Super AI (ASI) |
| :--- | :--- | :--- | :--- |
| **Cognitive Scope** | Dedicated to one pre-defined task | Matches human versatility on any task | Exceeds best human minds in all areas |
| **Cross-Task Transfer** | None (a chess AI cannot drive a car) | Transfers knowledge across domains | Self-improves beyond human comprehension |
| **Current Status** | Achieved (100% of deployed AI today) | Not yet achieved (long-term research) | Purely hypothetical / philosophical |
| **Examples** | Google Search, Siri, AlphaGo, ChatGPT | No real-world system exists yet | Science-fiction concepts only |

#### 2.2 Classification Based on Functionality

1. **Reactive Machines (Stateless — Present):** Analyze only the current situation and pick the best immediate move without storing memory or learning from past games (e.g., IBM Deep Blue).
2. **Limited Memory (Present — Most Modern AI):** Store historical training data and recent real-time observations temporarily to make predictions (e.g., self-driving cars tracking nearby lanes, LLMs).
3. **Theory of Mind (Research / Future):** Future systems designed to understand human beliefs, emotions, desires, and social cues for empathetic interaction.
4. **Self-Aware AI (Hypothetical):** Theoretical machines possessing genuine consciousness, subjective feelings, and independent self-awareness; does not exist today.

### 3. Key Domains of AI: NLP, Computer Vision & Expert Systems

#### 3.1 Natural Language Processing (NLP)

- **Definition:** Natural Language Processing (NLP) enables computers to read, understand, interpret, translate, and generate human languages (text or speech).
- **NLU (Natural Language Understanding):** Maps messy, ambiguous human text into structured machine-readable meaning (handling context, synonyms, and grammar).
- **NLG (Natural Language Generation):** Converts structured internal decisions back into fluent, grammatically correct human sentences.

**Five Standard Stages of the NLP Pipeline:**

1. **Lexical Analysis (Tokenization & Normalization):** Splits text into word tokens, removes punctuation and stop words (*the, is*), and reduces words to root forms via stemming or lemmatization (e.g., `"running"` $\rightarrow$ `"run"`).
2. **Syntactic Analysis (Parsing & POS — Parts of Speech — Tagging):** Tags nouns, verbs, and adjectives and builds a parse tree to verify grammar (rejects invalid order like `"School goes to boy"`).
3. **Semantic Analysis:** Extracts literal and contextual meaning to verify logical sense (rejects grammatically valid nonsense like `"Hot ice cream"`).
4. **Discourse Integration:** Connects meaning across adjacent sentences by resolving pronouns (in *"Riya bought a laptop. It is fast."*, `"It"` refers to `"laptop"`).
5. **Pragmatic Analysis:** Interprets real-world speaker intent beyond literal phrasing (recognizing *"Can you open the window?"* as a polite request, not a yes/no ability check).

- **Worked NLP Trace:** Input `"The students are studying AI!"` $\rightarrow$ Tokenize `["The","students","are","studying","AI"]` $\rightarrow$ Remove stop words `["students","studying","AI"]` $\rightarrow$ Lemmatize `["student","study","AI"]` $\rightarrow$ Extract `Action = study, Subject = student, Topic = AI`.
- **Common Applications:** Machine translation (Google Translate), email spam filters, review sentiment analysis, text summarization, and chatbots.

#### 3.2 Computer Vision (CV)

- **Definition:** Computer Vision (CV) enables machines to capture, process, and extract meaningful information from digital images and video streams—giving computers visual perception.
- **How Computers Represent Images:** Every digital image is stored as a numerical matrix of pixels:
  - **Grayscale Image:** A 2D matrix of intensity numbers from `0` (pure black) to `255` (pure white).
  - **Color (RGB — Red, Green, Blue) Image:** A 3D matrix stacking three 2D channels—Red, Green, and Blue—so every pixel is an `(R, G, B)` triplet.

**Five-Stage Computer Vision Pipeline (Steps 1–4 here; Step 5 in next section):**

1. **Image Acquisition:** Capturing raw frames via cameras, medical scanners (MRI — Magnetic Resonance Imaging / X-ray), drones, or LiDAR (Light Detection and Ranging) sensors.
2. **Pre-processing:** Removing noise, resizing frames, normalizing brightness/contrast, and converting color spaces.
3. **Feature Extraction:** Detecting edges, corners, textures, and shapes—traditionally with hand-crafted filters, and today automatically via Convolutional Neural Networks (CNNs).
4. **Detection / Classification / Segmentation:** Labeling what objects exist in the frame and pinpointing their exact locations.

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

<example level="easy" title="Easy: Classifying AI Systems by Capability & Functionality">
**Question:**
Classify each of the following AI systems along **both** axes—(i) **Capability** (ANI, AGI, ASI) and (ii) **Functionality** (Reactive Machines, Limited Memory, Theory of Mind, Self-Aware):
1. IBM Deep Blue (1997 chess-playing computer)
2. Waymo Autonomous Robo-Taxi
3. ChatGPT (Large Language Model chatbot)

**Step-by-Step Solution:**
1. **IBM Deep Blue:**
   - *Capability:* Plays only chess and cannot transfer skills to another domain $\rightarrow$ **Artificial Narrow AI (ANI)**.
   - *Functionality:* Evaluates only the current chessboard state without learning from past games or storing historical episodes $\rightarrow$ **Reactive Machine**.
2. **Waymo Autonomous Robo-Taxi:**
   - *Capability:* Operates strictly in the driving domain $\rightarrow$ **Artificial Narrow AI (ANI)**.
   - *Functionality:* Tracks recent vehicle speeds, trajectories, and sensor history over short time windows to make decisions $\rightarrow$ **Limited Memory**.
3. **ChatGPT (LLM):**
   - *Capability:* Excels at text/language generation and coding tasks, but lacks true cross-domain human consciousness or physical-world agency $\rightarrow$ **Artificial Narrow AI (ANI)** (still not AGI).
   - *Functionality:* Uses learned statistical weights from massive training data plus short-term conversation context window $\rightarrow$ **Limited Memory**.

<div class="example-answer-box">
🎯 **Verified Result:** (1) Deep Blue: ANI + Reactive Machine; (2) Waymo: ANI + Limited Memory; (3) ChatGPT: ANI + Limited Memory.
</div>
</example>

<example level="medium" title="Medium: Tracing the 5-Stage NLP Pipeline on Ambiguous User Text">
**Question:**
Trace the **five stages of the NLP pipeline** (Lexical, Syntactic, Semantic, Discourse, Pragmatic) on the following two-sentence input:
> *"Riya ordered a laptop online. Can you track it for her?"*

**Step-by-Step Solution:**
1. **Lexical Analysis (Tokenization & Normalization):**
   - Split into tokens: `["Riya", "ordered", "a", "laptop", "online", "Can", "you", "track", "it", "for", "her"]`.
   - Remove stop words (`a`, `for`) and lemmatize verbs: `"ordered"` $\rightarrow$ `"order"`.
2. **Syntactic Analysis (POS Tagging & Parsing):**
   - Assign Parts of Speech: `Riya (NNP — proper noun)`, `ordered (VBD — past-tense verb)`, `laptop (NN — singular noun)`, `track (VB — base verb)`, `it (PRP — personal pronoun)`.
   - Build parse trees confirming both sentences follow valid English Subject–Verb–Object / Auxiliary–Subject–Verb grammar.
3. **Semantic Analysis:**
   - Extract literal meaning: `order(agent=Riya, object=laptop, channel=online)` and `track(agent=you, object=it, beneficiary=her)`. Verify logical compatibility (a laptop can be ordered and tracked).
4. **Discourse Integration:**
   - Perform coreference resolution across sentences: `"it"` $\rightarrow$ `"a laptop"`, and `"her"` $\rightarrow$ `"Riya"`.
5. **Pragmatic Analysis:**
   - Interpret real-world speaker intent: `"Can you track it..."` is not a literal yes/no question about ability; it is a **polite action request** (`Intent = TRACK_ORDER`, `Item = laptop`, `Customer = Riya`).

<div class="example-answer-box">
🎯 **Verified Result:** Coreferences resolved (`it = laptop`, `her = Riya`); Pragmatic intent extracted as `TRACK_ORDER(customer=Riya, item=laptop)`.
</div>
</example>

<example level="hard" title="Hard: Computer Vision Image Memory & Turing Test Probability Analysis">
**Question:**
**(a)** A Computer Vision pipeline captures a $1920 \times 1080$ **RGB color image** with 8-bit intensity values ($0$ to $255$) per channel. Calculate the total number of pixel values stored in the 3D matrix and the uncompressed image size in **Megabytes (MB)** (using $1\text{ MB} = 1024^2\text{ bytes}$).
**(b)** In a Turing Test experiment with $20$ independent 5-minute rounds, a human interrogator correctly identifies the AI system $11$ times and misidentifies the human as the AI $9$ times. Does the AI pass the standard $30\%$ deception benchmark (Loebner/Turing 5-minute rule), and what is its deception rate?

**Step-by-Step Solution:**
1. **Part (a) — RGB 3D Matrix Size:**
   - Total spatial pixels $= 1920 \times 1080 = 2{,}073{,}600\text{ pixels}$.
   - An RGB image has $3$ channels (Red, Green, Blue), so total numerical entries $N_{\text{values}}$ in the 3D matrix:
     $$N_{\text{values}} = 2{,}073{,}600 \times 3 = 6{,}220{,}800\text{ values}$$
   - Since each 8-bit value occupies $1\text{ byte}$, uncompressed size $= 6{,}220{,}800\text{ bytes}$.
   - Convert to Megabytes:
     $$\text{Size (MB)} = \frac{6{,}220{,}800}{1024 \times 1024} = \frac{6{,}220{,}800}{1{,}048{,}576} \approx 5.93\text{ MB}$$
2. **Part (b) — Turing Test Deception Rate:**
   - Out of $20$ rounds, the interrogator failed to identify the AI (was fooled into thinking the AI was human) in $9$ rounds.
   - Deception Rate $= \frac{9}{20} \times 100\% = 45\%$.
   - Since $45\% > 30\%$ (Turing's classic 1950 prediction that a machine would fool an average interrogator at least $30\%$ of the time after 5 minutes), the AI **passes** the $30\%$ deception benchmark.

<div class="example-answer-box">
🎯 **Verified Result:** (a) $6{,}220{,}800$ matrix values $\approx 5.93\text{ MB}$; (b) Deception rate $= 45\% \ge 30\%$ (Passes Turing's 30% benchmark).
</div>
</example>
