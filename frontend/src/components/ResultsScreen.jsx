/**
 * ResultsScreen Component
 * Orchestrates the structured breakdown of the analyzed document.
 * Renders: Summary -> Important Things to Remember -> Deadlines -> Eligibility -> Checklist.
 * Props: result ({ summary, importantToRemember, deadlines, eligibility, checklist }), noticeName (string), onBack (function).
 */

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import SummaryCard from './SummaryCard.jsx';
import ImportantToRememberCard from './ImportantToRememberCard.jsx';
import DeadlinesList from './DeadlinesList.jsx';
import EligibilityList from './EligibilityList.jsx';
import ChecklistPanel from './ChecklistPanel.jsx';

export default function ResultsScreen({ result, noticeName, onBack }) {
  const {
    summary = '',
    importantToRemember = [],
    keyTakeaways = [],
    deadlines = [],
    eligibility = [],
    checklist = []
  } = result || {};

  const takeaways = (importantToRemember && importantToRemember.length > 0)
    ? importantToRemember
    : keyTakeaways;

  return (
    <div className="results-container view-transition">
      {/* Top navigation bar */}
      <div className="results-nav-bar">
        <button className="results-back-link" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>Analyze another document</span>
        </button>
        {noticeName && (
          <span className="results-notice-tag">
            Document: <strong>{noticeName}</strong>
          </span>
        )}
      </div>

      {/* Widescreen 2-Column Laptop Dashboard */}
      <div className="results-widescreen-grid">
        {/* Left Column: Summary (Primary Payoff) & Important Things to Remember */}
        <div className="results-column-left">
          {/* 1. Summary Card (Simplified plain language) */}
          <SummaryCard summary={summary} />

          {/* 2. Important Things to Remember / Key Takeaways */}
          <ImportantToRememberCard importantItems={takeaways} />

          {/* 3. Extracted Deadlines */}
          <DeadlinesList deadlines={deadlines} />
        </div>

        {/* Right Column: Eligibility & Action Checklist */}
        <div className="results-column-right">
          {/* 4. Eligibility & Rights */}
          <EligibilityList eligibility={eligibility} />

          {/* 5. Interactive Action Checklist */}
          <ChecklistPanel checklist={checklist} />
        </div>
      </div>
    </div>
  );
}
