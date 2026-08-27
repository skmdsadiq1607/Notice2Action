/**
 * EligibilityList Component
 * Displays extracted rights, payment plan options, relief conditions, and appeal criteria.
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
          {eligibility.map((item, index) => {
            const textStr = typeof item === 'object' && item !== null
              ? (item.rule || item.condition || item.text || item.description || JSON.stringify(item))
              : String(item);

            return (
              <div key={index} className="eligibility-row">
                <HelpCircle size={17} className="eligibility-icon-motif" />
                <div className="eligibility-text-content">
                  {textStr}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
