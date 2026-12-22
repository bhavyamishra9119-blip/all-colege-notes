# Computer Memory & Access Hierarchy (Random Access, Sequential Access & Cache)
> 🟢 **BCA UNIT–I • SECTION 2** | **Syllabus:** Memory and its types — Random access, Sequential access, Cache memory.

---

## 1. What is Computer Memory & the Memory Hierarchy?
- **Computer Memory** is the electronic workspace inside a computer that holds instructions, active program variables, and stored files either temporarily (volatile) or permanently (non-volatile).
- **Fundamental Trade-off:** Fast memory (Registers / Cache) is expensive per gigabyte and small in capacity, whereas slower storage (**HDD (Hard Disk Drive)** / Tape) is cheap and holds terabytes. Systems organize memory into a **tiered pyramid** balancing speed and cost.

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 MEMORY HIERARCHY &amp; ACCESS LATENCY PYRAMID</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 720 225" xmlns="http://www.w3.org/2000/svg">
      <rect width="720" height="225" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <!-- Tiers -->
      <polygon points="360,20 420,56 300,56" fill="#0f172a" stroke="#f43f5e" stroke-width="2"/>
      <text x="360" y="48" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="800">Registers</text>

      <polygon points="295,62 425,62 455,96 265,96" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="360" y="84" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="800">Cache Memory (L1 / L2 / L3)</text>

      <polygon points="260,102 460,102 495,138 225,138" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="360" y="125" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="800">Primary RAM (Random Access)</text>

      <polygon points="220,144 500,144 540,180 180,180" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="360" y="167" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="800">Secondary SSD / HDD / Optical</text>

      <polygon points="175,186 545,186 585,212 135,212" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="360" y="203" text-anchor="middle" fill="#d8b4fe" font-size="10" font-weight="800">Sequential Tape Archive</text>

      <!-- Side Annotations -->
      <line x1="65" y1="30" x2="65" y2="205" stroke="#22d3ee" stroke-width="2"/>
      <polygon points="60,36 65,24 70,36" fill="#22d3ee"/>
      <text x="78" y="42" fill="#67e8f9" font-size="10" font-weight="700">Faster Speed (&lt; 1 ns)</text>
      <text x="78" y="56" fill="#94a3b8" font-size="9">Higher Cost / GB</text>

      <line x1="645" y1="30" x2="645" y2="205" stroke="#ec4899" stroke-width="2"/>
      <polygon points="640,198 645,210 650,198" fill="#ec4899"/>
      <text x="630" y="192" text-anchor="end" fill="#f9a8d4" font-size="10" font-weight="700">Larger Capacity (TB)</text>
      <text x="630" y="206" text-anchor="end" fill="#94a3b8" font-size="9">Lower Cost / GB</text>
    </svg>
  </div>
</div>

---

## 2. Random Access vs. Sequential Access Memory
- **Access Method** defines *how long* it takes to reach a target memory location based on its physical address.

| Feature | Random Access Memory (Direct Addressing) | Sequential Access Memory (Linear Scanning) |
| :--- | :--- | :--- |
| **How Data is Reached** | Jumps **directly** to any address in constant time $O(1)$ using row/column decoders | Must pass through **every preceding record** one-by-one from the start |
| **Access Time** | Uniform & ultra-fast (nanoseconds for RAM) regardless of address location | Variable & slow (seconds to minutes) depending on position along the tape |
| **Primary Hardware** | **RAM** (**SRAM** — Static RAM, **DRAM** — Dynamic RAM), **ROM (Read-Only Memory)** (**PROM** — Programmable ROM, **EPROM** — Erasable PROM, **EEPROM** — Electrically Erasable PROM), **Cache**, **SSDs** | **Magnetic Tapes** (**LTO — Linear Tape-Open** Cartridges), Cassette Reels |
| **Best Use Case** | Active **OS (Operating System)** execution, applications, databases, real-time processing | Long-term cold archival backups (banks, government, film studios) |

### Sub-Types of Random Access Semiconductor Memory
1. **RAM (Volatile):** Loses stored contents when power switches off.
   - **SRAM:** Uses 6-transistor flip-flop latches; needs **no refresh**, ultra-fast, expensive — used inside **CPU Cache**.
   - **DRAM:** Uses 1 transistor + 1 leaky capacitor per bit; must be **refreshed every few milliseconds**, dense & cheaper — used as **Main System RAM** (`DDR4` / `DDR5` — Double Data Rate generation 4/5).
2. **ROM (Non-Volatile):** Keeps permanent firmware (`BIOS` — Basic Input/Output System / `UEFI` — Unified Extensible Firmware Interface bootloader) intact without power.
   - **Masked ROM:** Burned permanently during chip factory manufacturing.
   - **PROM:** One-time programmable by user via fuse burning (`PROM Burner`).
   - **EPROM:** Erased cleanly with intense **UV (Ultraviolet) Light** via a quartz window and reprogrammed.
   - **EEPROM / Flash:** Electrically erased byte-by-byte or block-by-block without removing the chip.

---

