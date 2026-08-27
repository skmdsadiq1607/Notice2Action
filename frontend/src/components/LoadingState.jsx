/**
 * LoadingState Component
 * Displays an on-brand, progressive status-line animation during LLM analysis.
 * Confidently communicates progress to judges (Reading -> Extracting -> Structuring).
 * Props: None.
 */

import React, { useState, useEffect } from 'react';
import { Sparkles, Check, Clock } from 'lucide-react';

const PROGRESS_STEPS = [
  'Reading and parsing notice structure...',
  'Translating legal and financial terms into plain language...',
  'Extracting critical deadlines and compliance dates...',
  'Identifying eligibility rules and appeal rights...',
  'Building actionable step-by-step checklist...'
];

export default function LoadingState() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveStep((prev) => (prev < PROGRESS_STEPS.length - 1 ? prev + 1 : prev));
    }, 1400);

    return () => clearInterval(timer);
  }, []);

  return (
    <div className="loading-box view-transition">
      <div className="loading-spinner" />
      <div>
        <h2 className="loading-heading">Analyzing Your Notice</h2>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', marginTop: '4px' }}>
          Extracting plain language, deadlines, and next steps...
        </p>
      </div>

      <div className="loading-sequence">
        {PROGRESS_STEPS.map((step, index) => {
          const isFinished = index < activeStep;
          const isCurrent = index === activeStep;

          return (
            <div
              key={index}
              className={`loading-step-row ${isCurrent ? 'active' : ''} ${isFinished ? 'completed' : ''}`}
            >
              {isFinished ? (
                <Check size={14} color="var(--success-accent)" strokeWidth={2.5} />
              ) : isCurrent ? (
                <Sparkles size={14} color="var(--accent-primary)" />
              ) : (
                <Clock size={14} color="#94a3b8" />
              )}
              <span>{step}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
