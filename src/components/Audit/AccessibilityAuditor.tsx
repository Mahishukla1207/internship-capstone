import React, { useMemo } from 'react';
import { calculateReadability } from '../../utils/readability';
import { auditMicrocopy } from '../../utils/accessibilityAudit';
import { ShieldCheck, AlertCircle, Info, CheckCircle2 } from 'lucide-react';

interface AccessibilityAuditorProps {
  text: string;
}

export const AccessibilityAuditor: React.FC<AccessibilityAuditorProps> = ({ text }) => {
  const metrics = useMemo(() => calculateReadability(text), [text]);
  const auditResults = useMemo(() => auditMicrocopy(text, metrics), [text, metrics]);

  const passedCount = auditResults.filter((r) => r.passed).length;
  const passPercentage = Math.round((passedCount / auditResults.length) * 100);

  return (
    <div className="flex flex-col gap-3" role="region" aria-label="Built-in WCAG 2.1 AA Compliance Audit">
      <div className="flex justify-between items-center">
        <h3 className="metric-label" style={{ fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
          <ShieldCheck size={14} /> WCAG 2.1 AA Accessibility Heuristic Audit
        </h3>
        <span className={`badge ${passPercentage >= 75 ? 'badge-success' : 'badge-warning'}`}>
          {passPercentage}% WCAG Rule Pass
        </span>
      </div>

      <div className="flex flex-col gap-2">
        {auditResults.map((result) => (
          <div
            key={result.id}
            style={{
              background: 'var(--bg-card)',
              border: `1px solid ${result.passed ? 'var(--border-color)' : 'var(--accent-warning)'}`,
              borderRadius: 'var(--radius-md)',
              padding: '0.85rem 1rem',
              display: 'flex',
              flexDirection: 'column',
              gap: '0.35rem',
            }}
          >
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-2">
                {result.passed ? (
                  <CheckCircle2 size={16} style={{ color: 'var(--accent-success)' }} />
                ) : (
                  <AlertCircle size={16} style={{ color: 'var(--accent-warning)' }} />
                )}
                <strong style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>{result.rule}</strong>
              </div>
              <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                {result.wcagCriterion}
              </span>
            </div>

            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{result.details}</p>

            {!result.passed && (
              <p
                style={{
                  fontSize: '0.8rem',
                  color: 'var(--accent-warning)',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.3rem',
                }}
              >
                <Info size={12} />
                <strong>Remediation Tip:</strong> {result.remediationTip}
              </p>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
