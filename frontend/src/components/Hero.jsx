import React from 'react';
import { ArrowRight, Star, FileText, CheckCircle, ShieldAlert, BrainCircuit } from 'lucide-react';

export default function Hero({ setActiveTab }) {
  return (
    <section className="hero animate-fade-in">
      <div className="container">
        <div className="hero-tag">
          <Star size={14} fill="currentColor" />
          <span>Next-Generation Career CoPilot</span>
        </div>
        
        <h1 className="hero-title">
          Get Your Resume AI-Reviewed & <br />
          <span>Master Your Next Interview</span>
        </h1>
        
        <p className="hero-subtitle">
          Upload your resume in PDF or DOCX format. Get an instant ATS compliance audit, detailed strength & weakness analysis, grammar checks, and highly tailored technical & HR interview questions.
        </p>
        
        <div className="hero-actions">
          <button 
            className="btn-primary"
            onClick={() => setActiveTab('analyzer')}
          >
            Analyze Resume
            <ArrowRight size={18} />
          </button>
          <button 
            className="btn-secondary"
            onClick={() => setActiveTab('about')}
          >
            Learn More
          </button>
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <FileText size={22} />
            </div>
            <h3>ATS Score Audit</h3>
            <p>Evaluate your resume compliance with industry standard applicant tracking systems on a scale of 0-100.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <BrainCircuit size={22} />
            </div>
            <h3>Detailed AI Review</h3>
            <p>Receive rich feedback highlighting your resume strengths, weaknesses, spelling and grammar corrections, and structural improvements.</p>
          </div>
          
          <div className="feature-card">
            <div className="feature-icon-wrapper">
              <CheckCircle size={22} />
            </div>
            <h3>Interview Preparation</h3>
            <p>Practice with custom Technical and HR questions curated by AI from your real-world resume experience.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
