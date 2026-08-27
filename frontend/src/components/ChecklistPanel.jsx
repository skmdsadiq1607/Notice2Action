/**
 * ChecklistPanel Component
 * Interactive step-by-step action list with local checkable state and live progress tracking.
 * Features checkmark toggles, strikethrough styling, and a completion counter.
 * Props: checklist (string[]) - Ordered array of concrete action steps.
 */

import React, { useState } from 'react';
import { CheckSquare, Check, RotateCcw } from 'lucide-react';

export default function ChecklistPanel({ checklist = [] }) {
  const [checkedMap, setCheckedMap] = useState({});

  const toggleItem = (index) => {
    setCheckedMap((prev) => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const handleReset = () => {
    setCheckedMap({});
  };

  const totalCount = checklist.length;
  const completedCount = Object.values(checkedMap).filter(Boolean).length;
  const percentComplete = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="result-section-card">
      <div className="result-card-header">
        <div className="result-card-heading-group">
          <div className="result-card-icon icon-checklist">
            <CheckSquare size={18} />
          </div>
          <h3 className="result-card-title">Action Checklist</h3>
        </div>
        <div className="checklist-progress-container">
          <span className="checklist-counter-badge">
            {completedCount} of {totalCount} done ({percentComplete}%)
          </span>
          {completedCount > 0 && (
            <button className="btn btn-secondary btn-sm" onClick={handleReset} title="Reset all checkboxes">
              <RotateCcw size={12} /> Reset
            </button>
          )}
        </div>
      </div>

      {totalCount > 0 && (
        <div className="checklist-progress-track">
          <div className="checklist-progress-fill" style={{ width: `${percentComplete}%` }} />
        </div>
      )}

      {totalCount === 0 ? (
        <p className="empty-data-hint">No action items found for this document.</p>
      ) : (
        <div className="checklist-rows">
          {checklist.map((stepText, index) => {
            const checked = Boolean(checkedMap[index]);
            return (
              <div
                key={index}
                className={`checklist-row-item ${checked ? 'is-checked' : ''}`}
                onClick={() => toggleItem(index)}
              >
                <div className="custom-checkbox-box">
                  {checked && <Check size={13} strokeWidth={3} />}
                </div>
                <div className="checklist-item-label">
                  <span className="checklist-step-prefix">Step {index + 1}: </span>
                  {stepText}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
