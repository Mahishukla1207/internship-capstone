import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import type { ApiKeyConfig } from '../../types';
import { X, Key, Shield, Info } from 'lucide-react';

export const ApiKeyModal: React.FC = () => {
  const { isApiKeyModalOpen, setIsApiKeyModalOpen, apiKeyConfig, setApiKeyConfig, addToast } = useApp();
  const [provider, setProvider] = useState<ApiKeyConfig['provider']>(apiKeyConfig.provider);
  const [key, setKey] = useState<string>(apiKeyConfig.key);

  useEffect(() => {
    setProvider(apiKeyConfig.provider);
    setKey(apiKeyConfig.key);
  }, [apiKeyConfig]);

  if (!isApiKeyModalOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setApiKeyConfig({ provider, key: key.trim() });
    addToast(
      provider === 'mock' ? 'Switched to Resilient Offline Mock AI Engine' : `Saved ${provider.toUpperCase()} API configuration`,
      'success'
    );
    setIsApiKeyModalOpen(false);
  };

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="api-modal-title">
      <div className="modal-content">
        <div className="flex justify-between items-center">
          <h2 id="api-modal-title" className="card-title">
            <Key size={20} />
            <span>AI Engine & API Settings</span>
          </h2>
          <button
            onClick={() => setIsApiKeyModalOpen(false)}
            className="btn-secondary"
            style={{ padding: '0.2rem 0.5rem' }}
            aria-label="Close modal"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSave} className="flex flex-col gap-3">
          <div className="flex flex-col gap-1">
            <label htmlFor="provider-select" className="metric-label">
              AI Service Provider
            </label>
            <select
              id="provider-select"
              value={provider}
              onChange={(e) => setProvider(e.target.value as any)}
              className="editor-textarea"
              style={{ minHeight: 'auto', padding: '0.6rem 0.85rem' }}
            >
              <option value="mock">Resilient Offline Mock Engine (Zero Config Required)</option>
              <option value="gemini">Google Gemini API (Free tier)</option>
              <option value="openai">OpenAI API (GPT-3.5/GPT-4)</option>
            </select>
          </div>

          {provider !== 'mock' ? (
            <div className="flex flex-col gap-1">
              <label htmlFor="api-key-input" className="metric-label">
                API Key for {provider.toUpperCase()}
              </label>
              <input
                id="api-key-input"
                type="password"
                value={key}
                onChange={(e) => setKey(e.target.value)}
                placeholder="Paste API key here..."
                className="editor-textarea"
                style={{ minHeight: 'auto', padding: '0.6rem 0.85rem' }}
                required
              />
              <span className="flex items-center gap-1 text-muted" style={{ fontSize: '0.75rem', marginTop: '0.25rem' }}>
                <Shield size={12} /> Key is stored securely in your local session browser storage only.
              </span>
            </div>
          ) : (
            <div
              style={{
                background: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                padding: '1rem',
                borderRadius: 'var(--radius-md)',
                fontSize: '0.85rem',
                color: 'var(--text-secondary)',
              }}
            >
              <p className="flex items-center gap-1" style={{ fontWeight: 600, color: 'var(--text-primary)' }}>
                <Info size={14} style={{ color: 'var(--accent-primary)' }} /> Deterministic Offline Engine Active
              </p>
              <p style={{ marginTop: '0.35rem' }}>
                The offline mock engine automatically analyzes readability, flags WCAG infractions, and generates structured AI rewrites locally with zero latency or API requirements.
              </p>
            </div>
          )}

          <div className="flex justify-end gap-2" style={{ marginTop: '0.5rem' }}>
            <button type="button" onClick={() => setIsApiKeyModalOpen(false)} className="btn-secondary">
              Cancel
            </button>
            <button type="submit" className="btn-primary">
              Save Configuration
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
