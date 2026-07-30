import React from 'react';

export const LoadingSkeleton: React.FC = () => {
  return (
    <div className="flex flex-col gap-3" role="status" aria-label="Analyzing copy, please wait">
      <span className="sr-only">Analyzing copy for cognitive readability...</span>
      <div className="skeleton" style={{ height: '36px', width: '100%' }} />
      <div className="skeleton" style={{ height: '110px', width: '100%' }} />
      <div className="skeleton" style={{ height: '110px', width: '100%' }} />
      <div className="skeleton" style={{ height: '110px', width: '100%' }} />
    </div>
  );
};
