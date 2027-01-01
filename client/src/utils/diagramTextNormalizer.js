/**
 * Shared Diagram Text Normalizer
 * Canonicalizes LaTeX symbols, math subscripts/superscripts, and line-wrapping
 * consistently across static Markdown notes, Mermaid diagrams, SmartDiagramRenderer,
 * and raw AI-generated SVGs — without corrupting snake_case code identifiers or currency.
 */

const GREEK_AND_SYMBOLS = {
  '\\Omega': 'Ω',
  '\\omega': 'ω',
  '\\theta': 'θ',
  '\\varphi': 'φ',
  '\\phi': 'φ',
  '\\pi': 'π',
  '\\Delta': 'Δ',
  '\\delta': 'δ',
  '\\mu': 'μ',
  '\\alpha': 'α',
  '\\beta': 'β',
  '\\gamma': 'γ',
  '\\lambda': 'λ',
  '\\sigma': 'σ',
  '\\pm': '±',
  '\\times': '×',
  '\\cdot': '·',
  '\\leq': '≤',
  '\\le': '≤',
  '\\geq': '≥',
  '\\ge': '≥',
  '\\neq': '≠',
  '\\approx': '≈',
  '\\infty': '∞',
  '\\degree': '°',
  '^\\circ': '°',
  '\\rightarrow': '→',
  '\\leftrightarrow': '↔',
  '\\parallel': '||',
  '\\Vert': '||'
};

const UNICODE_SUB_DIGITS = {
  '0': '₀', '1': '₁', '2': '₂', '3': '₃', '4': '₄',
  '5': '₅', '6': '₆', '7': '₇', '8': '₈', '9': '₉',
  '+': '₊', '-': '₋', '=': '₌', '(': '₍', ')': '₎'
};

const UNICODE_SUP_CHARS = {
  '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴',
  '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹',
  '+': '⁺', '-': '⁻', '=': '⁼', '(': '⁽', ')': '⁾',
  'n': 'ⁿ', 'i': 'ⁱ'
};

function toUnicodeSubIfSupported(txt) {
  const s = String(txt || '');
  if (/^[0-9+\-=()]+$/.test(s)) {
    return s.split('').map((ch) => UNICODE_SUB_DIGITS[ch] || ch).join('');
  }
  return s;
}

function toUnicodeSupIfSupported(txt) {
  const s = String(txt || '');
  if (/^[0-9+\-=()ni]+$/.test(s)) {
    return s.split('').map((ch) => UNICODE_SUP_CHARS[ch] || ch).join('');
  }
  return `^${s}`;
}

/**
 * Unwraps math delimiters ($...$ / $$...$$) without mangling literal currency ($100, $5.50),
 * replaces common LaTeX symbols, and protects multi-letter snake_case code words.
 */
export function replaceLatexSymbols(input = '') {
  let str = String(input ?? '');
  if (!str) return '';

  str = str
    .replace(/\$\$([^$]+)\$\$/g, (_, inner) => inner.trim())
    .replace(/\$(?!\s*\d|[A-Z]{1,3}\$?\d)([^$\n]+)\$/g, (full, inner, offset, wholeStr) => {
      const nextChar = wholeStr[offset + full.length] || '';
      if (/\d/.test(nextChar) && /^[A-Z]{1,3}$/.test(inner)) {
        return full;
      }
      if (/[\\_^={}]/.test(inner) || inner.trim().length <= 4) {
        return inner.trim();
      }
      return full;
    });

  str = str.replace(/\\text\{([^{}]+)\}/g, '$1');
  // Precomposed LaTeX diacritics (hat, bar/overline, vec, partial, nabla)
  str = str
    .replace(/\\hat\{\s*y\s*\}/g, 'ŷ')
    .replace(/\\hat\{\s*Y\s*\}/g, 'Ŷ')
    .replace(/\\hat\{\s*([A-Za-z])\s*\}/g, '$1\u0302')
    .replace(/\\(?:bar|overline)\{\s*([A-Za-z0-9]+)\s*\}/g, '$1\u0304')
    .replace(/\\vec\{\s*([A-Za-z0-9]+)\s*\}/g, '$1\u20D7')
    .replace(/\\partial(?![a-zA-Z])/g, '∂')
    .replace(/\\nabla(?![a-zA-Z])/g, '∇');
  for (const [tex, sym] of Object.entries(GREEK_AND_SYMBOLS)) {
    str = str.split(tex).join(sym);
  }
  str = str.replace(/\\to(?![a-zA-Z])/g, '→');
  return str;
}

