import React from 'react';
import type { AISuggestion } from '../../types';
import { useApp } from '../../context/AppContext';
import { Check, Copy, Sparkles, ShieldCheck } from 'lucide-react';

interface SuggestionsListProps {
  suggestions: AISuggestion[];
}

export const SuggestionsList: React.FC<SuggestionsListProps> = ({ suggestions }) => {
  const { selectedSuggestionIndex, setSelectedSuggestionIndex, addToast } = useApp();
  const [copiedId, setCopiedId] = React.useState<string | null>(null);

  const handleCopy = (text: string, id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    addToast('Copied rewritten copy to clipboard!', 'success');
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="flex flex-col gap-3" role="region" aria-label="AI Microcopy Optimization Suggestions">
      <div className="flex justify-between items-center">
        <h3 className="metric-label" style={{ fontSize: '0.85rem' }}>
          Select AI Rewrite Candidate:
        </h3>
        <span className="badge badge-success">
          <Sparkles size={12} /> {suggestions.length} Options Generated
        </span>
      </div>

      <div className="flex flex-col gap-3" role="radiogroup" aria-label="AI Rewrite Suggestions">
        {suggestions.map((suggestion, idx) => {
          const isSelected = selectedSuggestionIndex === idx;
          return (
            <div
              key={suggestion.id || idx}
              role="radio"
              aria-checked={isSelected}
              tabIndex={0}
              className={`suggestion-card ${isSelected ? 'selected' : ''}`}
              onClick={() => setSelectedSuggestionIndex(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setSelectedSuggestionIndex(idx);
                }
              }}
            >
              <div className="suggestion-header">
                <span className="badge badge-success">{suggestion.title}</span>
                <div className="flex items-center gap-2">
                  <span className="metric-label" style={{ fontSize: '0.75rem' }}>
                    Grade {suggestion.readabilityImpact.gradeLevelAfter}
                  </span>
                  <button
                    onClick={(e) => handleCopy(suggestion.rewrittenText, suggestion.id, e)}
                    className="btn-secondary"
                    style={{ padding: '0.25rem 0.6rem', fontSize: '0.75rem' }}
                    title="Copy this rewrite"
                    aria-label={`Copy ${suggestion.title}`}
                  >
                    {copiedId === suggestion.id ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copiedId === suggestion.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </div>

              <div className="suggestion-text">"{suggestion.rewrittenText}"</div>

              <p className="rationale-text">
                <strong>Accessibility Rationale:</strong> {suggestion.rationale}
              </p>

              {suggestion.wcagGuidelines && suggestion.wcagGuidelines.length > 0 && (
                <div className="flex flex-wrap gap-1" style={{ marginTop: '0.25rem' }}>
                  {suggestion.wcagGuidelines.map((guideline, gIdx) => (
                    <span key={gIdx} className="badge badge-warning" style={{ fontSize: '0.7rem' }}>
                      <ShieldCheck size={10} /> {guideline}
                    </span>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
