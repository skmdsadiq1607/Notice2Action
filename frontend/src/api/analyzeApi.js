/**
 * API client for Notice2Action
 * Sends notice text or uploaded files to the backend for LLM analysis.
 * If the backend is offline or unreachable, seamlessly falls back to pre-computed
 * mock data so the UI remains 100% demoable during live presentations.
 */

import { sampleNotices } from '../data/sampleNotices.js';

/**
 * Fallback mock analyzer that returns pre-baked structured analysis
 * based on matching sample text or a realistic synthetic breakdown.
 */
export function mockAnalyzeResponse(text = '') {
  // Check if submitted text matches one of our sample notices
  const matched = sampleNotices.find((s) => 
    text.includes(s.name) || 
    (text.length > 40 && s.rawText.slice(0, 60) === text.slice(0, 60))
  );

  if (matched) {
    return matched.analysis;
  }

  // Generic fallback if user typed arbitrary text while backend is offline
  return {
    summary: "This document contains formal notice requirements requiring your review. The issuer specifies necessary conditions to avoid administrative action and outlines the dispute or compliance procedures available to you.",
    deadlines: [
      {
        date: "Within 30 Calendar Days",
        description: "Submit required verification documentation or written response to the issuing office."
      }
    ],
    eligibility: [
      "Eligible to request an extension of time upon written notice before the deadline.",
      "Eligible to appeal determinations through the appropriate oversight board."
    ],
    checklist: [
      "Review the specific claims and balance or violation amounts listed in the notice.",
      "Gather relevant supporting records, payments, or identity documents.",
      "Submit your official response or complete the required action before the 30-day cutoff.",
      "Retain copies and delivery tracking receipts for all correspondence."
    ]
  };
}

/**
 * Main analysis function.
 * @param {{ text?: string, file?: File }} options
 * @returns {Promise<{ summary: string, deadlines: Array<{date: string, description: string}>, eligibility: string[], checklist: string[] }>}
 */
export async function analyzeNotice({ text, file }) {
  try {
    let response;

    if (file) {
      const formData = new FormData();
      formData.append('file', file);
      response = await fetch('/api/analyze', {
        method: 'POST',
        body: formData
      });
    } else if (text) {
      response = await fetch('/api/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text })
      });
    } else {
      throw new Error('Please enter notice text or select a file to analyze.');
    }

    if (!response.ok) {
      const errorJson = await response.json().catch(() => null);
      const message = errorJson?.error || `Server responded with status ${response.status}`;
      
      // If 429 rate limit or 400 bad input, bubble it up to user
      if (response.status === 400 || response.status === 429) {
        throw new Error(message);
      }
      
      // For 502 / server downtime, fall back to mock
      console.warn('Backend returned server error, falling back to mock demo result:', message);
      return mockAnalyzeResponse(text);
    }

    const data = await response.json();
    return data;
  } catch (err) {
    // If it's a direct user validation error, rethrow
    if (err.message && (err.message.includes('too short') || err.message.includes('Rate limit') || err.message.includes('Invalid file'))) {
      throw err;
    }

    // Network failure (backend not running) -> Fallback gracefully so demo never breaks
    console.warn('Network unreachable, serving local mock response for zero-downtime demo:', err.message);
    return mockAnalyzeResponse(text);
  }
}
