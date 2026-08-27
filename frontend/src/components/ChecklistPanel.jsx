/**
 * ChecklistPanel Component
 * Displays actionable, ordered next steps as an interactive checkable list.
 * Includes a real-time completion progress bar and quick copy-to-clipboard functionality.
 * Props: checklist (string[]) - Array of actionable next steps.
 */

import React, { useState } from 'react';
import { ListChecks, Check, Copy, CheckCheck } from 'lucide-react';

export default function ChecklistPanel({ checklist = [] }) {
  const [checkedIndices, setCheckedIndices] = useState(new Set());
  const [copied, setCopied] = useState(false);

  const toggleItem = (index) => {
    setCheckedIndices((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  const handleCopyChecklist = () => {
    if (!checklist || checklist.length === 0) return;
    const textToCopy = checklist
      .map((item, idx) => {
        const itemStr = typeof item === 'object' && item !== null
          ? (item.task || item.action || item.step || item.description || JSON.stringify(item))
          : String(item);
        const status = checkedIndices.has(idx) ? '[x]' : '[ ]';
        return `${status} Step ${idx + 1}: ${itemStr}`;
      })
      .join('\n');

    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const total = checklist.length;
  const completed = checkedIndices.size;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;

  return (
    <div className="result-section-card">
      <div className="result-card-header">
        <div className="result-card-heading-group">
          <div className="result-card-icon icon-checklist">
            <ListChecks size={18} />
          </div>
          <h3 className="result-card-title">Action Checklist</h3>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleCopyChecklist}
            title="Copy checklist to clipboard"
          >
            {copied ? <CheckCheck size={14} color="var(--success-accent)" /> : <Copy size={14} />}
            <span>{copied ? 'Copied' : 'Copy'}</span>
          </button>
          <span className="checklist-counter-badge">
            {completed} of {total} Done ({percentage}%)
          </span>
        </div>
      </div>

      {total > 0 && (
        <div className="checklist-progress-track">
          <div
            className="checklist-progress-fill"
            style={{ width: `${percentage}%` }}
          />
        </div>
      )}

      {total === 0 ? (
        <p className="empty-data-hint">No immediate manual actions detected.</p>
      ) : (
        <div className="checklist-rows">
          {checklist.map((item, index) => {
            const isDone = checkedIndices.has(index);
            const itemStr = typeof item === 'object' && item !== null
              ? (item.task || item.action || item.step || item.description || JSON.stringify(item))
              : String(item);

            return (
              <div
                key={index}
                className={`checklist-row-item ${isDone ? 'is-checked' : ''}`}
                onClick={() => toggleItem(index)}
              >
                <div className="custom-checkbox-box">
                  {isDone && <Check size={14} />}
                </div>
                <div className="checklist-item-label">
                  <span className="checklist-step-prefix">Step {index + 1}: </span>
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