/**
 * Normalizes math expressions into canonical <sub>...</sub> / <sup>...</sup> strings
 * while NEVER corrupting snake_case code identifiers (binary_search, max_heap, etc.).
 */
export function normalizeRawMathToHtmlTags(input = '') {
  let str = replaceLatexSymbols(input);

  // Explicit braced LaTeX sub/sup: R_{eq}, V_{th}, x^{2}, 10^{-3}
  str = str
    .replace(/_\{([^{}]+)\}/g, '<sub>$1</sub>')
    .replace(/\^\{([^{}]+)\}/g, '<sup>$1</sup>');

  // Unbraced 1-char math/circuit base variables (or Greek symbols) only:
  // matches V_th, R_L, I_N, R_1, x_0, theta_1 (single base symbol + compact 1..4 char subscript)
  // and leaves multi-letter code identifiers like binary_search / quick_sort completely untouched.
  str = str
    .replace(
      /(?<![A-Za-z0-9_])([A-Za-zΩωθφΔδμαβγλσ])_([A-Za-z0-9+-]{1,4})(?![A-Za-z0-9_])/g,
      '$1<sub>$2</sub>'
    )
    .replace(
      /([A-Za-z0-9)ΩωθφΔπ])\^([+-]?[A-Za-z0-9]{1,4})(?![A-Za-z0-9])/g,
      '$1<sup>$2</sup>'
    );

  return str;
}

/**
 * Normalizes a label into clean plain Unicode text for Mermaid (htmlLabels: false SVG mode)
 * and wraps long lines cleanly with \n so wide text never overflows nodes or viewBox.
 * Notice: NEVER emits HTML <sub>/<sup> inside Mermaid SVG mode (which prints literal tags).
 */
export function formatForMermaidLabel(raw = '', maxChars = 28) {
  let str = replaceLatexSymbols(raw);

  // Normalize explicit <br/> and standalone literal \n (excluding LaTeX \neq, \nu, \nabla, \not) cleanly
  str = str.replace(/\\n(?!(?:eq|u|abla|ot(?:in)?|atural)\b)|<br\s*\/?>/gi, '\n');

  // Convert HTML <sub>/<sup> and LaTeX _{...} / ^{...} cleanly into Unicode or compact notation
  str = str
    .replace(/<sub>(.*?)<\/sub>/gi, (_, inner) => toUnicodeSubIfSupported(inner.trim()))
    .replace(/<sup>(.*?)<\/sup>/gi, (_, inner) => toUnicodeSupIfSupported(inner.trim()))
    .replace(/_\{([^{}]+)\}/g, (_, inner) => toUnicodeSubIfSupported(inner.trim()))
    .replace(/\^\{([^{}]+)\}/g, (_, inner) => toUnicodeSupIfSupported(inner.trim()))
    .replace(
      /(?<![A-Za-z0-9_])([A-Za-zΩωθφΔδμαβγλσ])_([A-Za-z0-9+-]{1,4})(?![A-Za-z0-9_])/g,
      (_, base, sub) => `${base}${toUnicodeSubIfSupported(sub)}`
    )
    .replace(
      /([A-Za-z0-9)ΩωθφΔπ])\^([+-]?[A-Za-z0-9]{1,4})(?![A-Za-z0-9])/g,
      (_, base, sup) => `${base}${toUnicodeSupIfSupported(sup)}`
    );

  // Strip stray styling HTML tags while preserving pseudo-tags like <stdio.h>
  str = str
    .replace(/<\/?(?:b|strong|i|em|code|span)>/gi, '')
    .replace(/<([A-Za-z0-9_.\s/-]{1,40})>/g, '$1')
    .replace(/"/g, "'")
    .trim();

  if (!str) return '';

  // Word-wrap each line cleanly without cutting short tokens; emit <br/> (Mermaid lineBreakRegex)
  const inputLines = str.split(/\r?\n/);
  const wrappedLines = [];

  for (const line of inputLines) {
    const trimmed = line.replace(/\s+/g, ' ').trim();
    if (!trimmed) continue;
    if (trimmed.length <= maxChars) {
      wrappedLines.push(trimmed);
      continue;
    }
    const words = trimmed.split(' ');
    let current = '';
    for (const word of words) {
      if (!current) {
        current = word;
      } else if (current.length + 1 + word.length <= maxChars) {
        current += ` ${word}`;
      } else {
        wrappedLines.push(current);
        current = word;
      }
    }
    if (current) wrappedLines.push(current);
  }

  return wrappedLines.join('<br/>').replace(/(<br\s*\/?>\s*){2,}/gi, '<br/>');
}

