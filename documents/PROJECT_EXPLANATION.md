# Project Explanation: AI Resume Reviewer & Interview Coach

This document provides a concise high-level overview of the **AI Resume Reviewer & Interview Coach** project, outlining its core value proposition and explaining why it is an excellent project to showcase in interviews.

---

## 1. Project Goal

The **AI Resume Reviewer & Interview Coach** is a modern, responsive web application that leverages artificial intelligence to analyze resumes and guide candidates through customized interview preparation. 

Rather than relying on generic keywords, the system extracts the full text of a candidate's resume (supporting **PDF**, **DOCX**, and **TXT** formats), evaluates it against standard recruitment ATS criteria, identifies key strengths, weaknesses, and missing skills, and generates highly tailored technical and HR interview questions.

---

## 2. Core Functional Value

1.  **Immediate ATS Compliance Scan**: Displays a visual gauge score (0-100) indicating how well-optimized the resume is for standard recruitment systems.
2.  **Spelling, Grammar, & Structural Improvements**: Offers concrete feedback on formatting, typo corrections, and phrasing optimizations.
3.  **Tailored Technical Preparation**: Evaluates the specific technologies listed on the candidate's resume and formulates matching coding scenarios, theory questions, and architectural tradeoffs.
4.  **Behavioral/HR Coaching**: Formulates fit questions tailored to the candidate's actual work history, guiding them to answer using the structured STAR method.
5.  **Audit Persistence**: Automatically saves all analyzed resumes to an in-memory SQL database, enabling users to review previous runs and track progress.

---

## 3. High-Yield Architectural Highlights

This project avoids overcomplicated infrastructure (like Kafka, Kubernetes, or vector databases) to focus on delivering a clean, readable, and production-ready code foundation. In an interview, you can confidently discuss the following highlights:

*   **Layered Architecture (SoC)**: Presentation, Service, and Data Access concerns are isolated into distinct packages, preventing code smell and leaky abstractions.
*   **SOLID & Clean Code**: Features strict dependency inversion via **Constructor Injection**, descriptive variable naming, and no hardcoded configurations.
*   **Robust LLM Response Handling**: Incorporates regex-like cleaning utilities in `JsonUtils.java` to handle markdown code block outputs from LLMs, preventing Jackson deserialization crashes.
*   **Decoupled Prompt Configuration**: Prompt templates are isolated on the classpath rather than compiled inside Java files, allowing model tuning without recompilation.
*   **Centralized Exception Management**: Uses a `@RestControllerAdvice` to capture validation, upload size limit, parsing, and connection exceptions, returning clean, unified JSON error responses to the frontend.
*   **MockMvc Integration Testing**: Includes MockMvc test scenarios verifying controller endpoints and mocking LLM services so that local builds compile successfully even without an API key.
*   **Premium Custom UI/UX**: The frontend features a sleek glassmorphic dark mode, micro-animations, SVG gauge renderers, collapsible accordion panels, and floating toast notification systems.
