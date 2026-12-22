# The Internet, Intranet/Extranet, ISPs, Computer Networks & Topologies
> 🟢 **BCA UNIT–I • SECTION 2** | **Syllabus:** Internet Evolution, Basic Internet Terminology, Working of Internet: internet, intranet & extranet, Applications of Internet, Modes of Connecting to Internet, ISPs, Basics of Computer Network, Types of Networks, Types of Topologies.

---

## 1. Internet Evolution, Terminology & Working (`Internet` vs `Intranet` vs `Extranet`)
- **Internet Evolution:**
  - `1969`: **ARPANET** (Advanced Research Projects Agency Network — US Defense packet-switching precursor connecting 4 universities).
  - `1983`: Adoption of **TCP/IP** protocol suite (official birth of the modern Internet).
  - `1986`: **NSFNET** (National Science Foundation Network) academic backbone opened access nationwide.
  - `1989–1991`: Tim Berners-Lee at **CERN** (European Organization for Nuclear Research) invented the **World Wide Web** using **HTTP** (Hypertext Transfer Protocol), **HTML** (Hypertext Markup Language), and **URL** (Uniform Resource Locator), turning the Internet into a hyperlinked visual medium.
- **Core Terminology:** **Client** (device requesting service), **Server** (host serving pages/files), **Packet** (small chunk of routed data), **Bandwidth** (max data rate in `Mbps` — Megabits per second / `Gbps` — Gigabits per second), **Latency** (round-trip delay in `ms` — milliseconds), **ISP (Internet Service Provider)** (Tier 1 global carriers $\to$ Tier 2 regional $\to$ Tier 3 consumer ISPs like Jio, Airtel, AT&T).

| Scope Type | Access Audience | Security & Usage Example |
| :--- | :--- | :--- |
| **Internet** | **Public worldwide network** (open to everyone) | Unowned decentralized network of networks (Google, Wikipedia, E-Commerce) |
| **Intranet** | **Private internal organization only** (employees/students) | Protected by Firewalls & VPN (Virtual Private Network) (`university payroll`, internal HR [Human Resources] ERP) |
| **Extranet** | **Controlled external partners** (suppliers, vendors, dealers) | Secure login portal letting external partners view shared stock/orders |

- **Modes of Connecting to Internet:**
  1. **Dial-up (Legacy):** Phone line + audio modem (`56 Kbps` — Kilobits per second, blocks voice calls).
  2. **DSL (Digital Subscriber Line) / Cable Broadband:** Uses copper phone/coax lines (`10–300 Mbps`, always on).
  3. **Fiber-Optic (`FTTH` — Fiber to the Home):** Pulses laser light through glass strands (`100 Mbps – 10 Gbps`, ultra-low latency!).
  4. **Mobile Wireless (`4G LTE` — Long-Term Evolution / `5G`):** Cellular towers via SIM (Subscriber Identity Module) modem.
  5. **Satellite (`Starlink` / GEO — Geostationary Earth Orbit):** Covers remote oceans, mountains, and aircraft.

---

## 2. Types of Computer Networks (`PAN`, `LAN`, `MAN`, `WAN`)

| Network Type | Full Form | Geographic Span | Typical Tech & Examples |
| :--- | :--- | :--- | :--- |
| **PAN** | **Personal Area Network** | $1–10\text{ meters}$ | Bluetooth earbuds, smartwatch, USB tethering |
| **LAN** | **Local Area Network** | Room / Building / Campus ($\le 1\text{ km}$, kilometers) | Ethernet switches (`Cat6` — Category 6 twisted-pair cable) & Wi-Fi inside college labs/offices |
| **MAN** | **Metropolitan Area Network** | City-wide ($5–50\text{ km}$) | City cable TV fiber rings, inter-campus university links |
| **WAN** | **Wide Area Network** | Country / Continent / Global | **The Internet**, international banking ATM backbones |

---

