import React from 'react';

export default function Footer({ setActiveTab }) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-container">
        <div>
          &copy; {currentYear} ResumeCoach.ai. All rights reserved. Built with Java 21, Spring Boot, &amp; React.
        </div>
        
        <div className="footer-links">
          <span 
            className="footer-link" 
            style={{ cursor: 'pointer' }}
            onClick={() => setActiveTab('home')}
          >
            Home
          </span>
          <span 
            className="footer-link" 
            style={{ cursor: 'pointer' }}
            onClick={() => setActiveTab('analyzer')}
          >
            Analyzer
          </span>
          <span 
            className="footer-link" 
            style={{ cursor: 'pointer' }}
            onClick={() => setActiveTab('history')}
          >
            History
          </span>
          <span 
            className="footer-link" 
            style={{ cursor: 'pointer' }}
            onClick={() => setActiveTab('about')}
          >
            About
          </span>
        </div>
      </div>
    </footer>
  );
}
