const bcaCFAssignments = {
  "bca-cf-u1-s1": [
    {
      id: "bca-cf-u1-s1-q1",
      level: "easy",
      marks: "2M",
      q: "List any **4 core characteristics** and **2 major limitations** of conventional computers.",
      ans: "1. **Characteristics:** High Speed (MIPS/GFLOPS), 100% Accuracy (GIGO), Diligence (no fatigue), Versatility & Large Storage.\n2. **Limitations:** **Zero IQ** (cannot think or reason independently) and strict dependence on human-written instructions & power."
    },
    {
      id: "bca-cf-u1-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Identify the core switching technology and one example for each of the **First 4 Generations of Computers**.",
      ans: "1. **1st Gen:** Vacuum Tubes (`ENIAC`).\n2. **2nd Gen:** Transistors (`IBM 1401`).\n3. **3rd Gen:** Integrated Circuits / ICs (`IBM System/360`).\n4. **4th Gen:** Microprocessors / VLSI (`Intel 4004`, `IBM PC`)."
    },
    {
      id: "bca-cf-u1-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Name the 4 primary functional units in the **Block Diagram of a Computer**.",
      ans: "1. **Input Unit** (captures raw data).\n2. **CPU** (Control Unit + Arithmetic Logic Unit + Registers).\n3. **Memory / Storage Unit** (Primary RAM/ROM & Secondary SSD/HDD).\n4. **Output Unit** (displays or prints results)."
    },
    {
      id: "bca-cf-u1-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Differentiate between a **Mainframe Computer** and a **Supercomputer**.",
      ans: "1. **Mainframe:** Built for massive multi-user transaction throughput and I/O reliability (banking ledgers, railway/airline reservations).\n2. **Supercomputer:** Built for extreme parallel floating-point math (**FLOPS**) in weather forecasting, nuclear simulation, and genomics (`PARAM`, `Frontier`)."
    },
    {
      id: "bca-cf-u1-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the roles of the **Control Unit (CU)** and **Arithmetic Logic Unit (ALU)** inside the CPU.",
      ans: "1. **Control Unit (CU):** Directs overall operations by fetching instructions from RAM, decoding opcodes, and sending timing signals to memory, ALU, and I/O.\n2. **Arithmetic Logic Unit (ALU):** Performs actual arithmetic (`+`, `-`, `*`, `/`) and logical/relational comparisons (`<`, `>`, `==`, `AND`, `OR`) on operands from CPU registers."
    },
    {
      id: "bca-cf-u1-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **Microcomputers** and **Minicomputers** on CPU scale, user concurrency, cost, and applications.",
      ans: "1. **Microcomputer:** Single-microprocessor personal PCs, laptops, and tablets for 1 user at low cost (MS Office, coding, browsing).\n2. **Minicomputer (Mid-Range Server):** Supports 10–200 concurrent terminals via multi-core server hardware at moderate enterprise cost (college ERP servers, factory control)."
    },
    {
      id: "bca-cf-u1-s1-q7",
      level: "medium",
      marks: "4M",
      q: "What is **GIGO** (Garbage In, Garbage Out), and what do **5th Generation** computers add beyond 4th Generation?",
      ans: "1. **GIGO:** A computer's output accuracy depends strictly on valid input and bug-free instructions—wrong input always produces wrong output.\n2. **5th Generation:** Combines ULSI chips with parallel AI accelerators (**NPUs/GPUs**), voice/vision recognition, Cloud intelligence, and **Quantum/Neuromorphic** research."
    },
    {
      id: "bca-cf-u1-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Compare **AI-Powered Computers**, **Quantum Computers**, and **Neuromorphic Systems** on computation model and real-world applications.",
      ans: "1. **AI-Powered Computers:** Pair CPU/GPU with an **NPU (Neural Processing Unit)** using binary vector math (`FP16`/`INT8`) for on-device Copilot, speech ASR, and vision.\n2. **Quantum Computers:** Replace classical bits with **Qubits** leveraging superposition and entanglement to tackle cryptography, logistics optimization, and molecular simulation.\n3. **Neuromorphic Systems:** Replace clock-driven Von Neumann fetches with asynchronous **spiking silicon neurons & synapses**, delivering milliwatt edge robotics and pattern sensing."
    },
    {
      id: "bca-cf-u1-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Trace step-by-step how a computer's **Block Diagram Units** interact to execute `Average = (M1 + M2) / 2`.",
      ans: "1. **Input Unit:** Keyboard encodes entered marks `M1` and `M2` into binary.\n2. **Primary Memory:** Holds program instructions and `M1, M2` values.\n3. **Control Unit:** Fetches `ADD` and `DIV` instructions sequentially and routes operands to registers.\n4. **ALU:** Computes `(M1 + M2)` first, then divides by `2`, storing `Average` back in RAM.\n5. **Output Unit:** Display renders computed `Average` on the monitor."
    },
    {
      id: "bca-cf-u1-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Explain how **Transistors (2nd Gen)** and **ICs (3rd Gen)** overcame Vacuum Tube flaws and shaped modern PCs.",
      ans: "1. **1st Gen Flaw:** Vacuum tubes consumed kilowatts, overheated rapidly, and burned out every few hours.\n2. **2nd Gen Transistors:** Solid-state semiconductor switches shrank heat, boosted reliability, and enabled COBOL/FORTRAN.\n3. **3rd Gen ICs:** Integrated hundreds of transistors onto one silicon die, slashing latency and enabling time-sharing operating systems that paved the road to 4th-Gen VLSI microprocessors."
    }
  ],

  "bca-cf-u1-s2": [
    {
      id: "bca-cf-u1-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Define **Random Access Memory** vs **Sequential Access Memory** with one hardware example each.",
      ans: "1. **Random Access:** Reads or writes any memory address directly in constant $O(1)$ time regardless of physical location (e.g. **RAM, ROM, Cache**).\n2. **Sequential Access:** Must traverse all prior records linearly from the start before reaching target data (e.g. **Magnetic Tape**)."
    },
    {
      id: "bca-cf-u1-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Differentiate between **Volatile** and **Non-Volatile Memory** with examples.",
      ans: "1. **Volatile (`RAM`, `Cache`):** Retains data only while power is supplied; erased immediately on shutdown.\n2. **Non-Volatile (`ROM`, `SSD`, `HDD`):** Preserves firmware and files permanently even without power."
    },
    {
      id: "bca-cf-u1-s2-q3",
      level: "easy",
      marks: "2M",
      q: "List the 4 variants of **ROM** (`PROM`, `EPROM`, `EEPROM`) and state how **EPROM** is erased.",
      ans: "1. **Masked ROM** (factory fixed), **PROM** (one-time fuse programmable), **EPROM** (UV-erasable), **EEPROM** (electrically erasable).\n2. **EPROM Erasure:** Exposed to strong **Ultraviolet (UV) light** through its top quartz window."
    },
    {
      id: "bca-cf-u1-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Order the 5 tiers of the **Memory Hierarchy** from fastest/smallest to slowest/largest.",
      ans: "1. **CPU Registers** (< 1 ns) $\\to$ **Cache (L1/L2/L3)** $\\to$ **Main Primary RAM** $\\to$ **Secondary SSD/HDD** $\\to$ **Magnetic Tape Archive** (seconds/minutes)."
    },
    {
      id: "bca-cf-u1-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **SRAM (Static RAM)** vs **DRAM (Dynamic RAM)** across 4 technical parameters.",
      ans: "1. **Circuit Cell:** SRAM uses 6-transistor flip-flops; DRAM uses 1 transistor + 1 leaky capacitor.\n2. **Refresh:** SRAM needs **no periodic refresh**; DRAM must be refreshed every few milliseconds.\n3. **Speed & Cost:** SRAM is ultra-fast & costly; DRAM is slower & compact/affordable.\n4. **System Role:** SRAM forms **CPU Cache**; DRAM forms **Main RAM (`DDR4`/`DDR5`)**."
    },
    {
      id: "bca-cf-u1-s2-q6",
      level: "medium",
      marks: "4M",
      q: "What is **Cache Memory**, and why does placing Cache between CPU and Main RAM speed up programs?",
      ans: "1. **Cache Memory:** Small ultra-fast **SRAM** buffer bridging nanosecond CPU registers and slower ~60 ns DRAM.\n2. **Speedup Reason:** Holds frequently reused instructions and nearby array elements inside the CPU die so 85–95% of reads skip slow DRAM stalls."
    },
    {
      id: "bca-cf-u1-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Explain **Temporal Locality** vs **Spatial Locality** of Reference with simple coding examples.",
      ans: "1. **Temporal Locality:** Data accessed now is likely needed again soon (e.g. loop counter `i` and accumulator `sum` updated every iteration).\n2. **Spatial Locality:** Memory locations adjacent to the current address are likely needed next (e.g. sequentially scanning `arr[0], arr[1], arr[2]`)."
    },
    {
      id: "bca-cf-u1-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Compare **L1, L2, and L3 Cache** levels on size, core sharing, and latency.",
      ans: "1. **L1 Cache:** Smallest ($32–128\\text{ KB}$ per core), split into Instruction & Data, ~1 ns latency, private to each core.\n2. **L2 Cache:** Medium ($256\\text{ KB}–2\\text{ MB}$ per core), unified, ~3–5 ns latency, usually per core.\n3. **L3 Cache:** Largest ($8–64+\\text{ MB}$), ~10–15 ns latency, **shared across all CPU cores** to reduce RAM traffic."
    },
    {
      id: "bca-cf-u1-s2-q9",
      level: "hard",
      marks: "5M",
      q: "A CPU makes $400$ memory requests, finding $340$ in Cache (**Hits**) and fetching $60$ from RAM (**Misses**). Compute **Hit Ratio**, **Hit %**, and **Miss Ratio**.",
      ans: "1. Total accesses = $340 + 60 = 400$.\n2. **Hit Ratio:** $h = 340 / 400 = 0.85$ (**$85\\%$**).\n3. **Miss Ratio:** $1 - h = 1 - 0.85 = 0.15$ (**$15\\%$**)."
    },
    {
      id: "bca-cf-u1-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Given $T_{\\text{cache}} = 2\\text{ ns}$, $T_{\\text{ram}} = 48\\text{ ns}$, and Cache Hit Ratio $h = 0.90$, compute the **Average Memory Access Time ($T_{\\text{avg}}$)**.",
      ans: "1. Formula: $T_{\\text{avg}} = h \\cdot T_{\\text{cache}} + (1 - h) \\cdot (T_{\\text{cache}} + T_{\\text{ram}})$.\n2. Substitute values: $(0.90 \\times 2) + (0.10 \\times (2 + 48)) = 1.8 + 0.10 \\times 50$.\n3. **Final Answer:** $T_{\\text{avg}} = 1.8 + 5.0 = 6.8\\text{ ns}$."
    }
  ],

  "bca-cf-u1-s3": [
    {
      id: "bca-cf-u1-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Compare **Internal Hard Drives** vs **External Hard Drives** on interface and purpose.",
      ans: "1. **Internal Drive (SATA / M.2 NVMe):** Mounted inside the PC motherboard for OS booting and installed applications.\n2. **External Drive (USB 3.2 / Type-C):** Portable enclosed HDD or SSD plugged externally for cold backups and moving large project files."
    },
    {
      id: "bca-cf-u1-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Distinguish among **CD-ROM**, **CD-R**, and **CD-RW**.",
      ans: "1. **CD-ROM:** Factory pre-stamped Read-Only ($700\\text{ MB}$).\n2. **CD-R:** Write Once, Read Many (**WORM**) — dye permanently darkened.\n3. **CD-RW:** ReWritable phase-change disc — can be erased and rewritten repeatedly."
    },
    {
      id: "bca-cf-u1-s3-q3",
      level: "easy",
      marks: "2M",
      q: "State the storage capacities of a standard **CD** vs **Single-Layer DVD** vs **Dual-Layer DVD**.",
      ans: "1. **CD:** $700\\text{ MB}$.\n2. **Single-Layer DVD:** $4.7\\text{ GB}$ (~$7\\times$ CD).\n3. **Dual-Layer DVD:** $8.5\\text{ GB}$."
    },
    {
      id: "bca-cf-u1-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What type of semiconductor memory is inside a **USB Pen Drive** and **SD Card**?",
      ans: "1. Both use **NAND Flash Memory** (non-volatile floating-gate **EEPROM** cells).\n2. Inside a USB pen drive, a **NAND Flash IC** pairs with a **USB Controller chip** for hot-swappable Plug-and-Play."
    },
    {
      id: "bca-cf-u1-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Magnetic HDD** vs **Solid-State Drive (SSD)** across 4 criteria.",
      ans: "1. **Technology:** HDD uses spinning magnetic platters + actuator arm; SSD uses solid-state NAND Flash chips.\n2. **Speed:** HDD reads ~100–150 MB/s; NVMe SSD reaches 3,500–7,000 MB/s.\n3. **Durability & Noise:** HDD is drop-sensitive & audible; SSD is silent & shock-proof.\n4. **Best Fit:** HDD for cheap bulk archiving; SSD for fast OS & apps."
    },
    {
      id: "bca-cf-u1-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Explain how **Optical Disks** represent binary $0$s and $1$s and why a **DVD** stores ~$7\\times$ more than a **CD**.",
      ans: "1. **Pits & Lands:** Laser burns microscopic indentations (**pits**) along flat tracks (**lands**); transitions reflect/scatter laser light differently to encode bits.\n2. **Higher DVD Capacity:** DVD uses a shorter-wavelength **red laser ($650\\text{ nm}$)** vs CD's infrared ($780\\text{ nm}$), packing narrower tracks and smaller pits much closer together."
    },
    {
      id: "bca-cf-u1-s3-q7",
      level: "medium",
      marks: "4M",
      q: "List 4 benefits of **Cloud Storage** (**Google Drive** / **OneDrive**) over carrying only physical USB drives.",
      ans: "1. **Anywhere Multi-Device Access:** Open files across laptop, phone, and browser.\n2. **Automatic Real-Time Backup:** Prevents data loss if hardware is stolen or damaged.\n3. **Version History & Recovery:** Roll back accidental overwrites or ransomware.\n4. **Collaborative Sharing:** Share view/edit links cleanly without email attachment limits."
    },
    {
      id: "bca-cf-u1-s3-q8",
      level: "hard",
      marks: "5M",
      q: "Calculate how many $700\\text{ MB}$ CD-Rs are needed to store $18\\text{ GB}$ ($18,000\\text{ MB}$) vs how many $4.7\\text{ GB}$ ($4,700\\text{ MB}$) DVDs are needed.",
      ans: "1. **CD-Rs needed:** $18000 / 700 = 25.71 \\implies \\mathbf{26\\text{ CD-Rs}}$.\n2. **Single-Layer DVDs needed:** $18000 / 4700 = 3.83 \\implies \\mathbf{4\\text{ DVDs}}$."
    },
    {
      id: "bca-cf-u1-s3-q9",
      level: "hard",
      marks: "5M",
      q: "Explain how **OneDrive with Copilot** and **Google Drive AI Tools** automate backups and improve file intelligence.",
      ans: "1. **Automated Known-Folder Sync:** OneDrive & Drive Desktop continuously mirror `Desktop`, `Documents`, `Pictures`, and Office **AutoSave** drafts in the background.\n2. **Semantic Search:** AI locates stored notes by meaning even when exact filenames are unknown.\n3. **Copilot Summaries & Q&A:** Copilot inside OneDrive summarizes Word/PDF files and compares revisions directly inside the cloud folder without opening every document."
    },
    {
      id: "bca-cf-u1-s3-q10",
      level: "hard",
      marks: "5M",
      q: "Describe the **3-2-1 Backup Strategy** for a college student using SSD, USB Drive, and OneDrive/Google Drive.",
      ans: "1. **3 Copies:** Primary active files + 2 independent backups.\n2. **2 Different Media:** Internal **NVMe SSD** + external **USB Flash/SSD Drive**.\n3. **1 Offsite Cloud Copy:** Automated encrypted **Google Drive / OneDrive** sync protecting against local theft, fire, or laptop failure."
    }
  ],

  "bca-cf-u2-s1": [
    {
      id: "bca-cf-u2-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Name the 5 functional key groups on a standard **104-key QWERTY Keyboard**.",
      ans: "1. **Alphanumeric Keys** (`A–Z`, `0–9`), **Modifier Keys** (`Ctrl`, `Alt`, `Shift`), **Function Keys** (`F1–F12`), **Navigation Keys** (Arrows, `Home`, `End`, `PgUp/PgDn`), and **Numeric Keypad**."
    },
    {
      id: "bca-cf-u2-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Compare a **Mouse** vs a **Trackball** as pointing input devices.",
      ans: "1. **Mouse:** Slides its body across a pad while optical/laser sensor tracks $(X, Y)$ displacement.\n2. **Trackball:** Stationary base with an exposed top ball rotated directly by fingers—ideal where desk space is tight."
    },
    {
      id: "bca-cf-u2-s1-q3",
      level: "easy",
      marks: "2M",
      q: "What are **Joystick** and **Electronic Pen (Stylus)** primarily used for?",
      ans: "1. **Joystick:** Pivoted tilt stick used in flight simulators, gaming, and industrial crane/wheelchair control.\n2. **Electronic Pen / Stylus:** Pen-shaped pressure-sensitive pointer for digital sketching, handwritten notes, and e-signatures."
    },
    {
      id: "bca-cf-u2-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Give 2 examples of **Voice-Based Input Systems** and 2 examples of **Gesture-Based Input**.",
      ans: "1. **Voice Input:** **Amazon Alexa** and **Apple Siri** (plus Google Assistant).\n2. **Gesture Input:** VR/AR hand-pinch trackers (Vision Pro / Quest) and touchless infotainment / Kinect body tracking."
    },
    {
      id: "bca-cf-u2-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Resistive** vs **Capacitive Touch Screens** across working physics, multi-touch, and best use case.",
      ans: "1. **Resistive:** Two conductive sheets pressed together mechanically; works with **gloves, fingernails, or plastic stylus**; single-touch only; common in rugged ATMs & factory kiosks.\n2. **Capacitive:** Glass coated with conductive `ITO` sensing electric-field distortion from skin; supports crisp glass clarity and **Multi-Touch pinch/zoom**; standard in smartphones & tablets."
    },
    {
      id: "bca-cf-u2-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Explain how an **Optical Mouse** tracks cursor movement without a rolling rubber ball.",
      ans: "1. A bottom **LED or Infrared Laser** illuminates the desk surface at an angle.\n2. A tiny **CMOS camera sensor** captures $>1,500$ microscopic texture frames per second.\n3. An onboard **DSP chip** compares successive frames to compute $(\\Delta x, \\Delta y)$ cursor shifts smoothly without needing mouse-ball cleaning."
    },
    {
      id: "bca-cf-u2-s1-q7",
      level: "medium",
      marks: "4M",
      q: "List 4 benefits of **Voice-Based Input (Siri/Alexa)** and 2 scenarios where **Keyboard/Mouse** still outperform voice.",
      ans: "1. **Voice Benefits:** Hands-free accessibility, natural dictation, fast smart-home commands, zero typing skill needed.\n2. **Where Keyboard/Mouse Win:** Noisy public offices/exams (privacy & recognition failure) and high-precision tasks like coding C or CAD drawing."
    },
    {
      id: "bca-cf-u2-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Trace the 4 internal processing stages of a **Voice Assistant (Alexa/Siri)** from spoken phrase to action.",
      ans: "1. **Wake-Word & Audio Capture:** Mic array isolates speech and filters ambient noise.\n2. **ADC Digitization:** Analog voice waveform converts into digital frequency spectrograms.\n3. **ASR + NLP Intent Parsing:** Neural **Automatic Speech Recognition** transcribes words and extracts command + parameters.\n4. **Action & TTS Reply:** Executes task (alarm, search, app launch) and replies via Text-to-Speech."
    },
    {
      id: "bca-cf-u2-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Explain **Gesture-Based Input Devices** (Optical IR Depth vs. Wearable IMU Gloves) in healthcare and XR.",
      ans: "1. **Camera/IR Depth Sensors:** Project invisible structured infrared dots to build a 3D skeleton of fingers/hands without touching anything—vital for surgeons inspecting MRI scans inside sterile operating rooms.\n2. **Wearable IMUs / VR Controllers:** Track accelerometer + gyroscope orientation + finger capacitance for sub-millimeter 6-DoF VR/AR gaming and engineering simulations."
    },
    {
      id: "bca-cf-u2-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Differentiate **Light Pen** (legacy CRT) vs modern **Active EMR / Capacitive Electronic Stylus**.",
      ans: "1. **Legacy Light Pen:** Detected electron-beam phosphor scan timing directly on CRT monitors—does NOT work on LCD/LED displays.\n2. **Modern Electronic Stylus (EMR / Active AES):** Uses electromagnetic resonance or active tip signals over LCD/OLED tablets, delivering **4,096+ pressure levels**, tilt sensing, and palm rejection."
    }
  ],

  "bca-cf-u2-s2": [
    {
      id: "bca-cf-u2-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Differentiate between **Soft Copy** and **Hard Copy** output with two device examples each.",
      ans: "1. **Soft Copy:** Temporary electronic visual/audio output (**Monitors, Projectors, Speakers**).\n2. **Hard Copy:** Permanent physical output printed on paper or sheets (**Printers, Plotters**)."
    },
    {
      id: "bca-cf-u2-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Compare **CRT Monitors** vs **LCD/TFT Monitors** on thickness, power, and display tech.",
      ans: "1. **CRT:** Bulky vacuum tube with electron gun; consumes $80–150\\text{ W}$ power.\n2. **LCD/TFT:** Slim flat panel using liquid crystals + TFT transistor grid + LED backlight; consumes $15–40\\text{ W}$ with crisp flicker-free text."
    },
    {
      id: "bca-cf-u2-s2-q3",
      level: "easy",
      marks: "2M",
      q: "Classify **Dot Matrix**, **Inkjet**, and **Laser** printers as Impact or Non-Impact.",
      ans: "1. **Impact Printer:** **Dot Matrix** (pins strike inked ribbon against paper).\n2. **Non-Impact Printers:** **Inkjet** (sprays liquid ink) and **Laser** (fuses toner via laser & heat)."
    },
    {
      id: "bca-cf-u2-s2-q4",
      level: "easy",
      marks: "2M",
      q: "What is a **Plotter**, and name its two primary mechanical architectures?",
      ans: "1. **Plotter:** Precision vector output device drawing continuous architectural/CAD lines onto large `A1`/`A0` sheets.\n2. **Two Types:** **Drum Plotter** (rotating paper drum) and **Flatbed Plotter** (stationary flat drawing table)."
    },
    {
      id: "bca-cf-u2-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Dot Matrix**, **Inkjet**, and **Laser Printers** across speed, print quality, noise, and carbon-copy support.",
      ans: "1. **Dot Matrix:** Slow (CPS), noisy, low DPI, **supports multi-part carbon copies**, ultra-cheap ribbons.\n2. **Inkjet:** Medium PPM, quiet, excellent color photo DPI, no carbon copies.\n3. **Laser:** Fastest PPM, quiet, sharpest office text, lowest per-page monochrome toner cost, no carbon copies."
    },
    {
      id: "bca-cf-u2-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Distinguish **Drum Plotter** vs **Flatbed Plotter** on mechanical movement and ideal application.",
      ans: "1. **Drum Plotter:** Paper rolls forward/backward over a rotating cylinder ($X$-axis) while pens move sideways ($Y$-axis) $\\implies$ best for continuous extra-long seismic/engineering rolls.\n2. **Flatbed Plotter:** Paper stays fixed on a flat table while gantry arm moves in both $X$ and $Y$ $\\implies$ handles rigid poster board, vinyl, and architectural sheets."
    },
    {
      id: "bca-cf-u2-s2-q7",
      level: "medium",
      marks: "4M",
      q: "Explain the 5 steps inside a **Laser Printer** (`Charge → Expose → Develop → Transfer → Fuse`).",
      ans: "1. **Charge:** Corona wire applies uniform charge to the rotating OPC drum.\n2. **Expose:** Modulated **laser beam** traces page pixels onto the drum.\n3. **Develop:** Fine dry **toner powder** sticks to laser-exposed areas.\n4. **Transfer:** Paper pulls toner off the drum electrostatically.\n5. **Fuse:** Heated **fuser rollers** melt toner permanently into paper fibers."
    },
    {
      id: "bca-cf-u2-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Compare **Screen Image Projectors**, **Interactive Smart Boards**, and **AI-Enhanced Projectors** in modern classrooms.",
      ans: "1. **Screen Image Projector:** Passive one-way projection onto screens/walls (`ANSI Lumens`) requiring manual focus & alignment.\n2. **Smart Boards:** Large interactive touch panels allowing live stylus annotation over PDFs/slides and instant recording/sharing.\n3. **AI-Enhanced Projectors:** Embed vision cameras/NPUs for instant **auto-focus, auto-keystone squaring, wall-color correction, obstacle avoidance, and live AI captions**."
    },
    {
      id: "bca-cf-u2-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Why do **banks and courier counters** still rely on **Dot Matrix Printers** despite Laser Printers being faster?",
      ans: "1. **Multi-Part Carbon Stationery:** Impact pins strike through 2–3 layered carbonless/carbon receipt sheets in a single pass—non-impact Laser/Inkjet printers only print on the top sheet.\n2. **Continuous Fan-Fold Paper & Cost:** Supports perforated tractor-feed rolls reliably in dusty counters with minimal ribbon expense."
    },
    {
      id: "bca-cf-u2-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Explain how **LCD/TFT Panels** form colored pixels and define **Resolution**, **DPI**, and **Refresh Rate**.",
      ans: "1. **LCD/TFT Pixels:** LED backlight shines through Red/Green/Blue sub-pixel liquid crystals twisted electrically by thin-film transistors (**TFT**).\n2. **Resolution:** Pixel grid dimensions (e.g. `1920 × 1080` Full HD).\n3. **DPI (Dots Per Inch):** Print density measuring crispness on paper (`600–2400 DPI`).\n4. **Refresh Rate (`Hz`):** Screen redraw frequency per second (`60 Hz`, `120 Hz`)."
    }
  ],

  "bca-cf-u2-s3": [
    {
      id: "bca-cf-u2-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Name the 3 common **Optical Scanner** form factors and the sensor technology inside them.",
      ans: "1. **Types:** **Flatbed Scanner** (glass plate), **Sheet-Fed / ADF Scanner** (auto document feeder), and **Handheld Scanner**.\n2. **Sensors:** **CCD** (Charge-Coupled Device) or **CIS** (Contact Image Sensor)."
    },
    {
      id: "bca-cf-u2-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Write the full forms and core uses of **OCR**, **OMR**, and **MICR**.",
      ans: "1. **OCR:** Optical Character Recognition — turns scanned text images into editable digital text.\n2. **OMR:** Optical Mark Recognition — grades shaded MCQ exam bubble sheets.\n3. **MICR:** Magnetic Ink Character Recognition — reads iron-oxide digits on bank cheques."
    },
    {
      id: "bca-cf-u2-s3-q3",
      level: "easy",
      marks: "2M",
      q: "How does a **Bar Code Reader** decode product prices at a supermarket billing counter?",
      ans: "1. Projects laser/camera light across alternating black bars and white spaces (**UPC/EAN**) or **2D QR squares**.\n2. Photodiode converts reflected bar widths into binary **product ID** (SKU), which POS software matches against the live price database."
    },
    {
      id: "bca-cf-u2-s3-q4",
      level: "easy",
      marks: "2M",
      q: "What is a **Digitizer (Graphics Tablet)** used for?",
      ans: "1. A flat electromagnetic drawing pad + stylus/puck that converts hand strokes directly into precise `(x, y)` **CAD blueprint coordinates, GIS map traces, or digital artwork**."
    },
    {
      id: "bca-cf-u2-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Why can an **OMR reader** grade $50,000$ exam sheets faster and more reliably than **OCR**?",
      ans: "1. **Fixed Coordinates:** OMR only checks dark vs light reflectance inside pre-mapped circle coordinates `(A/B/C/D)`—avoiding messy handwriting ambiguity.\n2. **OCR Overhead:** OCR must classify arbitrary letter shapes, fonts, and noise across the entire page, which is slower and prone to character misreads (`O` vs `0`)."
    },
    {
      id: "bca-cf-u2-s3-q6",
      level: "medium",
      marks: "4M",
      q: "Why do banks use **MICR (`E-13B` iron-oxide ink)** on cheques instead of regular optical Barcode or OCR?",
      ans: "1. **Readability Through Seals & Stamps:** Bank clerks stamp, fold, and sign over cheques; **MICR senses magnetism**, reading iron-oxide cheque/routing numbers accurately right through ink stamps where optical scanners would fail.\n2. **Anti-Fraud Standard:** Magnetic E-13B toner cannot be reproduced cleanly by ordinary home Inkjet photocopiers."
    },
    {
      id: "bca-cf-u2-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Compare the 3 types of **Electronic Card Readers**: Magnetic Stripe, EMV Smart Chip, and RFID/NFC Contactless.",
      ans: "1. **Magnetic Stripe:** Reads static unencrypted tracks on swipe; low cost but easily skimmed/cloned.\n2. **EMV Smart Chip:** Communicates cryptographically with an onboard tamper-resistant microchip via gold pads—cloning resistant.\n3. **RFID / NFC Reader:** Reads contactless smart cards/metro passes wirelessly over $\\le 4\\text{ cm}$ via $13.56\\text{ MHz}$ radio waves."
    },
    {
      id: "bca-cf-u2-s3-q8",
      level: "hard",
      marks: "5M",
      q: "Explain the difference between scanning a book page into `.jpg` vs running **OCR** to output `.docx`.",
      ans: "1. **Flatbed Optical Scan (`.jpg`/`.png`):** Produces only an unsearchable grid of pixels (**raster bitmap**); MS Word treats it like an image.\n2. **OCR Pipeline:** Detects page layout, segments lines/characters, recognizes glyphs via pattern/neural models, and exports editable, searchable ASCII/Unicode text into `.docx` or searchable PDF."
    },
    {
      id: "bca-cf-u2-s3-q9",
      level: "hard",
      marks: "5M",
      q: "Trace the 4 internal image-capturing stages inside a **Digital Camera** (`CMOS/CCD` sensor).",
      ans: "1. **Lens & Aperture:** Glass optics focus incoming scene light onto the sensor plane.\n2. **Color Filter & CMOS/CCD Photosites:** Bayer RGB filter + millions of pixel wells convert photons to electrical voltage.\n3. **ADC & Image Signal Processor (ISP):** Digitizes signals, demosaics colors, denoises, and sharpens contrast.\n4. **Memory Storage:** Saves compressed **JPEG** or uncompressed **RAW** onto an **SD Flash Card**."
    },
    {
      id: "bca-cf-u2-s3-q10",
      level: "hard",
      marks: "5M",
      q: "Classify these 5 real-world devices into exact scanning/capture tech: **Supermarket POS, Entrance Exam Grading, Bank Cheque Clearing, Subway Tap Gate, Architectural Map Tracing**.",
      ans: "1. Supermarket POS $\\implies$ **Bar Code Reader**.\n2. Entrance Exam Grading $\\implies$ **OMR**.\n3. Bank Cheque Clearing $\\implies$ **MICR**.\n4. Subway Tap Gate $\\implies$ **RFID / NFC Electronic Card Reader**.\n5. Architectural Map Tracing $\\implies$ **Digitizer (CAD Graphics Tablet)**."
    }
  ],

  "bca-cf-u3-s1": [
    {
      id: "bca-cf-u3-s1-q1",
      level: "easy",
      marks: "2M",
      q: "What does **GUI (WIMP)** stand for in **MS Windows**, and give 3 benefits over command-line MS-DOS?",
      ans: "1. **GUI / WIMP:** Graphical User Interface using **Windows, Icons, Menus, Pointer**.\n2. **Benefits:** Intuitive visual navigation without memorizing text commands, true **Multitasking**, and **Plug & Play** USB hardware detection."
    },
    {
      id: "bca-cf-u3-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Name 4 utilities bundled inside **Windows Accessories** and state each one's purpose.",
      ans: "1. **Notepad:** Plain-text `.txt` editor.\n2. **WordPad:** Basic formatted `.rtf` editor.\n3. **MS Paint:** Simple drawing & cropping.\n4. **Calculator / Snipping Tool (`Win+Shift+S`):** Math/Programmer calculations and screen capture."
    },
    {
      id: "bca-cf-u3-s1-q3",
      level: "easy",
      marks: "2M",
      q: "Identify the 3 sections of the **Windows Taskbar**.",
      ans: "1. **Start Button & Search Bar** (left).\n2. **Pinned & Running Window Tabs** (center).\n3. **Notification Area / System Tray** showing clock, Wi-Fi, battery & volume (right)."
    },
    {
      id: "bca-cf-u3-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Compare pressing **`Delete`** vs **`Shift + Delete`** on a local Desktop file.",
      ans: "1. **`Delete`:** Moves the file safely into the **Recycle Bin**, allowing full **Restore** later.\n2. **`Shift + Delete`:** Bypasses the Recycle Bin and deletes the file entry permanently."
    },
    {
      id: "bca-cf-u3-s1-q5",
      level: "medium",
      marks: "4M",
      q: "List 4 administrative categories available inside **Windows Control Panel**.",
      ans: "1. **System and Security:** Windows Firewall, power plans, backup & restore.\n2. **Programs and Features:** Uninstall or repair installed software.\n3. **User Accounts:** Passwords, Admin vs Standard roles.\n4. **Hardware and Sound / Network:** Printers, mouse/display drivers, Wi-Fi/Ethernet IP settings."
    },
    {
      id: "bca-cf-u3-s1-q6",
      level: "medium",
      marks: "4M",
      q: "What is **My Computer (This PC)** (`Win + E`), and what 4 key items does it display?",
      ans: "1. **My Computer (This PC):** Central File Explorer hub for browsing storage and connected hardware.\n2. **Displayed Items:** Quick Access user libraries (`Documents`, `Downloads`, `Desktop`), Fixed Local Partitions (`C:`, `D:`), Optical/USB flash drives, and visual used/free GB bars."
    },
    {
      id: "bca-cf-u3-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Explain how **Multitasking**, **Plug & Play (PnP)**, and **NTFS File System** improve daily computing in Windows.",
      ans: "1. **Multitasking:** Lets you write code, listen to music, and download files concurrently via `Alt+Tab` window switching.\n2. **Plug & Play:** Auto-detects plugged printers/pendrives and installs drivers automatically.\n3. **NTFS:** Supports large $>4\\text{ GB}$ files, folder permissions, compression, and crash recovery journaling."
    },
    {
      id: "bca-cf-u3-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Why does deleting a file from Drive `C:` send it to **Recycle Bin** (still consuming disk space), whereas deleting from a **USB Drive** skips Recycle Bin?",
      ans: "1. **Local NTFS Drive (`C:`):** Maintains a hidden `$Recycle.Bin` directory; `Del` simply relocates the file pointer there without freeing disk sectors until **Empty Recycle Bin** is clicked.\n2. **Removable USB (`FAT32`/`exFAT`):** Windows skips Recycle Bin staging on removable media by default—deleting unlinks the clusters immediately."
    },
    {
      id: "bca-cf-u3-s1-q9",
      level: "hard",
      marks: "5M",
      q: "Distinguish **Administrator Account** vs **Standard User Account** inside Windows Control Panel security.",
      ans: "1. **Administrator Account:** Unrestricted system privileges to install/uninstall software, edit Control Panel system policies, modify `C:\\Windows`, and create other user accounts.\n2. **Standard Account:** Safe daily account able to run apps and edit personal files, but blocked from system-wide software/driver changes without an Admin UAC password prompt."
    },
    {
      id: "bca-cf-u3-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Trace 4 shortcut keys in Windows (`Win+E`, `Alt+Tab`, `Win+D`, `Win+Shift+S`) and explain their productivity uses.",
      ans: "1. **`Win + E`:** Opens File Explorer (**My Computer / This PC**) instantly.\n2. **`Alt + Tab`:** Cycles smoothly among running applications shown on the Taskbar.\n3. **`Win + D`:** Minimizes/restores all open windows to show the **Desktop** immediately.\n4. **`Win + Shift + S`:** Launches **Snipping Tool** to capture custom screen regions."
    }
  ],

  "bca-cf-u3-s2": [
    {
      id: "bca-cf-u3-s2-q1",
      level: "easy",
      marks: "2M",
      q: "List the **5 primary elements (applications)** of the MS Office suite and their core purposes.",
      ans: "1. **MS Word (`.docx`):** Document drafting & formatting.\n2. **MS Excel (`.xlsx`):** Spreadsheets, formulas & charts.\n3. **MS PowerPoint (`.pptx`):** Visual slide presentations.\n4. **MS Access (`.accdb`):** Desktop RDBMS database.\n5. **MS Outlook:** Email, calendar & task scheduling."
    },
    {
      id: "bca-cf-u3-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Write the modern default file extensions for **Word**, **Excel**, **PowerPoint**, and **Access**.",
      ans: "1. MS Word: **`.docx`**.\n2. MS Excel: **`.xlsx`**.\n3. MS PowerPoint: **`.pptx`**.\n4. MS Access: **`.accdb`**."
    },
    {
      id: "bca-cf-u3-s2-q3",
      level: "easy",
      marks: "2M",
      q: "What does the extra **`x`** in `.docx`, `.xlsx`, and `.pptx` signify compared to `.doc`, `.xls`, `.ppt`?",
      ans: "1. Introduced in Office 2007+, the **`x`** stands for **Open XML** (`ZIP`-compressed XML format).\n2. **Benefits:** Smaller file sizes, better corruption recovery, and no macros inside `.docx`/`.xlsx` by default (macro files use `m`, e.g. `.docm`)."
    },
    {
      id: "bca-cf-u3-s2-q4",
      level: "easy",
      marks: "2M",
      q: "Give 2 advantages of **Microsoft Office 365** over buying a standalone single-PC Office license.",
      ans: "1. **$1\\text{ TB}$ OneDrive Cloud + AutoSave:** Access files on laptop, web browser, and mobile seamlessly.\n2. **Continuous Feature Updates & Co-Authoring:** Multiple teammates edit the same document simultaneously and get latest AI tools automatically."
    },
    {
      id: "bca-cf-u3-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the **Unified Ribbon Architecture** and **OLE (Object Linking & Embedding)** in MS Office.",
      ans: "1. **Unified Ribbon UI:** Word, Excel, and PowerPoint share consistent **File, Home, Insert, Design, View** tabs—cutting learning curve.\n2. **OLE:** Embeds or links live objects across apps (e.g. a live Excel chart pasted inside Word updates dynamically whenever Excel numbers change)."
    },
    {
      id: "bca-cf-u3-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Compare **Perpetual MS Office (2021)** vs **Microsoft Office 365** across 4 criteria.",
      ans: "1. **Billing & Devices:** One-time purchase on 1 PC vs subscription covering up to 5 devices.\n2. **Updates:** Security patches only vs continuous monthly feature upgrades.\n3. **Cloud Storage:** None vs **$1\\text{ TB}$ OneDrive** per user.\n4. **Collaboration & AI:** Local files vs real-time multi-user co-authoring + Teams + **Microsoft Copilot AI**."
    },
    {
      id: "bca-cf-u3-s2-q7",
      level: "medium",
      marks: "4M",
      q: "What is **Real-Time Co-Authoring** in Office 365, and how does **Version History** safeguard shared work?",
      ans: "1. **Co-Authoring:** Lets multiple users open a OneDrive-hosted `.docx`/`.xlsx`/`.pptx` simultaneously via desktop or browser, displaying live colored cursors and **AutoSave** sync.\n2. **Version History:** Tracks timestamped snapshots of who edited what—allowing instant restoration if someone deletes a section."
    },
    {
      id: "bca-cf-u3-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Compare **MS Excel** vs **MS Access** inside the MS Office suite—when should a college switch from `.xlsx` to `.accdb`?",
      ans: "1. **MS Excel (`.xlsx`):** Best for numerical calculations, statistical formulas, financial modeling, and visual charts over moderate flat tables.\n2. **MS Access (`.accdb`):** True **Relational Database (RDBMS)** supporting primary/foreign keys across linked Student/Fees/Library tables, multi-user data forms, SQL queries, and strict referential integrity for thousands of records."
    },
    {
      id: "bca-cf-u3-s2-q9",
      level: "hard",
      marks: "5M",
      q: "How does **Microsoft 365 Copilot Integration** bridge Word, Excel, PowerPoint, and Outlook?",
      ans: "1. **Word:** Drafts structured proposals from a prompt or summarizes long reports.\n2. **Excel:** Generates complex formulas, detects anomalies, and builds charts via plain English.\n3. **PowerPoint:** Converts a finished Word report directly into a multi-slide presentation.\n4. **Outlook:** Summarizes long email threads and drafts quick replies."
    },
    {
      id: "bca-cf-u3-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Explain the 3 benefits of using **Office for the Web (Browser M365)** alongside desktop apps for BCA students.",
      ans: "1. **Zero Installation Needed:** Edit Word/Excel/PPT inside Chrome on any lab computer or Chromebook.\n2. **Instant Link Sharing:** Submit read-only or comment-only OneDrive links to faculty.\n3. **Cross-OS Continuity:** Seamless switch between Windows PC, macOS, Android, and iOS via unified cloud storage."
    }
  ],

  "bca-cf-u3-s3": [
    {
      id: "bca-cf-u3-s3-q1",
      level: "easy",
      marks: "2M",
      q: "Name the shortcut keys in MS Word for: **(a) Find & Replace**, **(b) Spell Check**, **(c) Thesaurus**, and **(d) Undo / Redo**.",
      ans: "1. Find & Replace: **`Ctrl + H`**.\n2. Spell Check: **`F7`**.\n3. Thesaurus (Synonyms): **`Shift + F7`**.\n4. Undo / Redo: **`Ctrl + Z`** / **`Ctrl + Y`**."
    },
    {
      id: "bca-cf-u3-s3-q2",
      level: "easy",
      marks: "2M",
      q: "Compare **Backspace** vs **Delete** relative to the MS Word blinking **Cursor**.",
      ans: "1. **Backspace:** Erases one character to the **left** (behind) the blinking cursor.\n2. **Delete:** Erases one character to the **right** (ahead) of the blinking cursor."
    },
    {
      id: "bca-cf-u3-s3-q3",
      level: "easy",
      marks: "2M",
      q: "What do **Red wavy underlines** vs **Blue double underlines** signify in MS Word?",
      ans: "1. **Red Wavy Line:** Unrecognized spelling error or typo.\n2. **Blue Double Underline:** Grammar, punctuation, or contextual word-choice suggestion."
    },
    {
      id: "bca-cf-u3-s3-q4",
      level: "easy",
      marks: "2M",
      q: "Distinguish **Save (`Ctrl + S`)** vs **Save As (`F12`)** in MS Word.",
      ans: "1. **Save (`Ctrl+S`):** Updates changes silently into the existing `.docx` path.\n2. **Save As (`F12`):** Prompts for a new filename, folder location, or alternate export format such as **`.pdf`**."
    },
    {
      id: "bca-cf-u3-s3-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the difference between **Font Formatting** vs **Paragraph Formatting**, and state how **Format Painter** helps.",
      ans: "1. **Font Formatting:** Styles selected characters—font name, pt size, color, highlight, Bold/Italic/Underline, **Subscript (`Ctrl + =`)**, **Superscript (`Ctrl + Shift + +`)**.\n2. **Paragraph Formatting:** Applies to entire paragraphs—Left/Center/Right/Justify alignment, line spacing (`1.5`), indentation, bullets.\n3. **Format Painter:** Copies styling from styled text and brushes it onto other text in one click (double-click to paint repeatedly)."
    },
    {
      id: "bca-cf-u3-s3-q6",
      level: "medium",
      marks: "4M",
      q: "How do **Tables** (`Insert → Table`) and **Columns** (`Layout → Columns`) organize content differently in MS Word?",
      ans: "1. **Tables:** Arrange structured data inside rectangular rows & columns of discrete cells with borders, shading, and merged headers.\n2. **Columns:** Flow continuous running prose vertically into 2 or 3 side-by-side newspaper/newsletter columns across the page."
    },
    {
      id: "bca-cf-u3-s3-q7",
      level: "medium",
      marks: "4M",
      q: "Explain two **File Protection** methods in `File → Info → Protect Document` in MS Word.",
      ans: "1. **Encrypt with Password:** Applies AES encryption so nobody can open or view the `.docx` without entering the password.\n2. **Restrict Editing / Mark as Final:** Allows readers to view the file while locking formatting or permitting only Tracked Changes / Read-Only mode."
    },
    {
      id: "bca-cf-u3-s3-q8",
      level: "hard",
      marks: "5M",
      q: "Trace all 5 steps of **Mail Merge** in MS Word to generate $200$ personalized student Admit Cards from an Excel list.",
      ans: "1. **Data Source:** Prepare `students.xlsx` containing columns `Name`, `RollNo`, `Course`, `ExamRoom`.\n2. **Main Document:** Design the admit card template in Word $\\to$ `Mailings → Start Mail Merge → Letters`.\n3. **Link Recipients:** Click `Select Recipients → Use an Existing List` and pick `students.xlsx`.\n4. **Insert Fields:** Place cursor at blanks and click `Insert Merge Field` (`<<Name>>`, `<<RollNo>>`, etc.).\n5. **Preview & Merge:** Click `Preview Results`, then `Finish & Merge → Print Documents` (or `Edit Individual Documents`)."
    },
    {
      id: "bca-cf-u3-s3-q9",
      level: "hard",
      marks: "5M",
      q: "What is an **MS Word Macro**, when is it useful, and what file extension must be used when saving it?",
      ans: "1. **Definition:** A Macro records a sequence of repetitive keystrokes/ribbon formatting steps into reusable **VBA code**, triggered later by a custom keyboard shortcut or QAT button.\n2. **Use Case:** Formatting 50 imported text logs identically (margins, header table, highlighting) in 1 second.\n3. **File Format:** Save as a Macro-Enabled Document (**`.docm`**), not plain `.docx`."
    },
    {
      id: "bca-cf-u3-s3-q10",
      level: "hard",
      marks: "5M",
      q: "How does integrating **Grammarly** inside MS Word enhance writing beyond Word's built-in `F7` Spell Check?",
      ans: "1. **Contextual Grammar:** Catches homophones (*their/there*), dangling modifiers, and tense shifts missed by basic spell-checkers.\n2. **Clarity & Conciseness:** Suggests cutting wordy passive clauses into crisp active voice.\n3. **Tone & Plagiarism:** Evaluates Academic/Formal/Friendly tone and screens against web text before project submission."
    }
  ],

  "bca-cf-u4-s1": [
    {
      id: "bca-cf-u4-s1-q1",
      level: "easy",
      marks: "2M",
      q: "Distinguish **Worksheet** vs **Workbook**, and state which symbol MUST begin every Excel formula.",
      ans: "1. **Worksheet vs Workbook:** A **Worksheet** (`Sheet1`) is a single grid of cells; a **Workbook** (`.xlsx`) is the entire file containing one or more worksheets.\n2. Every Excel formula/function MUST begin with **`=`** (e.g. `=SUM(A1:A5)`)."
    },
    {
      id: "bca-cf-u4-s1-q2",
      level: "easy",
      marks: "2M",
      q: "Compare **Formula Bar (`fx`)** vs **Name Box**, and explain what a **Cell Range** like `B2:D6` means.",
      ans: "1. **Name Box:** Displays the active cell address (e.g. `B2`). **Formula Bar:** Displays/edits the true underlying formula even when the cell shows a computed result.\n2. **`B2:D6`:** Rectangular block covering columns `B`–`D` and rows `2`–`6` ($3 \\times 5 = 15$ cells)."
    },
    {
      id: "bca-cf-u4-s1-q3",
      level: "easy",
      marks: "2M",
      q: "What are **Column Freezing (`Freeze Panes`)** and the **AutoFill Handle** in Excel?",
      ans: "1. **Freeze Panes (`View → Freeze Panes`):** Pins header rows or first columns visibly on screen while scrolling down huge sheets.\n2. **AutoFill Handle:** Small bottom-right corner square dragged to repeat series (`Jan, Feb...`) or copy formulas cleanly across rows/columns."
    },
    {
      id: "bca-cf-u4-s1-q4",
      level: "easy",
      marks: "2M",
      q: "Match each scenario to an **Excel Chart Type**: Monthly Attendance Trend, Sales by Department, Budget Percentage Split, Study Hours vs GPA.",
      ans: "1. Monthly Trend $\\implies$ **Line Chart**.\n2. Sales by Department $\\implies$ **Column / Bar Chart**.\n3. Budget % Split $\\implies$ **Pie Chart**.\n4. Study Hours vs GPA $\\implies$ **XY Scatter Plot**."
    },
    {
      id: "bca-cf-u4-s1-q5",
      level: "medium",
      marks: "4M",
      q: "Compare **Relative (`A1`)**, **Absolute (`$A$1`)**, and **Mixed (`$A1` / `A$1`)** references during AutoFill.",
      ans: "1. **Relative (`A1`):** Shifts both column and row automatically when dragged.\n2. **Absolute (`$A$1`, press `F4`):** Locks both column and row—always points to the same fixed cell (e.g. `=B2*$E$1` for GST rate).\n3. **Mixed (`$A1` or `A$1`):** Locks either the column letter OR row number while letting the other side adjust (used in multiplication tables)."
    },
    {
      id: "bca-cf-u4-s1-q6",
      level: "medium",
      marks: "4M",
      q: "Write exact Excel formulas for rows `B2:D2` (3 subject marks): **(a) Total**, **(b) Average**, **(c) Highest of `B2:B10`**, and **(d) Pass/Fail (`>= 40`)**.",
      ans: "1. **Total:** `=SUM(B2:D2)`.\n2. **Average:** `=AVERAGE(B2:D2)`.\n3. **Highest in Column B:** `=MAX(B2:B10)`.\n4. **Pass/Fail Status:** `=IF(AVERAGE(B2:D2)>=40, \"PASS\", \"FAIL\")`."
    },
    {
      id: "bca-cf-u4-s1-q7",
      level: "medium",
      marks: "4M",
      q: "Compare **Sort**, **Filter**, **Data Validation**, and **Subtotal** under the Excel **Data** tab.",
      ans: "1. **Sort:** Reorders rows ascending/descending by values.\n2. **Filter (`Ctrl+Shift+L`):** Temporarily hides non-matching rows using column dropdown checkboxes.\n3. **Data Validation:** Prevents bad inputs at entry time (e.g. restricts marks strictly between `0` and `100` or dropdown list).\n4. **Subtotal:** Auto-inserts summary rows (`Sum/Count`) per sorted category."
    },
    {
      id: "bca-cf-u4-s1-q8",
      level: "hard",
      marks: "5M",
      q: "Compare **Data Validation**, **Protect Sheet**, and **Cell Formatting (Borders & Shading)** for building an error-proof Gradebook.",
      ans: "1. **Cell Formatting (Borders & Shading):** Adds bold borders, currency/percentage formats, and shaded header fills + Conditional Formatting (red highlight if `< 40`) for readability.\n2. **Data Validation:** Rejects impossible typos like `150` or text inside numeric marks cells.\n3. **Protect Sheet (`Review → Protect Sheet`):** Unlocks only input cells (`B2:D50`) while locking `SUM`/`IF` formula columns (`E:G`) with a password so formulas cannot be erased."
    },
    {
      id: "bca-cf-u4-s1-q9",
      level: "hard",
      marks: "5M",
      q: "How do you manage **Margins, Page Space & Printing** when a 14-column Excel report overflows horizontally across multiple pages?",
      ans: "1. Open `Page Layout` $\\to$ switch **Orientation** to **Landscape** and set **Margins** to **Narrow**.\n2. Set **Scale to Fit $\\to$ Width: 1 page** so all 14 columns fit cleanly inside one sheet width.\n3. Set **Print Titles $\\to$ Rows to repeat at top: `$1:$1`** so table headers repeat at the top of pages 2, 3, etc., and verify via `Ctrl + P` Print Preview."
    },
    {
      id: "bca-cf-u4-s1-q10",
      level: "hard",
      marks: "5M",
      q: "Describe 3 practical tasks **Microsoft Copilot in Excel** performs using natural-language prompts.",
      ans: "1. **Formula Authoring:** Generates & inserts `XLOOKUP`, `SUMIFS`, or `IF` columns from plain English descriptions.\n2. **Instant Insights & Outliers:** Summarizes top drivers, variance trends, and anomalies across thousands of rows without manual PivotTables.\n3. **Auto-Formatting & Charts:** Applies conditional color scales and inserts presentation-ready Column/Line charts in one click."
    }
  ],

  "bca-cf-u4-s2": [
    {
      id: "bca-cf-u4-s2-q1",
      level: "easy",
      marks: "2M",
      q: "Write shortcuts in MS PowerPoint to: **(a) Insert New Slide**, **(b) Start Slide Show from Beginning**, and **(c) Start from Current Slide**.",
      ans: "1. Insert New Slide: **`Ctrl + M`**.\n2. Start Slide Show from Slide 1: **`F5`**.\n3. Start Slide Show from Current Slide: **`Shift + F5`** (`Esc` exits; `B` blanks screen to Black)."
    },
    {
      id: "bca-cf-u4-s2-q2",
      level: "easy",
      marks: "2M",
      q: "Differentiate between **Slide Transitions** and **Object Animations**.",
      ans: "1. **Transitions:** Special visual effect played **between slides** when advancing from Slide $N$ to Slide $N+1$ (e.g. *Morph, Fade*).\n2. **Animations:** Motion applied to **individual elements inside a slide** (Entrance, Emphasis, Exit, Motion Paths)."
    },
    {
      id: "bca-cf-u4-s2-q3",
      level: "easy",
      marks: "2M",
      q: "What is the **6×6 Design Rule** for clean slide presentations, and name 3 items under the **Insert** tab?",
      ans: "1. **6×6 Rule:** Maximum ~6 bullets per slide and ~6 words per bullet for instant readability.\n2. **Insert Tab Items:** Pictures/Shapes, New Slide & Text Box/WordArt, Audio/Video Multimedia, Tables, Charts & Action Buttons."
    },
    {
      id: "bca-cf-u4-s2-q4",
      level: "easy",
      marks: "2M",
      q: "List the **4 Print Layout Options** inside `File → Print` in MS PowerPoint.",
      ans: "1. **Full Page Slides** (1 slide/sheet).\n2. **Notes Pages** (slide + speaker talking points).\n3. **Outline View** (text outline only, ink-saving).\n4. **Handouts** (2, 3, 4, 6, or 9 thumbnails per page—**3 Slides** prints writing lines!)."
    },
    {
      id: "bca-cf-u4-s2-q5",
      level: "medium",
      marks: "4M",
      q: "Explain the role of the **Master Slide (`Slide Master`)** when building a $30$-slide departmental deck.",
      ans: "1. **Central Template Hierarchy:** The top Parent Master under `View → Slide Master` controls global fonts, theme colors, footer page numbers, and logo coordinates.\n2. **One-Edit Consistency:** Placing or updating the college logo once on the Slide Master updates all $30+$ slides automatically without manual copy-paste misalignment."
    },
    {
      id: "bca-cf-u4-s2-q6",
      level: "medium",
      marks: "4M",
      q: "Describe all **5 Presentation Views** in MS PowerPoint (`Normal`, `Slide Sorter`, `Notes Page`, `Reading`, `Slide Show`).",
      ans: "1. **Normal View:** Main editing workspace (thumbnails + slide canvas + speaker notes).\n2. **Slide Sorter:** Grid overview for drag-and-drop reordering and bulk transition timings.\n3. **Notes Page:** Displays slide above formatted printable speaker script.\n4. **Reading View:** Full-window preview inside the taskbar window.\n5. **Slide Show (`F5`):** Full-screen audience delivery mode."
    },
    {
      id: "bca-cf-u4-s2-q7",
      level: "medium",
      marks: "4M",
      q: "What are **Action Buttons** (`Insert → Shapes → Action Buttons`) and **Animation Trigger Categories**?",
      ans: "1. **Action Buttons:** Pre-styled interactive icons (*Home, Back, Next, Info*) configured to hyperlink on click/hover to another slide, external webpage, or audio clip.\n2. **4 Animation Categories:** **Entrance** (appear), **Emphasis** (highlight in place), **Exit** (disappear), and **Motion Paths** (follow custom path)."
    },
    {
      id: "bca-cf-u4-s2-q8",
      level: "hard",
      marks: "5M",
      q: "Compare the **3 AI Presentation Tools**: **Microsoft Copilot**, **Canva Magic Design**, and **PowerPoint Speaker Coach**.",
      ans: "1. **Microsoft Copilot:** Converts an existing Word document (`Project.docx`) or prompt directly inside PowerPoint into structured slides with speaker notes.\n2. **Canva Magic Design:** Generates modern graphic/infographic slide decks from a topic prompt with export to `.pptx`.\n3. **Speaker Coach:** Listens to your live rehearsal via mic and scores **WPM pace, filler words (*\"um\"*), monotone pitch, and slide-reading alerts**."
    },
    {
      id: "bca-cf-u4-s2-q9",
      level: "hard",
      marks: "5M",
      q: "Explain the 3 multimedia options when inserting **Audio or Video** onto a PowerPoint slide (`Insert → Media`).",
      ans: "1. **Playback Timing:** Set *Automatically*, *In Click Sequence*, or *When Clicked On*.\n2. **Loop & Cross-Slide Play:** Toggle **Play Across Slides** for continuous background music across an event deck.\n3. **Trim & Embed vs Link:** Trim start/end timestamps cleanly inside PowerPoint and embed compressed `.mp4`/`.mp3` directly inside the `.pptx` so playback never breaks on classroom PCs."
    },
    {
      id: "bca-cf-u4-s2-q10",
      level: "hard",
      marks: "5M",
      q: "Why should a presenter avoid putting **100-word paragraphs** on slides, and how do **Notes Page + 3-Slides Handout** solve that problem?",
      ans: "1. **Cognitive Overload:** Audiences stop listening if forced to read dense text walls.\n2. **Slide Canvas vs Speaker Notes:** Keep slides crisp (`6×6` visuals) and place detailed explanations inside the **Notes Pane (`Notes Page View`)** for yourself via **Presenter View**.\n3. **Audience Handouts:** Print **3 Slides per Page Handouts** giving attendees visual anchors + blank lines to jot key notes."
    }
  ]
};

export default bcaCFAssignments;
