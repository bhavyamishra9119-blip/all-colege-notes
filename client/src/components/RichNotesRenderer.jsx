import React, { useEffect, useMemo, useRef, useState } from 'react';
import DOMPurify from 'dompurify';
import { Copy, Check, Download, Maximize2, X, Code2, AlertTriangle, GitBranch } from 'lucide-react';
import { formatMathText } from '../utils/mathRenderer';
import { fixAllBrokenSvgs } from '../utils/svgCollisionFixer';
import SmartDiagramRenderer from './SmartDiagramRenderer';
import { VisualBlockRouter } from './VisualBlockRouter';
import {
  DOMPURIFY_NOTES_CONFIG,
  compileFlowchartGraphSpec
} from '../utils/notesPromptEngine';
import MermaidDiagramBlock from './MermaidDiagramBlock';

function sanitizeSvgHtml(rawSvg = '') {
  return DOMPurify.sanitize(rawSvg, {
    ...DOMPURIFY_NOTES_CONFIG,
    USE_PROFILES: { svg: true, svgFilters: true }
  });
}

function sanitizeMarkdownHtml(rawHtml = '') {
  return DOMPurify.sanitize(rawHtml, DOMPURIFY_NOTES_CONFIG);
}

const SvgDiagramBlock = React.memo(function SvgDiagramBlock({ rawSvg, paperMode }) {
  const [zoomOpen, setZoomOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const canvasRef = useRef(null);
  const modalBodyRef = useRef(null);
  const safeSvg = useMemo(() => sanitizeSvgHtml(rawSvg), [rawSvg]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => fixAllBrokenSvgs(canvasRef.current, { forceRefix: true }));
    return () => cancelAnimationFrame(rafId);
  }, [safeSvg, paperMode]);

  useEffect(() => {
    if (!zoomOpen) return undefined;
    const rafId = requestAnimationFrame(() => fixAllBrokenSvgs(modalBodyRef.current, { forceRefix: true }));
    return () => cancelAnimationFrame(rafId);
  }, [zoomOpen, safeSvg, paperMode]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(safeSvg);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadSvg = () => {
    const blob = new Blob([safeSvg], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `schematic_diagram_${Date.now()}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  return (
    <>
      <div className={`ai-diagram-card ${paperMode ? 'paper' : ''}`}>
        <div className="ai-diagram-header">
          <span className="ai-diagram-badge">📐 Vector Schematic Diagram</span>
          <div className="ai-diagram-actions">
            <button type="button" onClick={handleCopy}>
              {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
            </button>
            <button type="button" onClick={handleDownloadSvg}>
              <Download size={13} /> SVG
            </button>
            <button type="button" onClick={() => setZoomOpen(true)}>
              <Maximize2 size={13} />
            </button>
          </div>
        </div>
        <div ref={canvasRef} className="ai-diagram-canvas is-inline-svg" dangerouslySetInnerHTML={{ __html: safeSvg }} />
      </div>

      {zoomOpen && (
        <div className="ai-diagram-modal-backdrop" onClick={() => setZoomOpen(false)}>
          <div className={`ai-diagram-modal ${paperMode ? 'paper' : ''}`} onClick={(e) => e.stopPropagation()}>
            <div className="ai-diagram-modal-bar">
              <span>Vector Schematic Diagram</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={handleDownloadSvg}><Download size={14} /> Download SVG</button>
                <button type="button" onClick={() => setZoomOpen(false)}><X size={16} /></button>
              </div>
            </div>
            <div ref={modalBodyRef} className="ai-diagram-modal-body is-inline-svg" dangerouslySetInnerHTML={{ __html: safeSvg }} />
          </div>
        </div>
      )}
    </>
  );
});

/**
 * Converts Markdown headings, tables, blockquotes, and lists outside fenced code blocks into clean HTML,
 * while delegating KaTeX math and code blocks to formatMathText().
 */
function renderMarkdownChunkHtml(mdText = '', paperMode = false) {
  if (!mdText) return '';

  // Protect code fences before applying line-level Markdown transforms
  const codeFences = [];
  let working = mdText.replace(/```([a-zA-Z0-9_+-]*)\n?([\s\S]*?)```/g, (full) => {
    const token = `@@@MD_FENCE_${codeFences.length}@@@`;
    codeFences.push({ token, full });
    return token;
  });

  // Convert Markdown tables into styled HTML tables (pipe-safe inside math/code/||)
  working = working.replace(
    /(?:^|\n)(\|.+\|)\n(\|[\s:\-\|]+\|)\n((?:\|.+\|\n?)+)/g,
    (_, headerLine, _sepLine, bodyLines) => {
      const parseCells = (row) => {
        const trimmed = row.trim().replace(/^\|/, '').replace(/\|$/, '');
        // Protect escaped \| and parallel operators || before splitting on Markdown column separators
        const protectedRow = trimmed
          .replace(/\\\|/g, '@@ACN_ESC_PIPE@@')
          .replace(/\|\|/g, '@@ACN_DBL_PIPE@@');
        return protectedRow.split('|').map((c) =>
          c
            .replace(/@@ACN_ESC_PIPE@@/g, '|')
            .replace(/@@ACN_DBL_PIPE@@/g, ' \\parallel ')
            .trim()
        );
      };
      const headers = parseCells(headerLine);
      const rows = bodyLines.trim().split('\n').filter(Boolean).map((line) => {
        const cells = parseCells(line);
        if (cells.length > headers.length) {
          return [
            ...cells.slice(0, headers.length - 1),
            cells.slice(headers.length - 1).join(' | ')
          ];
        }
        while (cells.length < headers.length) cells.push('');
        return cells;
      });
      const ths = headers.map((h) => `<th>${formatMathText(h)}</th>`).join('');
      const trs = rows
        .map((cols) => `<tr>${cols.map((c) => `<td>${formatMathText(c)}</td>`).join('')}</tr>`)
        .join('');
      return `\n<div class="ai-table-wrap"><table class="ai-md-table ${paperMode ? 'paper' : ''}"><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>\n`;
    }
  );

  // Protect generated HTML tables from formatMathText's newline->br pass
  const htmlBlocks = [];
  working = working.replace(/<div class="ai-table-wrap">[\s\S]*?<\/table><\/div>/g, (tbl) => {
    const token = `@@@MD_HTML_${htmlBlocks.length}@@@`;
    htmlBlocks.push({ token, html: tbl });
    return token;
  });

  // Restore code fences so formatMathText formats them into code/terminal editors
  for (const { token, full } of codeFences) {
    working = working.replace(token, full);
  }

  // Format headings & blockquotes line by line (outside code blocks)
  const lines = working.split('\n');
  const outLines = [];
  let inCode = false;

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.trim().startsWith('```')) {
      inCode = !inCode;
      outLines.push(line);
      continue;
    }
    if (inCode) {
      outLines.push(line);
      continue;
    }

    if (/^####\s+(.+)$/.test(line)) {
      const title = line.replace(/^####\s+/, '');
      const tok = `@@@MD_HTML_${htmlBlocks.length}@@@`;
      htmlBlocks.push({ token: tok, html: `<h4 class="ai-md-h4">${formatMathText(title)}</h4>` });
      outLines.push(tok);
    } else if (/^###\s+(.+)$/.test(line)) {
      const title = line.replace(/^###\s+/, '');
      const tok = `@@@MD_HTML_${htmlBlocks.length}@@@`;
      htmlBlocks.push({ token: tok, html: `<h3 class="ai-md-h3">${formatMathText(title)}</h3>` });
      outLines.push(tok);
    } else if (/^##\s+(.+)$/.test(line)) {
      const title = line.replace(/^##\s+/, '');
      const tok = `@@@MD_HTML_${htmlBlocks.length}@@@`;
      htmlBlocks.push({ token: tok, html: `<h2 class="ai-md-h2">${formatMathText(title)}</h2>` });
      outLines.push(tok);
    } else if (/^#\s+(.+)$/.test(line)) {
      const title = line.replace(/^#\s+/, '');
      const tok = `@@@MD_HTML_${htmlBlocks.length}@@@`;
      htmlBlocks.push({ token: tok, html: `<h1 class="ai-md-h1">${formatMathText(title)}</h1>` });
      outLines.push(tok);
    } else if (/^---+$/.test(line.trim())) {
      const tok = `@@@MD_HTML_${htmlBlocks.length}@@@`;
      htmlBlocks.push({ token: tok, html: `<hr class="ai-md-hr" />` });
      outLines.push(tok);
    } else if (/^>\s?(.*)$/.test(line)) {
      const quoteText = line.replace(/^>\s?/, '');
      const tok = `@@@MD_HTML_${htmlBlocks.length}@@@`;
      htmlBlocks.push({ token: tok, html: `<blockquote class="ai-md-quote">${formatMathText(quoteText)}</blockquote>` });
      outLines.push(tok);
    } else if (/^[-*•]\s+(.+)$/.test(line)) {
      const itemText = line.replace(/^[-*•]\s+/, '');
      const tok = `@@@MD_HTML_${htmlBlocks.length}@@@`;
      htmlBlocks.push({ token: tok, html: `<div class="ai-md-bullet"><span class="ai-md-dot">•</span><span>${formatMathText(itemText)}</span></div>` });
      outLines.push(tok);
    } else {
      outLines.push(line);
    }
  }

  let formatted = formatMathText(outLines.join('\n'));

  for (const { token, html } of htmlBlocks) {
    formatted = formatted.replace(token, html);
  }
  return sanitizeMarkdownHtml(formatted);
}

/**
 * Splits content into Markdown chunks, Mermaid diagrams, and SVG schematics.
 */
function splitRichSegments(content = '', isStreaming = false) {
  if (!content) return [];
  const segments = [];
  // Match completed visual code blocks (mermaid, diagram, chart, schematic, step_diagrams, interactive_lab, interactive_widget, math_check, illustration, svg) or legacy raw <svg>
  const regex = /```(mermaid|diagram|chart|schematic|step_diagrams|interactive_lab|interactive_widget|math_check|illustration|svg)\s*\n([\s\S]*?)```|(<svg\b[\s\S]*?<\/svg>)/gi;
  let lastIndex = 0;
  let match;

  while ((match = regex.exec(content)) !== null) {
    if (match.index > lastIndex) {
      segments.push({ type: 'markdown', content: content.slice(lastIndex, match.index) });
    }
    if (match[1]) {
      const kind = match[1].toLowerCase();
      segments.push({ type: kind, content: match[2].trim() });
    } else if (match[3]) {
      segments.push({ type: 'svg', content: match[3].trim() });
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < content.length) {
    const tail = content.slice(lastIndex);
    // If streaming and an unclosed visual fence is at the end, show live placeholder
    if (isStreaming && /```(mermaid|diagram|chart|schematic|step_diagrams|interactive_lab|interactive_widget|math_check|illustration|svg)\b/i.test(tail) && !tail.trim().endsWith('```')) {
      const idx = tail.search(/```(mermaid|diagram|chart|schematic|step_diagrams|interactive_lab|interactive_widget|math_check|illustration|svg)\b/i);
      if (idx > 0) {
        segments.push({ type: 'markdown', content: tail.slice(0, idx) });
      }
      segments.push({ type: 'diagram-pending', content: tail.slice(idx) });
    } else {
      segments.push({ type: 'markdown', content: tail });
    }
  }

  return segments;
}

function isStepDiagramsSegment(seg) {
  if (!seg) return false;
  if (seg.type === 'step_diagrams') return true;
  if (seg.type === 'schematic' || seg.type === 'diagram') {
    try {
      const cleaned = String(seg.content || '').trim().replace(/,\s*([}\]])/g, '$1');
      const obj = JSON.parse(cleaned);
      return Array.isArray(obj?.steps) && obj.steps.length > 0;
    } catch {
      return false;
    }
  }
  return false;
}

function renderStandardSegment(seg, idx, paperMode) {
  if (seg.type === 'mermaid') {
    return <MermaidDiagramBlock key={`mmd-${idx}`} code={seg.content} paperMode={paperMode} />;
  }
  if (seg.type === 'schematic') {
    const compiledFlow = compileFlowchartGraphSpec(seg.content);
    if (compiledFlow) {
      return <MermaidDiagramBlock key={`mmd-fg-${idx}`} code={compiledFlow} paperMode={paperMode} />;
    }
  }
  if (seg.type === 'diagram') {
    return <SmartDiagramRenderer key={`diag-${idx}`} rawJson={seg.content} paperMode={paperMode} />;
  }
  if (
    seg.type === 'chart' ||
    seg.type === 'schematic' ||
    seg.type === 'step_diagrams' ||
    seg.type === 'interactive_lab' ||
    seg.type === 'interactive_widget' ||
    seg.type === 'math_check' ||
    seg.type === 'illustration'
  ) {
    return <VisualBlockRouter key={`vis-${idx}`} language={seg.type} code={seg.content} paperMode={paperMode} />;
  }
  if (seg.type === 'svg') {
    return <SvgDiagramBlock key={`svg-${idx}`} rawSvg={seg.content} paperMode={paperMode} />;
  }
  if (seg.type === 'diagram-pending') {
    return (
      <div key={`pend-${idx}`} className={`ai-diagram-card ${paperMode ? 'paper' : ''}`}>
        <div className="ai-diagram-header">
          <span className="ai-diagram-badge">
            <GitBranch size={13} /> Generating Visual Diagram...
          </span>
        </div>
        <div className="ai-diagram-loading">Building flowchart & nodes from Bhavya's AI Assistant...</div>
      </div>
    );
  }
  const html = renderMarkdownChunkHtml(seg.content, paperMode);
  if (!html.trim()) return null;
  return (
    <div
      key={`md-${idx}`}
      className="ai-md-block"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

function AiStepSyncSplit({ stepSeg, proseSegments, paperMode }) {
  const proseRef = useRef(null);
  const [activeIdx, setActiveIdx] = useState(0);
  const manualLockRef = useRef(false);
  const lockTimerRef = useRef(null);

  const slideCount = useMemo(() => {
    try {
      const cleaned = String(stepSeg.content || '').trim().replace(/,\s*([}\]])/g, '$1');
      const obj = JSON.parse(cleaned);
      return Array.isArray(obj?.steps) ? obj.steps.length : 0;
    } catch {
      return 0;
    }
  }, [stepSeg.content]);

  useEffect(() => {
    const proseEl = proseRef.current;
    if (!proseEl || slideCount <= 1) return undefined;

    const allHeadings = Array.from(proseEl.querySelectorAll('.ai-md-h3, .ai-md-h4, .ai-md-block p > strong:first-child'));
    const stepTargets = allHeadings
      .filter((el) => /^(?:\d+\.|step\s*\d|stage\s*\d|case\s*\d|phase\s*\d|final\s*(?:result|answer|solution))/i.test((el.textContent || '').trim()))
      .map((el) => (el.tagName === 'STRONG' && el.parentElement ? el.parentElement : el));
    const targets = stepTargets.length > 0
      ? stepTargets
      : Array.from(proseEl.querySelectorAll('.ai-md-h3, .ai-md-h4'));
    if (targets.length === 0) return undefined;

    const hasIntro = slideCount > targets.length;
    const scrollRoot = proseEl.closest('.ai-chat-feed');
    let rafId = 0;

    const syncSlide = () => {
      rafId = 0;
      if (manualLockRef.current) return;
      const rootRect = scrollRoot ? scrollRoot.getBoundingClientRect() : null;
      const focusY = rootRect
        ? rootRect.top + rootRect.height * 0.36
        : window.innerHeight * 0.36;

      let passedIdx = -1;
      for (let i = 0; i < targets.length; i++) {
        const r = targets[i].getBoundingClientRect();
        if (r.top <= focusY + 16) {
          passedIdx = i;
        } else {
          break;
        }
      }

      if (passedIdx === -1) {
        setActiveIdx(0);
      } else {
        setActiveIdx(hasIntro ? Math.min(passedIdx + 1, slideCount - 1) : Math.min(passedIdx, slideCount - 1));
      }
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(syncSlide);
    };

    const listenerTarget = scrollRoot || window;
    listenerTarget.addEventListener('scroll', onScroll, { passive: true });
    requestAnimationFrame(syncSlide);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      listenerTarget.removeEventListener('scroll', onScroll);
    };
  }, [proseSegments, slideCount]);

  const handleManualStep = (nextIdx) => {
    manualLockRef.current = true;
    clearTimeout(lockTimerRef.current);
    lockTimerRef.current = setTimeout(() => {
      manualLockRef.current = false;
    }, 3500);
    setActiveIdx(nextIdx);
  };

  useEffect(() => () => clearTimeout(lockTimerRef.current), []);

  return (
    <div className="step-sync-split ai-chat-step-split">
      <div ref={proseRef} className="step-sync-prose">
        {proseSegments.map(({ seg, idx }) => renderStandardSegment(seg, idx, paperMode))}
      </div>
      <div className="step-sync-deck-col is-pinned">
        <VisualBlockRouter
          language={stepSeg.type}
          code={stepSeg.content}
          paperMode={paperMode}
          activeStepIndex={activeIdx}
          onStepChange={handleManualStep}
        />
      </div>
    </div>
  );
}

export default function RichNotesRenderer({ content = '', paperMode = false, isStreaming = false }) {
  const rootRef = useRef(null);
  const segments = useMemo(() => splitRichSegments(content, isStreaming), [content, isStreaming]);

  useEffect(() => {
    const rafId = requestAnimationFrame(() => fixAllBrokenSvgs(rootRef.current, { forceRefix: true }));
    return () => cancelAnimationFrame(rafId);
  }, [segments, paperMode]);

  const refinedSegments = useMemo(() => {
    const out = [];
    const splitBoundaryRe = /\n(?=(?:---\s*\n)?(?:#{1,2}\s+|###\s+Type\s+\d))/g;
    for (const seg of segments) {
      if (seg.type !== 'markdown') {
        out.push(seg);
        continue;
      }
      const parts = String(seg.content || '').split(splitBoundaryRe);
      for (const part of parts) {
        if (part.trim().length > 0) {
          out.push({ type: 'markdown', content: part });
        }
      }
    }
    return out;
  }, [segments]);

  const layoutBlocks = useMemo(() => {
    const stepIndices = [];
    refinedSegments.forEach((s, i) => {
      if (isStepDiagramsSegment(s)) stepIndices.push(i);
    });
    if (stepIndices.length === 0) {
      return refinedSegments.map((seg, idx) => ({ kind: 'single', seg, idx }));
    }

    const claimed = new Set();
    const groups = new Map();

    for (let k = 0; k < stepIndices.length; k++) {
      const sIdx = stepIndices[k];
      const proseIndices = [];

      // Claim immediately preceding markdown segment if unclaimed
      if (sIdx - 1 >= 0 && !claimed.has(sIdx - 1) && refinedSegments[sIdx - 1].type === 'markdown') {
        claimed.add(sIdx - 1);
        proseIndices.push(sIdx - 1);
      }

      // Claim only the single immediately following markdown segment belonging to this example
      if (sIdx + 1 < refinedSegments.length && refinedSegments[sIdx + 1].type === 'markdown' && !claimed.has(sIdx + 1)) {
        const nextMd = refinedSegments[sIdx + 1].content.trim();
        // Only claim if it isn't itself starting a brand-new ## section or Type N archetype
        if (!/^(?:#{1,2}\s+|###\s+Type\s+\d)/i.test(nextMd)) {
          claimed.add(sIdx + 1);
          proseIndices.push(sIdx + 1);
        }
      }

      if (proseIndices.length > 0) {
        claimed.add(sIdx);
        groups.set(sIdx, { stepSeg: refinedSegments[sIdx], proseIndices });
      }
    }

    const blocks = [];
    for (let i = 0; i < refinedSegments.length; i++) {
      if (groups.has(i)) {
        const g = groups.get(i);
        blocks.push({
          kind: 'split',
          key: `split-${i}`,
          stepSeg: g.stepSeg,
          proseSegments: g.proseIndices.map((idx) => ({ seg: refinedSegments[idx], idx })),
        });
      } else if (!claimed.has(i)) {
        blocks.push({ kind: 'single', seg: refinedSegments[i], idx: i });
      }
    }
    return blocks;
  }, [refinedSegments]);

  return (
    <div ref={rootRef} className={`rich-notes-renderer note-content ${paperMode ? 'paper-mode' : 'dark-mode'}`}>
      {layoutBlocks.map((b) =>
        b.kind === 'split' ? (
          <AiStepSyncSplit
            key={b.key}
            stepSeg={b.stepSeg}
            proseSegments={b.proseSegments}
            paperMode={paperMode}
          />
        ) : (
          renderStandardSegment(b.seg, b.idx, paperMode)
        )
      )}
    </div>
  );
}
