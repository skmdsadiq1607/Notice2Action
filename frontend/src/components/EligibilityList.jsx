/**
 * EligibilityList Component
 * Displays extracted rights, payment plan options, relief conditions, and appeal criteria.
 * Styled with a distinct shield motif and warm-neutral badge so it contrasts with deadlines.
 * Props: eligibility (string[]) - Array of eligibility conditions and rights.
 */

import React from 'react';
import { ShieldCheck, HelpCircle } from 'lucide-react';

export default function EligibilityList({ eligibility = [] }) {
  const hasItems = Array.isArray(eligibility) && eligibility.length > 0;

  return (
    <div className="result-section-card">
      <div className="result-card-header">
        <div className="result-card-heading-group">
          <div className="result-card-icon icon-eligibility">
            <ShieldCheck size={18} />
          </div>
          <h3 className="result-card-title">Eligibility & Legal Rights</h3>
        </div>
        <span className="sample-instant-badge">
          {hasItems ? `${eligibility.length} Provisions` : 'None'}
        </span>
      </div>

      {!hasItems ? (
        <p className="empty-data-hint">No specific eligibility requirements or relief conditions noted.</p>
      ) : (
        <div className="eligibility-items-list">
          {eligibility.map((item, index) => (
            <div key={index} className="eligibility-row">
              <HelpCircle size={17} className="eligibility-icon-motif" />
              <div className="eligibility-text-content">
                {item}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
