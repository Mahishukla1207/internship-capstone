import React, { useState } from 'react';
import { useApp } from './context/AppContext';
import { Header } from './components/Header';
import { InputPanel } from './components/Editor/InputPanel';
import { MetricsGrid } from './components/Analysis/MetricsGrid';
import { SuggestionsList } from './components/Analysis/SuggestionsList';
import { ComparisonDiff } from './components/Analysis/ComparisonDiff';
import { UIPreviewCanvas } from './components/Preview/UIPreviewCanvas';
import { AccessibilityAuditor } from './components/Audit/AccessibilityAuditor';
import { LoadingSkeleton } from './components/Common/LoadingSkeleton';
import { ApiKeyModal } from './components/Common/ApiKeyModal';
import { Toast } from './components/Common/Toast';
import { Sparkles, Layout, ShieldCheck, HelpCircle } from 'lucide-react';

export const AppDashboard: React.FC = () => {
  const { analysis, isAnalyzing, selectedSuggestionIndex, inputText } = useApp();
  const [activeTab, setActiveTab] = useState<'suggestions' | 'preview' | 'audit'>('suggestions');

  const selectedSuggestion = analysis?.suggestions[selectedSuggestionIndex] || null;

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      <Header />

      <main id="main-content" className="main-layout" tabIndex={-1}>
        {/* Left Column: Input Editor & Microcopy Preset Controls */}
        <InputPanel />

        {/* Right Column: AI Analysis, Preview, & WCAG Audit Workspace */}
        <section className="card-panel" aria-labelledby="analysis-results-heading">
          <div className="card-header">
            <h2 id="analysis-results-heading" className="card-title">
              <Sparkles size={18} />
              <span>Optimization Workspace</span>
            </h2>

            {/* View Mode Navigation Tabs */}
            {analysis && (
              <div className="preset-pills-container" role="tablist" aria-label="Analysis Workspace Tabs">
                <button
                  role="tab"
                  aria-selected={activeTab === 'suggestions'}
                  className={`pill-btn ${activeTab === 'suggestions' ? 'active' : ''}`}
                  onClick={() => setActiveTab('suggestions')}
                >
                  <Sparkles size={12} /> Suggestions
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'preview'}
                  className={`pill-btn ${activeTab === 'preview' ? 'active' : ''}`}
                  onClick={() => setActiveTab('preview')}
                >
                  <Layout size={12} /> Component Canvas
                </button>
                <button
                  role="tab"
                  aria-selected={activeTab === 'audit'}
                  className={`pill-btn ${activeTab === 'audit' ? 'active' : ''}`}
                  onClick={() => setActiveTab('audit')}
                >
                  <ShieldCheck size={12} /> WCAG Audit
                </button>
              </div>
            )}
          </div>

          {/* Loading State */}
          {isAnalyzing && <LoadingSkeleton />}

          {/* Empty Welcome Prompt State before first run */}
          {!isAnalyzing && !analysis && (
            <div
              className="flex flex-col items-center justify-center text-center gap-3"
              style={{ minHeight: '360px', padding: '2rem' }}
            >
              <div
                style={{
                  width: '56px',
                  height: '56px',
                  borderRadius: 'var(--radius-full)',
                  background: 'var(--bg-card)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  color: 'var(--text-link)',
                  border: '1px solid var(--border-color)',
                }}
              >
                <HelpCircle size={28} />
              </div>
              <div>
                <h3 style={{ fontSize: '1.15rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                  Ready to Optimize Microcopy
                </h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', maxWidth: '380px', marginTop: '0.35rem' }}>
                  Write or choose sample copy on the left, select your cognitive audience, and click <strong>Optimize Copy with AI</strong>.
                </p>
              </div>
            </div>
          )}

          {/* Active AI Results Workspace */}
          {!isAnalyzing && analysis && (
            <div className="flex flex-col gap-4">
              {/* Metrics Summary Bar */}
              <MetricsGrid
                metrics={analysis.originalAnalysis}
                cognitiveEffort={analysis.cognitiveEffortRating}
                wcagScore={analysis.wcagScore}
              />

              {/* Tab 1: AI Rewrite Cards & Side-by-Side Diff */}
              {activeTab === 'suggestions' && (
                <>
                  <SuggestionsList suggestions={analysis.suggestions} />
                  {selectedSuggestion && (
                    <ComparisonDiff
                      originalText={inputText}
                      originalMetrics={analysis.originalAnalysis}
                      selectedSuggestion={selectedSuggestion}
                    />
                  )}
                </>
              )}

              {/* Tab 2: Interactive UI Component Canvas */}
              {activeTab === 'preview' && (
                <UIPreviewCanvas
                  activeText={selectedSuggestion ? selectedSuggestion.rewrittenText : inputText}
                />
              )}

              {/* Tab 3: Built-in WCAG 2.1 AA Compliance Audit */}
              {activeTab === 'audit' && <AccessibilityAuditor text={inputText} />}
            </div>
          )}
        </section>
      </main>

      <ApiKeyModal />
      <Toast />
    </div>
  );
};
