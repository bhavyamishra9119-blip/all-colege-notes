> 🟢 **EXAM WEIGHTAGE:** 24 - 28 Marks | Strictly Aligned with Official 2026–27 Curriculum

(A) Search Engine Three-Stage Pipeline
WWW Pages
Billions of URLs

##### 1. Web Crawler

Spiders Fetch HTML

##### 2. Indexer

Inverted Index DB

##### 3. Rank Engine

PageRank & Score
SERP (Search Engine Results Page)
User Results
(B) Web-Casting Architecture (Live Encoding → Streaming Server / CDN → Multi-Client Delivery)
Media Source
Camera / Mic /
News Publisher
Encoder
Compress (H.264)
RTMP Ingest
Streaming / CDN
HLS / DASH / Multicast
Push & Edge Caching
Viewer 1 (Desktop)
Viewer 2 (Mobile)
Viewer N (Smart TV)

> 🖼️ **Figure 7: (A) Search Engine three-stage indexing and retrieval pipeline; (B) Web-Casting media encoding and**

multi-client CDN distribution architecture.

> 📊 **Table 10: Comparison Matrix — Pull Technology vs. Push Technology (Web-Casting)**

Feature Pull Technology (Standard Browsing) Push Technology (Web-Casting)
Initiated By Client (user explicitly requests a URL) Server (automatically delivers updates to
subscribers)
User Effort Active searching, clicking, or manual
refreshing
One-time subscription; passive real-time
reception
Timeliness Data is fetched only when user checks Near real-time / instant delivery
Network
Examples
Standard HTTP GET webpage loading,
search queries
Live webinars, breaking news alerts, stock
tickers, WebSockets

### 9. High-Yield Quick-Revision Cheat Sheet


> 📊 **Table 11: Must-Memorize Web Protocols, Full Forms & Default TCP/UDP Port Numbers**

Protocol Full Form Default Port Primary Role
HTTP Hypertext Transfer Protocol 80 (TCP) Unencrypted web page transfer
HTTPS Hypertext Transfer Protocol
Secure
443 (TCP/UDP) TLS-encrypted secure web transfer
DNS Domain Name System 53 (UDP/TCP) Translates domain names to IP
addresses
FTP File Transfer Protocol 20 / 21 (TCP) File upload & download between hosts
SMTP Simple Mail Transfer Protocol 25 / 587
(TCP)
Sending outgoing emails
POP3 /
IMAP
Post Office / Internet Message
Access
110 / 143 Retrieving emails from mail server
SSH Secure Shell 22 (TCP) Encrypted remote terminal login
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes


#### 9.1 Rapid-Fire Exam Facts & Key Anchors

- **Key Pioneers & Years:** 1969 (ARPANET), 1983 (TCP/IP & DNS), 1989–1991 (Tim Berners-Lee
invents WWW, HTML, HTTP, URL at CERN), 1993 (NCSA Mosaic graphical browser), 1994 (W3C
founded).
- **Core Acronyms:** URL (Uniform Resource Locator), ISP (Internet Service Provider), DNS
(Domain Name System), W3C (World Wide Web Consortium), DOM (Document Object Model),
SERP (Search Engine Results Page), CDN (Content Delivery Network), RSS (Really Simple
Syndication).
- **HTTP Status Mnemonic:** 1xx = Info, 2xx = Success (200), 3xx = Redirect (301/302), 4xx =
Client's Fault (403/404), 5xx = Server's Fault (500/503).
- **Search Engine Pipeline:** Crawling (Spiders) → Indexing (Inverted Index) → Ranking
(Relevance/PageRank) → SERP.

> 📊 **Table 12: Top 10 Unit-I University Exam Traps & Common Mistakes to Avoid**

