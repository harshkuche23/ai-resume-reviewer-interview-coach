import React from 'react';
import { Info, Code, ShieldCheck, Zap, Shield, Database, Cpu } from 'lucide-react';

export default function About() {
  return (
    <section className="about-section animate-fade-in">
      <div className="container">
        <div className="section-header">
          <h2>About the Project</h2>
          <p>Learn more about the technology stack and architectural choices behind the platform.</p>
        </div>

        <div className="glass-card about-card">
          <h3>
            <Info size={20} />
            System Overview
          </h3>
          <p>
            The <strong>AI Resume Reviewer & Interview Coach</strong> is a modern, production-grade full-stack application designed to optimize resume compliance and streamline interview preparation. It parses file content, runs rigorous ATS standards matching, evaluates grammar and vocabulary syntax, and acts as an interactive preparation tool for engineering and recruitment fit assessments.
          </p>
          <p>
            Built with a clean architecture pattern, it decouples presentation, business service logic, persistence, and external AI models. This design enforces strict SOLID principles, making it highly modular, simple to read, and ready for industry-grade deployments.
          </p>
        </div>

        <div className="glass-card about-card">
          <h3>
            <Code size={20} />
            Tech Stack Breakdown
          </h3>
          <p>
            The project leverages a robust technology suite to deliver rapid processing, persistence, and stunning micro-interactions.
          </p>

          <div className="tech-stack-grid">
            <div className="tech-item">
              <Cpu size={24} className="tech-icon" />
              <h4>Java 21</h4>
              <p>LTS language features</p>
            </div>
            
            <div className="tech-item">
              <Zap size={24} className="tech-icon" />
              <h4>Spring Boot 3.3</h4>
              <p>Micro-framework core</p>
            </div>

            <div className="tech-item">
              <Shield size={24} className="tech-icon" />
              <h4>Spring AI</h4>
              <p>Model-agnostic prompt templates</p>
            </div>

            <div className="tech-item">
              <Database size={24} className="tech-icon" />
              <h4>H2 DB / JPA</h4>
              <p>Relational SQL history storage</p>
            </div>

            <div className="tech-item">
              <Code size={24} className="tech-icon" />
              <h4>React + Vite</h4>
              <p>Fast frontend scaffolding</p>
            </div>

            <div className="tech-item">
              <ShieldCheck size={24} className="tech-icon" />
              <h4>Apache PDFBox</h4>
              <p>Local text extraction engine</p>
            </div>
          </div>
        </div>

        <div className="glass-card about-card">
          <h3>
            <Zap size={20} />
            Architectural Benefits
          </h3>
          <p>
            By choosing constructor injection, custom global error handlers, decouple prompt templates, and separating model clients using standard interface abstractions, this project is fully aligned with modern enterprise design guidelines.
          </p>
        </div>
      </div>
    </section>
  );
}
