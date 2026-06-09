import React, { useState, useCallback } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Analyzer from './components/Analyzer';
import ResultDashboard from './components/ResultDashboard';
import History from './components/History';
import About from './components/About';
import Footer from './components/Footer';
import Toast from './components/Toast';

export default function App() {
  const [activeTab, setActiveTabRaw] = useState('home');
  const [analysisResult, setAnalysisResult] = useState(null);
  const [analyzedFileName, setAnalyzedFileName] = useState('');
  const [toasts, setToasts] = useState([]);

  // Wrapped tab setter: always clears stale analysis state when navigating away
  const setActiveTab = useCallback((tab) => {
    // Clear analysis dashboard whenever the user navigates to ANY other tab,
    // so returning to 'analyzer' later always shows a fresh upload screen.
    if (tab !== 'analyzer') {
      setAnalysisResult(null);
      setAnalyzedFileName('');
    }
    setActiveTabRaw(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const addToast = (type, message) => {
    const id = Date.now() + Math.random().toString(36).substr(2, 9);
    setToasts(prev => [...prev, { id, type, message }]);
  };

  const removeToast = (id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  };

  const handleAnalysisSuccess = (result, filename) => {
    setAnalysisResult(result);
    setAnalyzedFileName(filename);
    setActiveTabRaw('analyzer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectHistoryItem = (item) => {
    setAnalysisResult(item.analysisResult);
    setAnalyzedFileName(item.filename);
    setActiveTabRaw('analyzer');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    addToast('success', `Reloaded analysis for ${item.filename}`);
  };

  const handleBackToUpload = () => {
    setAnalysisResult(null);
    setAnalyzedFileName('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Dispatch current content view based on activeTab state
  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <Hero setActiveTab={setActiveTab} />;
      case 'analyzer':
        if (analysisResult) {
          return (
            <ResultDashboard 
              result={analysisResult} 
              filename={analyzedFileName}
              onBack={handleBackToUpload}
            />
          );
        }
        return (
          <Analyzer 
            onAnalysisSuccess={handleAnalysisSuccess} 
            addToast={addToast}
          />
        );
      case 'history':
        return (
          <History 
            onSelectHistoryItem={handleSelectHistoryItem}
            setActiveTab={setActiveTab}
            addToast={addToast}
          />
        );
      case 'about':
        return <About />;
      default:
        return <Hero setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="app-container">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="main-content">
        <div className="container" style={{ paddingBottom: '60px' }}>
          {renderContent()}
        </div>
      </main>

      <Footer setActiveTab={setActiveTab} />

      {/* Floating Toast Notification Containers */}
      <div className="toast-container">
        {toasts.map(toast => (
          <Toast 
            key={toast.id} 
            toast={toast} 
            onClose={removeToast} 
          />
        ))}
      </div>
    </div>
  );
}