#
Common Mistake /
Exam Trap Why It Loses Marks Exam-Accurate Answer
1 Writing that Internet and
WWW are the same
Confuses physical network
infrastructure with one application
running on it.
Internet = global TCP/IP hardware
network; WWW = hypertext service over
it.
2 Crediting Tim Berners-
Lee with inventing the
Internet
Historically incorrect (ARPANET
existed 20 years earlier).
Berners-Lee invented the World Wide
Web (1989), not the Internet.
3 Confusing a Web
Browser with a Search
Engine
Chrome/Firefox are client software;
Google/Bing are remote websites.
Browser = software that renders URLs;
Search Engine = web service indexing
pages.
4 Calling HTTP a "stateful"
protocol because logins
work
HTTP itself is strictly stateless;
cookies/sessions maintain login
state.
Always state HTTP is stateless, using
cookies/sessions for state persistence.
5 Using HTTP GET for
passwords or sensitive
forms
GET exposes form values directly
in the URL bar and server logs!
Always use POST over HTTPS for
credentials and sensitive data.
6 Swapping 404 and
500 status code
meanings
4xx = client-side request problem;
5xx = server-side crash/failure.
404 Not Found (Client Error); 500
Internal Server Error (Server
Error).
7 Forgetting default HTTP
vs. HTTPS ports
Frequently tested in 2-mark MCQs (Multiple Choice Questions)
and viva questions.
HTTP = Port 80; HTTPS = Port 443;
DNS = Port 53.
8 Confusing a Web Server
with a Database Server
Web servers handle HTTP;
databases store/query structured
records.
Web server (Apache/Nginx) serves
HTTP; dynamic sites connect it to a DB
(MySQL).
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes

#
Common Mistake /
Exam Trap Why It Loses Marks Exam-Accurate Answer
9 Describing Web-Casting
as "Pull-only" browsing
Classic webcasting exemplifies
Push / Streaming broadcast
delivery.
Contrast traditional Pull browsing against
subscription/live Push webcasting.
10 Writing HTML/CSS/JS as
"server-only" languages
Standard HTML, CSS, and
browser JS are parsed and
rendered on the client.
Browser rendering engine parses
HTML/CSS; server runs
PHP/Node/Java/Python.
Exam Presentation Checklist (Full-Marks Strategy for Web Technologies)
Architecture Questions (Browsers, Web Servers, Search Engines, Web-Casting): Always sketch
the clean labeled block diagram (e.g., Client → DNS → Web Server → App Server/DB, or Crawler →
Indexer → Ranker) before listing bulleted explanations.
- **HTTP Protocol Questions:** Explicitly write out a sample 4-line GET request and 200 OK response
message (showing the blank line!) and include a compact table of GET vs. POST and status code
classes (1xx–5xx).
Comparison Questions (Internet vs. WWW, Web 1.0–3.0, Push vs. Pull): Always present answers
in a crisp side-by-side tabular matrix with named comparison criteria rather than loose paragraphs.
- **Unit-I:** Fundamentals of Web Technologies • B.Tech Exam-Ready Study Notes

---

#### 💻 Written Code Example & Layout: Semantic Search Engine Meta Tags & JSON-LD (JavaScript Object Notation for Linked Data) Structured Data

<!-- Semantic Search Engine Meta Tags & JSON-LD Structured Data -->
```html
<head>
    <!-- Open Graph for Social Sharing -->
    <meta property="og:title" content="Web Engineering Course Notes">
    <meta property="og:type" content="article">
    <meta property="og:image" content="https://example.com/thumb.jpg">

    <!-- Schema.org JSON-LD for Search Engine Knowledge Graphs -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@type": "Course",
      "name": "Fundamentals of Web Technologies",
      "description": "Comprehensive B.Tech First Year curriculum.",
      "provider": { "@type": "CollegeOrUniversity", "name": "B.Tech University" }
    }
    </script>
</head>
```

**Visual Rendered Behavior:**
<div class='pdf-callout' style='background: #f0fdf4; border-left-color: #16a34a;'>🌐 <strong>Browser Output:</strong> Enables rich snippets, search engine knowledge card inclusion, and customized social media preview cards on platforms like LinkedIn and Twitter.</div>

> 📌 **IMPORTANT NOTES & EXAM HIGHLIGHTS:**
> 
- **Search engines index pages using Crawlers, Indexers, and Ranking Engines.**
- **Robots.txt controls crawler access; sitemap.xml lists discoverable URLs.**

> ⚠️ **MISTAKES TO AVOID:**
> 
- **Using 'display: none' keyword stuffing (penalized by search engines).**
- **Invalid JSON syntax inside ld+json script blocks.**

---

<example level="easy" title="Easy: Memorizing Core Protocol Ports & Fixing Exam Traps">
**Question:**
Correct the 3 factual errors in this student's exam note:
1. *"DNS runs on Port 80, HTTP on Port 443, and SSH on Port 21."*
2. *"A Search Engine like Google is a Web Browser."*
3. *"HTTP is a stateful protocol."*

