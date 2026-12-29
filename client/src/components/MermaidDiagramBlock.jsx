import React, { useEffect, useRef, useState } from 'react';
import { Copy, Check, Download, Maximize2, X, Code2, AlertTriangle, GitBranch } from 'lucide-react';
import { repairMermaidBlock, safeRenderMermaid } from '../utils/notesPromptEngine';
import { upgradeMermaidLeafTspans } from '../utils/diagramTextNormalizer';

let mermaidLoaderPromise = null;
let mermaidThemeInitialized = null;
let mermaidRenderSeq = 0;

async function getMermaid(paperMode = false) {
  if (!mermaidLoaderPromise) {
    mermaidLoaderPromise = import('mermaid').then((mod) => mod.default || mod);
  }
  const mermaid = await mermaidLoaderPromise;
  const targetTheme = paperMode ? 'default' : 'dark';
  if (mermaidThemeInitialized !== targetTheme) {
    mermaid.initialize({
      startOnLoad: false,
      suppressErrorRendering: true,
      theme: targetTheme,
      securityLevel: 'strict',
      fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      flowchart: {
        htmlLabels: false,
        useMaxWidth: true,
        wrappingWidth: 200,
        nodeSpacing: 50,
        rankSpacing: 60,
        padding: 18,
        curve: 'basis'
      },
      sequence: {
        useMaxWidth: true,
        diagramMarginX: 30,
        diagramMarginY: 20,
        actorMargin: 50,
        boxMargin: 14,
        messageMargin: 36,
        wrap: true,
        wrapPadding: 12
      },
      mindmap: {
        useMaxWidth: true,
        padding: 20
      },
      state: { useMaxWidth: true },
      er: { useMaxWidth: true },
      themeVariables: paperMode
        ? {
            fontSize: '14px',
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            primaryColor: '#e0f2fe',
            primaryTextColor: '#0f172a',
            primaryBorderColor: '#0284c7',
            lineColor: '#334155',
            edgeLabelBackground: '#ffffff',
            secondaryColor: '#f3e8ff',
            tertiaryColor: '#ecfdf5',
            textColor: '#0f172a',
            nodeTextColor: '#0f172a',
            cScale0: '#dbeafe',
            cScale1: '#dcfce7',
            cScale2: '#fef3c7',
            cScale3: '#f3e8ff',
            cScale4: '#ffe4e6',
            cScale5: '#cffafe',
            cScale6: '#e0e7ff',
            cScale7: '#fce7f3',
            cScaleLabel0: '#0f172a',
            cScaleLabel1: '#0f172a',
            cScaleLabel2: '#0f172a',
            cScaleLabel3: '#0f172a',
            cScaleLabel4: '#0f172a',
            cScaleLabel5: '#0f172a',
            cScaleLabel6: '#0f172a',
            cScaleLabel7: '#0f172a'
          }
        : {
            fontSize: '14px',
            fontFamily: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
            primaryColor: '#1e293b',
            primaryTextColor: '#f8fafc',
            primaryBorderColor: '#38bdf8',
            lineColor: '#94a3b8',
            edgeLabelBackground: '#0f172a',
            secondaryColor: '#1e1b4b',
            tertiaryColor: '#064e3b',
            background: '#070b14',
            mainBkg: '#0f172a',
            nodeBorder: '#38bdf8',
            clusterBkg: '#111827',
            clusterBorder: '#334155',
            titleColor: '#f8fafc',
            textColor: '#f8fafc',
            nodeTextColor: '#f8fafc',
            cScale0: '#1e3a8a',
            cScale1: '#0f766e',
            cScale2: '#4338ca',
            cScale3: '#0369a1',
            cScale4: '#6d28d9',
            cScale5: '#b45309',
            cScale6: '#be123c',
            cScale7: '#047857',
            cScaleLabel0: '#f8fafc',
            cScaleLabel1: '#f8fafc',
            cScaleLabel2: '#f8fafc',
            cScaleLabel3: '#f8fafc',
            cScaleLabel4: '#f8fafc',
            cScaleLabel5: '#f8fafc',
            cScaleLabel6: '#f8fafc',
            cScaleLabel7: '#f8fafc'
          }
    });
    mermaidThemeInitialized = targetTheme;
  }
  return mermaid;
}

