# Privacy, Principles of Security, Threats & Computer Attacks
> 🟠 **BCA UNIT–IV • SECTION 1** | **Syllabus:** Introduction, Principles of Security, Computer Security, Types of Computer Attacks, Security Threats.

---

## 1. Introduction & Principles of Security (CIA [Confidentiality, Integrity, Availability] Triad + AAA [Authentication, Authorization, Accounting])
- **Computer & Information Security:** Protecting hardware, software, networks, and sensitive user data against unauthorized disclosure, tampering, theft, or service disruption.
- **Privacy vs. Security:** **Security** safeguards data from unauthorized access; **Privacy** governs an individual's legal and personal control over *how* their authorized personal data is collected, shared, and stored.

| Principle of Security | Definition & Goal | Real-World Safeguard Mechanism |
| :--- | :--- | :--- |
| **Confidentiality** | Data remains **secret** — accessible ONLY to authorized users (`No snooping`) | Encryption (`AES` [Advanced Encryption Standard], `TLS` [Transport Layer Security]), strong Passwords, `Bcc` (Blind Carbon Copy) |
| **Integrity** | Data remains **accurate & unaltered** during transit or storage (`No tampering`) | Cryptographic Hashing (`SHA-256` — Secure Hash Algorithm 256-bit), Digital Signatures |
| **Availability** | Systems & data stay **accessible reliably** whenever authorized users need them | Cloud Backups, Redundant Servers, DDoS (Distributed Denial of Service) Mitigation |
| **Authentication** | Proves **who you really are** before granting access | Passwords + **2FA** (Two-Factor Authentication) / **MFA** (Multi-Factor Authentication), Biometrics, Digital Certificates |
| **Non-Repudiation** | Sender **cannot falsely deny** having sent/signed a transaction later | Digital Signatures + Immutable Audit Logs |

<div class="visual-enrichment-card">
  <div class="visual-card-header">📐 PRINCIPLES OF COMPUTER SECURITY (CIA TRIAD) &amp; ATTACK TAXONOMY</div>
  <div class="visual-diagram-container">
    <svg width="100%" viewBox="0 0 740 185" xmlns="http://www.w3.org/2000/svg">
      <rect width="740" height="185" rx="12" fill="#0b1220" stroke="#1e293b" stroke-width="1.5"/>

      <rect x="20" y="22" width="218" height="140" rx="10" fill="#0f172a" stroke="#22c55e" stroke-width="2"/>
      <text x="129" y="46" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">CIA Triad + Auth</text>
      <text x="129" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9.5">• Confidentiality (Encryption)</text>
      <text x="129" y="90" text-anchor="middle" fill="#cbd5e1" font-size="9.5">• Integrity (Hashing / DigSign)</text>
      <text x="129" y="110" text-anchor="middle" fill="#cbd5e1" font-size="9.5">• Availability (Backups / Redund.)</text>
      <text x="129" y="132" text-anchor="middle" fill="#22c55e" font-size="9.2" font-weight="700">+ Authentication &amp; Non-Repudiation</text>

      <rect x="254" y="22" width="224" height="140" rx="10" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
      <text x="366" y="46" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="800">Passive vs. Active Attacks</text>
      <text x="366" y="70" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-weight="700">Passive (Listen Only — No Edit):</text>
      <text x="366" y="88" text-anchor="middle" fill="#cbd5e1" font-size="9">Eavesdropping, Traffic Analysis</text>
      <text x="366" y="112" text-anchor="middle" fill="#fda4af" font-size="9.5" font-weight="700">Active (Alter / Disrupt):</text>
      <text x="366" y="132" text-anchor="middle" fill="#cbd5e1" font-size="9">Masquerade, Replay, MITM, DoS/DDoS</text>

      <rect x="494" y="22" width="226" height="140" rx="10" fill="#0f172a" stroke="#ec4899" stroke-width="2"/>
      <text x="607" y="46" text-anchor="middle" fill="#f9a8d4" font-size="11.5" font-weight="800">Security Threats (Malware)</text>
      <text x="607" y="70" text-anchor="middle" fill="#cbd5e1" font-size="9.5">• Virus (Attaches to Host File)</text>
      <text x="607" y="88" text-anchor="middle" fill="#cbd5e1" font-size="9.5">• Worm (Self-Spreads via Network)</text>
      <text x="607" y="106" text-anchor="middle" fill="#cbd5e1" font-size="9.5">• Trojan (Disguised Legit App)</text>
      <text x="607" y="128" text-anchor="middle" fill="#ec4899" font-size="9.2" font-weight="700">• Ransomware • Spyware • Phishing</text>
    </svg>
  </div>
</div>

---

## 2. Types of Computer Attacks (`Passive` vs. `Active`)
1. **Passive Attacks (Hard to detect, target Confidentiality):** Attacker silently monitors network packets **without changing data**.
   - **Eavesdropping / Packet Sniffing:** Reading unencrypted HTTP (Hypertext Transfer Protocol)/Telnet passwords on open Wi-Fi.
   - **Traffic Analysis:** Observing message frequency, timing, and endpoints even if packets are encrypted.
