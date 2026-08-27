/**
 * SummaryCard Component
 * Serves as the primary payoff moment, rendering the 3-5 sentence plain-language summary.
 * Carries the most visual weight with high-contrast text and a prominent brand border.
 * Props: summary (string) - Plain-language summary returned from the analysis API.
 */

import React, { useState } from 'react';
import { BookOpen, Copy, Check } from 'lucide-react';

export default function SummaryCard({ summary }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (summary) {
      navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="result-section-card summary-highlight-card">
      <div className="result-card-header">
        <div className="result-card-heading-group">
          <div className="result-card-icon icon-summary">
            <BookOpen size={18} />
          </div>
          <h3 className="result-card-title">Plain-Language Summary</h3>
        </div>
        {summary && (
          <button
            className="btn btn-secondary btn-sm"
            onClick={handleCopy}
            title="Copy summary text"
          >
            {copied ? <Check size={14} color="var(--success-accent)" /> : <Copy size={14} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}
      </div>

      <div className="summary-content-text">
        {summary || <p className="empty-data-hint">No summary generated for this document.</p>}
      </div>
    </div>
  );
}