## 3. Six Physical Network Topologies

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 COMPUTER NETWORK TOPOLOGIES (BUS • STAR • RING • MESH • TREE • HYBRID)</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 190" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="190" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="22" width="224" height="72" rx="9" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
      <text x="132" y="45" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">Bus Topology</text>
      <text x="132" y="64" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Single shared backbone cable + terminators</text>
      <text x="132" y="80" text-anchor="middle" fill="#f43f5e" font-size="8.8">Backbone cut stops ENTIRE network</text>

      <rect x="258" y="22" width="224" height="72" rx="9" fill="#0f172a" stroke="#22c55e" stroke-width="1.8"/>
      <text x="370" y="45" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">Star Topology (Modern LAN)</text>
      <text x="370" y="64" text-anchor="middle" fill="#cbd5e1" font-size="9.2">All nodes plug into central Switch / Hub</text>
      <text x="370" y="80" text-anchor="middle" fill="#22c55e" font-size="8.8">1 cable cut affects only 1 PC (Easy fix)</text>

      <rect x="496" y="22" width="224" height="72" rx="9" fill="#0f172a" stroke="#a855f7" stroke-width="1.8"/>
      <text x="608" y="45" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="800">Ring Topology</text>
      <text x="608" y="64" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Closed loop passing Token PC-to-PC</text>
      <text x="608" y="80" text-anchor="middle" fill="#d8b4fe" font-size="8.8">Zero collisions (FDDI / Token Ring)</text>

      <rect x="20" y="106" width="224" height="72" rx="9" fill="#0f172a" stroke="#f59e0b" stroke-width="1.8"/>
      <text x="132" y="129" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="800">Mesh Topology (High Reliability)</text>
      <text x="132" y="148" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Full Mesh: n(n−1)/2 dedicated cables</text>
      <text x="132" y="164" text-anchor="middle" fill="#f59e0b" font-size="8.8">Zero single-point failure • Expensive</text>

      <rect x="258" y="106" width="224" height="72" rx="9" fill="#0f172a" stroke="#06b6d4" stroke-width="1.8"/>
      <text x="370" y="129" text-anchor="middle" fill="#67e8f9" font-size="11" font-weight="800">Tree (Hierarchical) Topology</text>
      <text x="370" y="148" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Root switch linking multiple Star branches</text>
      <text x="370" y="164" text-anchor="middle" fill="#67e8f9" font-size="8.8">Multi-floor campus &amp; department wings</text>

      <rect x="496" y="106" width="224" height="72" rx="9" fill="#0f172a" stroke="#ec4899" stroke-width="1.8"/>
      <text x="608" y="129" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="800">Hybrid Topology</text>
      <text x="608" y="148" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Combines Star + Ring + Mesh wings</text>
      <text x="608" y="164" text-anchor="middle" fill="#f9a8d4" font-size="8.8">Flexible real-world enterprise WANs</text>
    </svg>
  </div>
</div>

---

### 🎓 Graded Worked Examples (Unit I — Section 2)

<example level="easy" title="Easy: Classifying Networks (PAN, LAN, MAN, WAN) & Topologies">
**Question:**
Classify each network by size (**PAN, LAN, MAN, WAN**) and recommend the ideal topology for a **30-PC college computer lab**:
(a) Wireless earbuds paired to a laptop, (b) University campus across 5 city blocks connected by municipal fiber, (c) Worldwide Internet connecting continents.

**Step-by-Step Solution:**
1. **(a) Earbuds + Laptop:** **PAN** (Bluetooth short-range $\le 10\text{ m}$ — meters).
2. **(b) City Campus Interconnect:** **MAN** (spanning multiple kilometers across a city).
3. **(c) Worldwide Internet:** **WAN** (global interconnection).
4. **30-PC Lab Topology:** **Star Topology** via a central 48-port Gigabit Switch—easy fault isolation, fast Ethernet, and adding a PC never disrupts the other 29.
</example>

<example level="medium" title="Medium: Calculating Mesh Topology Cable Count & Comparing Internet/Intranet/Extranet">
**Question:**
(a) How many dedicated bidirectional links are needed to wire **8 Core Routers** in a **Full Mesh Topology**?
(b) Contrast how an airline uses an **Internet**, **Intranet**, and **Extranet**.

**Step-by-Step Solution:**
1. **Full Mesh Cable Formula (where $n$ = total number of network devices/nodes; here $n = 8$):**
   $$\text{Links} = \frac{n(n - 1)}{2} = \frac{8 \times 7}{2} = \mathbf{28\text{ links}}$$
2. **Airline Network Scopes:**
   - **Internet:** Public flight search & booking site open to passengers globally.
   - **Intranet:** Private crew rosters & aircraft maintenance manuals accessible only to employees behind VPN.
   - **Extranet:** Controlled supply portal letting external catering & Boeing parts vendors check schedules.
</example>

<example level="hard" title="Hard: Selecting ISP Tier & Internet Access Modes for Bandwidth vs. Latency">
**Question:**
Compare **Dial-up**, **DSL**, **Fiber (`FTTH`)**, and **Satellite** connections on bandwidth and latency, and explain the **3-Tier ISP Hierarchy** that routes packets from your phone to a distant server.

**Step-by-Step Solution:**
1. **Access Modes:** Dial-up (`56 Kbps`, analog voice tie-up) < DSL (`10–100 Mbps`, distance-sensitive copper) < **Fiber FTTH (`1–10 Gbps`, $<10\text{ ms}$ optical glass, best!)**; GEO Satellite has high reach (`50–200 Mbps`) but higher `40–600 ms` round-trip sky latency.
2. **3-Tier ISP Routing Hierarchy:**
   - **Tier 3 ISP (Local Access):** Jio/Airtel delivers fiber/5G right to your home router.
   - **Tier 2 ISP (Regional Peering):** Buys transit from Tier 1 and exchanges domestic traffic at Internet Exchange Points (`IXPs`).
   - **Tier 1 ISP (Global Backbone):** Owns transoceanic subsea fiber cables and exchanges traffic globally settlement-free (**Peering**).
</example>
