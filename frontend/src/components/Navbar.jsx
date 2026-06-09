import React from 'react';
import { Sparkles, BarChart2, History, Info, Play } from 'lucide-react';

export default function Navbar({ activeTab, setActiveTab }) {
  return (
    <nav className="navbar">
      <div className="container navbar-container">
        <div className="logo" onClick={() => setActiveTab('home')}>
          <Sparkles size={24} />
          <span>ResumeCoach.ai</span>
        </div>

        <div className="nav-links">
          <div 
            className={`nav-link ${activeTab === 'home' ? 'active' : ''}`}
            onClick={() => setActiveTab('home')}
          >
            Home
          </div>
          <div 
            className={`nav-link ${activeTab === 'analyzer' ? 'active' : ''}`}
            onClick={() => setActiveTab('analyzer')}
          >
            Analyzer
          </div>
          <div 
            className={`nav-link ${activeTab === 'history' ? 'active' : ''}`}
            onClick={() => setActiveTab('history')}
          >
            History
          </div>
          <div 
            className={`nav-link ${activeTab === 'about' ? 'active' : ''}`}
            onClick={() => setActiveTab('about')}
          >
            About
          </div>
          
          <button 
            className="nav-btn"
            onClick={() => setActiveTab('analyzer')}
          >
            <Play size={14} fill="currentColor" />
            Analyze Now
          </button>
        </div>
      </div>
    </nav>
  );
}
