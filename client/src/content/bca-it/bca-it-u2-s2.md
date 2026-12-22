# URLs, Domain Names, DNS, IP Addresses, Modems & Internet Protocols (Telnet, FTP, HTTP, TCP/IP)
> 🟡 **BCA UNIT–II • SECTION 2** | **Syllabus:** Understanding URL, Domain Name, DNS, IP Address, Modems and Types of Modem, Telnet, FTP, HTTP, TCP/IP.

---

## 1. Anatomy of a URL, Domain Name, DNS & IP Address
- **URL:** The unique web address of any resource on the Internet:
  `https://all-colege-notes.vercel.app:443/notes/bca?unit=1#kmap`
  1. **Scheme / Protocol:** `https://` (or `http://`, `ftp://`).
  2. **Domain / Hostname:** `all-colege-notes.vercel.app` (human-friendly name ending with **TLD** — Top-Level Domain, such as `.com`, `.org`, `.edu`, `.in`).
  3. **Port (optional):** `:443` (HTTPS default) or `:80` (HTTP default).
  4. **Path:** `/notes/bca` (exact server resource route).
  5. **Query String (`?key=val`) & Fragment (`#id`):** Dynamic parameters & page section anchor.

- **IP Address (Internet Protocol Address):** Numerical device address on a network:
  - **IPv4 (Internet Protocol version 4):** **32-bit** decimal octets (`192.168.1.10`, range `0–255` per octet, ~4.3 billion addresses).
  - **IPv6 (Internet Protocol version 6):** **128-bit** hexadecimal (`2001:0db8:85a3::8a2e:0370:7334`, solving IPv4 exhaustion).
- **DNS (Domain Name System — "Phonebook of the Internet"):** Automatically translates memorable **Domain Names** (`google.com`) into numerical **IP Addresses** (`142.250.190.78`) via Root $\to$ TLD (`.com`) $\to$ Authoritative DNS servers!

---

## 2. Modems & Types of Modems
- **Modem (`MOdulator–DEModulator`):** Hardware translating between digital computer bits (`0/1`) and analog/carrier transmission signals across phone copper, coaxial TV cable, or optical fiber lines.
  - **Modulation (TX — Transmit):** Digital computer bits $\to$ Analog/Carrier wave.
  - **Demodulation (RX — Receive):** Incoming Analog/Carrier wave $\to$ Digital bits.

| Modem Type | Medium & Characteristics | Typical Bandwidth & Role |
| :--- | :--- | :--- |
| **Dial-Up Modem (Internal PCI [Peripheral Component Interconnect] / External Serial)** | Uses voiceband telephone lines (`V.92` dial-up standard) | `56 Kbps` (Kilobits per second) legacy backup (blocks voice calls) |
| **DSL (Digital Subscriber Line) / ADSL (Asymmetric DSL) Modem** | Uses higher copper telephone frequencies above voiceband | `10–100 Mbps` (Megabits per second; asymmetric: faster download than upload) |
| **Cable Modem** | Connects to shared hybrid fiber-coaxial (HFC) TV cable (`DOCSIS` — Data Over Cable Service Interface Specification) | `100 Mbps – 1 Gbps` (Gigabits per second) |
| **Fiber ONT (Optical Network Terminal)** | Converts light pulses on `FTTH` (Fiber to the Home) glass fiber to Ethernet (`RJ-45` — Registered Jack 45 connector) | `300 Mbps – 10 Gbps` (ultra-low latency) |
| **Wireless Cellular Modem (`4G/5G` [fourth/fifth-generation] Dongle / MiFi)** | Uses SIM (Subscriber Identity Module) radio antennas to connect laptops over mobile towers | Portable wireless Internet anywhere |

---

## 3. Core Application & Transport Protocols (`Telnet`, `FTP`, `HTTP`, `TCP/IP`)

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 4-LAYER TCP/IP PROTOCOL SUITE &amp; WELL-KNOWN APPLICATION PORTS</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="185" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="24" y="20" width="692" height="36" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="370" y="42" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="800">4. Application Layer: HTTP (80) • HTTPS (443) • FTP (20/21) • Telnet (23) • SMTP (25) • DNS (53)</text>

      <rect x="24" y="64" width="692" height="34" rx="8" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="370" y="85" text-anchor="middle" fill="#86efac" font-size="11" font-weight="800">3. Transport Layer: TCP (Reliable, Connection-Oriented, Sequence+ACK)  |  UDP (Fast, Connectionless)</text>

      <rect x="24" y="106" width="692" height="34" rx="8" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="370" y="127" text-anchor="middle" fill="#d8b4fe" font-size="11" font-weight="800">2. Internet Layer: IPv4 / IPv6 Logical Addressing &amp; Packet Routing across Hop Routers (ICMP, ARP)</text>

      <rect x="24" y="146" width="692" height="28" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="370" y="164" text-anchor="middle" fill="#fcd34d" font-size="10.5" font-weight="800">1. Network Access (Link) Layer: Ethernet (MAC Address), Wi-Fi, Fiber Hardware Frames</text>
    </svg>
  </div>