const MATH_TOKEN_DETECT_RE = /<sub>|<sup>|_\{|\^\{|\$(?=[^$\n]*[\\_^={}])|\\(?:Omega|omega|theta|varphi|phi|pi|Delta|delta|mu|alpha|beta|gamma|lambda|sigma|pm|times|cdot|leq|geq|neq|approx|infty|degree|rightarrow|leftrightarrow)|(?<![A-Za-z0-9_])[A-Za-zΩωθφΔ]_([A-Za-z0-9+-]{1,4})(?![A-Za-z0-9_])|[A-Za-z0-9)]\^[+-]?[A-Za-z0-9]{1,4}/i;

/**
 * Safely upgrades a DOM SVG <text> element that still contains raw HTML/LaTeX/caret
 * subscripts or superscripts into properly positioned SVG <tspan> elements.
 * Skips elements that already manage <tspan> children (100% idempotent & non-destructive).
 */
export function upgradeSvgTextNode(textEl) {
  if (!textEl || typeof textEl.querySelector !== 'function') return;
  if (textEl.querySelector('tspan')) return;

  const raw = textEl.innerHTML ?? textEl.textContent ?? '';
  if (!raw || !MATH_TOKEN_DETECT_RE.test(raw)) return;

  const normalized = normalizeRawMathToHtmlTags(raw);
  const parts = normalized.split(/(<(?:sub|sup)>.*?<\/(?:sub|sup)>)/gi).filter(Boolean);
  if (parts.length <= 1 && !/<(?:sub|sup)>/i.test(normalized)) {
    if (normalized !== raw) {
      textEl.textContent = normalized;
    }
    return;
  }

  const SVG_NS = 'http://www.w3.org/2000/svg';
  const doc = textEl.ownerDocument || document;
  textEl.textContent = '';

  let pendingResetDy = 0;
  for (const part of parts) {
    const subMatch = part.match(/^<sub>(.*?)<\/sub>$/i);
    const supMatch = part.match(/^<sup>(.*?)<\/sup>$/i);
    const tspan = doc.createElementNS(SVG_NS, 'tspan');

    if (subMatch) {
      tspan.textContent = subMatch[1];
      tspan.setAttribute('font-size', '0.72em');
      tspan.setAttribute('dy', String(3 + pendingResetDy));
      pendingResetDy = -3;
    } else if (supMatch) {
      tspan.textContent = supMatch[1];
      tspan.setAttribute('font-size', '0.72em');
      tspan.setAttribute('dy', String(-4 + pendingResetDy));
      pendingResetDy = 4;
    } else {
      tspan.textContent = part;
      if (pendingResetDy !== 0) {
        tspan.setAttribute('dy', String(pendingResetDy));
        pendingResetDy = 0;
      }
    }
    textEl.appendChild(tspan);
  }
}

/**
 * Mermaid 12 (htmlLabels: false) wraps each line of text inside <tspan x="0" dy="1em">.
 * This safely upgrades leaf <tspan> / <text> elements with math subscripts/superscripts
 * (e.g. V_th, R_L, P_{max}, x^2) into nested 0.72em <tspan> nodes WITHOUT breaking
 * Mermaid's row-level x/dy line-break positioning.
 */
export function upgradeMermaidLeafTspans(svgEl) {
  if (!svgEl || typeof svgEl.querySelectorAll !== 'function') return;
  const SVG_NS = 'http://www.w3.org/2000/svg';
  const doc = svgEl.ownerDocument || document;

  const candidates = [];
  svgEl.querySelectorAll('text').forEach((textEl) => {
    const tspans = Array.from(textEl.querySelectorAll('tspan'));
    if (tspans.length === 0) {
      candidates.push(textEl);
    } else {
      tspans.forEach((ts) => {
        if (ts.children.length === 0) candidates.push(ts);
      });
    }
  });

  candidates.forEach((el) => {
    if (el.dataset?.mermaidSubUpgraded === '1') return;
    const raw = el.textContent ?? '';
    if (!raw || !MATH_TOKEN_DETECT_RE.test(raw)) return;

    const normalized = normalizeRawMathToHtmlTags(raw);
    if (!/<(?:sub|sup)>/i.test(normalized)) {
      if (normalized !== raw) el.textContent = normalized;
      if (el.dataset) el.dataset.mermaidSubUpgraded = '1';
      return;
    }

    const parts = normalized.split(/(<(?:sub|sup)>.*?<\/(?:sub|sup)>)/gi).filter(Boolean);
    el.textContent = '';

    let pendingResetDy = 0;
    for (const part of parts) {
      const subMatch = part.match(/^<sub>(.*?)<\/sub>$/i);
      const supMatch = part.match(/^<sup>(.*?)<\/sup>$/i);
      const child = doc.createElementNS(SVG_NS, 'tspan');

      if (subMatch) {
        child.textContent = subMatch[1];
        child.setAttribute('font-size', '0.72em');
        child.setAttribute('dy', String(3 + pendingResetDy));
        pendingResetDy = -3;
      } else if (supMatch) {
        child.textContent = supMatch[1];
        child.setAttribute('font-size', '0.72em');
        child.setAttribute('dy', String(-4 + pendingResetDy));
        pendingResetDy = 4;
      } else {
        child.textContent = part;
        if (pendingResetDy !== 0) {
          child.setAttribute('dy', String(pendingResetDy));
          pendingResetDy = 0;
        }
      }
      el.appendChild(child);
    }
    if (el.dataset) el.dataset.mermaidSubUpgraded = '1';
  });
}

/**
 * Recursively strips raw LaTeX/HTML clutter inside schematic/diagram JSON specs
 * so SmartDiagramRenderer labels stay crisp and uniform.
 */
export function normalizeDiagramSpecStrings(node) {
  if (typeof node === 'string') {
    return replaceLatexSymbols(node)
      .replace(/<sub>(.*?)<\/sub>/gi, '$1')
      .replace(/<sup>(.*?)<\/sup>/gi, (_, s) => toUnicodeSupIfSupported(s))
      .replace(/_\{([^{}]+)\}/g, '$1')
      .replace(/\^\{([^{}]+)\}/g, (_, s) => toUnicodeSupIfSupported(s));
  }
  if (Array.isArray(node)) {
    return node.map(normalizeDiagramSpecStrings);
  }
  if (node && typeof node === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(node)) {
      if (k === 'type' || k === 'id' || k === 'preset' || k === 'wave' || k === 'color') {
        out[k] = v;
      } else {
        out[k] = normalizeDiagramSpecStrings(v);
      }
    }
    return out;
  }
  return node;
}
