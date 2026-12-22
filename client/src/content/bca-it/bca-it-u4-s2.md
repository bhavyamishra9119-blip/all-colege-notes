# Encryption (Private vs. Public Key), HTTPS, Digital Signatures, Firewalls & IDS
> 🟠 **BCA UNIT–IV • SECTION 2** | **Syllabus:** Encryption, Public and Private Key Encryption, HTTP, HTTPs Secure Web document, Digital Signatures, Firewalls, Intrusion Detection Systems.

---

## 1. Encryption: Private Key (Symmetric) vs. Public Key (Asymmetric)
- **Encryption:** Scrambling readable **Plaintext** into unreadable **Ciphertext** using an algorithm and secret key (`Decryption` reverses it for authorized holders).

| Feature | Private Key (Symmetric) Encryption | Public Key (Asymmetric) Encryption |
| :--- | :--- | :--- |
| **Number of Keys** | **1 Shared Secret Key** used to BOTH encrypt AND decrypt | **2 Mathematically Linked Keys:** **Public Key** (openly shared) + **Private Key** (kept strictly secret) |
| **Encryption Speed** | **Very Fast** (bitwise XOR [Exclusive OR]/substitution rounds) — ideal for gigabytes of files/video | **100×–1,000× Slower** (modular exponentiation of huge primes) — ideal for short keys & signatures |
| **Key Distribution Problem** | **Hard!** How do Alice and Bob safely share the 1 secret key online first? | **Solved cleanly!** Alice encrypts with Bob's openly published Public Key; ONLY Bob's Private Key can decrypt |
| **Standard Algorithms** | **AES (128/256-bit)**, ChaCha20, **DES** (Data Encryption Standard, legacy) | **RSA** (Rivest–Shamir–Adleman), **ECC** (Elliptic Curve Cryptography), Diffie-Hellman |

---

## 2. HTTP vs. HTTPS (Secure Web Document) & Digital Signatures

| Criterion | HTTP (`Port 80`) | HTTPS (`HTTP Secure • Port 443`) |
| :--- | :--- | :--- |
| **Security Layer** | Plaintext HTTP directly over TCP (Transmission Control Protocol; `No encryption`) | HTTP encapsulated inside **TLS / SSL** (Secure Sockets Layer) cryptographic tunnel |
| **Confidentiality & Tampering** | ISP (Internet Service Provider), router, or Wi-Fi attacker can read/inject ads or steal passwords | End-to-end encrypted (`AES` session key exchanged via **TLS Certificates + Public Key**) + Browser Padlock |
| **Web Trust & SEO (Search Engine Optimization)** | Browsers warn *"Not Secure"*; blocked by payment/OAuth (Open Authorization) APIs (Application Programming Interfaces) | Required for banking, Google Sign-In, PCI (Payment Card Industry) compliance & search ranking |

### Digital Signatures (Proving Integrity + Authentication + Non-Repudiation)

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 DIGITAL SIGNATURE SIGNING &amp; VERIFICATION + NETWORK PERIMETER DEFENSE</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="185" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="22" width="336" height="140" rx="10" fill="#0f172a" stroke="#a855f7" stroke-width="2"/>
      <text x="188" y="46" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="800">Digital Signature (Integrity + Non-Repudiation)</text>
      <text x="188" y="72" text-anchor="middle" fill="#86efac" font-size="9.5" font-weight="700">1. Sender Signs:</text>
      <text x="188" y="90" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Doc → Hash (SHA-256) → Encrypt Hash with SENDER PRIVATE Key</text>
      <text x="188" y="114" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="700">2. Receiver Verifies:</text>
      <text x="188" y="132" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Decrypt Signature w/ SENDER PUBLIC Key == Recomputed Hash?</text>
      <text x="188" y="150" text-anchor="middle" fill="#d8b4fe" font-size="8.8">Match = Genuine &amp; Untampered!</text>

      <rect x="372" y="22" width="348" height="140" rx="10" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
      <text x="546" y="46" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="800">Firewall vs. Intrusion Detection System (IDS)</text>
      <text x="546" y="72" text-anchor="middle" fill="#fcd34d" font-size="9.5" font-weight="700">Firewall (Perimeter Gatekeeper — Preventive):</text>
      <text x="546" y="90" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Allows/Blocks packets by IP, Port (80/443/22), Stateful Rules</text>
      <text x="546" y="114" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="700">IDS (Alarm Sensor — Detective):</text>
      <text x="546" y="132" text-anchor="middle" fill="#cbd5e1" font-size="9.2">Inspects inside traffic patterns (Signature vs Anomaly) &amp; Alerts SOC</text>
      <text x="546" y="150" text-anchor="middle" fill="#38bdf8" font-size="8.8">NIDS (Network) + HIDS (Host) | IPS auto-blocks malicious flows</text>
    </svg>
  </div>
