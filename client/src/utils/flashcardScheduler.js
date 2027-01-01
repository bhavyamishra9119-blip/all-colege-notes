const STORAGE_KEY = 'acn_flashcard_progress_v1';
const DAY_MS = 24 * 60 * 60 * 1000;
const MIN_MS = 60 * 1000;

/**
 * Pure-JS offline spaced-repetition scheduler (SM-2 / FSRS-lite).
 * Stores per-card state in localStorage so students can drill offline on Android/PWA.
 */
export function loadFlashcardProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

export function saveFlashcardProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress || {}));
  } catch {
    // Ignore storage quota errors in private mode
  }
}

export function clearFlashcardProgress() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
}

/**
 * Compute next card scheduling state for a rating: 'again' | 'hard' | 'good' | 'easy'.
 */
export function computeNextState(prevState, rating, now = Date.now()) {
  const prev = prevState || {
    reps: 0,
    lapses: 0,
    ease: 2.5,
    intervalDays: 0,
    stability: 0,
    dueAt: 0,
    lastReviewedAt: 0,
  };

  let { reps, lapses, ease, intervalDays } = prev;
  let dueOffsetMs = DAY_MS;

  if (rating === 'again') {
    reps = 0;
    lapses = (lapses || 0) + 1;
    ease = Math.max(1.3, (ease || 2.5) - 0.2);
    intervalDays = 0;
    dueOffsetMs = 10 * MIN_MS;
  } else if (rating === 'hard') {
    reps = (reps || 0) + 1;
    ease = Math.max(1.3, (ease || 2.5) - 0.12);
    intervalDays = reps === 1 ? 0.5 : Math.max(1, Number(((intervalDays || 1) * 1.25).toFixed(2)));
    dueOffsetMs = intervalDays * DAY_MS;
  } else if (rating === 'good') {
    reps = (reps || 0) + 1;
    if (reps === 1) intervalDays = 1;
    else if (reps === 2) intervalDays = 4;
    else intervalDays = Math.min(180, Number(((intervalDays || 1) * (ease || 2.5)).toFixed(2)));
    dueOffsetMs = intervalDays * DAY_MS;
  } else if (rating === 'easy') {
    reps = (reps || 0) + 1;
    ease = Math.min(3.0, (ease || 2.5) + 0.12);
    if (reps === 1) intervalDays = 3;
    else if (reps === 2) intervalDays = 7;
    else intervalDays = Math.min(240, Number(((intervalDays || 1) * (ease || 2.5) * 1.3).toFixed(2)));
    dueOffsetMs = intervalDays * DAY_MS;
  }

  return {
    reps,
    lapses,
    ease: Number(ease.toFixed(2)),
    intervalDays,
    stability: intervalDays,
    dueAt: now + dueOffsetMs,
    lastReviewedAt: now,
  };
}

export function formatIntervalLabel(prevState, rating) {
  const next = computeNextState(prevState, rating, 0);
  if (next.dueAt < DAY_MS) {
    const mins = Math.max(1, Math.round(next.dueAt / MIN_MS));
    if (mins < 60) return `${mins}m`;
    return `${Math.round(mins / 60)}h`;
  }
  const days = Math.round(next.intervalDays);
  if (days < 30) return `${days}d`;
  const months = Math.round(days / 30);
  return `${months}mo`;
}

export function previewNextIntervals(cardId, progress) {
  const state = progress?.[cardId];
  return {
    again: formatIntervalLabel(state, 'again'),
    hard: formatIntervalLabel(state, 'hard'),
    good: formatIntervalLabel(state, 'good'),
    easy: formatIntervalLabel(state, 'easy'),
  };
}

export function reviewFlashcard(cardId, rating, progress = loadFlashcardProgress()) {
  const nextState = computeNextState(progress[cardId], rating);
  const updated = {
    ...progress,
    [cardId]: nextState,
  };
  saveFlashcardProgress(updated);
  return updated;
}

export function isCardDue(cardId, progress, now = Date.now()) {
  const st = progress?.[cardId];
  if (!st) return true;
  return (st.dueAt || 0) <= now;
}

export function isCardMastered(cardId, progress) {
  const st = progress?.[cardId];
  if (!st) return false;
  return (st.reps || 0) >= 2 && (st.intervalDays || 0) >= 3;
}

/**
 * Compute overall, per-subject, and per-unit mastery stats.
 */
export function getMasteryStats(cards = [], progress = {}, now = Date.now()) {
  let due = 0;
  let mastered = 0;
  let reviewed = 0;
  const bySubject = {};
  const byUnit = {};

  for (const card of cards) {
    const st = progress?.[card.id];
    const cardDue = !st || (st.dueAt || 0) <= now;
    const cardMastered = !!st && (st.reps || 0) >= 2 && (st.intervalDays || 0) >= 3;
    const cardReviewed = !!st && (st.reps || 0) >= 1;

    if (cardDue) due += 1;
    if (cardMastered) mastered += 1;
    if (cardReviewed) reviewed += 1;

    if (!bySubject[card.subjectId]) {
      bySubject[card.subjectId] = {
        subjectId: card.subjectId,
        subjectCode: card.subjectCode,
        subjectName: card.subjectName,
        total: 0,
        due: 0,
        mastered: 0,
        reviewed: 0,
        masteryPct: 0,
      };
    }
    const sub = bySubject[card.subjectId];
    sub.total += 1;
    if (cardDue) sub.due += 1;
    if (cardMastered) sub.mastered += 1;
    if (cardReviewed) sub.reviewed += 1;

    const unitKey = `${card.subjectId}:${card.unit}`;
    if (!byUnit[unitKey]) {
      byUnit[unitKey] = {
        subjectId: card.subjectId,
        unit: card.unit,
        total: 0,
        due: 0,
        mastered: 0,
        reviewed: 0,
        masteryPct: 0,
      };
    }
    const u = byUnit[unitKey];
    u.total += 1;
    if (cardDue) u.due += 1;
    if (cardMastered) u.mastered += 1;
    if (cardReviewed) u.reviewed += 1;
  }

  for (const sub of Object.values(bySubject)) {
    // Give 50% credit for first-pass reviewed, 100% for mastered
    const weighted = sub.mastered + (sub.reviewed - sub.mastered) * 0.5;
    sub.masteryPct = sub.total > 0 ? Math.round((weighted / sub.total) * 100) : 0;
  }

  for (const u of Object.values(byUnit)) {
    const weighted = u.mastered + (u.reviewed - u.mastered) * 0.5;
    u.masteryPct = u.total > 0 ? Math.round((weighted / u.total) * 100) : 0;
  }

  const total = cards.length;
  const weightedTotal = mastered + (reviewed - mastered) * 0.5;
  const masteryPct = total > 0 ? Math.round((weightedTotal / total) * 100) : 0;

  return {
    total,
    due,
    mastered,
    reviewed,
    masteryPct,
    bySubject,
    byUnit,
  };
}
