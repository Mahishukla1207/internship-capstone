import React from 'react';
import { useApp } from '../context/AppContext';
import { Sparkles, Sun, Moon, Key, ShieldCheck, History } from 'lucide-react';

export const Header: React.FC = () => {
  const { theme, toggleTheme, apiKeyConfig, setIsApiKeyModalOpen, history, clearHistory, addToast } = useApp();

  return (
    <header className="app-header" role="banner">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div className="brand-container">
        <div className="brand-logo" aria-hidden="true">
          <Sparkles size={20} />
        </div>
        <div>
          <h1 className="brand-title">
            ClarifyAI <span className="brand-badge">FE Capstone v1.0</span>
          </h1>
          <p className="sr-only">Production AI Microcopy and Cognitive Accessibility Optimizer</p>
        </div>
      </div>

      <div className="nav-actions">
        {/* API Engine Status Badge */}
        <button
          onClick={() => setIsApiKeyModalOpen(true)}
          className="btn-secondary"
          title="Configure AI API Key / Engine"
          aria-label={`AI Engine Mode: ${apiKeyConfig.provider.toUpperCase()}. Click to change configuration.`}
        >
          <Key size={16} />
          <span className="badge badge-success">
            {apiKeyConfig.provider === 'mock' ? 'Offline Mock AI' : `${apiKeyConfig.provider.toUpperCase()} API`}
          </span>
        </button>

        {/* Clear History button if history exists */}
        {history.length > 0 && (
          <button
            onClick={() => {
              clearHistory();
              addToast('Cleared analysis history', 'info');
            }}
            className="btn-secondary"
            title="Clear Analysis History"
            aria-label="Clear analysis history"
          >
            <History size={16} />
            <span className="sr-only">Clear History</span>
          </button>
        )}

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          className="btn-secondary"
          aria-label={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Accessibility Sign-Off Tag */}
        <div className="badge badge-success" title="WCAG 2.1 AA Compliant UI">
          <ShieldCheck size={14} />
          <span>WCAG 2.1 AA</span>
        </div>
      </div>
    </header>
  );
};