</div>

---

## 3. Firewalls & IDS
1. **Firewalls (Preventive Boundary Filter):** Placed between internal trusted LAN and untrusted Internet to enforce allow/deny rules:
   - **Packet-Filtering Firewall:** Fast static header check (Source/Dest IP [Internet Protocol] address, Port `22/80/443`).
   - **Stateful Inspection Firewall:** Tracks active TCP connection states (`SYN` [Synchronize] $\to$ `ESTABLISHED`) preventing fake unsolicited reply packets.
   - **Application / Proxy Firewall & NGFW (Next-Generation Firewall):** Inspects deep HTTP URLs (Uniform Resource Locators), SQLi (SQL [Structured Query Language] Injection) payloads, and blocks malware downloads.
2. **IDS (Detective Alarm):** Monitors live network/host activity for attacks that sneak *past* open firewall ports (like Port `443` SQL injection!):
   - **Deployment Scope:** **NIDS** (Network IDS — watches whole network segment via mirror tap) vs. **HIDS** (Host-based IDS — agent on individual server watching logs & file changes).
   - **Detection Engine:** **Signature-Based** (matches known exploit database, zero false positives, misses 0-days) vs. **Anomaly-Based** (learns normal baseline traffic & flags AI/statistical spikes — catches zero-day attacks!).
   - *Note:* An **IDS alerts**, whereas an **IPS (Intrusion Prevention System)** sits inline and **drops/blocks** malicious connections automatically!

---

### 🎓 Graded Worked Examples (Unit IV — Section 2)

<example level="easy" title="Easy: Contrasting Encryption vs. Digital Signature Key Ownership">
**Question:**
In Public Key Cryptography (`Alice → Bob`), which exact key (**Bob's Public**, **Bob's Private**, **Alice's Public**, or **Alice's Private**) is used for each step:
(a) Alice encrypts a confidential message so ONLY Bob can read it, and (b) Alice signs a PDF (Portable Document Format) contract so everyone can prove Alice signed it?

**Step-by-Step Solution:**
1. **(a) Confidentiality (`Only Bob reads`):** Alice encrypts with **Bob's Public Key** $\implies$ only **Bob's Private Key** can decrypt it.
2. **(b) Authentication & Non-Repudiation (`Alice signed it`):** Alice encrypts the document hash with **Alice's Private Key** $\implies$ anyone verifies using **Alice's Public Key**.
</example>

<example level="medium" title="Medium: How HTTPS Combines Asymmetric + Symmetric Encryption">
**Question:**
Why does **HTTPS** NOT encrypt an entire `500 MB` (Megabytes) movie download directly using slow **RSA Public Key** math, and how do **TLS Certificates** + **AES** solve it together?

**Step-by-Step Solution:**
1. **TLS Handshake (Asymmetric Step):** Browser verifies the server's signed **TLS Digital Certificate** and uses fast asymmetric key exchange (`RSA`/`ECDHE` — Elliptic Curve Diffie-Hellman Ephemeral) solely to agree upon a temporary **one-time Symmetric Session Key**.
2. **Bulk Transfer (Symmetric Step):** Both sides switch immediately to blazing-fast **AES-256 Symmetric Encryption** using that shared session key for every webpage, HTML document, and video chunk—getting **asymmetric trust AND symmetric speed**!
</example>

<example level="hard" title="Hard: Why Organizations Deploy BOTH a Stateful Firewall and an Anomaly-Based IDS">
**Question:**
A bank already blocks every unnecessary port on its **Stateful Firewall**, leaving only **HTTPS Port `443`** open for customers. A hacker launches an **SQL Injection** exploit inside a normal Port `443` login form. Explain why the Firewall allowed it and how an **NIDS / IPS** catches it.

**Step-by-Step Solution:**
1. **Why the Stateful Firewall Passed It:** From a port/session perspective, Port `443` is legitimately open and TCP state is `ESTABLISHED`—basic header firewalls inspect IP/port metadata, not malicious SQL payloads inside HTTPS forms.
2. **How IDS/IPS Catches It:** A **Signature + Anomaly NIDS/IPS** terminates/inspects permitted application payloads, recognizes the `' OR 1=1 --` exploit pattern (or unusual DB [Database] error spike), triggers a real-time **SOC** (Security Operations Center) security alert (IDS), and **blocks the attacker's IP inline** (IPS) before data leaks!
</example>
