/**
 * DeadlinesList Component
 * Displays extracted hard dates and timeframes with date badges emphasized over descriptions.
 * Styled with urgency cues (subtle red badges) so key cutoffs are immediately scannable.
 * Props: deadlines (Array<{ date: string, description: string }>) - Extracted deadlines list.
 */

import React from 'react';
import { Calendar, Clock } from 'lucide-react';

export default function DeadlinesList({ deadlines = [] }) {
  const hasDeadlines = Array.isArray(deadlines) && deadlines.length > 0;

  return (
    <div className="result-section-card">
      <div className="result-card-header">
        <div className="result-card-heading-group">
          <div className="result-card-icon icon-deadlines">
            <Calendar size={18} />
          </div>
          <h3 className="result-card-title">Extracted Deadlines</h3>
        </div>
        <span className="sample-instant-badge">
          {hasDeadlines ? `${deadlines.length} Critical ${deadlines.length === 1 ? 'Date' : 'Dates'}` : 'None'}
        </span>
      </div>

      {!hasDeadlines ? (
        <p className="empty-data-hint">No strict or urgent deadlines identified in this notice.</p>
      ) : (
        <div className="deadlines-grid">
          {deadlines.map((item, index) => {
            const dateStr = typeof item === 'object' && item !== null
              ? (item.date || item.deadline || item.when || 'Key Cutoff')
              : 'Key Date';
            const descStr = typeof item === 'object' && item !== null
              ? (item.description || item.action || item.details || '')
              : String(item);

            return (
              <div key={index} className="deadline-row">
                <div className="deadline-date-badge">
                  <Clock size={13} />
                  <span>{dateStr}</span>
                </div>
                <div className="deadline-description-text">
                  {descStr}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
