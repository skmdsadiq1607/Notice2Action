/**
 * ErrorState Component
 * Clean, on-brand error view shown when analysis cannot complete or rate limits are reached.
 * Provides clear recovery options without ever exposing raw system stack traces.
 * Props: errorMessage (string), onRetry (function), onTrySample (function).
 */

import React from 'react';
import { AlertCircle, RotateCcw, Sparkles } from 'lucide-react';

export default function ErrorState({ errorMessage, onRetry, onTrySample }) {
  const safeMessage = errorMessage || 'Could not analyze this notice. Please try again or use a sample notice.';

  return (
    <div className="error-box view-transition">
      <div className="error-badge-icon">
        <AlertCircle size={28} />
      </div>

      <h2 className="error-title">Analysis Unsuccessful</h2>

      <p className="error-description">
        {safeMessage}
      </p>

      <div style={{ display: 'flex', gap: '0.75rem', marginTop: '0.5rem', flexWrap: 'wrap' }}>
        <button className="btn btn-secondary" onClick={onRetry}>
          <RotateCcw size={15} />
          Edit Notice Input
        </button>
        <button className="btn btn-primary" onClick={onTrySample}>
          <Sparkles size={15} />
          Try a Sample Notice Instead
        </button>
      </div>
    </div>
  );
}
