import React, { useEffect, useId, useMemo, useRef, useState } from 'react';
import { Code2, Copy, Check, Sparkles, AlertTriangle } from 'lucide-react';

/**
 * Hardened sandboxed HTML/SVG/JS fallback host for Bhavya's AI Studio (```interactive_widget).
 * Security: omits `allow-same-origin` so untrusted AI scripts run in an opaque origin
 * and cannot access JWTs, localStorage, Supabase state, or the parent React DOM.
 * Mobile & Offline: strips external CDN tags, allows horizontal scroll (overflow-x: auto),
 * verifies postMessage `e.source`, and catches runtime widget errors with a visible fallback.
 */
export default function InteractiveWidgetFrame({ htmlCode = '', paperMode = false, title = 'Interactive Lab Widget' }) {
  const widgetId = useId();
  const [height, setHeight] = useState(340);
  const [showSource, setShowSource] = useState(false);
  const [copied, setCopied] = useState(false);
  const [runtimeErr, setRuntimeErr] = useState('');
  const iframeRef = useRef(null);

  const sanitizedOfflineHtml = useMemo(() => {
    return String(htmlCode || '')
      .replace(/<script\b[^>]*\bsrc\s*=\s*["']?https?:\/\/[^"'>\s]+[^>]*>[\s\S]*?<\/script>/gi, '')
      .replace(/<link\b[^>]*\bhref\s*=\s*["']?https?:\/\/[^"'>\s]+[^>]*>/gi, '')
      .trim();
  }, [htmlCode]);

  useEffect(() => {
    setRuntimeErr('');
    const onMessage = (e) => {
      if (!iframeRef.current || e.source !== iframeRef.current.contentWindow) return;
      if (e.data?.id !== widgetId) return;
      if (e.data?.type === 'ACN_WIDGET_HEIGHT' && Number.isFinite(e.data.height)) {
        const next = Math.max(220, Math.min(1100, Math.ceil(e.data.height) + 18));
        setHeight((prev) => (Math.abs(prev - next) > 4 ? next : prev));
      } else if (e.data?.type === 'ACN_WIDGET_ERROR') {
        setRuntimeErr(String(e.data.message || 'Widget script runtime error'));
      }
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, [widgetId, sanitizedOfflineHtml]);

  const srcDoc = useMemo(() => {
    const themeVars = paperMode
      ? `--bg:#ffffff; --surface:#f8fafc; --border:#cbd5e1; --text:#0f172a; --muted:#475569; --accent:#2563eb; --accent-bg:rgba(37,99,235,0.12); --high:#16a34a;`
      : `--bg:#09111f; --surface:#111c33; --border:#1e3a5f; --text:#e2e8f0; --muted:#94a3b8; --accent:#38bdf8; --accent-bg:rgba(56,189,248,0.16); --high:#22c55e;`;

    return `<!doctype html>
<html>
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width,initial-scale=1" />
<style>
  :root { ${themeVars} }
  * { box-sizing: border-box; }
  html, body {
    margin: 0;
    padding: 0;
    background: var(--bg);
    color: var(--text);
    font-family: Inter, system-ui, -apple-system, sans-serif;
    overflow-x: auto;
    -webkit-overflow-scrolling: touch;
  }
  body { padding: 14px; }
  svg { max-width: 100%; height: auto; display: block; }
  button, input, select { font-family: inherit; }
</style>
<script>
  window.onerror = function (msg) {
    parent.postMessage({ type: 'ACN_WIDGET_ERROR', id: ${JSON.stringify(widgetId)}, message: String(msg || 'Error') }, '*');
  };
</script>
</head>
<body>
${sanitizedOfflineHtml}
<script>
  (function () {
    var timer = null;
    var send = function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        var h = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
        parent.postMessage({ type: 'ACN_WIDGET_HEIGHT', id: ${JSON.stringify(widgetId)}, height: h }, '*');
      }, 60);
    };
    if (typeof ResizeObserver !== 'undefined') {
      new ResizeObserver(send).observe(document.body);
    }
    window.addEventListener('load', send);
    send();
  })();
</script>
</body>
</html>`;
  }, [sanitizedOfflineHtml, paperMode, widgetId]);

  const border = paperMode ? '#cbd5e1' : '#1e3a5f';
  const surface = paperMode ? '#f8fafc' : '#111c33';
  const bg = paperMode ? '#ffffff' : '#09111f';
  const text = paperMode ? '#0f172a' : '#e2e8f0';
  const muted = paperMode ? '#475569' : '#94a3b8';
  const accent = paperMode ? '#2563eb' : '#38bdf8';

  const handleCopy = () => {
    navigator.clipboard?.writeText(htmlCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="acn-interactive-widget-shell"
      style={{
        borderRadius: '14px',
        border: `1.5px solid ${border}`,
        background: bg,
        margin: '14px 0',
        overflow: 'hidden'
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
          padding: '8px 12px',
          background: surface,
          borderBottom: `1px solid ${border}`,
          color: text
        }}
      >
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: '6px', fontSize: '0.82rem', fontWeight: 700 }}>
          <Sparkles size={14} style={{ color: accent }} /> {title}
        </span>
        <div style={{ display: 'flex', gap: '6px' }}>
          <button
            type="button"
            onClick={() => setShowSource((s) => !s)}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.72rem',
              fontWeight: 600,
              padding: '3px 8px',
              borderRadius: '6px',
              border: `1px solid ${border}`,
              background: 'transparent',
              color: muted,
              cursor: 'pointer'
            }}
          >
            <Code2 size={12} /> {showSource ? 'Widget' : 'Source'}
          </button>
          <button
            type="button"
            onClick={handleCopy}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '0.72rem',
              fontWeight: 600,
              padding: '3px 8px',
              borderRadius: '6px',
              border: `1px solid ${border}`,
              background: 'transparent',
              color: muted,
              cursor: 'pointer'
            }}
          >
            {copied ? <Check size={12} /> : <Copy size={12} />}
          </button>
        </div>
      </div>

      {runtimeErr && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', padding: '6px 12px', background: 'rgba(245, 158, 11, 0.14)', color: '#fbbf24', fontSize: '0.76rem', fontWeight: 600 }}>
          <AlertTriangle size={13} /> Widget script warning: {runtimeErr}
        </div>
      )}

      {showSource ? (
        <pre style={{ margin: 0, padding: '12px', fontSize: '0.76rem', overflowX: 'auto', color: text }}>
          <code>{htmlCode}</code>
        </pre>
      ) : (
        <iframe
          ref={iframeRef}
          title={title}
          sandbox="allow-scripts"
          srcDoc={srcDoc}
          style={{ width: '100%', height: `${height}px`, border: 'none', display: 'block', background: bg }}
        />
      )}
    </div>
  );
}
