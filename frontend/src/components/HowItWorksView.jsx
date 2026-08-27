/**
 * HowItWorksView Component
 * Visual guide explaining the Notice2Action engine, technical pipeline, and privacy model.
 * Props: onGoToAnalyzer (function).
 */

import React from 'react';
import { Upload, Cpu, CheckSquare, ShieldCheck, ArrowRight, Zap, FileSearch, Lock } from 'lucide-react';

export default function HowItWorksView({ onGoToAnalyzer }) {
  const steps = [
    {
      num: "01",
      icon: <Upload size={22} />,
      title: "Input Notice",
      desc: "Paste raw text directly or upload a text-based .txt or .pdf document. Client-side validators check for minimum length and readability before processing."
    },
    {
      num: "02",
      icon: <Cpu size={22} />,
      title: "Single-Call AI Parsing",
      desc: "Anthropic Claude (claude-sonnet-4-6) analyzes the document in a single inference call, enforcing a strict JSON schema that prevents hallucinations."
    },
    {
      num: "03",
      icon: <CheckSquare size={22} />,
      title: "Structured Action",
      desc: "The output renders as a plain-language summary, extracted deadlines with consequences, eligibility rules, and an interactive checkable task list."
    }
  ];

  return (
    <div className="view-transition" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Hero */}
      <div className="input-hero">
        <h1 className="hero-value-prop">
          How <span>Notice2Action</span> Works
        </h1>
        <p className="hero-description">
          A look inside our single-call extraction pipeline turning confusing bureaucratic notices into structured action in under 10 seconds.
        </p>
      </div>

      {/* 3-Step Grid */}
      <div className="how-it-works-grid">
        {steps.map((step, idx) => (
          <div key={idx} className="result-section-card" style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <div className="result-card-icon icon-summary">
                {step.icon}
              </div>
              <span style={{ fontSize: '1.2rem', fontWeight: 800, color: 'var(--border-hover)' }}>{step.num}</span>
            </div>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700, color: 'var(--text-main)' }}>{step.title}</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', lineHeight: '1.6' }}>{step.desc}</p>
          </div>
        ))}
      </div>

      {/* Deep-dive Architecture Card */}
      <div className="result-section-card summary-highlight-card">
        <h3 style={{ fontSize: '1.15rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <Zap size={18} color="var(--accent-primary)" />
          Technical Design & Reliability Guarantees
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.25rem', marginTop: '1rem' }}>
          <div style={{ background: 'var(--bg-page)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '4px' }}>
              <FileSearch size={16} color="var(--accent-primary)" />
              JSON Schema Validation
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              LLM responses are validated at runtime against a strict JSON schema. If keys are missing, graceful 502 handlers kick in without process crashes.
            </p>
          </div>

          <div style={{ background: 'var(--bg-page)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '4px' }}>
              <Lock size={16} color="var(--accent-primary)" />
              Zero-PII Privacy Model
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              Uploaded documents are parsed in ephemeral memory buffers via multer. No sensitive PDF files or personal credentials are saved to disk.
            </p>
          </div>

          <div style={{ background: 'var(--bg-page)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-subtle)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)', marginBottom: '4px' }}>
              <ShieldCheck size={16} color="var(--accent-primary)" />
              Server-Side Rate Limiting
            </div>
            <p style={{ fontSize: '0.83rem', color: 'var(--text-muted)' }}>
              IP-based protection (~5 requests / 15 min) safeguards token budgets while pre-loaded sample notices offer zero-latency offline testing.
            </p>
          </div>
        </div>
      </div>

      {/* CTA */}
      <div style={{ textAlign: 'center', marginTop: '1rem' }}>
        <button className="btn btn-primary btn-lg" onClick={onGoToAnalyzer}>
          <span>Try Notice Analyzer</span>
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