function parseRgbColor(cssColor) {
  const m = String(cssColor || '').match(/rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*([\d.]+))?\s*\)/i);
  if (!m) return null;
  const a = m[4] !== undefined ? parseFloat(m[4]) : 1;
  return { r: Number(m[1]), g: Number(m[2]), b: Number(m[3]), a };
}

function enforceMermaidNodeContrast(svg, paperMode) {
  const bgLum = paperMode ? 0.98 : 0.06;
  svg.querySelectorAll('g.node').forEach((node) => {
    const shape = node.querySelector('rect, polygon, circle, ellipse, path');
    if (!shape) return;
    const fillRgb = parseRgbColor(getComputedStyle(shape).fill);
    let lum = bgLum;
    if (fillRgb && fillRgb.a >= 0.25) {
      lum = (0.299 * fillRgb.r + 0.587 * fillRgb.g + 0.114 * fillRgb.b) / 255;
    }
    const ink = lum > 0.54 ? '#0f172a' : '#f8fafc';
    node.querySelectorAll('text, tspan, foreignObject, div, p, span').forEach((el) => {
      el.style.setProperty('color', ink, 'important');
      el.style.setProperty('fill', ink, 'important');
    });
  });

  const edgeInk = paperMode ? '#0f172a' : '#f8fafc';
  const edgeBg = paperMode ? '#ffffff' : '#0f172a';
  svg.querySelectorAll('.edgeLabel rect, .edgeLabel polygon').forEach((el) => {
    el.style.setProperty('fill', edgeBg, 'important');
  });
  svg.querySelectorAll('.edgeLabel text, .edgeLabel tspan, .edgeLabel div, .edgeLabel p, .edgeLabel span').forEach((el) => {
    el.style.setProperty('color', edgeInk, 'important');
    el.style.setProperty('fill', edgeInk, 'important');
  });
}

function fitMermaidSvgBounds(containerEl, paperMode = false) {
  if (!containerEl) return;
  const svg = containerEl.querySelector('svg');
  if (!svg) return;
  try {
    upgradeMermaidLeafTspans(svg);
    enforceMermaidNodeContrast(svg, paperMode);
    const box = svg.getBBox();
    if (!box || box.width <= 0 || box.height <= 0) return;
    const pad = 24;
    const vbX = Math.floor(box.x - pad);
    const vbY = Math.floor(box.y - pad);
    const vbW = Math.ceil(box.width + pad * 2);
    const vbH = Math.ceil(box.height + pad * 2);
    svg.setAttribute('viewBox', `${vbX} ${vbY} ${vbW} ${vbH}`);
    svg.removeAttribute('height');
    svg.style.display = 'block';
    svg.style.margin = '0 auto';
    svg.style.width = '100%';
    svg.style.maxWidth = `${Math.max(vbW, 340)}px`;
    svg.style.minWidth = vbW > 560 ? `${Math.min(vbW, 580)}px` : '0';
    svg.style.height = 'auto';
    svg.style.overflow = 'visible';
  } catch {
    // Ignore detached SVGs
  }
}

