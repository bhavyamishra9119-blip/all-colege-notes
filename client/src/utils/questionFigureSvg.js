const SUB_DIGITS = { '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄', '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉' };
const toSub = (s) => String(s).replace(/[0-9]/g, (d) => SUB_DIGITS[d] || d);

export function inferSubjectFromSectionId(sectionId = '') {
  const id = String(sectionId).toLowerCase();
  if (id.startsWith('m1-')) return 'math1';
  if (id.startsWith('phys-')) return 'physics';
  if (id.startsWith('aiml-')) return 'aiml';
  if (id.startsWith('web-')) return 'webtech';
  if (id.startsWith('bca-c-')) return 'c';
  if (id.startsWith('bca-de-')) return 'beee';
  if (id.startsWith('bca-it-')) return 'webtech';
  if (id.startsWith('c-')) return 'c';
  if (id.startsWith('py-')) return 'python';
  if (id.startsWith('dsa-')) return 'dsa';
  if (/^u\d+-s\d+/.test(id)) return 'beee';
  return '';
}

export function detectFigureKind(q = '', subjectId = '') {
  const s = String(q).toLowerCase();
  const sub = String(subjectId).toLowerCase();

  // BEEE
  if (sub === 'beee' || /ohm|\\omega|kvl|kcl|thevenin|norton|mesh|resistor|rlc|transformer|rectifier|transistor|bjt|k-map|karnaugh|logic gate|half adder|full adder/.test(s)) {
    if (/two-mesh|2-mesh|mesh 1.*mesh 2|mesh currents/.test(s)) return 'beee_two_mesh';
    if (/series.*parallel|parallel.*series|current divider|branch current/.test(s)) return 'beee_series_parallel';
    if (/thevenin|v_?\{?\\text\{th\}|v_?\{?th\}?|r_?\{?th\}?/.test(s)) return 'beee_thevenin';
    if (/norton|i_?n\b.*r_?n\b|short-circuit current/.test(s)) return 'beee_norton';
    if (/maximum power|p_?\{?\\?max\}?/.test(s)) return 'beee_mptt';
    if (/kcl|node|junction|entering.*leaving/.test(s)) return 'beee_kcl';
    if (/kvl|closed loop|voltage law/.test(s)) return 'beee_kvl';
    if (/rlc|resonance|quality factor|bandwidth|impedance triangle|power factor/.test(s)) return 'beee_rlc';
    if (/transformer|turns ratio|open circuit|short circuit test|emf equation/.test(s)) return 'beee_transformer';
    if (/rectifier|p-n junction|diode|bridge/.test(s)) return 'beee_rectifier';
    if (/bjt|transistor|common emitter|collector|base current|active region/.test(s)) return 'beee_bjt';
    if (/\b(?:k-map|karnaugh|minterm|maxterm)\b/.test(s)) return 'beee_kmap';
    if (/\b(?:logic gate|universal gate|half adder|full adder|flip-flop)\b/.test(s)) return 'beee_logic_gate';
    if (/\bboolean\b/.test(s)) return 'beee_boolean_laws';
  }

  // Applied Physics
  if (sub === 'physics' || /quantum|potential well|compton|newton's rings|thin film|diffraction|grating|optical fiber|numerical aperture|acceptance angle|laser|he-ne|ruby|hall effect|de broglie/.test(s)) {
    if (/potential well|particle in a box|wavefunction|schr/.test(s)) return 'phys_well';
    if (/compton|scattered photon|recoil electron/.test(s)) return 'phys_compton';
    if (/newton's rings|thin film|interference|wedge/.test(s)) return 'phys_interference';
    if (/diffraction|single slit|grating/.test(s)) return 'phys_diffraction';
    if (/optical fiber|numerical aperture|acceptance angle|total internal reflection|core.*cladding/.test(s)) return 'phys_fiber';
    if (/laser|he-ne|ruby|population inversion|stimulated emission/.test(s)) return 'phys_laser';
    if (/hall effect|hall voltage|hall coefficient/.test(s)) return 'phys_hall';
  }

  // Mathematics I
  if (sub === 'math1' || /rolle|lagrange|mean value|curvature|osculating|taylor|maclaurin|fourier/.test(s)) {
    if (/rolle|mean value|lmvt|cauchy's mean/.test(s)) return 'math_mvt';
    if (/curvature|osculating|evolute|radius of curvature/.test(s)) return 'math_curvature';
    if (/taylor|maclaurin|power series/.test(s)) return 'math_taylor';
    if (/fourier|half-range|periodic/.test(s)) return 'math_fourier';
  }

  // DSA
  if (sub === 'dsa' || /linked list|stack|queue|binary search tree|bst|avl|heap|graph|bfs|dfs|dijkstra|hashing/.test(s)) {
    if (/linked list|singly|doubly|reverse.*list|cycle/.test(s)) return 'dsa_linked_list';
    if (/stack|infix|postfix|queue|circular queue/.test(s)) return 'dsa_stack_queue';
    if (/bst|binary search tree|avl|rotation|traversal|inorder|preorder|postorder|heap/.test(s)) return 'dsa_tree';
    if (/graph|bfs|dfs|dijkstra|kruskal|prim|spanning tree|shortest path/.test(s)) return 'dsa_graph';
  }

  // AI & ML
  if (sub === 'aiml' || /a\*|heuristic|minimax|alpha-beta|perceptron|neural network|backpropagation|svm|support vector|decision tree|entropy|k-means|clustering/.test(s)) {
    if (/a\*|bfs|dfs|search tree|minimax|alpha-beta|state space/.test(s)) return 'ai_search';
    if (/perceptron|neural|mlp|backpropagation|activation/.test(s)) return 'ai_nn';
    if (/svm|support vector|hyperplane|margin/.test(s)) return 'ai_svm';
    if (/decision tree|entropy|gini|information gain/.test(s)) return 'ai_dtree';
    if (/k-means|cluster|centroid/.test(s)) return 'ai_kmeans';
  }

  // Web Tech
  if (sub === 'webtech' || /box model|flexbox|grid|dom|http|client-server|dns|semantic html/.test(s)) {
    if (/box model|margin|padding|border/.test(s)) return 'web_box_model';
    if (/dom|document object model|event bubbling|capturing/.test(s)) return 'web_dom';
    if (/http|client-server|dns|request.*response/.test(s)) return 'web_http';
    if (/flexbox|grid|semantic/.test(s)) return 'web_layout';
  }

  // C & Python
  if (sub === 'c' || sub === 'python') {
    if (/pointer|array|2d array|malloc|calloc|memory layout|call by reference/.test(s)) return 'code_pointer_array';
    if (/recursion|recursive|stack frame|factorial|fibonacci/.test(s)) return 'code_recursion';
  }

  return null;
}

function wrapCard(title, badge, svgInner) {
  return `<div style="margin:12px 0 8px;border-radius:10px;border:1px solid rgba(56,189,248,0.28);background:rgba(15,23,42,0.72);overflow:hidden;">
  <div style="display:flex;justify-content:space-between;align-items:center;padding:6px 12px;background:rgba(30,41,59,0.9);border-bottom:1px solid rgba(56,189,248,0.2);font-size:0.72rem;font-weight:700;color:#7dd3fc;letter-spacing:0.03em;">
    <span>📐 ${title}</span>
    ${badge ? `<span style="padding:2px 8px;border-radius:999px;background:rgba(56,189,248,0.14);border:1px solid rgba(56,189,248,0.3);color:#38bdf8;font-size:0.68rem;">${badge}</span>` : ''}
  </div>
  <div style="padding:10px 12px;">${svgInner}</div>
</div>`;
}

export function getQuestionFigureHtml(question = '', subjectId = '', explicitFigure = null) {
  const kind = explicitFigure || detectFigureKind(question, subjectId);
  if (!kind) return '';

  switch (kind) {
    case 'beee_series_parallel': {
      const vMatch = question.match(/(\d+(?:\.\d+)?)\s*(?:\\?,\s*)?V\b/i);
      const rMatches = [...question.matchAll(/R_?\{?(\d+)\}?\s*=\s*(\d+(?:\.\d+)?)/gi)];
      const vs = vMatch ? `${vMatch[1]} V` : 'Vₛ';
      const r1 = rMatches[0] ? `R${toSub(rMatches[0][1])} = ${rMatches[0][2]} Ω` : 'R₁';
      const r2 = rMatches[1] ? `R${toSub(rMatches[1][1])} = ${rMatches[1][2]} Ω` : 'R₂';
      const r3 = rMatches[2] ? `R${toSub(rMatches[2][1])} = ${rMatches[2][2]} Ω` : 'R₃';
      return wrapCard('Series–Parallel DC Network Schematic', 'CIRCUIT DIAGRAM', `<svg viewBox="0 0 640 185" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="177" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <line x1="90" y1="45" x2="190" y2="45" stroke="#38bdf8" stroke-width="2.2"/>
        <circle cx="90" cy="100" r="22" fill="#0f172a" stroke="#22c55e" stroke-width="2.4"/>
        <text x="90" y="96" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="bold">+</text>
        <text x="90" y="112" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="bold">−</text>
        <line x1="90" y1="45" x2="90" y2="78" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="90" y1="122" x2="90" y2="152" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="56" y="104" text-anchor="end" fill="#86efac" font-size="12" font-weight="700">${vs}</text>
        <path d="M 190 45 L 198 35 L 208 55 L 218 35 L 228 55 L 238 35 L 248 55 L 256 45" fill="none" stroke="#f59e0b" stroke-width="2.4"/>
        <text x="223" y="26" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">${r1}</text>
        <line x1="256" y1="45" x2="495" y2="45" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="90" y1="152" x2="495" y2="152" stroke="#38bdf8" stroke-width="2.2"/>
        <polygon points="150,40 162,45 150,50" fill="#22c55e"/>
        <text x="155" y="34" text-anchor="middle" fill="#22c55e" font-size="11" font-weight="700">I</text>
        <line x1="365" y1="45" x2="365" y2="68" stroke="#38bdf8" stroke-width="2"/>
        <path d="M 365 68 L 355 76 L 375 84 L 355 92 L 375 100 L 355 108 L 375 116 L 365 124" fill="none" stroke="#f59e0b" stroke-width="2.4"/>
        <line x1="365" y1="124" x2="365" y2="152" stroke="#38bdf8" stroke-width="2"/>
        <text x="346" y="102" text-anchor="end" fill="#fcd34d" font-size="11.5" font-weight="700">${r2}</text>
        <text x="380" y="64" fill="#67e8f9" font-size="10.5" font-weight="700">↓ I₂</text>
        <line x1="495" y1="45" x2="495" y2="68" stroke="#38bdf8" stroke-width="2"/>
        <path d="M 495 68 L 485 76 L 505 84 L 485 92 L 505 100 L 485 108 L 505 116 L 495 124" fill="none" stroke="#f59e0b" stroke-width="2.4"/>
        <line x1="495" y1="124" x2="495" y2="152" stroke="#38bdf8" stroke-width="2"/>
        <text x="514" y="102" text-anchor="start" fill="#fcd34d" font-size="11.5" font-weight="700">${r3}</text>
        <text x="510" y="64" fill="#67e8f9" font-size="10.5" font-weight="700">↓ I₃</text>
        <text x="320" y="172" text-anchor="middle" fill="#94a3b8" font-size="10.5">R<tspan dy="2" font-size="7.5">total</tspan><tspan dy="-2"> = R₁ + (R₂ ∥ R₃)   |   I = I₂ + I₃</tspan></text>
      </svg>`);
    }

    case 'beee_two_mesh':
      return wrapCard('Two-Mesh KVL Loop Network', 'MESH ANALYSIS', `<svg viewBox="0 0 640 190" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="182" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <rect x="95" y="42" width="450" height="110" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
        <line x1="320" y1="42" x2="320" y2="68" stroke="#38bdf8" stroke-width="2.2"/>
        <path d="M 320 68 L 310 76 L 330 84 L 310 92 L 330 100 L 310 108 L 330 116 L 320 124" fill="none" stroke="#f59e0b" stroke-width="2.4"/>
        <line x1="320" y1="124" x2="320" y2="152" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="338" y="100" fill="#fcd34d" font-size="11.5" font-weight="700">R₃</text>
        <circle cx="95" cy="97" r="20" fill="#0f172a" stroke="#22c55e" stroke-width="2.4"/>
        <text x="95" y="93" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">+</text>
        <text x="95" y="108" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">−</text>
        <text x="66" y="101" text-anchor="end" fill="#86efac" font-size="11.5" font-weight="700">V₁</text>
        <rect x="180" y="35" width="56" height="14" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
        <text x="208" y="27" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">R₁</text>
        <rect x="404" y="35" width="56" height="14" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
        <text x="432" y="27" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">R₂</text>
        <circle cx="545" cy="97" r="20" fill="#0f172a" stroke="#ec4899" stroke-width="2.4"/>
        <text x="545" y="93" text-anchor="middle" fill="#ec4899" font-size="12" font-weight="bold">+</text>
        <text x="545" y="108" text-anchor="middle" fill="#ec4899" font-size="12" font-weight="bold">−</text>
        <text x="574" y="101" text-anchor="start" fill="#f9a8d4" font-size="11.5" font-weight="700">V₂</text>
        <path d="M 190 85 A 22 22 0 1 1 205 115" fill="none" stroke="#22c55e" stroke-width="2" stroke-dasharray="3 2"/>
        <text x="208" y="103" text-anchor="middle" fill="#22c55e" font-size="11" font-weight="700">I₁</text>
        <path d="M 420 85 A 22 22 0 1 1 435 115" fill="none" stroke="#a855f7" stroke-width="2" stroke-dasharray="3 2"/>
        <text x="438" y="103" text-anchor="middle" fill="#c084fc" font-size="11" font-weight="700">I₂</text>
        <text x="320" y="174" text-anchor="middle" fill="#94a3b8" font-size="10.5">Shared Branch Current: I<tspan dy="2" font-size="7.5">R3</tspan><tspan dy="-2"> = I₁ − I₂ (Downward)</tspan></text>
      </svg>`);

    case 'beee_thevenin':
    case 'beee_norton':
    case 'beee_mptt': {
      const isNorton = kind === 'beee_norton';
      return wrapCard(
        isNorton ? 'Norton Equivalent Circuit Model' : 'Thevenin Equivalent Circuit Model',
        'NETWORK THEOREM',
        `<svg viewBox="0 0 640 180" width="100%" style="display:block;">
          <rect x="4" y="4" width="632" height="172" rx="8" fill="#0b1220" stroke="#1e293b"/>
          <line x1="150" y1="45" x2="470" y2="45" stroke="#38bdf8" stroke-width="2.2"/>
          <line x1="150" y1="138" x2="470" y2="138" stroke="#38bdf8" stroke-width="2.2"/>
          <circle cx="150" cy="92" r="22" fill="#0f172a" stroke="#22c55e" stroke-width="2.4"/>
          <line x1="150" y1="45" x2="150" y2="70" stroke="#38bdf8" stroke-width="2.2"/>
          <line x1="150" y1="114" x2="150" y2="138" stroke="#38bdf8" stroke-width="2.2"/>
          ${isNorton
            ? `<line x1="150" y1="104" x2="150" y2="80" stroke="#22c55e" stroke-width="2.2"/>
               <polygon points="145,84 150,75 155,84" fill="#22c55e"/>
               <text x="116" y="96" text-anchor="end" fill="#86efac" font-size="12" font-weight="700">I<tspan dy="2.5" font-size="8.5">N</tspan></text>
               <line x1="290" y1="45" x2="290" y2="66" stroke="#38bdf8" stroke-width="2"/>
               <path d="M 290 66 L 281 74 L 299 82 L 281 90 L 299 98 L 281 106 L 299 114 L 290 120" fill="none" stroke="#f59e0b" stroke-width="2.4"/>
               <line x1="290" y1="120" x2="290" y2="138" stroke="#38bdf8" stroke-width="2"/>
               <text x="272" y="96" text-anchor="end" fill="#fcd34d" font-size="12" font-weight="700">R<tspan dy="2.5" font-size="8.5">N</tspan></text>`
            : `<text x="150" y="88" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">+</text>
               <text x="150" y="104" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="bold">−</text>
               <text x="116" y="96" text-anchor="end" fill="#86efac" font-size="12" font-weight="700">V<tspan dy="2.5" font-size="8.5">th</tspan></text>
               <rect x="255" y="38" width="64" height="14" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
               <text x="287" y="29" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="700">R<tspan dy="2.5" font-size="8.5">th</tspan></text>`}
          <circle cx="405" cy="45" r="4" fill="#ec4899"/>
          <circle cx="405" cy="138" r="4" fill="#ec4899"/>
          <text x="405" y="34" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="700">A</text>
          <text x="405" y="154" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="700">B</text>
          <line x1="470" y1="45" x2="470" y2="66" stroke="#38bdf8" stroke-width="2"/>
          <path d="M 470 66 L 461 74 L 479 82 L 461 90 L 479 98 L 461 106 L 479 114 L 470 120" fill="none" stroke="#ef4444" stroke-width="2.4"/>
          <line x1="470" y1="120" x2="470" y2="138" stroke="#38bdf8" stroke-width="2"/>
          <text x="490" y="96" fill="#fca5a5" font-size="12" font-weight="700">R<tspan dy="2.5" font-size="8.5">L</tspan></text>
        </svg>`
      );
    }

    case 'beee_kcl':
    case 'beee_kvl':
      return wrapCard('KCL Junction & KVL Loop Reference', 'CIRCUIT LAWS', `<svg viewBox="0 0 640 155" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="147" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <circle cx="320" cy="78" r="7" fill="#f59e0b"/>
        <line x1="170" y1="42" x2="314" y2="76" stroke="#22c55e" stroke-width="2.2"/>
        <line x1="170" y1="114" x2="314" y2="80" stroke="#22c55e" stroke-width="2.2"/>
        <line x1="326" y1="76" x2="470" y2="42" stroke="#ef4444" stroke-width="2.2"/>
        <line x1="326" y1="80" x2="470" y2="114" stroke="#ef4444" stroke-width="2.2"/>
        <text x="160" y="45" text-anchor="end" fill="#86efac" font-size="11.5" font-weight="700">I₁ (in)</text>
        <text x="160" y="118" text-anchor="end" fill="#86efac" font-size="11.5" font-weight="700">I₂ (in)</text>
        <text x="480" y="45" text-anchor="start" fill="#fca5a5" font-size="11.5" font-weight="700">I₃ (out)</text>
        <text x="480" y="118" text-anchor="start" fill="#fca5a5" font-size="11.5" font-weight="700">I₄ (out)</text>
        <text x="320" y="138" text-anchor="middle" fill="#94a3b8" font-size="10.5">Σ I<tspan dy="2" font-size="7.5">in</tspan><tspan dy="-2"> = Σ I</tspan><tspan dy="2" font-size="7.5">out</tspan><tspan dy="-2">   |   Σ V</tspan><tspan dy="2" font-size="7.5">loop</tspan><tspan dy="-2"> = 0</tspan></text>
      </svg>`);

    case 'beee_rlc':
      return wrapCard('Series R–L–C Resonance & Impedance Schematic', 'AC CIRCUITS', `<svg viewBox="0 0 640 165" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="157" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <rect x="95" y="48" width="450" height="82" rx="6" fill="none" stroke="#38bdf8" stroke-width="2.2"/>
        <circle cx="95" cy="89" r="18" fill="#0f172a" stroke="#22c55e" stroke-width="2.2"/>
        <path d="M 86 89 Q 90 83 95 89 Q 100 95 104 89" fill="none" stroke="#22c55e" stroke-width="2"/>
        <text x="68" y="93" text-anchor="end" fill="#86efac" font-size="11.5" font-weight="700">V<tspan dy="2" font-size="8">s</tspan></text>
        <rect x="175" y="41" width="54" height="14" fill="#0f172a" stroke="#f59e0b" stroke-width="2"/>
        <text x="202" y="30" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">R</text>
        <path d="M 290 48 A 8 8 0 0 1 306 48 A 8 8 0 0 1 322 48 A 8 8 0 0 1 338 48" fill="none" stroke="#ec4899" stroke-width="2.5"/>
        <text x="314" y="30" text-anchor="middle" fill="#f9a8d4" font-size="11.5" font-weight="700">L (X<tspan dy="2" font-size="8">L</tspan><tspan dy="-2">)</tspan></text>
        <line x1="425" y1="38" x2="425" y2="58" stroke="#a855f7" stroke-width="3"/>
        <line x1="435" y1="38" x2="435" y2="58" stroke="#a855f7" stroke-width="3"/>
        <text x="430" y="30" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700">C (X<tspan dy="2" font-size="8">C</tspan><tspan dy="-2">)</tspan></text>
        <text x="320" y="106" text-anchor="middle" fill="#94a3b8" font-size="11">Z = √(R² + (X<tspan dy="2" font-size="8">L</tspan><tspan dy="-2"> − X</tspan><tspan dy="2" font-size="8">C</tspan><tspan dy="-2">)²)   |   At Resonance: X</tspan><tspan dy="2" font-size="8">L</tspan><tspan dy="-2"> = X</tspan><tspan dy="2" font-size="8">C</tspan></text>
      </svg>`);

    case 'beee_transformer':
      return wrapCard('Single-Phase Transformer Core & Windings', 'MACHINES', `<svg viewBox="0 0 640 165" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="157" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <rect x="220" y="30" width="200" height="105" rx="6" fill="#0f172a" stroke="#64748b" stroke-width="2.5"/>
        <rect x="255" y="55" width="130" height="55" rx="4" fill="#0b1220" stroke="#475569" stroke-width="2"/>
        <text x="320" y="87" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Flux Φ<tspan dy="2" font-size="8">m</tspan></text>
        <text x="165" y="86" text-anchor="end" fill="#38bdf8" font-size="12" font-weight="700">V₁ (N₁)</text>
        <text x="475" y="86" text-anchor="start" fill="#22c55e" font-size="12" font-weight="700">V₂ (N₂)</text>
      </svg>`);

    case 'beee_rectifier':
    case 'beee_bjt':
      return wrapCard('Semiconductor Junction & Amplifier Schematic', 'ELECTRONICS', `<svg viewBox="0 0 640 165" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="157" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <circle cx="320" cy="82" r="32" fill="#0f172a" stroke="#38bdf8" stroke-width="2"/>
        <line x1="312" y1="62" x2="312" y2="102" stroke="#f59e0b" stroke-width="3.5"/>
        <line x1="250" y1="82" x2="312" y2="82" stroke="#38bdf8" stroke-width="2"/>
        <line x1="312" y1="72" x2="345" y2="50" stroke="#22c55e" stroke-width="2.2"/>
        <line x1="312" y1="92" x2="345" y2="114" stroke="#ec4899" stroke-width="2.2"/>
        <text x="235" y="86" text-anchor="end" fill="#7dd3fc" font-size="11.5" font-weight="700">Base (I<tspan dy="2" font-size="8">B</tspan><tspan dy="-2">)</tspan></text>
        <text x="360" y="48" fill="#86efac" font-size="11.5" font-weight="700">Collector (I<tspan dy="2" font-size="8">C</tspan><tspan dy="-2">)</tspan></text>
        <text x="360" y="122" fill="#f9a8d4" font-size="11.5" font-weight="700">Emitter (I<tspan dy="2" font-size="8">E</tspan><tspan dy="-2"> = I</tspan><tspan dy="2" font-size="8">B</tspan><tspan dy="-2"> + I</tspan><tspan dy="2" font-size="8">C</tspan><tspan dy="-2">)</tspan></text>
      </svg>`);

    case 'beee_boolean_laws':
      return wrapCard('Boolean Algebra & De Morgan Simplification Rules', 'BOOLEAN LOGIC', `<svg viewBox="0 0 640 148" width="100%" style="display:block;max-width:580px;margin:0 auto;">
        <rect x="4" y="4" width="632" height="140" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <rect x="24" y="22" width="184" height="104" rx="8" fill="#0f172a" stroke="#38bdf8" stroke-width="1.5"/>
        <text x="116" y="48" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700">1. Complement Law</text>
        <text x="116" y="76" text-anchor="middle" fill="#f8fafc" font-size="13" font-weight="800">A + A' = 1</text>
        <text x="116" y="100" text-anchor="middle" fill="#94a3b8" font-size="12" font-weight="700">A · A' = 0</text>
        <rect x="228" y="22" width="184" height="104" rx="8" fill="#0f172a" stroke="#22c55e" stroke-width="1.5"/>
        <text x="320" y="48" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="700">2. Distributive Law</text>
        <text x="320" y="76" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">AB + AB' = A(B+B')</text>
        <text x="320" y="100" text-anchor="middle" fill="#22c55e" font-size="12" font-weight="700">= A · 1 = A</text>
        <rect x="432" y="22" width="184" height="104" rx="8" fill="#0f172a" stroke="#f59e0b" stroke-width="1.5"/>
        <text x="524" y="48" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="700">3. De Morgan's Laws</text>
        <text x="524" y="76" text-anchor="middle" fill="#f8fafc" font-size="12" font-weight="800">(A·B)' = A' + B'</text>
        <text x="524" y="100" text-anchor="middle" fill="#fcd34d" font-size="12" font-weight="700">(A+B)' = A' · B'</text>
      </svg>`);

    case 'beee_logic_gate':
      return wrapCard('Universal NAND & Logic Gate Equivalence', 'DIGITAL LOGIC', `<svg viewBox="0 0 640 155" width="100%" style="display:block;max-width:580px;margin:0 auto;">
        <rect x="4" y="4" width="632" height="147" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <text x="320" y="26" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700">Universal Gate Realizations (Using Only 2-Input NAND)</text>
        <rect x="28" y="42" width="176" height="90" rx="8" fill="#0f172a" stroke="#38bdf8"/>
        <text x="116" y="68" text-anchor="middle" fill="#38bdf8" font-size="11.5" font-weight="800">1× NAND → NOT</text>
        <text x="116" y="92" text-anchor="middle" fill="#e2e8f0" font-size="11.5">(A · A)' = A'</text>
        <text x="116" y="114" text-anchor="middle" fill="#94a3b8" font-size="10">Tie inputs together</text>
        <rect x="232" y="42" width="176" height="90" rx="8" fill="#0f172a" stroke="#22c55e"/>
        <text x="320" y="68" text-anchor="middle" fill="#86efac" font-size="11.5" font-weight="800">2× NAND → AND</text>
        <text x="320" y="92" text-anchor="middle" fill="#e2e8f0" font-size="11.5">((A · B)')' = A · B</text>
        <text x="320" y="114" text-anchor="middle" fill="#94a3b8" font-size="10">NAND + Inverter</text>
        <rect x="436" y="42" width="176" height="90" rx="8" fill="#0f172a" stroke="#f59e0b"/>
        <text x="524" y="68" text-anchor="middle" fill="#fcd34d" font-size="11.5" font-weight="800">4× NAND → XOR</text>
        <text x="524" y="92" text-anchor="middle" fill="#e2e8f0" font-size="11.5">A·B' + A'·B = A ⊕ B</text>
        <text x="524" y="114" text-anchor="middle" fill="#94a3b8" font-size="10">De Morgan minimal</text>
      </svg>`);

    case 'beee_kmap':
      return wrapCard('4-Variable Karnaugh Map (Gray Code & SOP Grouping)', 'DIGITAL LOGIC', `<svg viewBox="0 0 640 190" width="100%" style="display:block;max-width:560px;margin:0 auto;">
        <rect x="4" y="4" width="632" height="182" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <g transform="translate(185, 36)">
          <text x="-14" y="-10" text-anchor="end" fill="#38bdf8" font-size="11" font-weight="800">AB \\ CD</text>
          <text x="32" y="-10" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">00</text>
          <text x="97" y="-10" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">01</text>
          <text x="162" y="-10" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">11</text>
          <text x="227" y="-10" text-anchor="middle" fill="#7dd3fc" font-size="11" font-weight="700">10</text>
          <rect x="0" y="0" width="260" height="128" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="65" y1="0" x2="65" y2="128" stroke="#334155"/>
          <line x1="130" y1="0" x2="130" y2="128" stroke="#334155"/>
          <line x1="195" y1="0" x2="195" y2="128" stroke="#334155"/>
          <line x1="0" y1="32" x2="260" y2="32" stroke="#334155"/>
          <line x1="0" y1="64" x2="260" y2="64" stroke="#334155"/>
          <line x1="0" y1="96" x2="260" y2="96" stroke="#334155"/>
          <text x="-14" y="21" text-anchor="end" fill="#fcd34d" font-size="11" font-weight="700">00</text>
          <text x="-14" y="53" text-anchor="end" fill="#fcd34d" font-size="11" font-weight="700">01</text>
          <text x="-14" y="85" text-anchor="end" fill="#fcd34d" font-size="11" font-weight="700">11</text>
          <text x="-14" y="117" text-anchor="end" fill="#fcd34d" font-size="11" font-weight="700">10</text>
          <rect x="70" y="37" width="120" height="54" rx="10" fill="rgba(34,197,94,0.16)" stroke="#22c55e" stroke-width="2" stroke-dasharray="4 2"/>
          <text x="32" y="21" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="97" y="21" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="162" y="21" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="227" y="21" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="32" y="53" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="97" y="53" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">1</text>
          <text x="162" y="53" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">1</text>
          <text x="227" y="53" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="32" y="85" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="97" y="85" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">1</text>
          <text x="162" y="85" text-anchor="middle" fill="#22c55e" font-size="13" font-weight="800">1</text>
          <text x="227" y="85" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="32" y="117" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="97" y="117" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="162" y="117" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="227" y="117" text-anchor="middle" fill="#64748b" font-size="12" font-weight="700">0</text>
          <text x="130" y="146" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Example Quad: m(5, 7, 13, 15) = B · D</text>
        </g>
      </svg>`);

    case 'phys_well':
      return wrapCard('1D Infinite Potential Well (Energy Levels)', 'QUANTUM', `<svg viewBox="0 0 640 165" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="157" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <line x1="170" y1="22" x2="170" y2="138" stroke="#38bdf8" stroke-width="3"/>
        <line x1="470" y1="22" x2="470" y2="138" stroke="#38bdf8" stroke-width="3"/>
        <line x1="170" y1="138" x2="470" y2="138" stroke="#38bdf8" stroke-width="3"/>
        <path d="M 170 116 Q 320 88 470 116" fill="none" stroke="#22c55e" stroke-width="2.2"/>
        <path d="M 170 76 Q 245 48 320 76 Q 395 104 470 76" fill="none" stroke="#f59e0b" stroke-width="2.2"/>
        <text x="485" y="120" fill="#86efac" font-size="11" font-weight="700">n = 1 (E₁)</text>
        <text x="485" y="80" fill="#fcd34d" font-size="11" font-weight="700">n = 2 (4E₁)</text>
        <text x="320" y="153" text-anchor="middle" fill="#94a3b8" font-size="10.5">x = 0 to x = L (V = 0 inside)</text>
      </svg>`);

    case 'phys_fiber':
      return wrapCard('Optical Fiber Total Internal Reflection & Acceptance Cone', 'OPTICS', `<svg viewBox="0 0 640 165" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="157" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <rect x="160" y="42" width="410" height="80" fill="rgba(56,189,248,0.12)" stroke="#38bdf8" stroke-width="1.5"/>
        <rect x="160" y="58" width="410" height="48" fill="rgba(34,197,94,0.14)" stroke="#22c55e" stroke-width="1.5"/>
        <polyline points="85,105 160,82 270,58 380,106 490,58 565,82" fill="none" stroke="#f59e0b" stroke-width="2.5"/>
        <text x="112" y="122" fill="#fcd34d" font-size="11" font-weight="700">θ<tspan dy="2" font-size="8">a</tspan></text>
        <text x="365" y="86" text-anchor="middle" fill="#86efac" font-size="11" font-weight="700">Core (n₁ &gt; n₂)</text>
        <text x="365" y="53" text-anchor="middle" fill="#7dd3fc" font-size="10">Cladding (n₂)</text>
      </svg>`);

    case 'phys_interference':
    case 'phys_diffraction':
    case 'phys_compton':
    case 'phys_laser':
    case 'phys_hall':
      return wrapCard('Physical System & Ray / Energy Geometry', 'APPLIED PHYSICS', `<svg viewBox="0 0 640 155" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="147" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <line x1="70" y1="120" x2="570" y2="120" stroke="#475569" stroke-width="1.5"/>
        <path d="M 80 120 Q 140 116 180 42 Q 220 116 280 120 Q 320 96 360 120 Q 400 108 440 120" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
        <text x="180" y="32" text-anchor="middle" fill="#7dd3fc" font-size="11.5" font-weight="700">Primary Peak / Central Fringe</text>
        <text x="320" y="139" text-anchor="middle" fill="#94a3b8" font-size="10.5">Intensity / Energy Distribution</text>
      </svg>`);

    case 'math_mvt':
    case 'math_curvature':
    case 'math_taylor':
    case 'math_fourier':
      return wrapCard('Geometric Function & Curve Visualization', 'CALCULUS', `<svg viewBox="0 0 640 155" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="147" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <line x1="80" y1="125" x2="560" y2="125" stroke="#475569" stroke-width="1.5"/>
        <line x1="110" y1="22" x2="110" y2="135" stroke="#475569" stroke-width="1.5"/>
        <path d="M 140 110 Q 310 20 500 95" fill="none" stroke="#22c55e" stroke-width="2.6"/>
        <line x1="185" y1="68" x2="435" y2="68" stroke="#f59e0b" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="310" cy="65" r="4.5" fill="#ec4899"/>
        <text x="310" y="54" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="700">c ∈ (a, b) | f'(c) Tangent</text>
      </svg>`);

    case 'dsa_linked_list':
      return wrapCard('Linked List Node & Pointer Chain', 'DATA STRUCTURES', `<svg viewBox="0 0 640 120" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
        ${[95, 240, 385].map((x, idx) => `<g transform="translate(${x}, 36)">
          <rect x="0" y="0" width="96" height="42" rx="6" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <line x1="62" y1="0" x2="62" y2="42" stroke="#38bdf8" stroke-width="1.5"/>
          <text x="31" y="25" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="700">Data ${idx + 1}</text>
          <text x="79" y="25" text-anchor="middle" fill="#7dd3fc" font-size="10">next</text>
          <line x1="96" y1="21" x2="142" y2="21" stroke="#22c55e" stroke-width="2"/>
          <polygon points="138,16 146,21 138,26" fill="#22c55e"/>
        </g>`).join('')}
        <text x="555" y="62" fill="#fca5a5" font-size="12" font-weight="700">NULL</text>
      </svg>`);

    case 'dsa_stack_queue':
    case 'dsa_tree':
    case 'dsa_graph':
    case 'ai_search':
    case 'ai_dtree':
      return wrapCard('Tree / Graph Traversal Structure', 'NODES & EDGES', `<svg viewBox="0 0 640 160" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="152" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <line x1="320" y1="36" x2="210" y2="82" stroke="#38bdf8" stroke-width="2"/>
        <line x1="320" y1="36" x2="430" y2="82" stroke="#38bdf8" stroke-width="2"/>
        <line x1="210" y1="82" x2="145" y2="128" stroke="#64748b" stroke-width="1.8"/>
        <line x1="210" y1="82" x2="275" y2="128" stroke="#64748b" stroke-width="1.8"/>
        <line x1="430" y1="82" x2="365" y2="128" stroke="#64748b" stroke-width="1.8"/>
        <line x1="430" y1="82" x2="495" y2="128" stroke="#64748b" stroke-width="1.8"/>
        ${[
          [320, 36, 'Root', '#22c55e'],
          [210, 82, 'L', '#38bdf8'],
          [430, 82, 'R', '#38bdf8'],
          [145, 128, 'L₁', '#f59e0b'],
          [275, 128, 'L₂', '#f59e0b'],
          [365, 128, 'R₁', '#f59e0b'],
          [495, 128, 'R₂', '#f59e0b']
        ].map(([cx, cy, label, color]) => `<circle cx="${cx}" cy="${cy}" r="17" fill="#0f172a" stroke="${color}" stroke-width="2.2"/><text x="${cx}" y="${cy + 4}" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">${label}</text>`).join('')}
      </svg>`);

    case 'ai_nn':
      return wrapCard('Neural Network / Perceptron Architecture', 'AI & ML', `<svg viewBox="0 0 640 155" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="147" rx="8" fill="#0b1220" stroke="#1e293b"/>
        ${[45, 80, 115].map((y, i) => `<line x1="175" y1="${y}" x2="310" y2="80" stroke="#38bdf8" stroke-width="1.8"/><circle cx="155" cy="${y}" r="15" fill="#0f172a" stroke="#22c55e" stroke-width="2"/><text x="155" y="${y + 4}" text-anchor="middle" fill="#86efac" font-size="10.5" font-weight="700">x${toSub(i + 1)}</text>`).join('')}
        <line x1="342" y1="80" x2="465" y2="80" stroke="#f59e0b" stroke-width="2.2"/>
        <circle cx="320" cy="80" r="24" fill="#0f172a" stroke="#f59e0b" stroke-width="2.2"/>
        <text x="320" y="84" text-anchor="middle" fill="#fcd34d" font-size="11" font-weight="700">Σ + b</text>
        <rect x="465" y="60" width="90" height="40" rx="8" fill="#0f172a" stroke="#ec4899" stroke-width="2"/>
        <text x="510" y="84" text-anchor="middle" fill="#f9a8d4" font-size="11" font-weight="700">ŷ = σ(z)</text>
      </svg>`);

    case 'ai_svm':
    case 'ai_kmeans':
      return wrapCard('Feature Space Decision Boundary & Margin', 'ML GEOMETRY', `<svg viewBox="0 0 640 155" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="147" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <line x1="170" y1="130" x2="470" y2="25" stroke="#22c55e" stroke-width="2.5"/>
        <line x1="135" y1="120" x2="435" y2="15" stroke="#38bdf8" stroke-width="1.5" stroke-dasharray="4 3"/>
        <line x1="205" y1="140" x2="505" y2="35" stroke="#ec4899" stroke-width="1.5" stroke-dasharray="4 3"/>
        <text x="320" y="142" text-anchor="middle" fill="#94a3b8" font-size="10.5">Optimal Hyperplane (Maximum Margin)</text>
      </svg>`);

    case 'web_box_model':
      return wrapCard('CSS Box Model Layers', 'WEB TECH', `<svg viewBox="0 0 640 165" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="157" rx="8" fill="#0b1220" stroke="#1e293b"/>
        <rect x="145" y="18" width="350" height="128" rx="6" fill="rgba(245,158,11,0.12)" stroke="#f59e0b" stroke-width="1.8" stroke-dasharray="4 3"/>
        <text x="320" y="33" text-anchor="middle" fill="#fcd34d" font-size="10" font-weight="700">MARGIN</text>
        <rect x="180" y="40" width="280" height="92" rx="6" fill="rgba(236,72,153,0.12)" stroke="#ec4899" stroke-width="2"/>
        <text x="320" y="54" text-anchor="middle" fill="#f9a8d4" font-size="10" font-weight="700">BORDER</text>
        <rect x="215" y="61" width="210" height="58" rx="5" fill="rgba(34,197,94,0.12)" stroke="#22c55e" stroke-width="1.8"/>
        <text x="320" y="75" text-anchor="middle" fill="#86efac" font-size="10" font-weight="700">PADDING</text>
        <rect x="250" y="82" width="140" height="26" rx="4" fill="rgba(56,189,248,0.22)" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="320" y="99" text-anchor="middle" fill="#f8fafc" font-size="10.5" font-weight="700">CONTENT</text>
      </svg>`);

    case 'web_dom':
    case 'web_http':
    case 'web_layout':
      return wrapCard('Web Architecture & DOM Flow', 'WEB TECH', `<svg viewBox="0 0 640 130" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="122" rx="8" fill="#0b1220" stroke="#1e293b"/>
        ${[
          [80, 'Client / Browser', '#38bdf8'],
          [265, 'HTTP / Server', '#a855f7'],
          [450, 'DOM / Render', '#22c55e']
        ].map(([x, lbl, col], idx) => `<rect x="${x}" y="42" width="130" height="44" rx="8" fill="#0f172a" stroke="${col}" stroke-width="2"/><text x="${x + 65}" y="68" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">${lbl}</text>${idx < 2 ? `<line x1="${x + 130}" y1="64" x2="${x + 185}" y2="64" stroke="#94a3b8" stroke-width="2"/>` : ''}`).join('')}
      </svg>`);

    case 'code_pointer_array':
    case 'code_recursion':
      return wrapCard('Contiguous Memory & Call-Stack Layout', 'PROGRAMMING', `<svg viewBox="0 0 640 120" width="100%" style="display:block;">
        <rect x="4" y="4" width="632" height="112" rx="8" fill="#0b1220" stroke="#1e293b"/>
        ${[0, 1, 2, 3, 4].map((i) => `<g transform="translate(${120 + i * 80}, 32)">
          <rect x="0" y="0" width="76" height="42" fill="#0f172a" stroke="#38bdf8" stroke-width="1.8"/>
          <text x="38" y="25" text-anchor="middle" fill="#f8fafc" font-size="11" font-weight="700">arr[${i}]</text>
          <text x="38" y="58" text-anchor="middle" fill="#94a3b8" font-size="9.5">0x10${i * 4}</text>
        </g>`).join('')}
      </svg>`);

    default:
      return '';
  }
}
