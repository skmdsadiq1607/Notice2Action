/**
 * FaqView Component
 * Frequently Asked Questions view covering privacy, accuracy, legal disclaimers, and rate limits.
 * Props: None.
 */

import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';

export default function FaqView() {
  const faqs = [
    {
      q: "What types of notices can Notice2Action parse?",
      a: "Notice2Action is tuned for official administrative documents including IRS and state tax notices (CP2000, 504, 1040 discrepancies), landlord lease violation and cure/quit notices, health insurance adverse benefit determinations and prior-authorization denials, utility disconnection notices, and municipal citations."
    },
    {
      q: "Is my personal data or sensitive PII saved?",
      a: "No. Uploaded files are processed in ephemeral memory buffers on the backend and discarded immediately after text extraction. The application requires no user login, no email, and stores zero personal identifiable information."
    },
    {
      q: "Why are scanned image-only PDFs not supported?",
      a: "Optical Character Recognition (OCR) for raster images and camera photos requires heavy computer vision models that were intentionally scoped out for this 8-hour MVP build. You can analyze any text-based PDF or copy-paste text directly from your documents."
    },
    {
      q: "Does Notice2Action provide official legal or financial advice?",
      a: "No. Notice2Action is an administrative literacy assistant designed to simplify complex text and organize deadlines into clear tasks. It does not replace licensed legal counsel, certified public accountants (CPAs), or healthcare providers."
    },
    {
      q: "How does the server-side rate limiter work?",
      a: "To prevent API abuse and safeguard the LLM token budget, the backend applies an IP-based limit of ~5 requests per 15 minutes. If you reach the limit, you can continue exploring the full interface using our pre-loaded instant sample notices."
    },
    {
      q: "How does the offline/mock demo feature work?",
      a: "The frontend includes built-in mock handlers (`sampleNotices.js` and `analyzeApi.js`) so that judges and presenters can test the entire value loop with zero network latency and 100% uptime reliability even on weak conference Wi-Fi."
    }
  ];

  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex(openIndex === idx ? -1 : idx);
  };

  return (
    <div className="view-transition" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      {/* Hero */}
      <div className="input-hero">
        <h1 className="hero-value-prop">
          Frequently Asked <span>Questions</span>
        </h1>
        <p className="hero-description">
          Everything you need to know about our parsing engine, privacy guarantees, and usage limits.
        </p>
      </div>

      {/* Accordion FAQ List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
        {faqs.map((item, idx) => {
          const isOpen = openIndex === idx;
          return (
            <div
              key={idx}
              className="result-section-card"
              style={{
                cursor: 'pointer',
                borderColor: isOpen ? 'var(--accent-border)' : 'var(--border-card)',
                backgroundColor: isOpen ? 'var(--bg-card)' : 'var(--bg-page)',
                padding: '1.25rem'
              }}
              onClick={() => toggle(idx)}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <HelpCircle size={18} color={isOpen ? 'var(--accent-primary)' : 'var(--text-caption)'} />
                  <h3 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-main)' }}>
                    {item.q}
                  </h3>
                </div>
                {isOpen ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
              </div>

              {isOpen && (
                <div style={{ marginTop: '0.75rem', paddingTop: '0.75rem', borderTop: '1px solid var(--border-subtle)', color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: '1.6' }}>
                  {item.a}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