2. **Active Attacks (Target Integrity, Availability & Authentication):** Attacker alters, injects, or blocks live traffic.
   - **Masquerade (Spoofing):** Impersonating a trusted identity/bank email (**Phishing**).
   - **Replay Attack:** Re-sending an intercepted legitimate login token or bank command later.
   - **Man-in-the-Middle (MITM):** Sitting secretly between Alice and Bob to read & modify messages both ways.
   - **Denial of Service (`DoS`) / `DDoS`:** Flooding a server with millions of bogus botnet requests so real users cannot access it (destroys **Availability**).

---

## 3. Major Security Threats & Malware Taxonomy

| Threat / Malware Type | Propagation / Disguise Mechanism | Primary Impact |
| :--- | :--- | :--- |
| **Computer Virus** | Attaches onto clean host `.exe`/macro files; activates when **user opens file** | Corrupts files, slows OS (Operating System), modifies boot sectors |
| **Worm** | **Standalone program** self-replicating automatically across networks without human click! | Exhausts network bandwidth & memory (`WannaCry`) |
| **Trojan Horse** | Disguises as useful free software (e.g. "Free Crack / Game") without self-replicating | Opens hidden **Backdoors** for remote hackers |
| **Ransomware** | Encrypts all local files & demands cryptocurrency ransom for decryption key | Total operational paralysis (`3-2-1` offsite backups [3 copies, 2 media types, 1 offsite] defeat it!) |
| **Spyware / Keylogger** | Secretly logs keystrokes, screenshots, and browsing history | Steals passwords, banking PINs (Personal Identification Numbers) & private data |
| **Phishing & Social Eng.** | Fake emails/SMS (Short Message Service) tricking users into handing over OTPs (One-Time Passwords) or passwords | Account takeover & identity theft |

---

### 🎓 Graded Worked Examples (Unit IV — Section 1)

<example level="easy" title="Easy: Mapping Scenarios to Confidentiality, Integrity, and Availability">
**Question:**
State which CIA Triad principle (**Confidentiality**, **Integrity**, or **Availability**) is violated in each incident:
(a) Hackers flood a college result website with 5 million bot requests crashing it on exam result day.
(b) A student's `C+` grade is secretly modified to `A+` in transit over an unencrypted link.
(c) A hospital leaks 10,000 patients' medical reports publicly on the web.

**Step-by-Step Solution:**
1. **(a) Result Website Crash (DDoS) $\implies$ Availability** violated (authorized students cannot access online services).
2. **(b) Secret Grade Tampering $\implies$ Integrity** violated (data was altered improperly).
3. **(c) Public Leak of Private Reports $\implies$ Confidentiality** violated (unauthorized disclosure).
</example>

<example level="medium" title="Medium: Differentiating Virus vs. Worm vs. Trojan Horse">
**Question:**
Compare **Computer Virus**, **Worm**, and **Trojan Horse** on self-replication, host-file dependency, and user trigger requirement.

**Step-by-Step Solution:**
1. **Virus:** Needs a **host file** (`.exe`/`.docm`) and **human action** (opening the infected file) to spread & infect other local files.
2. **Worm:** **Standalone** executable needing **no host file** and **no human click**—automatically exploits OS/network ports to spread exponentially across LANs (Local Area Networks)/Internet.
3. **Trojan Horse:** Does **not self-replicate**; relies on tricking the user into installing it disguised as useful software (`crack.exe`), silently opening a hacker backdoor.
</example>

<example level="hard" title="Hard: Comparing Passive vs. Active Attacks & Defeating Ransomware">
**Question:**
(a) Explain why **Passive Attacks** are harder to detect than **Active Attacks**, and which one violates **Confidentiality** vs. **Integrity**.
(b) Outline a 4-step defense strategy that stops **Ransomware** from forcing a company to pay ransom.

**Step-by-Step Solution:**
1. **Passive vs. Active:** Passive attacks (*Sniffing/Traffic Analysis*) leave zero altered bytes or crashes (`Confidentiality` loss, best stopped beforehand via **Encryption**). Active attacks (*MITM/Modification/DDoS*) leave tampered packets or downed servers (`Integrity`/`Availability` loss, detected by **IDS [Intrusion Detection System] & Checksums**).
2. **4-Step Anti-Ransomware Strategy:**
   - **Immutable Offsite 3-2-1 Backups:** Restore cleanly without paying a single rupee!
   - **Email & Endpoint Filtering:** Block fake `.docm`/`.exe` phishing payloads and patch OS ports against Worms.
   - **Least Privilege & MFA:** Standard user accounts prevent system-wide encryption takeover.
   - **Network Segmentation:** Isolate infected PCs so malware cannot spread laterally.
</example>
