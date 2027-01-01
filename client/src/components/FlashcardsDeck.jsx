import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import { X, RotateCcw, CheckCircle2, Layers, Sparkles, ArrowRight } from 'lucide-react';
import { MathText } from '../utils/mathRenderer';
import {
  clearFlashcardProgress,
  getMasteryStats,
  isCardDue,
  previewNextIntervals,
  reviewFlashcard,
} from '../utils/flashcardScheduler';

const KIND_LABELS = {
  trap: 'Exam Trap',
  rule: 'Important Rule',
  formula: 'Formula / Law',
  fact: 'Key Concept',
};

export default function FlashcardsDeck({
  isOpen,
  onClose,
  cards = [],
  activeProgram = 'BTECH',
  progress,
  onProgressChange,
  initialSubjectId = 'all',
}) {
  const [subjectFilter, setSubjectFilter] = useState(initialSubjectId);
  const [unitFilter, setUnitFilter] = useState('all');
  const [dueOnly, setDueOnly] = useState(true);
  const [flipped, setFlipped] = useState(false);
  const [cardIndex, setCardIndex] = useState(0);
  const [sessionReviewed, setSessionReviewed] = useState(0);

  const isDigital =
    typeof document !== 'undefined' &&
    document.body.classList.contains('theme-clean');

  useEffect(() => {
    if (isOpen) {
      setSubjectFilter(initialSubjectId || 'all');
      setUnitFilter('all');
      setFlipped(false);
      setCardIndex(0);
    }
  }, [isOpen, initialSubjectId]);

  const programCards = useMemo(
    () => cards.filter((c) => !activeProgram || c.program === activeProgram),
    [cards, activeProgram]
  );

  const subjects = useMemo(() => {
    const map = new Map();
    for (const c of programCards) {
      if (!map.has(c.subjectId)) {
        map.set(c.subjectId, { id: c.subjectId, code: c.subjectCode, name: c.subjectName });
      }
    }
    return Array.from(map.values());
  }, [programCards]);

  const stats = useMemo(
    () => getMasteryStats(programCards, progress),
    [programCards, progress]
  );

  const filteredCards = useMemo(() => {
    return programCards.filter((c) => {
      if (subjectFilter !== 'all' && c.subjectId !== subjectFilter) return false;
      if (unitFilter !== 'all' && c.unit !== Number(unitFilter)) return false;
      if (dueOnly && !isCardDue(c.id, progress)) return false;
      return true;
    });
  }, [programCards, subjectFilter, unitFilter, dueOnly, progress]);

  const safeIndex = filteredCards.length > 0 ? Math.min(cardIndex, filteredCards.length - 1) : 0;
  const currentCard = filteredCards[safeIndex] || null;
  const intervals = currentCard ? previewNextIntervals(currentCard.id, progress) : null;

  const handleRate = (rating) => {
    if (!currentCard) return;
    const updated = reviewFlashcard(currentCard.id, rating, progress);
    onProgressChange(updated);
    setSessionReviewed((n) => n + 1);
    setFlipped(false);
    if (!dueOnly) {
      setCardIndex((prev) => (prev + 1 < filteredCards.length ? prev + 1 : 0));
    }
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
        return;
      }
      if (!currentCard) return;
      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        const ratings = ['again', 'hard', 'good', 'easy'];
        handleRate(ratings[Number(e.key) - 1]);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  if (!isOpen || typeof document === 'undefined') return null;

  const bgOverlay = isDigital ? 'rgba(15, 23, 42, 0.45)' : 'rgba(2, 6, 23, 0.82)';
  const modalBg = isDigital ? '#ffffff' : '#09111f';
  const surfaceBg = isDigital ? '#f8fafc' : '#0f192d';
  const surface2Bg = isDigital ? '#f1f5f9' : '#16233d';
  const borderCol = isDigital ? 'rgba(15, 23, 42, 0.12)' : 'rgba(148, 163, 184, 0.16)';
  const textMain = isDigital ? '#0f172a' : '#f1f5f9';
  const textMuted = isDigital ? '#475569' : '#94a3b8';
  const accent = isDigital ? '#2563eb' : '#38bdf8';

  const unitBars = [1, 2, 3, 4].map((u) => {
    const unitCards = programCards.filter(
      (c) => (subjectFilter === 'all' || c.subjectId === subjectFilter) && c.unit === u
    );
    const uStats = getMasteryStats(unitCards, progress);
    return { unit: u, ...uStats };
  });

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Offline Flashcards and Unit Mastery"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 9999,
        background: bgOverlay,
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '12px',
      }}
    >
      <div
        style={{
          width: '100%',
          maxWidth: '780px',
          maxHeight: '92vh',
          overflowY: 'auto',
          background: modalBg,
          color: textMain,
          border: `1px solid ${borderCol}`,
          borderRadius: '18px',
          padding: '18px',
          boxShadow: isDigital
            ? '0 24px 60px rgba(15, 23, 42, 0.18)'
            : '0 24px 60px rgba(0, 0, 0, 0.6)',
        }}
      >
        {/* Top Header */}
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: '12px',
            marginBottom: '14px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
            <Layers size={20} color={accent} />
            <h2 style={{ margin: 0, fontSize: '1.15rem', fontWeight: 800, color: textMain }}>
              Flashcards &amp; Unit Mastery
            </h2>
            <span
              style={{
                fontSize: '0.75rem',
                fontWeight: 700,
                padding: '3px 9px',
                borderRadius: '999px',
                background: isDigital ? 'rgba(37,99,235,0.1)' : 'rgba(56,189,248,0.16)',
                color: accent,
              }}
            >
              {stats.masteryPct}% Mastered · {stats.due} Due
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close flashcards"
            style={{
              background: surfaceBg,
              color: textMain,
              border: `1px solid ${borderCol}`,
              borderRadius: '10px',
              padding: '6px 8px',
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
            }}
          >
            <X size={18} />
          </button>
        </div>

        {/* Unit Mastery Progress Strip */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
            gap: '8px',
            marginBottom: '14px',
          }}
        >
          {unitBars.map((ub) => (
            <button
              key={ub.unit}
              type="button"
              onClick={() => {
                setUnitFilter((cur) => (cur === String(ub.unit) ? 'all' : String(ub.unit)));
                setCardIndex(0);
                setFlipped(false);
              }}
              style={{
                textAlign: 'left',
                padding: '8px 10px',
                borderRadius: '12px',
                background: unitFilter === String(ub.unit) ? surface2Bg : surfaceBg,
                border: `1px solid ${
                  unitFilter === String(ub.unit) ? accent : borderCol
                }`,
                cursor: 'pointer',
                color: textMain,
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  fontSize: '0.74rem',
                  fontWeight: 700,
                  marginBottom: '5px',
                }}
              >
                <span>Unit {ub.unit}</span>
                <span style={{ color: accent }}>{ub.masteryPct}%</span>
              </div>
              <div
                style={{
                  height: '5px',
                  borderRadius: '999px',
                  background: isDigital ? '#e2e8f0' : '#1e293b',
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    height: '100%',
                    width: `${ub.masteryPct}%`,
                    background: accent,
                    transition: 'width 200ms ease',
                  }}
                />
              </div>
              <div style={{ fontSize: '0.68rem', color: textMuted, marginTop: '4px' }}>
                {ub.due} due / {ub.total}
              </div>
            </button>
          ))}
        </div>

        {/* Filter Bar */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: '8px',
            alignItems: 'center',
            marginBottom: '14px',
          }}
        >
          <select
            aria-label="Filter by subject"
            value={subjectFilter}
            onChange={(e) => {
              setSubjectFilter(e.target.value);
              setCardIndex(0);
              setFlipped(false);
            }}
            style={{
              flex: '1 1 200px',
              padding: '8px 10px',
              borderRadius: '10px',
              background: surfaceBg,
              color: textMain,
              border: `1px solid ${borderCol}`,
              fontSize: '0.84rem',
              fontWeight: 600,
            }}
          >
            <option value="all">All {activeProgram} Subjects ({programCards.length})</option>
            {subjects.map((s) => (
              <option key={s.id} value={s.id}>
                {s.code} — {s.name} ({stats.bySubject[s.id]?.due ?? 0} due)
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => {
              setDueOnly((d) => !d);
              setCardIndex(0);
              setFlipped(false);
            }}
            style={{
              padding: '8px 12px',
              borderRadius: '10px',
              background: dueOnly ? accent : surfaceBg,
              color: dueOnly ? '#ffffff' : textMain,
              border: `1px solid ${dueOnly ? accent : borderCol}`,
              fontSize: '0.8rem',
              fontWeight: 700,
              cursor: 'pointer',
            }}
          >
            {dueOnly ? `Due Only (${filteredCards.length})` : `All Cards (${filteredCards.length})`}
          </button>

          <button
            type="button"
            onClick={() => {
              clearFlashcardProgress();
              onProgressChange({});
              setCardIndex(0);
              setFlipped(false);
              setSessionReviewed(0);
            }}
            title="Reset saved progress"
            style={{
              padding: '8px 10px',
              borderRadius: '10px',
              background: surfaceBg,
              color: textMuted,
              border: `1px solid ${borderCol}`,
              fontSize: '0.78rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '5px',
            }}
          >
            <RotateCcw size={14} /> Reset
          </button>
        </div>

        {/* Main Card Area */}
        {currentCard ? (
          <div
            style={{
              background: surfaceBg,
              border: `1px solid ${borderCol}`,
              borderRadius: '16px',
              padding: '20px',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                gap: '8px',
                flexWrap: 'wrap',
                marginBottom: '14px',
                fontSize: '0.76rem',
                color: textMuted,
                fontWeight: 600,
              }}
            >
              <span>
                {currentCard.subjectCode} · Unit {currentCard.unit} ·{' '}
                <strong style={{ color: accent }}>
                  {KIND_LABELS[currentCard.kind] || 'Recall'}
                </strong>
              </span>
              <span>
                Card {safeIndex + 1} of {filteredCards.length}
                {sessionReviewed > 0 ? ` · ${sessionReviewed} reviewed` : ''}
              </span>
            </div>

            <div
              onClick={() => setFlipped((f) => !f)}
              role="button"
              tabIndex={0}
              style={{
                minHeight: '165px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                padding: '18px',
                borderRadius: '14px',
                background: surface2Bg,
                border: `1px dashed ${borderCol}`,
                cursor: 'pointer',
              }}
            >
              <div
                style={{
                  fontSize: '0.72rem',
                  fontWeight: 800,
                  letterSpacing: '0.06em',
                  textTransform: 'uppercase',
                  color: accent,
                  marginBottom: '8px',
                }}
              >
                {flipped ? 'Answer / Verification' : 'Prompt (Tap or Press Space to Flip)'}
              </div>

              <div
                style={{
                  fontSize: '1.02rem',
                  lineHeight: 1.55,
                  fontWeight: flipped ? 500 : 700,
                  color: textMain,
                  overflowWrap: 'anywhere',
                }}
              >
                <MathText text={flipped ? currentCard.back : currentCard.front} as="div" />
              </div>
            </div>

            {/* Action Buttons */}
            {!flipped ? (
              <div style={{ marginTop: '14px', display: 'flex', justifyContent: 'center' }}>
                <button
                  type="button"
                  onClick={() => setFlipped(true)}
                  style={{
                    padding: '10px 22px',
                    borderRadius: '12px',
                    background: accent,
                    color: '#ffffff',
                    border: 'none',
                    fontSize: '0.9rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                  }}
                >
                  Show Answer <ArrowRight size={16} />
                </button>
              </div>
            ) : (
              <div
                style={{
                  marginTop: '14px',
                  display: 'grid',
                  gridTemplateColumns: 'repeat(4, minmax(0, 1fr))',
                  gap: '8px',
                }}
              >
                {[
                  { key: 'again', label: 'Again', color: '#ef4444', hint: '1' },
                  { key: 'hard', label: 'Hard', color: '#f59e0b', hint: '2' },
                  { key: 'good', label: 'Good', color: '#22c55e', hint: '3' },
                  { key: 'easy', label: 'Easy', color: accent, hint: '4' },
                ].map((btn) => (
                  <button
                    key={btn.key}
                    type="button"
                    onClick={() => handleRate(btn.key)}
                    style={{
                      padding: '10px 6px',
                      borderRadius: '12px',
                      background: modalBg,
                      color: textMain,
                      border: `1.5px solid ${btn.color}`,
                      cursor: 'pointer',
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      gap: '2px',
                    }}
                  >
                    <span style={{ fontWeight: 800, fontSize: '0.86rem', color: btn.color }}>
                      {btn.label}
                    </span>
                    <span style={{ fontSize: '0.72rem', color: textMuted }}>
                      {intervals?.[btn.key]} ({btn.hint})
                    </span>
                  </button>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div
            style={{
              background: surfaceBg,
              border: `1px solid ${borderCol}`,
              borderRadius: '16px',
              padding: '28px 18px',
              textAlign: 'center',
            }}
          >
            <CheckCircle2 size={36} color="#22c55e" style={{ marginBottom: '10px' }} />
            <h3 style={{ margin: '0 0 6px', fontSize: '1.05rem', color: textMain }}>
              All due cards cleared!
            </h3>
            <p style={{ margin: '0 0 14px', fontSize: '0.85rem', color: textMuted }}>
              Switch to &ldquo;All Cards&rdquo; to practice ahead or pick another unit above.
            </p>
            <button
              type="button"
              onClick={() => {
                setDueOnly(false);
                setCardIndex(0);
                setFlipped(false);
              }}
              style={{
                padding: '9px 18px',
                borderRadius: '10px',
                background: accent,
                color: '#ffffff',
                border: 'none',
                fontWeight: 700,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
              }}
            >
              <Sparkles size={15} /> Practice All Cards
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body
  );
}
