/**
 * App Component
 * Top-level application shell managing primary page navigation tabs:
 * 'analyzer' (Home Engine) | 'how-it-works' | 'notice-types' | 'about' | 'faq'
 * and the Analyzer workflow state machine: 'input' | 'loading' | 'results' | 'error'.
 * 100% dynamic live processing with zero hardcoded result bypasses.
 */

import React, { useState } from 'react';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import InputScreen from './components/InputScreen.jsx';
import LoadingState from './components/LoadingState.jsx';
import ErrorState from './components/ErrorState.jsx';
import ResultsScreen from './components/ResultsScreen.jsx';
import HowItWorksView from './components/HowItWorksView.jsx';
import NoticeTypesView from './components/NoticeTypesView.jsx';
import AboutView from './components/AboutView.jsx';
import FaqView from './components/FaqView.jsx';
import { analyzeNotice } from './api/analyzeApi.js';
import { sampleNotices } from './data/sampleNotices.js';

export default function App() {
  // Primary Page Navigation Tab: 'analyzer' | 'how-it-works' | 'notice-types' | 'about' | 'faq'
  const [activeTab, setActiveTab] = useState('analyzer');

  // Analyzer Lifecycle State: 'input' | 'loading' | 'results' | 'error'
  const [appState, setAppState] = useState('input');

  // Input states
  const [noticeText, setNoticeText] = useState('');
  const [selectedFile, setSelectedFile] = useState(null);
  const [noticeTitle, setNoticeTitle] = useState('');

  // Structured Analysis Result State matching API Contract:
  // { summary: string, importantToRemember: string[], deadlines: [{date, description}], eligibility: string[], checklist: string[] }
  const [analysisResult, setAnalysisResult] = useState(null);
  const [errorText, setErrorText] = useState('');

  // Primary action: user submits document text or uploaded file for live Groq/LLM analysis
  const handleAnalyze = async ({ text, file }) => {
    setAppState('loading');
    setErrorText('');

    try {
      if (file) {
        setNoticeTitle(file.name);
      } else {
        const firstLine = (text || '').split('\n')[0].slice(0, 45);
        setNoticeTitle(firstLine ? `${firstLine}...` : 'Submitted Document');
      }

      // Calls real live backend API with Groq inference
      const data = await analyzeNotice({ text, file });
      setAnalysisResult(data);
      setAppState('results');
    } catch (err) {
      console.error('[Notice2Action] Analysis error:', err);
      setErrorText(err.message || 'Could not analyze this document. Please check your internet connection or try again.');
      setAppState('error');
    }
  };

  // Sample selector: populates text and triggers live LLM inference
  const handleSelectSample = (sample) => {
    setNoticeTitle(sample.name || sample.title);
    setNoticeText(sample.rawText);
    setSelectedFile(null);
    setActiveTab('analyzer');
    handleAnalyze({ text: sample.rawText });
  };

  const handleResetToInput = () => {
    setAppState('input');
  };

  const handleTrySampleFromError = () => {
    if (sampleNotices.length > 0) {
      handleSelectSample(sampleNotices[0]);
    } else {
      handleResetToInput();
    }
  };

  return (
    <div className="app-container">
      {/* Top Header & Navigation */}
      <Header
        currentTab={activeTab}
        onSelectTab={setActiveTab}
        onReset={handleResetToInput}
      />

      {/* Main Content Area */}
      <main className="main-content">
        {/* Tab 1: Notice Analyzer (Home Engine) */}
        {activeTab === 'analyzer' && (
          <>
            {appState === 'input' && (
              <InputScreen
                text={noticeText}
                setText={setNoticeText}
                file={selectedFile}
                setFile={setSelectedFile}
                onSubmit={handleAnalyze}
                onSelectSample={handleSelectSample}
                samples={sampleNotices}
              />
            )}

            {appState === 'loading' && <LoadingState />}

            {appState === 'error' && (
              <ErrorState
                errorMessage={errorText}
                onRetry={handleResetToInput}
                onTrySample={handleTrySampleFromError}
              />
            )}

            {appState === 'results' && (
              <ResultsScreen
                result={analysisResult}
                noticeName={noticeTitle}
                onBack={handleResetToInput}
              />
            )}
          </>
        )}

        {/* Tab 2: How It Works */}
        {activeTab === 'how-it-works' && (
          <HowItWorksView onGoToAnalyzer={() => { setActiveTab('analyzer'); setAppState('input'); }} />
        )}

        {/* Tab 3: Supported Notice Directory */}
        {activeTab === 'notice-types' && (
          <NoticeTypesView onSelectTemplate={handleSelectSample} />
        )}

        {/* Tab 4: About & Mission */}
        {activeTab === 'about' && (
          <AboutView onGoToAnalyzer={() => { setActiveTab('analyzer'); setAppState('input'); }} />
        )}

        {/* Tab 5: FAQ & Limitations */}
        {activeTab === 'faq' && (
          <FaqView />
        )}
      </main>

      {/* Persistent Footer */}
      <Footer onSelectTab={(tab) => { setActiveTab(tab); window.scrollTo({ top: 0, behavior: 'smooth' }); }} />
    </div>
  );
}
