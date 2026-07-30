import React, { useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { OptionsSelector } from './OptionsSelector';
import { calculateReadability } from '../../utils/readability';
import { analyzeMicrocopy } from '../../services/aiService';
import { FileText, Wand2, RefreshCw } from 'lucide-react';

const SAMPLE_PRESET_ITEMS = [
  {
    name: 'Authentication Error',
    copy: 'Authentication attempt failed due to an unforeseen validation constraint mismatch. Please ensure that your provided login credentials satisfy our systemic complexity parameters before attempting re-authentication.',
  },
  {
    name: 'Onboarding Friction',
    text: 'In order to utilize the platform capabilities, it is strictly recommended that users navigate to account settings to verify multi-factor authentication preferences prior to workspace initialization.',
  },
  {
    name: 'Cryptic Action Button',
    copy: 'Execute submission of documentation for asynchronous backend batch synchronization processing.',
  },
];

export const InputPanel: React.FC = () => {
  const {
    inputText,
    setInputText,
    audience,
    setAnalysis,
    isAnalyzing,
    setIsAnalyzing,
    apiKeyConfig,
    addToHistory,
    addToast,
    setSelectedSuggestionIndex,
  } = useApp();

  const metrics = useMemo(() => calculateReadability(inputText), [inputText]);

  const handleRunAnalysis = async () => {
    if (!inputText.trim()) {
      addToast('Please enter UI text to analyze.', 'warning');
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await analyzeMicrocopy(inputText, audience, apiKeyConfig);
      setAnalysis(result);
      setSelectedSuggestionIndex(0);

      addToHistory({
        id: `hist-${Date.now()}`,
        timestamp: new Date().toLocaleTimeString(),
        originalText: inputText,
        audience,
        response: result,
      });

      addToast('AI optimization complete!', 'success');
    } catch (err: any) {
      addToast(err.message || 'An error occurred during analysis.', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleRunAnalysis();
    }
  };

  return (
    <section className="card-panel" aria-labelledby="input-panel-heading">
      <div className="card-header">
        <h2 id="input-panel-heading" className="card-title">
          <FileText size={18} />
          <span>UI Microcopy Input</span>
        </h2>
        <div className="badge badge-success">
          Grade Level: <strong>{metrics.gradeLevel}</strong>
        </div>
      </div>

      {/* Preset Quick Loaders */}
      <div className="flex flex-col gap-1">
        <span className="metric-label">Quick Sample Presets:</span>
        <div className="preset-pills-container">
          {SAMPLE_PRESET_ITEMS.map((preset, i) => (
            <button
              key={i}
              className="pill-btn"
              onClick={() => {
                setInputText(preset.copy || preset.text || '');
                addToast(`Loaded preset: ${preset.name}`, 'info');
              }}
              title="Load sample copy into editor"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Textarea Editor */}
      <div className="flex flex-col gap-1">
        <label htmlFor="microcopy-editor" className="sr-only">
          UI Microcopy Text Content
        </label>
        <textarea
          id="microcopy-editor"
          className="editor-textarea"
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Paste or write UI text, error message, tooltip, or onboarding copy here..."
          aria-describedby="editor-help-text"
        />
        <div id="editor-help-text" className="flex justify-between text-muted" style={{ fontSize: '0.8rem' }}>
          <span>Press <strong>Ctrl+Enter</strong> to run AI optimization</span>
          <span>
            {metrics.wordCount} words | {inputText.length} chars | ~{metrics.readingTimeSeconds}s read
          </span>
        </div>
      </div>

      {/* Audience Selector */}
      <OptionsSelector />

      {/* Action Button */}
      <div className="flex justify-between items-center" style={{ marginTop: '0.5rem' }}>
        <button
          onClick={() => {
            setInputText('');
            setAnalysis(null);
          }}
          className="btn-secondary"
          disabled={!inputText || isAnalyzing}
          aria-label="Clear editor text"
        >
          <RefreshCw size={14} />
          <span>Reset</span>
        </button>

        <button
          onClick={handleRunAnalysis}
          className="btn-primary"
          disabled={isAnalyzing || !inputText.trim()}
          aria-label="Run AI Microcopy Optimization"
        >
          {isAnalyzing ? (
            <>
              <RefreshCw size={16} className="animate-spin" />
              <span>Analyzing Cognitive Load...</span>
            </>
          ) : (
            <>
              <Wand2 size={16} />
              <span>Optimize Copy with AI</span>
            </>
          )}
        </button>
      </div>
    </section>
  );
};
