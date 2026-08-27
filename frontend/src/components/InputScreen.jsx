/**
 * InputScreen Component
 * Primary landing view allowing users to paste notice text, upload a document, or click a sample.
 * Features inline validation before submitting to prevent unnecessary API attempts.
 * Props: text, setText, file, setFile, onSubmit, onSelectSample, samples.
 */

import React, { useState, useRef } from 'react';
import { Sparkles, Upload, AlertCircle, ArrowRight, X } from 'lucide-react';

export default function InputScreen({
  text,
  setText,
  file,
  setFile,
  onSubmit,
  onSelectSample,
  samples = []
}) {
  const [validationError, setValidationError] = useState('');
  const fileInputRef = useRef(null);

  const handleTextChange = (e) => {
    setText(e.target.value);
    if (validationError) setValidationError('');
  };

  const handleFileChange = (e) => {
    const selected = e.target.files?.[0];
    if (!selected) return;

    const validExtensions = ['.txt', '.pdf'];
    const matches = validExtensions.some((ext) => selected.name.toLowerCase().endsWith(ext));
    if (!matches) {
      setValidationError('Please upload a .txt or text-based .pdf document.');
      return;
    }
    setFile(selected);
    setValidationError('');
  };

  const clearFile = () => {
    setFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setValidationError('');

    if (file) {
      onSubmit({ file });
      return;
    }

    const trimmed = (text || '').trim();
    if (!trimmed) {
      setValidationError('Please paste your notice text or select a file to analyze.');
      return;
    }
    if (trimmed.length < 20) {
      setValidationError('Notice text is too short. Please provide at least 20 characters.');
      return;
    }

    onSubmit({ text: trimmed });
  };

  return (
    <div className="input-screen-wrapper view-transition">
      {/* 1. Value Proposition Headline */}
      <section className="input-hero">
        <h1 className="hero-value-prop">
          Turn dense official notices into <span>immediate action</span>
        </h1>
        <p className="hero-description">
          Paste any legal, tax, insurance, or government notice to extract plain-language summaries, hard deadlines, and a step-by-step checklist in seconds.
        </p>
      </section>

      {/* 2. Zero-Network / Zero-Typing Sample Notice Buttons */}
      <section className="sample-bar-container">
        <div className="sample-bar-label">
          <span className="sample-bar-heading">Instant Demo Samples</span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-caption)' }}>1-Click Zero-Latency Preview</span>
        </div>
        <div className="sample-buttons-grid">
          {samples.map((sample) => (
            <button
              key={sample.id}
              type="button"
              className="sample-card-btn"
              onClick={() => onSelectSample(sample)}
            >
              <div className="sample-card-top">
                <span className="sample-tag">{sample.tag}</span>
                <span className="sample-instant-badge">Try Sample &rarr;</span>
              </div>
              <span className="sample-card-name">{sample.name}</span>
              <span className="sample-card-desc">{sample.subtitle}</span>
            </button>
          ))}
        </div>
      </section>

      {/* 3. Primary Input Form */}
      <form onSubmit={handleSubmit} className="input-main-card">
        <div className="input-label-row">
          <label htmlFor="notice-input" className="input-field-label">
            Notice Text
          </label>
          <span className="textarea-caption">
            {text ? `${text.length} characters` : 'Paste full letter or notification'}
          </span>
        </div>

        <textarea
          id="notice-input"
          className="input-textarea"
          placeholder="Paste the full text of your legal notice, IRS letter, lease default warning, or health insurance denial here..."
          value={text}
          onChange={handleTextChange}
        />

        {/* Lighter-weight File Upload Section */}
        <div className="file-upload-section">
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            accept=".txt,.pdf"
            onChange={handleFileChange}
          />

          <div className="file-upload-row">
            {!file ? (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => fileInputRef.current?.click()}
              >
                <Upload size={14} /> Upload document (.txt or .pdf)
              </button>
            ) : (
              <div className="file-chosen-badge">
                <span>{file.name}</span>
                <button type="button" onClick={clearFile} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit' }}>
                  <X size={14} />
                </button>
              </div>
            )}
          </div>
          <p className="file-upload-caption">
            * Scanned image PDFs without a text layer are not supported.
          </p>
        </div>

        {/* Inline Client-side Validation */}
        {validationError && (
          <div className="inline-validation-error">
            <AlertCircle size={16} />
            <span>{validationError}</span>
          </div>
        )}

        {/* Primary CTA */}
        <div className="input-action-row">
          <button type="submit" className="btn btn-primary btn-lg">
            <span>Analyze Notice</span>
            <ArrowRight size={18} />
          </button>
        </div>
      </form>
    </div>
  );
}
