import React from 'react';

export default class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'Unexpected rendering error'
    };
  }

  componentDidCatch(error, info) {
    console.error('Campus Notes ErrorBoundary caught:', error, info);
  }

  handleReload = () => {
    window.location.reload();
  };

  handleClearAndReload = async () => {
    try {
      if ('caches' in window) {
        const keys = await caches.keys();
        await Promise.all(keys.map((k) => caches.delete(k)));
      }
      if ('serviceWorker' in navigator) {
        const regs = await navigator.serviceWorker.getRegistrations();
        await Promise.all(regs.map((r) => r.unregister()));
      }
    } catch {
      // Ignore cache clear failures and proceed with reload
    }
    window.location.reload();
  };

  render() {
    if (!this.state.hasError) {
      return this.props.children;
    }

    return (
      <div
        style={{
          minHeight: '100vh',
          background: '#07090e',
          color: '#f8fafc',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          fontFamily: "'Inter', system-ui, sans-serif"
        }}
      >
        <div
          style={{
            maxWidth: '440px',
            width: '100%',
            background: '#0b1021',
            border: '1px solid rgba(0, 240, 255, 0.28)',
            borderRadius: '16px',
            padding: '28px',
            textAlign: 'center',
            boxShadow: '0 20px 50px rgba(0, 0, 0, 0.6)'
          }}
        >
          <div style={{ fontSize: '2rem', marginBottom: '10px' }}>⚡</div>
          <h2 style={{ margin: '0 0 8px', fontSize: '1.25rem', color: '#00f0ff' }}>
            Campus Notes Paused
          </h2>
          <p style={{ margin: '0 0 18px', fontSize: '0.9rem', color: '#94a3b8', lineHeight: 1.5 }}>
            Something unexpected happened while rendering this view. Your offline notes and saved data are safe.
          </p>
          {this.state.errorMessage && (
            <div
              style={{
                background: 'rgba(239, 68, 68, 0.08)',
                border: '1px solid rgba(239, 68, 68, 0.25)',
                color: '#fca5a5',
                borderRadius: '8px',
                padding: '8px 12px',
                fontSize: '0.75rem',
                marginBottom: '18px',
                wordBreak: 'break-word'
              }}
            >
              {this.state.errorMessage}
            </div>
          )}
          <div style={{ display: 'flex', gap: '10px', justifyContent: 'center', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={this.handleReload}
              style={{
                background: '#00f0ff',
                color: '#07090e',
                border: 'none',
                borderRadius: '10px',
                padding: '10px 18px',
                fontWeight: 700,
                cursor: 'pointer'
              }}
            >
              Reload Portal
            </button>
            <button
              type="button"
              onClick={this.handleClearAndReload}
              style={{
                background: 'rgba(255,255,255,0.06)',
                color: '#e2e8f0',
                border: '1px solid rgba(255,255,255,0.14)',
                borderRadius: '10px',
                padding: '10px 16px',
                fontWeight: 600,
                cursor: 'pointer'
              }}
            >
              Refresh Offline Cache
            </button>
          </div>
        </div>
      </div>
    );
  }
}
