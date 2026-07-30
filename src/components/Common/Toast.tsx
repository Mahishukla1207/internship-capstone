import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export const Toast: React.FC = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div className="toast-container" aria-live="polite" aria-atomic="true">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast-item">
          {toast.type === 'success' && <CheckCircle2 size={16} style={{ color: 'var(--accent-success)' }} />}
          {toast.type === 'warning' && <AlertCircle size={16} style={{ color: 'var(--accent-warning)' }} />}
          {toast.type === 'error' && <AlertCircle size={16} style={{ color: 'var(--accent-danger)' }} />}
          {toast.type === 'info' && <Info size={16} style={{ color: 'var(--accent-primary)' }} />}

          <span style={{ fontSize: '0.875rem' }}>{toast.text}</span>

          <button
            onClick={() => removeToast(toast.id)}
            style={{ marginLeft: 'auto', padding: '0.1rem' }}
            aria-label="Close notification"
          >
            <X size={14} />
          </button>
        </div>
      ))}
    </div>
  );
};
