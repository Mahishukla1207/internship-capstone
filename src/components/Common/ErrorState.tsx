import React from 'react';
import { AlertOctagon, RefreshCw } from 'lucide-react';

interface ErrorStateProps {
  message: string;
  onRetry: () => void;
}

export const ErrorState: React.FC<ErrorStateProps> = ({ message, onRetry }) => {
  return (
    <div
      style={{
        background: 'var(--bg-danger)',
        border: '1px solid var(--accent-danger)',
        borderRadius: 'var(--radius-lg)',
        padding: '1.75rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        textAlign: 'center',
        gap: '1rem',
      }}
      role="alert"
    >
      <AlertOctagon size={36} style={{ color: 'var(--accent-danger)' }} />
      <div>
        <h3 style={{ fontSize: '1.1rem', fontWeight: 600, color: 'var(--text-primary)' }}>
          Analysis Error Occurred
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
          {message}
        </p>
      </div>
      <button onClick={onRetry} className="btn-primary" style={{ background: 'var(--accent-danger)' }}>
        <RefreshCw size={14} />
        <span>Retry Analysis</span>
      </button>
    </div>
  );
};
