import React, { useState, useEffect } from 'react';
import { History as HistoryIcon, Clock, Award, ChevronRight, FileSpreadsheet } from 'lucide-react';

export default function History({ onSelectHistoryItem, setActiveTab, addToast }) {
  const [historyList, setHistoryList] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchHistory = async () => {
    try {
      setLoading(true);
      const response = await fetch("http://localhost:8080/api/history");
      if (!response.ok) {
        throw new Error("Failed to load analysis history.");
      }
      const data = await response.json();
      setHistoryList(data);
    } catch (error) {
      addToast('error', error.message || 'Could not fetch history list.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchHistory();
  }, []);

  const getScoreClass = (score) => {
    if (score >= 80) return 'high';
    if (score >= 60) return 'mid';
    return 'low';
  };

  const getVerdictClass = (verdictStr) => {
    const v = (verdictStr || "").toLowerCase();
    if (v.includes("highly") || v.includes("excellent") || v.includes("strong") && !v.includes("needs")) {
      return "verdict-highly-recommended";
    } else if (v.includes("needs") || v.includes("weak")) {
      return "verdict-needs-improvement";
    }
    return "verdict-strong-candidate"; // default
  };

  const formatDateTime = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString(undefined, { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <section className="history-section animate-fade-in">
      <div className="container">
        <div className="section-header">
          <h2>Analysis History</h2>
          <p>Browse your previously analyzed resumes and revisit coaching recommendations.</p>
        </div>

        {loading ? (
          <div className="loading-container">
            <div className="loading-spinner"></div>
            <p>Loading history records...</p>
          </div>
        ) : historyList.length > 0 ? (
          <div className="history-list">
            {historyList.map((item) => (
              <div 
                key={item.id}
                className="history-item animate-fade-in"
                onClick={() => onSelectHistoryItem(item)}
              >
                <div className="history-file-details">
                  <div className="history-file-name" title={item.filename}>{item.filename}</div>
                  <div className="history-file-date">
                    <Clock size={12} />
                    {formatDateTime(item.uploadTime)}
                  </div>
                </div>

                <div className={`history-score-badge ${getScoreClass(item.atsScore)}`}>
                  <Award size={14} />
                  ATS: {item.atsScore}
                </div>

                <div className={`history-verdict-badge ${getVerdictClass(item.verdict)}`}>
                  {item.verdict}
                </div>

                <button 
                  className="history-view-btn"
                  onClick={(e) => {
                    e.stopPropagation();
                    onSelectHistoryItem(item);
                  }}
                >
                  View Review
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="empty-history-state animate-fade-in">
            <FileSpreadsheet size={48} className="empty-history-icon" />
            <h3>No Records Found</h3>
            <p>You haven't analyzed any resumes yet. Get started by uploading your first document!</p>
            <button 
              className="btn-primary" 
              style={{ margin: '0 auto' }}
              onClick={() => setActiveTab('analyzer')}
            >
              Upload Resume
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
