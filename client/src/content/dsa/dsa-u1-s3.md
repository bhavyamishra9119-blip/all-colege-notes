### 1. Searching Algorithms Comparison
- **Linear Search:** Scans sequentially from index 0 to n-1. Best: O(1), Worst: O(n), Space: O(1). Works on unsorted collections.
- **Binary Search:** Divide-and-conquer on **sorted** arrays. Computes middle index mid = low + (high - low)/2 between current lower bound `low` and upper bound `high`. Best: O(1), Average/Worst: O(log n), Space: O(1) iterative, O(log n) recursive.

### 2. Comprehensive Sorting Algorithm Master Matrix

| Algorithm | Best Time | Average Time | Worst Time | Space | Stable? | Method / In-Place |
| :--- | :---: | :---: | :---: | :---: | :---: | :--- |
| **Bubble Sort** | O(n) [flagged] | O(n²) | O(n²) | O(1) | Yes | Adjacent swaps; in-place |
| **Selection Sort** | O(n²) | O(n²) | O(n²) | O(1) | No | Min selection; in-place |
| **Insertion Sort** | O(n) [sorted] | O(n²) | O(n²) | O(1) | Yes | Shift & insert; in-place |
| **Merge Sort** | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes | Divide & Conquer; out-of-place |
| **Quick Sort** | O(n log n) | O(n log n) | O(n²) [skewed] | O(log n) | No | Partitioning; in-place |
| **Heap Sort** | O(n log n) | O(n log n) | O(n log n) | O(1) | No | Complete binary heap; in-place |
| **Radix Sort** | O(d(n + k)) | O(d(n + k)) | O(d(n + k)) | O(n + k) | Yes | Non-comparative digit buckets (d = digits per key, k = radix/base) |

---

<example level="easy" title="Easy: Tracing Binary Search">
**Question:**
Trace Binary Search on the sorted array `arr = [3, 8, 12, 19, 25, 31, 40]` to locate `target = 25`. Show `(low, high, mid, arr[mid])` at each step.

**Step-by-Step Solution:**