**Step-by-Step Solution:**
1. **Port Corrections:** **DNS** = Port **53** (UDP/TCP), **HTTP** = Port **80** (TCP), **HTTPS** = Port **443** (TCP), **SSH** = Port **22** (TCP), **FTP** = Ports **20/21** (TCP).
2. **Browser vs. Search Engine:** A **Web Browser** (Chrome, Firefox) is client software that renders URLs; a **Search Engine** (Google, Bing) is a remote web service that crawls, indexes, and ranks pages.
3. **Statelessness:** **HTTP is strictly stateless**; each request is independent. Login state is simulated on top of HTTP using **Cookies**, **Sessions**, or **Tokens**.

<div class="example-answer-box">
🎯 **Verified Result:** Ports: DNS=53, HTTP=80, HTTPS=443, SSH=22, FTP=20/21; Browser $\neq$ Search Engine; HTTP is stateless.
</div>
</example>

<example level="medium" title="Medium: Writing Valid Open Graph & Schema.org JSON-LD Metadata">
**Question:**
A university course page needs rich search-engine snippets and social preview cards, but the following `<head>` snippet has 2 bugs (one invalid JSON syntax error and one wrong property). Fix it so crawlers can parse it cleanly:
```html
<head>
  <meta name="og:title" content="Web Tech Unit 1">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Web Technologies",
  }
  </script>
</head>
```

**Step-by-Step Solution:**
1. **Bug 1 (Open Graph attribute):** Open Graph tags must use `property="og:title"` instead of `name="og:title"`.
2. **Bug 2 (Trailing comma in JSON-LD):** `"name": "Web Technologies",` has an invalid trailing comma before `}`, which breaks `JSON.parse()` in search crawlers.
3. **Corrected Markup:**
```html
<head>
  <meta property="og:title" content="Web Tech Unit 1">
  <meta property="og:type" content="article">
  <script type="application/ld+json">
  {
    "@context": "https://schema.org",
    "@type": "Course",
    "name": "Web Technologies"
  }
  </script>
</head>
```

<div class="example-answer-box">
🎯 **Verified Result:** Changed `name="og:title"` to `property="og:title"` and removed the trailing comma inside `<script type="application/ld+json">` for valid JSON-LD.
</div>
</example>

<example level="hard" title="Hard: Tracing Search Engine Inverted Index Lookup & Ranking">
**Question:**
Suppose a web crawler indexes three documents:
- **Doc 1 (`/http.html`):** `"HTTP stateless protocol port 80"`
- **Doc 2 (`/https.html`):** `"HTTPS encrypted protocol port 443"`
- **Doc 3 (`/dns.html`):** `"DNS translates domain to IP port 53"`

1. Build the **Inverted Index** mapping each lowercase keyword (excluding stop word `"to"`) to its matching document IDs.
2. Using the inverted index, evaluate the Boolean query **`protocol AND (443 OR 80)`** and explain how **Crawling → Indexing → Ranking** produces the final SERP.

**Step-by-Step Solution:**
1. **Inverted Index Construction:**
   - `443` → `[Doc 2]`
   - `53` → `[Doc 3]`
   - `80` → `[Doc 1]`
   - `dns` → `[Doc 3]`
   - `domain` → `[Doc 3]`
   - `encrypted` → `[Doc 2]`
   - `http` → `[Doc 1]`
   - `https` → `[Doc 2]`
   - `ip` → `[Doc 3]`
   - `port` → `[Doc 1, Doc 2, Doc 3]`
   - `protocol` → `[Doc 1, Doc 2]`
   - `stateless` → `[Doc 1]`
   - `translates` → `[Doc 3]`
2. **Boolean Query Evaluation:** (where `∪` denotes set union and `∩` denotes set intersection)
   - `443 OR 80` = `[Doc 2] ∪ [Doc 1]` = `[Doc 1, Doc 2]`.
   - `protocol AND (443 OR 80)` = `[Doc 1, Doc 2] ∩ [Doc 1, Doc 2]` = **`[Doc 1, Doc 2]`**.
3. **Pipeline to SERP:** **Crawler** fetches HTML obeying `robots.txt` → **Indexer** tokenizes text into the inverted index above → **Ranker** scores `[Doc 1, Doc 2]` by keyword relevance, PageRank authority, and freshness to render the SERP.

<div class="example-answer-box">
🎯 **Verified Result:** Query `protocol AND (443 OR 80)` matches `[Doc 1 (/http.html), Doc 2 (/https.html)]` via set intersection on the inverted index, then sorted by the Ranking Engine.
</div>
</example>

