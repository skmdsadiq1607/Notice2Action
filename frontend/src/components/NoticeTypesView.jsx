/**
 * NoticeTypesView Component
 * Interactive directory displaying supported notice categories with sample templates.
 * Props: onSelectTemplate (function) - loads a template directly into the analyzer.
 */

import React from 'react';
import { noticeCategories } from '../data/noticeCategories.js';
import { FileText, ArrowRight, Clock, AlertCircle } from 'lucide-react';

export default function NoticeTypesView({ onSelectTemplate }) {
  return (
    <div className="view-transition" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Hero */}
      <div className="input-hero">
        <h1 className="hero-value-prop">
          Supported <span>Notice Categories</span>
        </h1>
        <p className="hero-description">
          Explore the official notice domains Notice2Action is specifically tuned to dissect into plain language and structured checklists.
        </p>
      </div>

      {/* Directory Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(360px, 1fr))', gap: '1.5rem' }}>
        {noticeCategories.map((category) => (
          <div key={category.id} className="result-section-card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.75rem' }}>
                <span className="sample-tag">{category.badge}</span>
                <span className="deadline-date-badge" style={{ fontSize: '0.75rem', padding: '2px 8px' }}>
                  <Clock size={11} /> {category.urgencyLevel}
                </span>
              </div>

              <h3 style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', marginBottom: '0.5rem' }}>
                {category.title}
              </h3>

              <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)', lineHeight: '1.5', marginBottom: '1rem' }}>
                {category.description}
              </p>

              <div style={{ background: 'var(--bg-page)', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-subtle)', marginBottom: '1rem' }}>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-caption)', marginBottom: '4px' }}>
                  Common Notice Triggers:
                </div>
                <ul style={{ paddingLeft: '1.2rem', fontSize: '0.82rem', color: 'var(--text-main)', display: 'flex', flexDirection: 'column', gap: '3px' }}>
                  {category.commonTriggers.map((t, idx) => (
                    <li key={idx}>{t}</li>
                  ))}
                </ul>
              </div>
            </div>

            {category.sampleTemplate && (
              <button
                className="btn btn-secondary"
                style={{ width: '100%', justifyContent: 'space-between' }}
                onClick={() => onSelectTemplate(category.sampleTemplate)}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                  <FileText size={15} color="var(--accent-primary)" />
                  <span style={{ fontSize: '0.88rem', fontWeight: 600 }}>Test with {category.sampleTemplate.name}</span>
                </div>
                <ArrowRight size={15} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