<step-diagrams title="Binary Search Dry Run (target = 25)" badge="3 STEPS">
  <step label="Step 1: mid = 3" summary="low = 0, high = 6 → mid = 3. arr[3] = 19 < 25, so discard left half (low = 4).">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="200" y="14" width="180" height="26" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
      <text x="290" y="31" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">target = 25 | mid = (0 + 6) // 2 = 3</text>
      <text x="80" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">0</text>
      <text x="150" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">1</text>
      <text x="220" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">2</text>
      <text x="290" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#c2410c">3</text>
      <text x="360" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">4</text>
      <text x="430" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">5</text>
      <text x="500" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">6</text>
      <rect x="49" y="64" width="62" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="80" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">3</text>
      <rect x="119" y="64" width="62" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="150" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">8</text>
      <rect x="189" y="64" width="62" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="220" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">12</text>
      <rect x="259" y="64" width="62" height="44" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <text x="290" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#c2410c">19</text>
      <rect x="329" y="64" width="62" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="360" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">25</text>
      <rect x="399" y="64" width="62" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="430" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">31</text>
      <rect x="469" y="64" width="62" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="500" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">40</text>
      <line x1="80" y1="132" x2="80" y2="115" stroke="#2563eb" stroke-width="2"/>
      <polygon points="80,111 75,119 85,119" fill="#2563eb"/>
      <text x="80" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">low=0</text>
      <line x1="290" y1="132" x2="290" y2="115" stroke="#ea580c" stroke-width="2.2"/>
      <polygon points="290,111 285,119 295,119" fill="#ea580c"/>
      <text x="290" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#c2410c">mid=3</text>
      <line x1="500" y1="132" x2="500" y2="115" stroke="#7c3aed" stroke-width="2"/>
      <polygon points="500,111 495,119 505,119" fill="#7c3aed"/>
      <text x="500" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#6d28d9">high=6</text>
      <rect x="115" y="160" width="350" height="26" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
      <text x="290" y="177" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">arr[3] = 19 &lt; 25 → Search right half: low = mid + 1 = 4</text>
    </svg>
  </step>
  <step label="Step 2: mid = 5" summary="low = 4, high = 6 → mid = 5. arr[5] = 31 > 25, so discard right half (high = 4).">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="200" y="14" width="180" height="26" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
      <text x="290" y="31" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#1e3a8a">target = 25 | mid = (4 + 6) // 2 = 5</text>
      <text x="80" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">0</text>
      <text x="150" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">1</text>
      <text x="220" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">2</text>
      <text x="290" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">3</text>
      <text x="360" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">4</text>
      <text x="430" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#c2410c">5</text>
      <text x="500" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">6</text>
      <rect x="49" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="80" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">3</text>
      <rect x="119" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="150" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">8</text>
      <rect x="189" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="220" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">12</text>
      <rect x="259" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="290" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">19</text>
      <rect x="329" y="64" width="62" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="360" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">25</text>
      <rect x="399" y="64" width="62" height="44" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="2.4"/>
      <text x="430" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#c2410c">31</text>
      <rect x="469" y="64" width="62" height="44" rx="7" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
      <text x="500" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="800" fill="#1e3a8a">40</text>
      <line x1="360" y1="132" x2="360" y2="115" stroke="#2563eb" stroke-width="2"/>
      <polygon points="360,111 355,119 365,119" fill="#2563eb"/>
      <text x="360" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#1d4ed8">low=4</text>
      <line x1="430" y1="132" x2="430" y2="115" stroke="#ea580c" stroke-width="2.2"/>
      <polygon points="430,111 425,119 435,119" fill="#ea580c"/>
      <text x="430" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#c2410c">mid=5</text>
      <line x1="500" y1="132" x2="500" y2="115" stroke="#7c3aed" stroke-width="2"/>
      <polygon points="500,111 495,119 505,119" fill="#7c3aed"/>
      <text x="500" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#6d28d9">high=6</text>
      <rect x="115" y="160" width="350" height="26" rx="7" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
      <text x="290" y="177" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">arr[5] = 31 &gt; 25 → Search left half: high = mid - 1 = 4</text>
    </svg>
  </step>
  <step label="Step 3: Found!" summary="low = 4, high = 4 → mid = 4. arr[4] = 25 == 25 → Target found at index 4!">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="180" y="14" width="220" height="26" rx="6" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="290" y="31" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">target = 25 | mid = (4 + 4) // 2 = 4</text>
      <text x="80" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">0</text>
      <text x="150" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">1</text>
      <text x="220" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">2</text>
      <text x="290" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">3</text>
      <text x="360" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">4</text>
      <text x="430" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">5</text>
      <text x="500" y="56" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="600" fill="#94a3b8">6</text>
      <rect x="49" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="80" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">3</text>
      <rect x="119" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="150" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">8</text>
      <rect x="189" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="220" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">12</text>
      <rect x="259" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="290" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">19</text>
      <rect x="329" y="64" width="62" height="44" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.6"/>
      <text x="360" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" fill="#14532d">25</text>
      <rect x="399" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="430" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">31</text>
      <rect x="469" y="64" width="62" height="44" rx="7" fill="#f1f5f9" stroke="#cbd5e1" stroke-width="1.4"/>
      <text x="500" y="91" text-anchor="middle" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" fill="#94a3b8">40</text>
      <line x1="360" y1="132" x2="360" y2="115" stroke="#16a34a" stroke-width="2.4"/>
      <polygon points="360,111 355,119 365,119" fill="#16a34a"/>
      <text x="360" y="146" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#15803d">low = mid = high = 4</text>
      <rect x="115" y="160" width="350" height="26" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.5"/>
      <text x="290" y="177" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">arr[4] = 25 == 25 → Target Found at Index 4!</text>
    </svg>
  </step>
</step-diagrams>

1. **Step 1:** `low = 0`, `high = 6` $\implies$ `mid = 0 + (6 - 0) // 2 = 3`. `arr[3] = 19 < 25`, so set `low = mid + 1 = 4`.
2. **Step 2:** `low = 4`, `high = 6` $\implies$ `mid = 4 + (6 - 4) // 2 = 5`. `arr[5] = 31 > 25`, so set `high = mid - 1 = 4`.
3. **Step 3:** `low = 4`, `high = 4` $\implies$ `mid = 4`. `arr[4] = 25 == 25` $\implies$ Target found!

<div class="example-answer-box">
🎯 **Verified Result:** Found `25` at index `4` in 3 comparisons.
</div>
</example>

<example level="medium" title="Medium: Tracing Insertion Sort and Best-Case Behavior">
**Question:**
Trace **Insertion Sort** pass-by-pass on `arr = [12, 5, 8, 3, 9]` and count the total number of element shifts. Explain why its best-case complexity is $O(n)$.

**Step-by-Step Solution:**

