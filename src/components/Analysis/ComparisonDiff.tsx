import React from 'react';
import type { AISuggestion, ReadabilityMetrics } from '../../types';
import { ArrowRight, CheckCircle2, AlertTriangle } from 'lucide-react';

interface ComparisonDiffProps {
  originalText: string;
  originalMetrics: ReadabilityMetrics;
  selectedSuggestion: AISuggestion;
}

export const ComparisonDiff: React.FC<ComparisonDiffProps> = ({
  originalText,
  originalMetrics,
  selectedSuggestion,
}) => {
  const gradeDiff = originalMetrics.gradeLevel - selectedSuggestion.readabilityImpact.gradeLevelAfter;

  return (
    <div className="flex flex-col gap-3" role="region" aria-label="Microcopy Comparison & Impact Analysis">
      <div className="flex justify-between items-center">
        <h3 className="metric-label" style={{ fontSize: '0.85rem' }}>
          Original vs. AI Optimized Comparison
        </h3>
        <span className="badge badge-success">
          Grade Reduced by {Math.max(0, Math.round(gradeDiff * 10) / 10)} Levels
        </span>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '1rem', alignItems: 'center' }}>
        <div
          style={{
            background: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <div className="flex justify-between items-center" style={{ marginBottom: '0.5rem' }}>
            <span className="badge badge-danger">
              <AlertTriangle size={12} /> Original (Grade {originalMetrics.gradeLevel})
            </span>
          </div>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>"{originalText}"</p>
        </div>

        <div className="flex justify-center text-link">
          <ArrowRight size={20} />
        </div>

        <div
          style={{
            background: 'var(--bg-card-hover)',
            border: '1px solid var(--accent-primary)',
            padding: '1rem',
            borderRadius: 'var(--radius-md)',
            boxShadow: 'var(--shadow-glow)',
          }}
        >
          <div className="flex justify-between items-center" style={{ marginBottom: '0.5rem' }}>
            <span className="badge badge-success">
              <CheckCircle2 size={12} /> AI Optimized (Grade {selectedSuggestion.readabilityImpact.gradeLevelAfter})
            </span>
          </div>
          <p style={{ fontSize: '0.95rem', fontWeight: 600, color: 'var(--text-primary)' }}>
            "{selectedSuggestion.rewrittenText}"
          </p>
        </div>
      </div>
    </div>
  );
};
