/**
 * Header Component
 * Top navigation bar featuring brand identity, one-line tagline, and page navigation tabs.
 * Props: currentTab (string), onSelectTab (function), onReset (function).
 */

import React from 'react';
import { FileText, Sparkles, HelpCircle, BookOpen, Layers, Info } from 'lucide-react';

export default function Header({ currentTab, onSelectTab, onReset }) {
  return (
    <header className="header-bar">
      <div className="header-inner">
        {/* Brand Identity */}
        <div
          className="header-brand"
          onClick={() => { onReset(); onSelectTab('analyzer'); }}
          role="button"
          tabIndex={0}
        >
          <div className="header-icon-box">
            <FileText size={20} strokeWidth={2.2} />
          </div>
          <div className="header-title-group">
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span className="header-app-name">Notice2Action</span>
              <span className="sample-tag" style={{ fontSize: '0.65rem', padding: '1px 6px' }}>MVP</span>
            </div>
            <span className="header-tagline">
              Transform dense notices into clear action
            </span>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="header-nav">
          <button
            className={`nav-tab-link ${currentTab === 'analyzer' ? 'active' : ''}`}
            onClick={() => onSelectTab('analyzer')}
          >
            <Sparkles size={14} />
            <span>Analyzer</span>
          </button>

          <button
            className={`nav-tab-link ${currentTab === 'how-it-works' ? 'active' : ''}`}
            onClick={() => onSelectTab('how-it-works')}
          >
            <Layers size={14} />
            <span>How It Works</span>
          </button>

          <button
            className={`nav-tab-link ${currentTab === 'notice-types' ? 'active' : ''}`}
            onClick={() => onSelectTab('notice-types')}
          >
            <BookOpen size={14} />
            <span>Notice Directory</span>
          </button>

          <button
            className={`nav-tab-link ${currentTab === 'about' ? 'active' : ''}`}
            onClick={() => onSelectTab('about')}
          >
            <Info size={14} />
            <span>About</span>
          </button>

          <button
            className={`nav-tab-link ${currentTab === 'faq' ? 'active' : ''}`}
            onClick={() => onSelectTab('faq')}
          >
            <HelpCircle size={14} />
            <span>FAQ</span>
          </button>
        </nav>
      </div>
    </header>
  );
}