<step-diagrams title="Insertion Sort Pass-by-Pass Dry Run" badge="4 PASSES">
  <step label="Pass 1 (key=5)" summary="key = 5 < 12 → 12 shifts right 1 slot → [5, 12 | 8, 3, 9] (1 shift)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="28" y="14" width="142" height="24" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
      <text x="99" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">Pass 1: key = 5 (idx 1)</text>
      <text x="290" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#475569">Before: [ 12 | 5, 8, 3, 9 ]</text>
      <rect x="424" y="14" width="128" height="24" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
      <text x="488" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1e3a8a">Sorted | Unsorted</text>
      <path d="M 122 66 Q 161 44 198 66" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 3"/>
      <polygon points="202,68 193,68 199,60" fill="#ea580c"/>
      <text x="161" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">12 shifts →</text>
      <rect x="82" y="76" width="72" height="46" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="118" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#c2410c">5</text>
      <rect x="168" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="204" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">12</text>
      <line x1="247" y1="68" x2="247" y2="132" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="254" y="76" width="72" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="290" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#475569">8</text>
      <rect x="340" y="76" width="72" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="376" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#475569">3</text>
      <rect x="426" y="76" width="72" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="462" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#475569">9</text>
      <text x="161" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">Sorted Prefix</text>
      <text x="376" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">Unsorted Suffix</text>
      <rect x="135" y="158" width="310" height="26" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/>
      <text x="290" y="175" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Pass 1 Result: [5, 12 | 8, 3, 9] — 1 shift (Total = 1)</text>
    </svg>
  </step>
  <step label="Pass 2 (key=8)" summary="key = 8 < 12 → 12 shifts right 1 slot → [5, 8, 12 | 3, 9] (1 shift)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="28" y="14" width="142" height="24" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
      <text x="99" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">Pass 2: key = 8 (idx 2)</text>
      <text x="315" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#475569">5 &lt; 8 &lt; 12 → insert 8 at index 1</text>
      <path d="M 208 66 Q 247 44 284 66" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 3"/>
      <polygon points="288,68 279,68 285,60" fill="#ea580c"/>
      <text x="247" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">12 shifts →</text>
      <rect x="82" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="118" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">5</text>
      <rect x="168" y="76" width="72" height="46" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="204" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#c2410c">8</text>
      <rect x="254" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="290" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">12</text>
      <line x1="333" y1="68" x2="333" y2="132" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="340" y="76" width="72" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="376" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#475569">3</text>
      <rect x="426" y="76" width="72" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="462" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#475569">9</text>
      <text x="204" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">Sorted Prefix</text>
      <text x="419" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="700" fill="#64748b">Unsorted</text>
      <rect x="135" y="158" width="310" height="26" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/>
      <text x="290" y="175" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Pass 2 Result: [5, 8, 12 | 3, 9] — 1 shift (Total = 2)</text>
    </svg>
  </step>
  <step label="Pass 3 (key=3)" summary="key = 3 < 5, 8, 12 → all 3 sorted elements shift right → [3, 5, 8, 12 | 9] (3 shifts)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="28" y="14" width="142" height="24" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
      <text x="99" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">Pass 3: key = 3 (idx 3)</text>
      <text x="330" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#475569">12, 8, 5 all shift right → 3 inserts at index 0</text>
      <line x1="125" y1="62" x2="195" y2="62" stroke="#ea580c" stroke-width="1.8"/>
      <polygon points="199,62 192,58 192,66" fill="#ea580c"/>
      <line x1="211" y1="62" x2="281" y2="62" stroke="#ea580c" stroke-width="1.8"/>
      <polygon points="285,62 278,58 278,66" fill="#ea580c"/>
      <line x1="297" y1="62" x2="367" y2="62" stroke="#ea580c" stroke-width="1.8"/>
      <polygon points="371,62 364,58 364,66" fill="#ea580c"/>
      <text x="247" y="53" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">3 right-shifts</text>
      <rect x="82" y="76" width="72" height="46" rx="8" fill="#fff7ed" stroke="#ea580c" stroke-width="2.2"/>
      <text x="118" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#c2410c">3</text>
      <rect x="168" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="204" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">5</text>
      <rect x="254" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="290" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">8</text>
      <rect x="340" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="376" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">12</text>
      <line x1="419" y1="68" x2="419" y2="132" stroke="#0f172a" stroke-width="2" stroke-dasharray="4 3"/>
      <rect x="426" y="76" width="72" height="46" rx="8" fill="#f1f5f9" stroke="#94a3b8" stroke-width="1.6"/>
      <text x="462" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="700" fill="#475569">9</text>
      <text x="247" y="142" text-anchor="middle" font-family="Inter, sans-serif" font-size="10" font-weight="800" fill="#15803d">Sorted Prefix (4 items)</text>
      <rect x="125" y="158" width="330" height="26" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.4"/>
      <text x="290" y="175" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#14532d">Pass 3 Result: [3, 5, 8, 12 | 9] — 3 shifts (Total = 5)</text>
    </svg>
  </step>
  <step label="Pass 4 (key=9)" summary="key = 9 < 12 → 12 shifts right 1 slot → [3, 5, 8, 9, 12] (Total = 6 shifts)">
    <svg viewBox="0 0 580 200" width="100%" xmlns="http://www.w3.org/2000/svg">
      <rect width="580" height="200" rx="10" fill="#f8fafc"/>
      <rect x="28" y="14" width="142" height="24" rx="6" fill="#fff7ed" stroke="#ea580c" stroke-width="1.4"/>
      <text x="99" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="11" font-weight="800" fill="#9a3412">Pass 4: key = 9 (idx 4)</text>
      <text x="330" y="30" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="700" fill="#475569">8 &lt; 9 &lt; 12 → 12 shifts right, 9 inserts at index 3</text>
      <path d="M 380 66 Q 419 44 456 66" fill="none" stroke="#ea580c" stroke-width="2" stroke-dasharray="4 3"/>
      <polygon points="460,68 451,68 457,60" fill="#ea580c"/>
      <text x="419" y="50" text-anchor="middle" font-family="Inter, sans-serif" font-size="9.5" font-weight="800" fill="#c2410c">12 shifts →</text>
      <rect x="82" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="118" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">3</text>
      <rect x="168" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="204" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">5</text>
      <rect x="254" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="290" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">8</text>
      <rect x="340" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2.4"/>
      <text x="376" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">9</text>
      <rect x="426" y="76" width="72" height="46" rx="8" fill="#ecfdf5" stroke="#16a34a" stroke-width="2"/>
      <text x="462" y="105" text-anchor="middle" font-family="Inter, sans-serif" font-size="15" font-weight="800" fill="#14532d">12</text>
      <rect x="115" y="152" width="350" height="28" rx="7" fill="#ecfdf5" stroke="#16a34a" stroke-width="1.6"/>
      <text x="290" y="170" text-anchor="middle" font-family="Inter, sans-serif" font-size="11.5" font-weight="800" fill="#14532d">Sorted: [3, 5, 8, 9, 12] | Total Shifts = 1 + 1 + 3 + 1 = 6</text>
    </svg>
  </step>
