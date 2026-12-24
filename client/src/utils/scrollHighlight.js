/**
 * Shared deep-jump helper for secondary study tabs (Assignments, ExamRevision,
 * ExpectedQuestionPapers, LabManuals) when opened from Universal Search (Ctrl+K).
 */

function normalizeSearchText(str) {
  return String(str || '')
    .replace(/…+$/g, '')
    .replace(/\$+/g, '')
    .replace(/[_^{}\\]/g, ' ')
    .replace(/[^a-zA-Z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .toLowerCase();
}

export function findElementByTopicAttr(root, attrName, topicQuery) {
  if (!root || !topicQuery) return null;
  const qNorm = normalizeSearchText(topicQuery);
  if (!qNorm) return null;
  const els = Array.from(root.querySelectorAll(`[${attrName}]`));
  if (!els.length) return null;

  for (const el of els) {
    const valNorm = normalizeSearchText(el.getAttribute(attrName));
    if (!valNorm) continue;
    if (valNorm === qNorm || valNorm.includes(qNorm) || (qNorm.length >= 12 && qNorm.includes(valNorm))) {
      return el;
    }
  }

  const tokens = qNorm.split(' ').filter((t) => t.length >= 3);
  if (!tokens.length) return null;
  let bestEl = null;
  let bestScore = 0;
  for (const el of els) {
    const valNorm = normalizeSearchText(el.getAttribute(attrName));
    if (!valNorm) continue;
    let hits = 0;
    for (const tok of tokens) {
      if (valNorm.includes(tok)) hits += 1;
    }
    const score = hits / tokens.length;
    if (score > bestScore && score >= 0.45) {
      bestScore = score;
      bestEl = el;
    }
  }
  return bestEl;
}

export function scrollAndHighlightElement(el, { block = 'center', delayMs = 240, durationMs = 2800 } = {}) {
  if (!el || typeof el.scrollIntoView !== 'function') return () => {};
  const scrollTimer = setTimeout(() => {
    try {
      el.scrollIntoView({ behavior: 'smooth', block });
      el.classList.remove('acn-search-jump-highlight');
      void el.offsetWidth;
      el.classList.add('acn-search-jump-highlight');
    } catch {}
  }, delayMs);
  const clearTimer = setTimeout(() => {
    try {
      el.classList.remove('acn-search-jump-highlight');
    } catch {}
  }, delayMs + durationMs);
  return () => {
    clearTimeout(scrollTimer);
    clearTimeout(clearTimer);
  };
}
