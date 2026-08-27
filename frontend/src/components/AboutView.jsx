/**
 * AboutView Component
 * Presents the mission, problem statement, scope discipline, and team architecture for Notice2Action.
 * Props: onGoToAnalyzer (function).
 */

import React from 'react';
import { Target, ShieldAlert, Cpu, Heart, ArrowRight } from 'lucide-react';

export default function AboutView({ onGoToAnalyzer }) {
  return (
    <div className="view-transition" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Hero */}
      <div className="input-hero">
        <h1 className="hero-value-prop">
          About <span>Notice2Action</span>
        </h1>
        <p className="hero-description">
          Bridging the administrative literacy gap and turning intimidating legal, financial, and government mail into structured, stress-free action.
        </p>
      </div>

      {/* Problem & Mission Cards */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1.5rem' }}>
        <div className="result-section-card summary-highlight-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <Target size={20} color="var(--accent-primary)" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>The Problem</h3>
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            Every year, millions of people receive dense official notices—from IRS CP2000 deficiency letters to 3-day lease cure warnings and insurance denials. Most recipients cannot decode the bureaucratic terminology and either miss critical appeal deadlines or panic needlessly.
          </p>
        </div>

        <div className="result-section-card" style={{ borderLeft: '4px solid var(--success-accent)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
            <Heart size={20} color="var(--success-accent)" />
            <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Our Mission</h3>
          </div>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-main)', lineHeight: '1.6' }}>
            Notice2Action turns any official notice into an immediate, calm, 4-part breakdown in under 10 seconds: a 3-5 sentence summary in 8th-grade language, highlighted deadlines with consequences, eligibility rights, and an interactive checklist of exact next steps.
          </p>
        </div>
      </div>

      {/* 8-Hour Hackathon Scope Discipline */}
      <div className="result-section-card">
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '0.75rem' }}>
          <ShieldAlert size={20} color="var(--warning-accent)" />
          <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>Scope Discipline (8-Hour Hackathon MVP)</h3>
        </div>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', lineHeight: '1.6' }}>
          To guarantee a reliable, production-ready demo within an 8-hour sprint, the following features were <strong>intentionally omitted</strong>:
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
          <div style={{ background: 'var(--bg-page)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.84rem' }}>
            <strong>🚫 No OCR for Scanned Images:</strong> Restricted to text-based PDFs and direct paste.
          </div>
          <div style={{ background: 'var(--bg-page)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.84rem' }}>
            <strong>🚫 No User Accounts:</strong> Zero-friction public access with server-side IP rate limits.
          </div>
          <div style={{ background: 'var(--bg-page)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.84rem' }}>
            <strong>🚫 No Push/SMS Alerts:</strong> Keeps user privacy total with zero stored phone/email data.
          </div>
          <div style={{ background: 'var(--bg-page)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', fontSize: '0.84rem' }}>
            <strong>🚫 No Custom Model Training:</strong> Relies on zero-shot structured prompts via Claude Sonnet.
          </div>
        </div>
      </div>

      {/* Tech Stack Badge Row */}
      <div className="result-section-card" style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontWeight: 700, fontSize: '0.95rem' }}>
          <Cpu size={18} color="var(--accent-primary)" /> Built with React 18, Vite, Node.js, Express & Anthropic Claude
        </div>
        <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', maxWidth: '580px' }}>
          Engineered as a clean, single-page application with contract parity, zero bulky UI library bloat, and resilient offline fallback modes.
        </p>
        <button className="btn btn-primary" onClick={onGoToAnalyzer} style={{ marginTop: '0.5rem' }}>
          <span>Launch Analyzer</span>
          <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}
