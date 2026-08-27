/**
 * Footer Component
 * Persistent bottom footer with navigation shortcuts, tech stack attribution, and legal disclaimer.
 * Props: onSelectTab (function).
 */

import React from 'react';
import { FileText, Shield } from 'lucide-react';

export default function Footer({ onSelectTab }) {
  return (
    <footer className="footer-bar">
      <div className="footer-content-inner">
        <div className="footer-top-grid">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
              <FileText size={18} color="var(--accent-primary)" />
              <strong style={{ fontSize: '1rem', color: 'var(--text-main)' }}>Notice2Action</strong>
            </div>
            <p style={{ fontSize: '0.84rem', color: 'var(--text-muted)', maxWidth: '340px', lineHeight: '1.5' }}>
              Empowering everyday individuals to decode dense notices, track critical deadlines, and take immediate action.
            </p>
          </div>

          <div className="footer-links-group">
            <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-caption)', letterSpacing: '0.05em' }}>
              Explore
            </span>
            <button className="footer-link-btn" onClick={() => onSelectTab('analyzer')}>Notice Analyzer</button>
            <button className="footer-link-btn" onClick={() => onSelectTab('how-it-works')}>How It Works</button>
            <button className="footer-link-btn" onClick={() => onSelectTab('notice-types')}>Notice Directory</button>
          </div>

          <div className="footer-links-group">
            <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-caption)', letterSpacing: '0.05em' }}>
              Information
            </span>
            <button className="footer-link-btn" onClick={() => onSelectTab('about')}>About & Scope</button>
            <button className="footer-link-btn" onClick={() => onSelectTab('faq')}>FAQ</button>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <span style={{ fontSize: '0.78rem', fontWeight: 700, textTransform: 'uppercase', color: 'var(--text-caption)', letterSpacing: '0.05em' }}>
              Architecture
            </span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Claude 3.5 Sonnet JSON</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>React 18 + Express API</span>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: '4px', fontSize: '0.75rem', color: 'var(--success-text)', fontWeight: 600 }}>
              <Shield size={12} /> Zero PII Storage
            </div>
          </div>
        </div>

        <div className="footer-bottom-bar">
          <div>
            © 2024 Notice2Action • Built for Hackathon Demo • Not legal counsel
          </div>
          <div>
            Strict 8-Hour MVP Scope
          </div>
        </div>
      </div>
    </footer>
  );
}
