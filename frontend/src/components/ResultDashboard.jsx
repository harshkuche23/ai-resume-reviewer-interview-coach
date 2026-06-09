import React, { useState, useEffect } from 'react';
import { 
  ArrowLeft, Star, FileText, CheckCircle, AlertOctagon, 
  HelpCircle, Lightbulb, CheckSquare, Plus, ChevronDown, 
  Compass, Briefcase, Award 
} from 'lucide-react';

export default function ResultDashboard({ result, filename, onBack }) {
  const [activeTab, setActiveTab] = useState('technical');
  const [openQuestionIndex, setOpenQuestionIndex] = useState(null);
  const [gaugeOffset, setGaugeOffset] = useState(440); // 440 is the circle circumference (2 * pi * r where r=70)

  const score = result.atsScore || 0;
  const strengths = result.strengths || [];
  const weaknesses = result.weaknesses || [];
  const missingSkills = result.missingSkills || [];
  const improvements = result.improvementSuggestions || [];
  const hrQuestions = result.hrQuestions || [];
  const technicalQuestions = result.technicalQuestions || [];

  // Animate the radial gauge progress on load
  useEffect(() => {
    const circumference = 2 * Math.PI * 70; // 439.82
    const percentage = score / 100;
    const offset = circumference - (percentage * circumference);
    
    // Slight delay for smooth animation entry
    const timer = setTimeout(() => {
      setGaugeOffset(offset);
    }, 150);

    return () => clearTimeout(timer);
  }, [score]);

  const toggleQuestion = (index) => {
    if (openQuestionIndex === index) {
      setOpenQuestionIndex(null);
    } else {
      setOpenQuestionIndex(index);
    }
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

  const getScoreColor = (atsScore) => {
    if (atsScore >= 80) return "high";
    if (atsScore >= 60) return "mid";
    return "low";
  };

  const getScoreStroke = (atsScore) => {
    if (atsScore >= 80) return "var(--success)";
    if (atsScore >= 60) return "var(--warning)";
    return "var(--danger)";
  };

  return (
    <div className="dashboard animate-fade-in">
      <button className="dashboard-back-btn" onClick={onBack}>
        <ArrowLeft size={18} />
        Back to Analyzer
      </button>

      <div className="dashboard-grid">
        {/* Left Sidebar - Score Cards */}
        <div className="dashboard-sidebar">
          {/* ATS Score Card */}
          <div className="glass-card ats-score-card">
            <h3 style={{ fontSize: '1.1rem', marginBottom: '20px', fontWeight: '700' }}>ATS Compliance Score</h3>
            
            <div className="gauge-container">
              <svg className="gauge-svg">
                <circle className="gauge-bg" cx="90" cy="90" r="70" />
                <circle 
                  className="gauge-fill" 
                  cx="90" 
                  cy="90" 
                  r="70"
                  style={{
                    strokeDasharray: 2 * Math.PI * 70,
                    strokeDashoffset: gaugeOffset,
                    stroke: getScoreStroke(score)
                  }}
                />
              </svg>
              <div className="gauge-center-text">
                <div className="gauge-value" style={{ color: getScoreStroke(score) }}>{score}</div>
                <div className="gauge-label">Points</div>
              </div>
            </div>

            <div className={`verdict-badge ${getVerdictClass(result.verdict)}`}>
              {result.verdict || "Under Review"}
            </div>
          </div>

          {/* Metadata Card */}
          <div className="glass-card file-meta-card">
            <h3 style={{ fontSize: '1rem', marginBottom: '16px', fontWeight: '700' }}>File Audit Meta</h3>
            <div className="meta-row">
              <span className="label">Filename</span>
              <span className="value" title={filename}>{filename}</span>
            </div>
            <div className="meta-row">
              <span className="label">Analyzed On</span>
              <span className="value">
                {new Date().toLocaleDateString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
              </span>
            </div>
            <div className="meta-row">
              <span className="label">Status</span>
              <span className="value" style={{ color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
                <CheckSquare size={14} /> Completed
              </span>
            </div>
          </div>
        </div>

        {/* Right Content Area */}
        <div className="dashboard-main">
          {/* Summary Card */}
          <div className="glass-card summary-card">
            <h3>
              <FileText size={20} />
              Resume Summary
            </h3>
            <p>{result.summary || "No summary provided."}</p>
          </div>

          {/* Insights Grid (Strengths, Weaknesses) */}
          <div className="insights-grid">
            <div className="glass-card insight-card strengths">
              <h3>
                <CheckCircle size={20} />
                Strengths
              </h3>
              {strengths.length > 0 ? (
                <ul className="bullet-list">
                  {strengths.map((item, idx) => <li key={idx}>{item}</li>)}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No strengths noted.</p>
              )}
            </div>

            <div className="glass-card insight-card weaknesses">
              <h3>
                <AlertOctagon size={20} />
                Weaknesses
              </h3>
              {weaknesses.length > 0 ? (
                <ul className="bullet-list">
                  {weaknesses.map((item, idx) => <li key={idx}>{item}</li>)}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No weaknesses noted.</p>
              )}
            </div>
          </div>

          {/* Missing Skills and Improvement Suggestions */}
          <div className="insights-grid">
            <div className="glass-card insight-card skills">
              <h3>
                <Plus size={20} />
                Missing Industry Skills
              </h3>
              {missingSkills.length > 0 ? (
                <ul className="bullet-list">
                  {missingSkills.map((item, idx) => <li key={idx}>{item}</li>)}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>All standard profile skills present!</p>
              )}
            </div>

            <div className="glass-card insight-card improvements">
              <h3>
                <Lightbulb size={20} />
                Actionable Improvements
              </h3>
              {improvements.length > 0 ? (
                <ul className="bullet-list">
                  {improvements.map((item, idx) => <li key={idx}>{item}</li>)}
                </ul>
              ) : (
                <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>No improvement recommendations.</p>
              )}
            </div>
          </div>

          {/* Interview Coach Collapsible Area */}
          <div className="glass-card">
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.25rem', marginBottom: '20px', fontWeight: '700' }}>
              <Award size={22} style={{ color: 'var(--accent)' }} />
              Interview Preparation Coach
            </h3>
            
            <div className="tabs-header">
              <button 
                className={`tab-btn ${activeTab === 'technical' ? 'active' : ''}`}
                onClick={() => { setActiveTab('technical'); setOpenQuestionIndex(null); }}
              >
                Technical Questions ({technicalQuestions.length})
              </button>
              <button 
                className={`tab-btn ${activeTab === 'hr' ? 'active' : ''}`}
                onClick={() => { setActiveTab('hr'); setOpenQuestionIndex(null); }}
              >
                HR & Fit Questions ({hrQuestions.length})
              </button>
            </div>

            <div className="tab-content">
              {activeTab === 'technical' ? (
                technicalQuestions.length > 0 ? (
                  technicalQuestions.map((q, idx) => (
                    <div 
                      key={idx} 
                      className={`interview-item ${openQuestionIndex === idx ? 'open' : ''}`}
                    >
                      <div className="interview-header" onClick={() => toggleQuestion(idx)}>
                        <h4>Q{idx + 1}: {q}</h4>
                        <ChevronDown className="interview-toggle-icon" size={18} />
                      </div>
                      {openQuestionIndex === idx && (
                        <div className="interview-body">
                          <div className="coach-tip-header">
                            <Compass size={14} /> Coach's Recommendation
                          </div>
                          <p>
                            <strong>Structure your response using a technical framework:</strong> State the core concept concisely, elaborate on the underlying mechanism, discuss tradeoffs (pros/cons), and link back to a real-world project listed on your resume where you applied this principle. Avoid hypothetical answers.
                          </p>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No technical questions generated.</p>
                )
              ) : (
                hrQuestions.length > 0 ? (
                  hrQuestions.map((q, idx) => (
                    <div 
                      key={idx} 
                      className={`interview-item ${openQuestionIndex === idx ? 'open' : ''}`}
                    >
                      <div className="interview-header" onClick={() => toggleQuestion(idx)}>
                        <h4>Q{idx + 1}: {q}</h4>
                        <ChevronDown className="interview-toggle-icon" size={18} />
                      </div>
                      {openQuestionIndex === idx && (
                        <div className="interview-body">
                          <div className="coach-tip-header">
                            <Briefcase size={14} /> STAR Answering Strategy
                          </div>
                          <p>
                            <strong>Situation:</strong> Briefly describe the context or challenge.<br />
                            <strong>Task:</strong> State the goal and your specific responsibility.<br />
                            <strong>Action:</strong> Describe the steps you took to address the problem.<br />
                            <strong>Result:</strong> State the positive outcome with quantifiable achievements.
                          </p>
                        </div>
                      )}
                    </div>
                  ))
                ) : (
                  <p style={{ color: 'var(--text-muted)' }}>No HR questions generated.</p>
                )
              )}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