const MermaidDiagramBlock = React.memo(function MermaidDiagramBlock({ code, paperMode }) {
  const [svgHtml, setSvgHtml] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [zoomOpen, setZoomOpen] = useState(false);
  const canvasRef = useRef(null);
  const modalBodyRef = useRef(null);

  useEffect(() => {
    let cancelled = false;
    async function renderDiagram() {
      const cleaned = repairMermaidBlock(code);
      if (!cleaned) return;
      if (document.fonts?.ready) {
        await document.fonts.ready;
      }
      const mermaid = await getMermaid(paperMode);
      const seq = ++mermaidRenderSeq;
      const renderId = `mermaid-${Date.now()}-${seq}-${paperMode ? 'p' : 'd'}`;
      const result = await safeRenderMermaid(mermaid, renderId, cleaned);
      if (!cancelled) {
        if (result.ok) {
          setSvgHtml(result.svg);
          setErrorMsg('');
        } else {
          setSvgHtml('');
          setErrorMsg(result.error || 'Unable to parse diagram syntax');
        }
      }
    }
    renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [code, paperMode]);

  useEffect(() => {
    if (!svgHtml || showSource || errorMsg) return undefined;
    const rafId = requestAnimationFrame(() => fitMermaidSvgBounds(canvasRef.current, paperMode));
    return () => cancelAnimationFrame(rafId);
  }, [svgHtml, showSource, errorMsg, paperMode]);

  useEffect(() => {
    if (!zoomOpen || !svgHtml) return undefined;
    const rafId = requestAnimationFrame(() => fitMermaidSvgBounds(modalBodyRef.current, paperMode));
    return () => cancelAnimationFrame(rafId);
  }, [zoomOpen, svgHtml, paperMode]);

  const handleCopy = () => {
    navigator.clipboard?.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadSvg = () => {
    if (!svgHtml) return;
    const blob = new Blob([svgHtml], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `flowchart_diagram_${Date.now()}.svg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  };

  return (
    <>
      <div className={`ai-diagram-card ${paperMode ? 'paper' : ''}`}>
        <div className="ai-diagram-header">
          <span className="ai-diagram-badge">
            <GitBranch size={13} /> Interactive Flowchart / Diagram
          </span>
          <div className="ai-diagram-actions">
            <button type="button" onClick={() => setShowSource((s) => !s)} title="Toggle Mermaid Source">
              <Code2 size={13} /> {showSource ? 'Diagram' : 'Source'}
            </button>
            <button type="button" onClick={handleCopy} title="Copy Mermaid Code">
              {copied ? <Check size={13} /> : <Copy size={13} />} {copied ? 'Copied' : 'Copy'}
            </button>
            {svgHtml && (
              <>
                <button type="button" onClick={handleDownloadSvg} title="Download SVG">
                  <Download size={13} /> SVG
                </button>
                <button type="button" onClick={() => setZoomOpen(true)} title="Expand Diagram">
                  <Maximize2 size={13} />
                </button>
              </>
            )}
          </div>
        </div>

        {showSource ? (
          <pre className="ai-diagram-source"><code>{code}</code></pre>
        ) : errorMsg ? (
          <div className="ai-diagram-fallback">
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: '#fbbf24', fontSize: '0.78rem', marginBottom: '4px' }}>
              <AlertTriangle size={14} /> Diagram preview fallback (showing structured source):
            </div>
            <div style={{ fontSize: '0.72rem', color: paperMode ? '#64748b' : '#94a3b8', fontFamily: 'monospace', marginBottom: '8px' }}>
              {errorMsg}
            </div>
            <pre className="ai-diagram-source"><code>{code}</code></pre>
          </div>
        ) : svgHtml ? (
          <div
            ref={canvasRef}
            className="ai-diagram-canvas is-mermaid"
            dangerouslySetInnerHTML={{ __html: svgHtml }}
          />
        ) : (
          <div className="ai-diagram-loading">Rendering interactive diagram...</div>
        )}
      </div>

      {zoomOpen && svgHtml && (
        <div className="ai-diagram-modal-backdrop" onClick={() => setZoomOpen(false)}>
          <div className={`ai-diagram-modal ${paperMode ? 'paper' : ''}`} onClick={(e) => e.stopPropagation()}>
            <div className="ai-diagram-modal-bar">
              <span>Interactive Diagram Preview</span>
              <div style={{ display: 'flex', gap: '8px' }}>
                <button type="button" onClick={handleDownloadSvg}><Download size={14} /> Download SVG</button>
                <button type="button" onClick={() => setZoomOpen(false)}><X size={16} /></button>
              </div>
            </div>
            <div ref={modalBodyRef} className="ai-diagram-modal-body" dangerouslySetInnerHTML={{ __html: svgHtml }} />
          </div>
        </div>
      )}
    </>
  );
});

export default MermaidDiagramBlock;
