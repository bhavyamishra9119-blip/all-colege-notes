import React, { useEffect, useMemo, useState } from 'react';
import katex from 'katex';
import { Eye, EyeOff, CheckCircle2, Circle, Layers, ArrowLeft, Sparkles } from 'lucide-react';
import {
  ASSIGNMENT_SUBJECTS,
  loadSubjectAssignments,
  resolveAssignmentSubjectKey
} from '../data/assignments/assignmentsLoader';

function renderRichMathText(raw, isAnswer = false) {
  if (!raw) return '';
  let text = String(raw);

  // 1. Extract code blocks / inline code FIRST so nothing inside them gets touched
  const codeBlocks = [];
  text = text.replace(/`([^`\n]+)`/g, (_, code) => {
    const escaped = code.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const ph = `\x00CODE_${codeBlocks.length}\x00`;
    codeBlocks.push(`<code class="inline-code-badge">${escaped}</code>`);
    return ph;
  });

  // 2. Extract Display Math $$...$$ BEFORE HTML escaping (& and < stay intact for KaTeX!)
  const mathDisplay = [];
  text = text.replace(/\$\$([\s\S]*?)\$\$/g, (_, formula) => {
    const ph = `\x00MDISP_${mathDisplay.length}\x00`;
    try {
      mathDisplay.push(
        `<div class="katex-display-box" style="margin:10px 0;padding:10px 14px;">${katex.renderToString(formula.trim(), { displayMode: true, throwOnError: false, strict: 'ignore' })}</div>`
      );
    } catch {
      mathDisplay.push(`<code>${formula}</code>`);
    }
    return ph;
  });

  // 3. Extract Inline Math $...$ BEFORE HTML escaping (& and < stay intact for KaTeX!)
  const mathInline = [];
  text = text.replace(/\$([^\$\n]+?)\$/g, (_, formula) => {
    const ph = `\x00MINL_${mathInline.length}\x00`;
    const hasMatrix = /\\begin\{(?:bmatrix|pmatrix|matrix|vmatrix|array)\}/.test(formula);
    try {
      const rendered = katex.renderToString(formula.trim(), { displayMode: hasMatrix, throwOnError: false, strict: 'ignore' });
      mathInline.push(
        hasMatrix
          ? `<div class="katex-display-box" style="margin:10px 0;padding:10px 14px;">${rendered}</div>`
          : rendered
      );
    } catch {
      mathInline.push(`<code>${formula}</code>`);
    }
    return ph;
  });

  // 4. Escape HTML only in remaining plain prose
  text = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');

  // 5. Bold **...**
  text = text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');

  // 6. In answers, break numbered steps (1., 2., 3., ...) onto clean separate lines
  if (isAnswer) {
    text = text.replace(/(^|\.\s+|\n)(\d+)\.\s+/g, (_, lead, num) => {
      const prefix = lead.startsWith('.') ? '.<br/><br/>' : (lead === '\n' ? '<br/>' : '');
      return `${prefix}<strong style="color:#67e8f9;">Step ${num}:</strong> `;
    });
  }

  text = text.replace(/\n/g, '<br/>');

  // 7. Restore placeholders
  mathDisplay.forEach((html, i) => { text = text.replace(`\x00MDISP_${i}\x00`, html); });
  mathInline.forEach((html, i) => { text = text.replace(`\x00MINL_${i}\x00`, html); });
  codeBlocks.forEach((html, i) => { text = text.replace(`\x00CODE_${i}\x00`, html); });

  return text;
}

export default function Assignments({
  initialTarget = null,
  defaultSubject = null,
  onBackToNotes
}) {
  const initialKey = useMemo(
    () => resolveAssignmentSubjectKey(initialTarget?.subject || defaultSubject),
    [initialTarget, defaultSubject]
  );

  const [subjectKey, setSubjectKey] = useState(initialKey);
  const [unitNum, setUnitNum] = useState(initialTarget?.unitNum || 1);
  const [sectionId, setSectionId] = useState(initialTarget?.sectionId || '');
  const [difficultyFilter, setDifficultyFilter] = useState('all');
  const [bank, setBank] = useState({});
  const [loading, setLoading] = useState(true);
  const [revealedMap, setRevealedMap] = useState({});
  const [completedMap, setCompletedMap] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('campus_assignment_done') || '{}');
    } catch {
      return {};
    }
  });

  // Sync ONLY when explicit navigation target values change (never reset on unrelated parent re-renders)
  const targetSubKey = initialTarget?.subject ? resolveAssignmentSubjectKey(initialTarget.subject) : null;
  const targetUnit = initialTarget?.unitNum || null;
  const targetSec = initialTarget?.sectionId || null;

  useEffect(() => {
    if (!targetSubKey && !targetUnit && !targetSec) return;
    if (targetSubKey) setSubjectKey(targetSubKey);
    if (targetUnit) setUnitNum(targetUnit);
    if (targetSec) setSectionId(targetSec);
    setRevealedMap({});
  }, [targetSubKey, targetUnit, targetSec]);

  const activeSubjectMeta = useMemo(
    () => ASSIGNMENT_SUBJECTS.find((s) => s.key === subjectKey) || ASSIGNMENT_SUBJECTS[0],
    [subjectKey]
  );

  const activeUnit = useMemo(
    () => activeSubjectMeta.units.find((u) => u.unitNum === unitNum) || activeSubjectMeta.units[0],
    [activeSubjectMeta, unitNum]
  );

  const topicSections = useMemo(
    () => (activeUnit?.sections || []).filter((s) => !s.sectionId.endsWith('-solved-exam')),
    [activeUnit]
  );

  useEffect(() => {
    if (!topicSections.length) return;
    if (!topicSections.some((s) => s.sectionId === sectionId)) {
      setSectionId(topicSections[0].sectionId);
    }
  }, [topicSections, sectionId]);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    loadSubjectAssignments(subjectKey)
      .then((data) => {
        if (!cancelled) {
          setBank(data || {});
          setLoading(false);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setBank({});
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [subjectKey]);

  const activeTopic = topicSections.find((s) => s.sectionId === sectionId) || topicSections[0];
  const allQuestions = useMemo(() => bank[activeTopic?.sectionId] || [], [bank, activeTopic]);
  const filteredQuestions = useMemo(() => {
    if (difficultyFilter === 'all') return allQuestions;
    return allQuestions.filter((q) => (q.level || 'easy').toLowerCase() === difficultyFilter);
  }, [allQuestions, difficultyFilter]);

  const solvedCount = allQuestions.filter((q) => completedMap[q.id]).length;
  const allRevealed = filteredQuestions.length > 0 && filteredQuestions.every((q) => revealedMap[q.id]);

  const toggleReveal = (id) => {
    setRevealedMap((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleRevealAll = () => {
    if (allRevealed) {
      const next = { ...revealedMap };
      filteredQuestions.forEach((q) => { next[q.id] = false; });
      setRevealedMap(next);
    } else {
      const next = { ...revealedMap };
      filteredQuestions.forEach((q) => { next[q.id] = true; });
      setRevealedMap(next);
    }
  };

  const toggleCompleted = (id) => {
    setCompletedMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem('campus_assignment_done', JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', maxWidth: '1100px', margin: '0 auto', paddingBottom: '48px' }}>
      {/* Header Banner */}
      <div style={{
        background: 'linear-gradient(135deg, rgba(15, 23, 42, 0.94), rgba(30, 41, 59, 0.85))',
        border: '1px solid rgba(56, 189, 248, 0.3)',
        borderRadius: '16px',
        padding: '20px 22px',
        boxShadow: '0 0 24px rgba(56, 189, 248, 0.14)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '12px' }}>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <span className="badge-neon" style={{ fontSize: '0.72rem' }}>
                <Sparkles size={12} style={{ marginRight: '4px' }} /> PRACTICE &amp; ASSIGNMENTS HUB
              </span>
              <span style={{ fontSize: '0.78rem', color: '#94a3b8', fontWeight: 700 }}>
                {activeSubjectMeta.code} • Unit {activeUnit?.unitNum}
              </span>
            </div>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 900, color: '#f8fafc', margin: 0 }}>
              {activeTopic?.title || 'Topic Practice Questions'}
            </h2>
          </div>

          {onBackToNotes && (
            <button
              type="button"
              onClick={() => onBackToNotes(activeSubjectMeta)}
              style={{
                background: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                color: '#ffffff',
                border: 'none',
                borderRadius: '10px',
                padding: '9px 16px',
                fontSize: '0.82rem',
                fontWeight: 800,
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                boxShadow: '0 0 18px rgba(6, 182, 212, 0.45)'
              }}
            >
              <ArrowLeft size={15} /> Back to Notes
            </button>
          )}
        </div>

        {/* Subject Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
          {ASSIGNMENT_SUBJECTS.map((sub) => {
            const active = sub.key === subjectKey;
            return (
              <button
                key={sub.key}
                type="button"
                onClick={() => {
                  setSubjectKey(sub.key);
                  setUnitNum(1);
                  setRevealedMap({});
                }}
                style={{
                  padding: '6px 13px',
                  borderRadius: '8px',
                  fontSize: '0.78rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  border: active ? '1px solid #38bdf8' : '1px solid rgba(148,163,184,0.22)',
                  background: active ? 'linear-gradient(135deg, #06b6d4, #6366f1)' : 'rgba(15, 23, 42, 0.7)',
                  color: active ? '#ffffff' : '#cbd5e1',
                  boxShadow: active ? '0 0 16px rgba(56, 189, 248, 0.45)' : 'none'
                }}
              >
                {sub.shortName}
              </button>
            );
          })}
        </div>

        {/* Unit Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
          {activeSubjectMeta.units.map((u) => {
            const active = u.unitNum === activeUnit?.unitNum;
            return (
              <button
                key={u.unitNum}
                type="button"
                onClick={() => {
                  setUnitNum(u.unitNum);
                  setRevealedMap({});
                }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.76rem',
                  fontWeight: 800,
                  cursor: 'pointer',
                  border: active ? '1px solid #34d399' : '1px solid rgba(148,163,184,0.2)',
                  background: active ? 'linear-gradient(135deg, #059669, #0891b2)' : 'rgba(15, 23, 42, 0.6)',
                  color: active ? '#ffffff' : '#94a3b8',
                  boxShadow: active ? '0 0 14px rgba(52, 211, 153, 0.4)' : 'none'
                }}
              >
                Unit {u.unitNum}
              </button>
            );
          })}
        </div>

        {/* Topic Pills */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '12px' }}>
          {topicSections.map((sec) => {
            const active = sec.sectionId === activeTopic?.sectionId;
            return (
              <button
                key={sec.sectionId}
                type="button"
                onClick={() => {
                  setSectionId(sec.sectionId);
                  setRevealedMap({});
                }}
                style={{
                  padding: '6px 12px',
                  borderRadius: '8px',
                  fontSize: '0.76rem',
                  fontWeight: 700,
                  cursor: 'pointer',
                  border: active ? '1px solid #f472b6' : '1px solid rgba(148,163,184,0.18)',
                  background: active ? 'linear-gradient(135deg, #ec4899, #8b5cf6)' : 'rgba(15, 23, 42, 0.5)',
                  color: active ? '#ffffff' : '#cbd5e1',
                  boxShadow: active ? '0 0 14px rgba(236, 72, 153, 0.4)' : 'none'
                }}
              >
                {sec.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Controls Bar: Progress + Difficulty Filter + Reveal All */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '12px',
        padding: '12px 16px',
        borderRadius: '12px',
        background: 'rgba(15, 23, 42, 0.72)',
        border: '1px solid rgba(148, 163, 184, 0.18)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px', flexWrap: 'wrap' }}>
          <span style={{ fontSize: '0.82rem', fontWeight: 800, color: '#67e8f9', display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
            <Layers size={15} /> {allQuestions.length} Practice Questions
          </span>
          <span style={{ fontSize: '0.78rem', color: '#34d399', fontWeight: 700 }}>
            • Solved: {solvedCount}/{allQuestions.length}
          </span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
          {['all', 'easy', 'medium', 'hard'].map((lvl) => {
            const active = difficultyFilter === lvl;
            return (
              <button
                key={lvl}
                type="button"
                onClick={() => setDifficultyFilter(lvl)}
                style={{
                  padding: '5px 11px',
                  borderRadius: '7px',
                  fontSize: '0.74rem',
                  fontWeight: 800,
                  textTransform: 'uppercase',
                  cursor: 'pointer',
                  border: active ? '1px solid #38bdf8' : '1px solid rgba(148,163,184,0.2)',
                  background: active ? 'rgba(56, 189, 248, 0.22)' : 'rgba(15, 23, 42, 0.6)',
                  color: active ? '#67e8f9' : '#94a3b8'
                }}
              >
                {lvl}
              </button>
            );
          })}

          <button
            type="button"
            onClick={toggleRevealAll}
            style={{
              padding: '6px 14px',
              borderRadius: '8px',
              fontSize: '0.78rem',
              fontWeight: 800,
              cursor: 'pointer',
              border: 'none',
              background: allRevealed
                ? 'linear-gradient(135deg, #f59e0b, #ec4899)'
                : 'linear-gradient(135deg, #10b981, #06b6d4)',
              color: '#ffffff',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '6px',
              boxShadow: '0 0 16px rgba(16, 185, 129, 0.4)'
            }}
          >
            {allRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
            {allRevealed ? 'Hide All Answers' : 'Reveal All Answers'}
          </button>
        </div>
      </div>

      {/* Question Cards */}
      {loading ? (
        <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8', fontWeight: 700 }}>
          Loading {activeSubjectMeta.shortName} practice questions...
        </div>
      ) : filteredQuestions.length === 0 ? (
        <div style={{ padding: '40px', textAlign: 'center', color: '#94a3b8', fontWeight: 700 }}>
          No questions match this filter.
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {filteredQuestions.map((item, idx) => {
            const isRevealed = !!revealedMap[item.id];
            const isDone = !!completedMap[item.id];
            const lvl = (item.level || 'easy').toLowerCase();
            const levelClass = lvl === 'hard' ? 'level-hard' : lvl === 'medium' ? 'level-medium' : 'level-easy';

            return (
              <div
                key={item.id}
                className={`worked-example-box ${levelClass}`}
                style={{ margin: 0 }}
              >
                <div className="example-tag-header" style={{ background: 'rgba(15, 23, 42, 0.85)' }}>
                  <div className="example-header-left">
                    <span className={`difficulty-pill ${levelClass}`}>{lvl.toUpperCase()}</span>
                    <span className="example-header-title" style={{ color: '#f8fafc' }}>
                      Question {idx + 1}
                    </span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    {item.marks && <span className="example-level-tag">{item.marks}</span>}
                    <button
                      type="button"
                      onClick={() => toggleCompleted(item.id)}
                      style={{
                        background: isDone ? 'rgba(16, 185, 129, 0.22)' : 'rgba(15, 23, 42, 0.7)',
                        border: isDone ? '1px solid #34d399' : '1px solid rgba(148, 163, 184, 0.28)',
                        color: isDone ? '#6ee7b7' : '#94a3b8',
                        borderRadius: '7px',
                        padding: '4px 10px',
                        fontSize: '0.74rem',
                        fontWeight: 700,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '5px'
                      }}
                    >
                      {isDone ? <CheckCircle2 size={13} /> : <Circle size={13} />}
                      {isDone ? 'Solved' : 'Mark Solved'}
                    </button>
                  </div>
                </div>

                <div className="worked-example-body">
                  <div
                    style={{ color: '#f1f5f9', fontSize: '0.96rem', lineHeight: 1.7 }}
                    dangerouslySetInnerHTML={{ __html: renderRichMathText(item.q) }}
                  />

                  <div style={{ marginTop: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                    <button
                      type="button"
                      onClick={() => toggleReveal(item.id)}
                      style={{
                        background: isRevealed
                          ? 'linear-gradient(135deg, #8b5cf6, #ec4899)'
                          : 'linear-gradient(135deg, #06b6d4, #3b82f6)',
                        color: '#ffffff',
                        border: 'none',
                        borderRadius: '8px',
                        padding: '7px 14px',
                        fontSize: '0.8rem',
                        fontWeight: 800,
                        cursor: 'pointer',
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: '6px',
                        boxShadow: isRevealed
                          ? '0 0 16px rgba(236, 72, 153, 0.42)'
                          : '0 0 16px rgba(6, 182, 212, 0.42)'
                      }}
                    >
                      {isRevealed ? <EyeOff size={14} /> : <Eye size={14} />}
                      {isRevealed ? 'Hide Answer' : 'Reveal Answer & Solution'}
                    </button>
                  </div>

                  {isRevealed && (
                    <div
                      className="example-answer-box"
                      style={{
                        marginTop: '14px',
                        display: 'block',
                        background: 'rgba(16, 185, 129, 0.12)',
                        border: '1px solid rgba(52, 211, 153, 0.38)',
                        color: '#e2e8f0',
                        fontWeight: 500,
                        lineHeight: 1.7
                      }}
                      dangerouslySetInnerHTML={{ __html: `<strong style="color:#6ee7b7;display:block;margin-bottom:6px;">✅ Solution:</strong>${renderRichMathText(item.ans, true)}` }}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
