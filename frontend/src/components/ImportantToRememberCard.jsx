/**
 * ImportantToRememberCard Component
 * Displays crucial takeaways, vital warnings, and essential things to remember extracted by Groq/LLM.
 * Props: importantItems (string[]) - Array of key takeaways and warnings.
 */

import React from 'react';
import { AlertTriangle, Pin } from 'lucide-react';

export default function ImportantToRememberCard({ importantItems = [] }) {
  const hasItems = Array.isArray(importantItems) && importantItems.length > 0;

  return (
    <div className="result-section-card important-remember-card">
      <div className="result-card-header">
        <div className="result-card-heading-group">
          <div className="result-card-icon icon-important">
            <AlertTriangle size={18} />
          </div>
          <h3 className="result-card-title">Important Things to Remember</h3>
        </div>
        <span className="sample-instant-badge">
          {hasItems ? `${importantItems.length} Key Takeaways` : 'Essential Notes'}
        </span>
      </div>

      {!hasItems ? (
        <p className="empty-data-hint">Review the notice summary and deadlines carefully.</p>
      ) : (
        <div className="important-items-list">
          {importantItems.map((item, index) => {
            const itemStr = typeof item === 'object' && item !== null
              ? (item.text || item.point || item.warning || item.takeaway || item.description || JSON.stringify(item))
              : String(item);

            return (
              <div key={index} className="important-item-row">
                <div className="important-item-bullet">
                  <Pin size={14} color="var(--maroon-700)" />
                </div>
                <div className="important-item-text">
                  {itemStr}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
