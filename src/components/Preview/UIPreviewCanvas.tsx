import React, { useState } from 'react';
import type { UIComponentType } from '../../types';
import { Layout, Bell, Square, MessageSquare, Tag, Code, Copy, Check } from 'lucide-react';
import { useApp } from '../../context/AppContext';

interface UIPreviewCanvasProps {
  activeText: string;
}

export const UIPreviewCanvas: React.FC<UIPreviewCanvasProps> = ({ activeText }) => {
  const [componentType, setComponentType] = useState<UIComponentType>('toast');
  const [copiedCode, setCopiedCode] = useState(false);
  const { addToast } = useApp();

  const renderComponentPreview = () => {
    switch (componentType) {
      case 'toast':
        return (
          <div className="component-toast-preview" role="alert">
            <Bell size={20} style={{ color: 'var(--accent-warning)', flexShrink: 0 }} />
            <div style={{ flex: 1 }}>
              <strong style={{ fontSize: '0.85rem', display: 'block', color: 'var(--text-primary)' }}>System Notice</strong>
              <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{activeText}</span>
            </div>
            <button className="btn-secondary" style={{ padding: '0.2rem 0.5rem', fontSize: '0.75rem' }}>Dismiss</button>
          </div>
        );

      case 'modal':
        return (
          <div className="component-modal-preview" role="dialog" aria-modal="true">
            <h3 style={{ fontSize: '1.1rem', fontWeight: 600, marginBottom: '0.5rem', color: 'var(--text-primary)' }}>
              Action Confirmation
            </h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '1.25rem' }}>
              {activeText}
            </p>
            <div className="flex justify-end gap-2">
              <button className="btn-secondary" style={{ fontSize: '0.85rem' }}>Cancel</button>
              <button className="btn-primary" style={{ fontSize: '0.85rem' }}>Continue</button>
            </div>
          </div>
        );

      case 'button':
        return (
          <div className="flex flex-col items-center gap-3">
            <button className="btn-primary" style={{ fontSize: '1rem', padding: '0.85rem 1.75rem' }}>
              {activeText}
            </button>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              Accessible Button State (Active Focus Ring & Hover ready)
            </span>
          </div>
        );

      case 'tooltip':
        return (
          <div className="flex flex-col items-center gap-2">
            <div
              style={{
                background: 'var(--bg-primary)',
                color: 'var(--text-primary)',
                border: '1px solid var(--border-color)',
                padding: '0.5rem 0.85rem',
                borderRadius: 'var(--radius-sm)',
                boxShadow: 'var(--shadow-md)',
                fontSize: '0.85rem',
                maxWidth: '280px',
                textAlign: 'center',
              }}
              role="tooltip"
            >
              {activeText}
            </div>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>▲ Hover Tooltip Preview</span>
          </div>
        );

      case 'form':
        return (
          <div style={{ maxWidth: '360px', width: '100%' }} className="flex flex-col gap-2">
            <label htmlFor="preview-input" style={{ fontSize: '0.85rem', fontWeight: 600 }}>
              Account Username
            </label>
            <input
              id="preview-input"
              type="text"
              className="editor-textarea"
              style={{ minHeight: 'auto', padding: '0.6rem 0.85rem' }}
              placeholder="e.g. mahi_shukla"
              aria-describedby="preview-input-help"
            />
            <span id="preview-input-help" style={{ fontSize: '0.8rem', color: 'var(--accent-warning)' }}>
              {activeText}
            </span>
          </div>
        );
    }
  };

  const generateJSXSnippet = () => {
    switch (componentType) {
      case 'toast':
        return `<Toast status="warning" text="${activeText}" onClose={handleClose} />`;
      case 'modal':
        return `<ConfirmModal title="Action Required" description="${activeText}" onConfirm={handleConfirm} />`;
      case 'button':
        return `<Button variant="primary" aria-label="${activeText}">${activeText}</Button>`;
      case 'tooltip':
        return `<Tooltip content="${activeText}"><IconButton icon={<HelpIcon />} /></Tooltip>`;
      case 'form':
        return `<FormHelperText id="help-text" aria-live="polite">${activeText}</FormHelperText>`;
    }
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generateJSXSnippet());
    setCopiedCode(true);
    addToast('Copied React component code snippet!', 'success');
    setTimeout(() => setCopiedCode(false), 2000);
  };

  return (
    <div className="flex flex-col gap-3" role="region" aria-label="Live UI Component Microcopy Preview Canvas">
      <div className="flex justify-between items-center">
        <h3 className="metric-label" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <Layout size={14} /> Interactive UI Canvas Preview
        </h3>

        <div className="preset-pills-container">
          {(['toast', 'modal', 'button', 'tooltip', 'form'] as UIComponentType[]).map((type) => (
            <button
              key={type}
              className={`pill-btn ${componentType === type ? 'active' : ''}`}
              onClick={() => setComponentType(type)}
              style={{ textTransform: 'capitalize' }}
            >
              {type === 'toast' && <Bell size={12} />}
              {type === 'modal' && <Square size={12} />}
              {type === 'button' && <Tag size={12} />}
              {type === 'tooltip' && <MessageSquare size={12} />}
              {type === 'form' && <Code size={12} />}
              <span>{type}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="preview-canvas">{renderComponentPreview()}</div>

      <div
        style={{
          background: 'var(--bg-primary)',
          border: '1px solid var(--border-color)',
          borderRadius: 'var(--radius-md)',
          padding: '0.75rem 1rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--text-link)' }}>
          {generateJSXSnippet()}
        </code>
        <button onClick={handleCopyCode} className="btn-secondary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>
          {copiedCode ? <Check size={12} /> : <Copy size={12} />}
          <span>{copiedCode ? 'Copied' : 'Copy JSX'}</span>
        </button>
      </div>
    </div>
  );
};
