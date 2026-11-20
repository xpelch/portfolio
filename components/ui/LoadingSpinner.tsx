import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-linear-to-br from-surface-100 via-surface-200 to-surface-300">
      <div className="text-center" role="status" aria-live="polite">
        <div className="mx-auto mb-4 h-10 w-10 animate-spin rounded-full border-2 border-border border-t-secondary-300" />
        <p className="mono-copy text-xs tracking-[0.12em] text-text-secondary">
          Xavier Pelchat
        </p>
      </div>
    </main>
  );
};

export default LoadingSpinner;
