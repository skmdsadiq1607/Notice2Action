/**
 * ResultsScreen Component
 * Orchestrates the structured breakdown of the analyzed notice.
 * Renders in exact order: SummaryCard -> DeadlinesList -> EligibilityList -> ChecklistPanel.
 * Props: result ({ summary, deadlines, eligibility, checklist }), noticeName (string), onBack (function).
 */

import React from 'react';
import { ArrowLeft } from 'lucide-react';
import SummaryCard from './SummaryCard.jsx';
import DeadlinesList from './DeadlinesList.jsx';
import EligibilityList from './EligibilityList.jsx';
import ChecklistPanel from './ChecklistPanel.jsx';

export default function ResultsScreen({ result, noticeName, onBack }) {
  const { summary = '', deadlines = [], eligibility = [], checklist = [] } = result || {};

  return (
    <div className="results-container view-transition">
      {/* Top navigation bar */}
      <div className="results-nav-bar">
        <button className="results-back-link" onClick={onBack}>
          <ArrowLeft size={16} />
          Analyze another notice
        </button>
        {noticeName && (
          <span className="results-notice-tag">
            Document: {noticeName}
          </span>
        )}
      </div>

      {/* 1. Summary Card (Highest visual weight) */}
      <SummaryCard summary={summary} />

      {/* 2. Extracted Deadlines */}
      <DeadlinesList deadlines={deadlines} />

      {/* 3. Eligibility & Rights */}
      <EligibilityList eligibility={eligibility} />

      {/* 4. Action Checklist */}
      <ChecklistPanel checklist={checklist} />
    </div>
  );
}
