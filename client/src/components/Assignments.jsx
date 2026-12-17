import React, { useEffect, useMemo, useState } from 'react';
import katex from 'katex';
import { Eye, EyeOff, CheckCircle2, Circle, Layers, ArrowLeft, Sparkles } from 'lucide-react';
import QuestionFigure from './QuestionFigure';
import ProgramSwitcher from './ProgramSwitcher';
import {
  ASSIGNMENT_SUBJECTS,
  loadSubjectAssignments,
  resolveAssignmentSubjectKey
} from '../data/assignments/assignmentsLoader';

function formatUnitLabel(u) {
  if (!u) return '';
  const cleanTitle = (u.title || '')
    .replace(/\s*\(\s*\d+\s*(?:Hours?|Hrs?)\s*\)/gi, '')
    .replace(/^Unit\s+[IVX\d]+\s*[:\-–—]\s*/i, '')
    .trim();
  return cleanTitle ? `Unit ${u.unitNum}: ${cleanTitle}` : `Unit ${u.unitNum}`;
}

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

  // 6. In answers, ALWAYS format into clean vertical numbered steps (handles \n, Step N —, 1. 2. 3., ;, and sentences)
  if (isAnswer) {
    let steps = [];
    const lines = text.split(/\r?\n+/).map((l) => l.trim()).filter(Boolean);
    if (lines.length >= 2) {
      steps = lines;
    } else if (/(?:^|\.\s+)\d+\.\s+/.test(text)) {
      steps = text
        .split(/(?:^|\.\s+)\d+\.\s+/)
        .map((s) => s.trim().replace(/^\.+/, '').trim())
        .filter(Boolean);
    } else if (/<strong>Step\s+\d+/i.test(text) || /\bStep\s+\d+\s*[—:\-]/i.test(text)) {
      steps = text
        .split(/(?=(?:<strong>)?Step\s+\d+\s*[—:\-])/i)
        .map((s) => s.trim())
        .filter(Boolean);
    } else {
      steps = text
        .split(/(?<!\be\.g|\bi\.e|\bvs|\betc|\bfig|\beq|\bno|\.\.)\.(?!\d|\.)\s+(?=[A-Z\x00])/g)
        .map((s) => s.trim())
        .filter(Boolean)
        .map((s) => (s.endsWith('.') || s.endsWith(':') || s.endsWith('?') || s.endsWith('!') ? s : `${s}.`));
    }

    if (steps.length >= 2) {
      let stepCounter = 0;
      text = steps
        .map((rawStep, i) => {
          const isFinal = /^(?:<strong>)?Final Answer\s*:/i.test(rawStep);
          const cleaned = rawStep
            .replace(/^(?:<strong>)?Step\s+\d+\s*(?:[—:\-–]+\s*[^<:]*:\s*|<\/strong>\s*[—:\-–]*\s*|[—:\-–]+\s*)/i, (m) => {
              // Preserve descriptive step title like "Client Initiation:" if present
              const titleMatch = m.match(/Step\s+\d+\s*[—:\-–]+\s*([^<:]+):/i);
              return titleMatch ? `<strong>${titleMatch[1].trim()}:</strong> ` : '';
            })
            .replace(/^[-•]\s+/, '')
            .trim();

          if (isFinal) {
            return (
              `<div style="margin-top:10px;padding:9px 12px;border-radius:8px;background:rgba(16,185,129,0.16);border:1px solid rgba(52,211,153,0.4);line-height:1.7;">` +
              `${cleaned}` +
              `</div>`
            );
          }
          stepCounter++;
          return (
            `<div style="display:flex;align-items:flex-start;gap:10px;margin-top:${i === 0 ? '2px' : '9px'};padding:8px 10px;border-radius:8px;background:rgba(15,23,42,0.52);border-left:3px solid #22d3ee;line-height:1.75;">` +
            `<span style="flex-shrink:0;font-size:0.72rem;font-weight:800;color:#67e8f9;background:rgba(6,182,212,0.18);border:1px solid rgba(34,211,238,0.38);padding:2px 8px;border-radius:6px;margin-top:2px;">Step ${stepCounter}</span>` +
            `<span style="flex:1;min-width:0;">${cleaned}</span>` +
            `</div>`
          );
        })
        .join('');
    }
  }

  text = text.replace(/\n/g, '<br/>');

  // 7. Restore placeholders
  mathDisplay.forEach((html, i) => { text = text.replace(`\x00MDISP_${i}\x00`, html); });
  mathInline.forEach((html, i) => { text = text.replace(`\x00MINL_${i}\x00`, html); });
  codeBlocks.forEach((html, i) => { text = text.replace(`\x00CODE_${i}\x00`, html); });

  return text;
}

