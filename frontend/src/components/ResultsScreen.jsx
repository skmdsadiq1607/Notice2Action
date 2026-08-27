/**
 * ResultsScreen Component
 * Orchestrates the structured breakdown of the analyzed notice.
 * Implements a widescreen laptop 2-column dashboard layout and fluid mobile stacking.
 * Renders in exact required order: SummaryCard -> DeadlinesList -> EligibilityList -> ChecklistPanel.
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
          <ArrowLeft size={18} />
          <span>Analyze another notice</span>
        </button>
        {noticeName && (
          <span className="results-notice-tag">
            Document: <strong>{noticeName}</strong>
          </span>
        )}
      </div>

      {/* Widescreen 2-Column Laptop Dashboard */}
      <div className="results-widescreen-grid">
        {/* Left Column: Summary (Primary Payoff) & Deadlines */}
        <div className="results-column-left">
          {/* 1. Summary Card (Highest visual weight) */}
          <SummaryCard summary={summary} />

          {/* 2. Extracted Deadlines */}
          <DeadlinesList deadlines={deadlines} />
        </div>

        {/* Right Column: Eligibility & Action Checklist */}
        <div className="results-column-right">
          {/* 3. Eligibility & Rights */}
          <EligibilityList eligibility={eligibility} />

          {/* 4. Interactive Action Checklist */}
          <ChecklistPanel checklist={checklist} />
        </div>
      </div>
    </div>
  );
}