</div>

| Protocol | Default Port | Function & Key Operational Distinction |
| :--- | :--- | :--- |
| **Telnet** (Teletype Network) | **`23`** | Remote virtual terminal login over network — sends **plaintext unencrypted text** (replaced by **SSH** [Secure Shell] Port `22` in production!) |
| **FTP (File Transfer Protocol)** | **`20` (Data), `21` (Control)** | Transfers files cleanly between Client & Server (`GET`/`PUT` commands); uses separate control & data TCP (Transmission Control Protocol) connections |
| **HTTP** | **`80`** (`443` HTTPS) | Stateless Client–Server Request/Response (`GET`, `POST`) fetching HTML pages, images & JSON (JavaScript Object Notation) APIs (Application Programming Interfaces) on the WWW (World Wide Web) |
| **TCP/IP Stack** | Transport / Internet | **TCP** guarantees ordered, lossless packet delivery (3-way handshake `SYN` [Synchronize] $\to$ `SYN-ACK` [Synchronize-Acknowledge] $\to$ `ACK` [Acknowledge]); **IP** routes packets by address |

---

### 🎓 Graded Worked Examples (Unit II — Section 2)

<example level="easy" title="Easy: Breaking Down a Full URL & Matching Protocol Ports">
**Question:**
Parse every segment of `http://campus.edu.in:8080/bca/notes.html?sem=1#unit2`, and write default ports for **HTTP**, **FTP**, and **Telnet**.

**Step-by-Step Solution:**
1. **URL Breakdown:**
   - **Scheme/Protocol:** `http` | **Host/Domain:** `campus.edu.in` | **Port:** `8080`
   - **Path:** `/bca/notes.html` | **Query:** `?sem=1` | **Fragment:** `#unit2`
2. **Protocol Ports:** HTTP = **`80`**, FTP = **`20` (Data) & `21` (Control)**, Telnet = **`23`**.
</example>

<example level="medium" title="Medium: How DNS Resolution & a Modem Work Together">
**Question:**
Explain step-by-step what happens when you type `wikipedia.org` in Chrome: how **DNS** resolves the address and what role your home **Modem** plays.

**Step-by-Step Solution:**
1. **DNS Lookup (Name $\to$ IP):** Browser checks local cache; if missing, queries your ISP's (Internet Service Provider's) Recursive Resolver $\to$ **Root Server (`.`)** $\to$ **`.org` TLD Server** $\to$ **`wikipedia.org` Authoritative Server**, returning its IPv4/IPv6 IP address.
2. **TCP + HTTP Request:** Computer establishes a **TCP 3-Way Handshake (`SYN`, `SYN-ACK`, `ACK`)** to that IP on Port `443` and sends an HTTP request.
3. **Modem Signal Translation:** Your home **DSL/Fiber ONT Modem** modulates outgoing binary Ethernet packets into analog/optical carrier signals toward the ISP, and demodulates incoming web pages back into digital bits for your PC.
</example>

<example level="hard" title="Hard: Comparing Telnet vs. SSH, FTP Two-Port Design & TCP vs. UDP">
**Question:**
(a) Why is **Telnet (`Port 23`)** dangerous on public Wi-Fi compared to **SSH (`Port 22`)**?
(b) Why does **FTP** open **two** ports (`21` and `20`), and why do **HTTP/FTP** run over **TCP** rather than **UDP** (User Datagram Protocol)?

**Step-by-Step Solution:**
1. **Telnet vs. SSH:** Telnet transmits every typed keystroke—including usernames and admin passwords—in **unencrypted plaintext**, enabling trivial packet sniffing (`Wireshark`), whereas **SSH** encrypts the entire remote shell session.
2. **FTP Dual Ports:** **Port `21` (Control)** remains open for interactive directory commands (`USER` login, `LIST` directory, `RETR` retrieve file), while **Port `20` (Data)** transfers bulky files independently without blocking control commands.
3. **TCP over UDP:** **HTTP** and **FTP** cannot tolerate missing bytes or scrambled file chunks—**TCP** provides sequence numbering, acknowledgments, and automatic retransmission of lost packets, unlike best-effort **UDP**.
</example>