## 3. Cache Memory & Hit Ratio Analysis
- **Cache Memory:** A small, ultra-fast **SRAM** buffer placed directly between the **CPU** and **Main DRAM** to bridge the massive speed gap (CPU runs in $< 0.5\text{ ns}$ (nanoseconds) while DRAM takes $\sim 60\text{ ns}$).
- **Principle of Locality of Reference:**
  1. **Temporal Locality:** Recently accessed instructions/variables (like loop counters) are likely to be needed again *soon*.
  2. **Spatial Locality:** Addresses physically adjacent to the current address (like elements of an array) are likely to be accessed next.
- **Three Cache Levels:**
  - **L1 (Level 1) Cache:** Smallest ($32\text{ KB}–128\text{ KB}$ per core, where $\text{KB}$ = Kilobytes), fastest (~$1\text{ ns}$), inside each CPU core (split into L1-Instruction & L1-Data).
  - **L2 (Level 2) Cache:** Medium ($256\text{ KB}–2\text{ MB}$ per core, where $\text{MB}$ = Megabytes), ~3–5 ns latency.
  - **L3 (Level 3) Cache:** Shared across all CPU cores ($8\text{ MB}–64\text{ MB}+$), ~10–15 ns latency.

- **Key Performance Metrics:**
  - **Cache Hit:** Requested data is found inside Cache $\implies$ fast retrieval with cache access time $T_{\text{cache}}$.
  - **Cache Miss:** Data absent from Cache $\implies$ CPU stalls to fetch the entire **cache line** from slower Main RAM with access time $T_{\text{ram}}$.
  - **Hit Ratio Formula:**
    $$\text{Hit Ratio }(h) = \frac{\text{Number of Cache Hits}}{\text{Total Memory Accesses (Hits + Misses)}}$$
  - **Average Memory Access Time ($T_{\text{avg}}$):**
    $$T_{\text{avg}} = h \cdot T_{\text{cache}} + (1 - h) \cdot (T_{\text{cache}} + T_{\text{ram}})$$

---

### 🎓 Graded Worked Examples (Unit I — Section 2)

<example level="easy" title="Easy: Comparing SRAM vs DRAM vs Sequential Magnetic Tape">
**Question:**
Classify **SRAM**, **DRAM**, and **Magnetic Tape** by access method, volatility, and primary use inside a computer system.

**Step-by-Step Solution:**
1. **SRAM:** Random Access, **Volatile**, uses flip-flops without refresh; fastest & costliest $\implies$ used for **L1/L2/L3 CPU Cache**.
2. **DRAM:** Random Access, **Volatile**, uses capacitors requiring periodic refresh; high density $\implies$ used for **Main System Memory (8–32 GB)**.
3. **Magnetic Tape:** **Sequential Access**, **Non-Volatile**, requires linear winding to reach records $\implies$ used for **offline enterprise archival backups**.
</example>

<example level="medium" title="Medium: Calculating Cache Hit Ratio & Miss Percentage">
**Question:**
During execution of a sorting program, the CPU issues $500$ memory read requests. Out of these, $460$ requests are satisfied directly by L1/L2 Cache, while $40$ require fetching from Main RAM. Compute the **Hit Ratio**, **Hit Percentage**, and **Miss Ratio**.

**Step-by-Step Solution:**
1. **Identify Counts:** $\text{Hits} = 460$, $\text{Misses} = 40$, $\text{Total Accesses} = 460 + 40 = 500$.
2. **Compute Hit Ratio:**
   $$h = \frac{460}{500} = 0.92 \quad (92\%)$$
3. **Compute Miss Ratio ($m$):**
   $$m = 1 - h = 1 - 0.92 = 0.08 \quad (8\%)$$
</example>

<example level="hard" title="Hard: Computing Average Memory Access Time with Cache">
**Question:**
A system has an L1 Cache access time $T_{\text{cache}} = 2\text{ ns}$ and Main RAM access time $T_{\text{ram}} = 50\text{ ns}$. If the Cache Hit Ratio is $h = 0.90$, calculate the **Average Memory Access Time ($T_{\text{avg}}$)** (assuming cache is checked first before RAM on a miss).

**Step-by-Step Solution:**
1. **Write Formula:** On a hit (probability $h$), CPU pays only $T_{\text{cache}}$. On a miss (probability $1 - h$), CPU pays $T_{\text{cache}} + T_{\text{ram}}$:
   $$T_{\text{avg}} = h \cdot T_{\text{cache}} + (1 - h) \cdot (T_{\text{cache}} + T_{\text{ram}})$$
2. **Substitute Given Values:** $h = 0.90$, $1 - h = 0.10$, $T_{\text{cache}} = 2\text{ ns}$, $T_{\text{ram}} = 50\text{ ns}$:
   $$T_{\text{avg}} = (0.90 \times 2) + (0.10 \times (2 + 50))$$
3. **Compute Final Latency:**
   $$T_{\text{avg}} = 1.8 + (0.10 \times 52) = 1.8 + 5.2 = 7.0\text{ ns}$$
</example>