export default function Assignments({
  activeProgram = 'BTECH',
  onChangeProgram,
  initialTarget = null,
  defaultSubject = null,
  onBackToNotes
}) {
  const programSubjects = useMemo(
    () => ASSIGNMENT_SUBJECTS.filter((s) => (s.program || 'BTECH') === activeProgram),
    [activeProgram]
  );

  const initialKey = useMemo(() => {
    const resolved = resolveAssignmentSubjectKey(initialTarget?.subject || defaultSubject);
    if (programSubjects.some((s) => s.key === resolved)) return resolved;
    return programSubjects[0]?.key || 'math1';
  }, [initialTarget, defaultSubject, programSubjects]);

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

  useEffect(() => {
    if (!programSubjects.some((s) => s.key === subjectKey) && programSubjects[0]) {
      setSubjectKey(programSubjects[0].key);
      setUnitNum(1);
      setRevealedMap({});
    }
  }, [activeProgram, programSubjects, subjectKey]);

  const activeSubjectMeta = useMemo(
    () => programSubjects.find((s) => s.key === subjectKey) || programSubjects[0] || ASSIGNMENT_SUBJECTS[0],
    [programSubjects, subjectKey]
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

          {onChangeProgram && (
            <ProgramSwitcher activeProgram={activeProgram} onChangeProgram={onChangeProgram} compact />
          )}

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

        {/* Compact Subject, Unit & Topic Selectors (Saves Screen Space) */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(min(100%, 210px), 1fr))',
          gap: '12px',
          marginTop: '16px'
        }}>
          <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.72rem', fontWeight: 800, color: '#38bdf8', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Subject
            <select
              value={subjectKey}
              onChange={(e) => {
                setSubjectKey(e.target.value);
                setUnitNum(1);
                setRevealedMap({});
              }}
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#f8fafc',
                border: '1px solid rgba(56, 189, 248, 0.45)',
                borderRadius: '10px',
                padding: '9px 12px',
                fontSize: '0.86rem',
                fontWeight: 700,
                cursor: 'pointer',
                outline: 'none',
                boxShadow: '0 0 12px rgba(56, 189, 248, 0.18)'
              }}
            >
              {programSubjects.map((sub) => (
                <option key={sub.key} value={sub.key} style={{ background: '#0f172a', color: '#f8fafc' }}>
                  {sub.shortName} ({sub.code})
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.72rem', fontWeight: 800, color: '#34d399', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Unit
            <select
              value={activeUnit?.unitNum || 1}
              onChange={(e) => {
                setUnitNum(Number(e.target.value));
                setRevealedMap({});
              }}
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#f8fafc',
                border: '1px solid rgba(52, 211, 153, 0.45)',
                borderRadius: '10px',
                padding: '9px 12px',
                fontSize: '0.86rem',
                fontWeight: 700,
                cursor: 'pointer',
                outline: 'none',
                boxShadow: '0 0 12px rgba(52, 211, 153, 0.18)'
              }}
            >
              {activeSubjectMeta.units.map((u) => (
                <option key={u.unitNum} value={u.unitNum} style={{ background: '#0f172a', color: '#f8fafc' }}>
                  {formatUnitLabel(u)}
                </option>
              ))}
            </select>
          </label>

          <label style={{ display: 'flex', flexDirection: 'column', gap: '5px', fontSize: '0.72rem', fontWeight: 800, color: '#f472b6', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
            Topic
            <select
              value={activeTopic?.sectionId || ''}
              onChange={(e) => {
                setSectionId(e.target.value);
                setRevealedMap({});
              }}
              style={{
                background: 'rgba(15, 23, 42, 0.9)',
                color: '#f8fafc',
                border: '1px solid rgba(244, 114, 182, 0.45)',
                borderRadius: '10px',
                padding: '9px 12px',
                fontSize: '0.86rem',
                fontWeight: 700,
                cursor: 'pointer',
                outline: 'none',
                boxShadow: '0 0 12px rgba(244, 114, 182, 0.18)'
              }}
            >
              {topicSections.map((sec) => (
                <option key={sec.sectionId} value={sec.sectionId} style={{ background: '#0f172a', color: '#f8fafc' }}>
                  {sec.title}
                </option>
              ))}
            </select>
          </label>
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
                  <QuestionFigure question={item.q} subjectId={activeSubject} figure={item.figure} />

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