</step-diagrams>

1. **Pass 1 (`key = 5`):** `12` shifts right $\to$ `[5, 12, 8, 3, 9]` (1 shift).
2. **Pass 2 (`key = 8`):** `12` shifts right $\to$ `[5, 8, 12, 3, 9]` (1 shift).
3. **Pass 3 (`key = 3`):** `12, 8, 5` shift right $\to$ `[3, 5, 8, 12, 9]` (3 shifts).
4. **Pass 4 (`key = 9`):** `12` shifts right $\to$ `[3, 5, 8, 9, 12]` (1 shift).
5. **Total shifts:** $1 + 1 + 3 + 1 = 6$ shifts.
6. **Best Case $O(n)$:** When the array is already sorted, the inner `while` loop fails on the first check in every pass ($0$ shifts, $n - 1$ comparisons).

<div class="example-answer-box">
🎯 **Verified Result:** Final array `[3, 5, 8, 9, 12]` with `6` total shifts; best-case is $O(n)$.
</div>
</example>

<example level="hard" title="Hard: Selecting an Optimal Sorting Algorithm Under Constraints">
**Question:**
You must sort $10^6$ student records `(name, score)` in ascending order of `score`. Equal-score records must preserve their original alphabetical `name` order (stability), and worst-case $O(n^2)$ latency is strictly forbidden. Auxiliary memory is available. Which sorting algorithm from the matrix should you choose, and why are Quick Sort and Heap Sort unsuitable?

**Step-by-Step Solution:**
1. **Requirement 1 (Stability):** Preserving tie order requires a **stable** sort. Quick Sort and Heap Sort are both **unstable**.
2. **Requirement 2 (Worst-Case Guarantee):** No $O(n^2)$ worst-case eliminates Quick Sort (which degrades to $O(n^2)$ on skewed pivots).
3. **Choice:** **Merge Sort** guarantees $O(n\log n)$ in best, average, and worst cases while remaining **stable**, at the acceptable cost of $O(n)$ auxiliary space.

<div class="example-answer-box">
🎯 **Verified Result:** **Merge Sort** ($O(n\log n)$ worst-case, stable); Quick Sort fails both stability and worst-case $O(n^2)$, Heap Sort fails stability.
</div>
</example>