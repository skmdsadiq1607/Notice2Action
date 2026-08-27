/**
 * InputScreen Component
 * Primary landing view allowing users to paste notice text, upload a document, or click a sample.
 * Features an expansive widescreen laptop 2-column layout and fluid mobile responsiveness.
 * Props: text, setText, file, setFile, onSubmit, onSelectSample, samples.
 */

import React, { useState, useRef } from 'react';
import { Sparkles, Upload, AlertCircle, ArrowRight, X, ShieldCheck, Zap, FileText } from 'lucide-react';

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

    const validExtensions = [
      '.txt', '.pdf', '.docx', '.doc', '.rtf', '.md',
      '.jpg', '.jpeg', '.png', '.webp', '.bmp', '.tiff'
    ];
    const matches = validExtensions.some((ext) => selected.name.toLowerCase().endsWith(ext)) || selected.type.startsWith('image/');
    if (!matches) {
      setValidationError('Please upload an image (.png, .jpg, .webp), document (.docx, .pdf), or text file.');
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
      setValidationError('Please paste your notice text or select a file/image to analyze.');
      return;
    }
    if (trimmed.length < 15) {
      setValidationError('Document text is too short. Please provide at least 15 characters.');
      return;
    }

    onSubmit({ text: trimmed });
  };

  return (
    <div className="input-screen-wrapper view-transition">
      {/* 1. Value Proposition Hero Header */}
      <section className="input-hero">
        <h1 className="hero-value-prop">
          Turn any notice, circular, or memo into <span>immediate action</span>
        </h1>
        <p className="hero-description">
          Paste any legal notice, school circular, workplace fax, healthcare bill, or government letter to extract plain-language summaries, deadlines, and a step-by-step checklist in seconds.
        </p>
      </section>

      {/* 2. Widescreen 2-Column Laptop Grid */}
      <div className="input-widescreen-grid">
        {/* Left Column: Primary Notice Input Form */}
        <form onSubmit={handleSubmit} className="input-main-card">
          <div className="input-label-row">
            <label htmlFor="notice-input" className="input-field-label">
              Document / Notice / Circular Text
            </label>
            <span className="textarea-caption">
              {text ? `${text.length} characters` : 'Paste any letter, fax, memo, or circular'}
            </span>
          </div>

          <textarea
            id="notice-input"
            className="input-textarea"
            placeholder="Paste ANY document here: school fee circular, parent permission slip, legal notice, workplace compliance fax, hospital bill, IRS letter, lease default warning, municipal citation, or university announcement..."
            value={text}
            onChange={handleTextChange}
          />

          {/* Lighter-weight File & Image Upload Section */}
          <div className="file-upload-section">
            <input
              type="file"
              ref={fileInputRef}
              style={{ display: 'none' }}
              accept=".txt,.pdf,.docx,.doc,.rtf,.md,.jpg,.jpeg,.png,.webp,.bmp"
              onChange={handleFileChange}
            />

            <div className="file-upload-row">
              {!file ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload size={14} /> Upload image, doc, pdf, or text (.png, .jpg, .docx, .pdf, .txt)
                </button>
              ) : (
                <div className="file-chosen-badge">
                  <FileText size={15} />
                  <span>{file.name}</span>
                  <button
                    type="button"
                    onClick={clearFile}
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'inherit', display: 'flex' }}
                  >
                    <X size={14} />
                  </button>
                </div>
              )}
            </div>
            <p className="file-upload-caption">
              * Supports Photos/Images (OCR), Word Documents (.docx), PDFs, and Text files up to 15MB.
            </p>
          </div>

          {/* Inline Validation Alert */}
          {validationError && (
            <div className="inline-validation-error">
              <AlertCircle size={16} />
              <span>{validationError}</span>
            </div>
          )}

          {/* Action CTA */}
          <div className="input-action-row">
            <button type="submit" className="btn btn-primary btn-lg">
              <span>Analyze Notice</span>
              <ArrowRight size={18} />
            </button>
          </div>
        </form>

        {/* Right Column: Instant Samples & Guidelines */}
        <div className="input-sidebar-column">
          {/* Instant Demo Samples */}
          <div className="sample-bar-container">
            <div className="sample-bar-label">
              <span className="sample-bar-heading">Instant Demo Samples</span>
              <span className="sample-instant-badge">1-Click Preview</span>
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
                  <span className="sample-card-name">{sample.name || sample.title}</span>
                  <span className="sample-card-desc">{sample.subtitle || sample.rawText.slice(0, 80) + '...'}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Quick Notice Guidelines */}
          <div className="guidelines-card">
            <div className="guidelines-header">
              <Zap size={16} color="var(--maroon-700)" />
              <span>What Notice2Action Extracts</span>
            </div>
            <ul className="guidelines-list">
              <li><strong>Plain-Language Summary:</strong> Decodes dense legalese into 8th-grade readability.</li>
              <li><strong>Critical Cutoffs:</strong> Flags exact dates, response windows, and legal consequences.</li>
              <li><strong>Eligibility & Rights:</strong> Identifies appeal rights, installment plans, and exemptions.</li>
              <li><strong>Action Checklist:</strong> Ordered, checkable steps starting with clear action verbs.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
