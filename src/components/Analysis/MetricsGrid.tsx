import React from 'react';
import type { ReadabilityMetrics } from '../../types';
import { Award, Zap, BookOpen, Clock } from 'lucide-react';

interface MetricsGridProps {
  metrics: ReadabilityMetrics;
  cognitiveEffort: 'Low' | 'Moderate' | 'High' | 'Very High';
  wcagScore: number;
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({ metrics, cognitiveEffort, wcagScore }) => {
  const getScoreBadgeClass = (score: number) => {
    if (score >= 80) return 'badge-success';
    if (score >= 60) return 'badge-warning';
    return 'badge-danger';
  };

  const getEffortBadgeClass = (effort: string) => {
    if (effort === 'Low') return 'badge-success';
    if (effort === 'Moderate') return 'badge-warning';
    return 'badge-danger';
  };

  return (
    <div className="metrics-grid" role="region" aria-label="Cognitive Readability Metrics">
      <div className="metric-card">
        <div className="flex justify-center items-center gap-1 text-secondary" style={{ fontSize: '0.8rem' }}>
          <Award size={14} />
          <span>WCAG Pass Score</span>
        </div>
        <div className="metric-value">
          <span className={`badge ${getScoreBadgeClass(wcagScore)}`} style={{ fontSize: '1.1rem' }}>
            {wcagScore}/100
          </span>
        </div>
        <span className="metric-label" style={{ marginTop: '0.2rem' }}>Audit Pass Rate</span>
      </div>

      <div className="metric-card">
        <div className="flex justify-center items-center gap-1 text-secondary" style={{ fontSize: '0.8rem' }}>
          <BookOpen size={14} />
          <span>Flesch Grade</span>
        </div>
        <div className="metric-value">{metrics.gradeLevel}</div>
        <span className="metric-label">Grade Level</span>
      </div>

      <div className="metric-card">
        <div className="flex justify-center items-center gap-1 text-secondary" style={{ fontSize: '0.8rem' }}>
          <Zap size={14} />
          <span>Cognitive Effort</span>
        </div>
        <div className="metric-value">
          <span className={`badge ${getEffortBadgeClass(cognitiveEffort)}`} style={{ fontSize: '0.85rem' }}>
            {cognitiveEffort}
          </span>
        </div>
        <span className="metric-label">Mental Load</span>
      </div>

      <div className="metric-card">
        <div className="flex justify-center items-center gap-1 text-secondary" style={{ fontSize: '0.8rem' }}>
          <Clock size={14} />
          <span>Reading Speed</span>
        </div>
        <div className="metric-value">{metrics.readingTimeSeconds}s</div>
        <span className="metric-label">Estimated Time</span>
      </div>
    </div>
  );
};
