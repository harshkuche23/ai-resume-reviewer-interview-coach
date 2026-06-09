# AI Resume Reviewer & Interview Coach

[![Build Status](https://img.shields.io/badge/Build-Success-brightgreen)](file:///C:/Users/LEGION/.gemini/antigravity/scratch/ai-resume-reviewer-interview-coach/backend)
[![Java Version](https://img.shields.io/badge/Java-21-blue)](https://www.oracle.com/java/technologies/downloads/)
[![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.3.5-brightgreen)](https://spring.io/projects/spring-boot)
[![Vite](https://img.shields.io/badge/Vite-React-purple)](https://vitejs.dev/)

An interview-ready, full-stack application designed to parse resumes (supporting **PDF**, **DOCX**, and **TXT** formats), analyze them against applicant tracking system (ATS) criteria, suggest grammar and structural improvements, and generate custom HR and technical interview preparation scenarios.

---

## 🌟 Features

*   **Attractive UI Dashboard**: Beautiful glassmorphic landing page with smooth animations and responsive layouts.
*   **Drag & Drop File Upload**: Simple interface supporting standard file validations, size limits, and interactive progress loaders.
*   **ATS Score Evaluation**: An animated radial progress gauge displaying a compliance score (0-100) and recommendation verdicts.
*   **Comprehensive Audit Cards**:
    *   📄 Professional summary
    *   💪 Key strengths
    *   ⚠ Weaknesses & gaps
    *   📚 Missing profile skills
    *   ✍ Phrasing & formatting recommendations
*   **Tailored Interview Preparation**:
    *   💻 Advanced technical questions based on skills listed on the resume.
    *   🎯 Core HR fit questions based on candidate history.
    *   💡 Collapsible panels containing answering tips (STAR method, system frameworks).
*   **SQL Audit History**: Browse previous scans, reload result panels instantly, and track improvement over time.

---

## 🛠 Tech Stack

### Backend
*   **Core**: Java 21, Maven
*   **Framework**: Spring Boot 3.3.5, Spring Web, Spring Validation
*   **AI Integration**: Spring AI (OpenAI / Gemini compatible)
*   **Text Extraction**: Apache PDFBox 3.0.3, Apache POI 5.2.5
*   **Database**: H2 In-Memory DB, Spring Data JPA, Hibernate
*   **Boilerplate reduction**: Lombok

### Frontend
*   **Core**: React + Vite, ES6 JavaScript
*   **Styling**: Custom CSS (responsive, micro-animations, theme tokens)
*   **Icons**: Lucide React

---

## 📂 Folder Structure

```
ai-resume-reviewer-interview-coach/
├── backend/                       # Java Spring Boot backend
│   ├── pom.xml                    # Maven dependencies
│   ├── mvnw / mvnw.cmd            # Maven wrapper files
│   └── src/
│       ├── main/
│       │   ├── java/com/resume/coach/
│       │   │   ├── CoachApplication.java
│       │   │   ├── config/        # Web configurations (CORS)
│       │   │   ├── controller/    # REST Endpoints
│       │   │   ├── dto/           # Request/Response data models
│       │   │   ├── entity/        # Database JPA entities
│       │   │   ├── exception/     # Global error handler & custom Exceptions
│       │   │   ├── repository/    # JPA SQL adapters
│       │   │   ├── service/       # Business interfaces (Parser, AI)
│       │   │   └── util/          # Clean JSON extraction helper
│       │   └── resources/
│       │       ├── application.yml # Port, database, and AI settings
│       │       └── prompts/       # Resource-based Prompt Template
│       └── test/                  # MockMvc integration tests
├── frontend/                      # React frontend client
│   ├── package.json               # NPM packages
│   ├── vite.config.js             # Vite configuration
│   ├── index.html                 # Main entry HTML
│   └── src/
│       ├── main.jsx               # React DOM bootstrap
│       ├── index.css              # Custom styling stylesheet
│       ├── App.jsx                # Global router and toast state
│       └── components/            # UI components (Navbar, Cards, Upload)
├── documents/                     # Detailed architectural documents
└── sample_resumes/                # Test resumes
```

---

## 🚀 Quick Start & Installation

To run this application locally, refer to the step-by-step instructions in the [Setup & Installation Guide](file:///C:/Users/LEGION/.gemini/antigravity/scratch/ai-resume-reviewer-interview-coach/documents/SETUP_GUIDE.md).

### Quick command summary:

1.  **Set your API Key**:
    ```bash
    export OPENAI_API_KEY="your-api-key"
    ```
2.  **Start the Backend**:
    ```bash
    cd backend
    .\mvnw spring-boot:run
    ```
3.  **Start the Frontend**:
    ```bash
    cd frontend
    npm install
    npm run dev
    ```
4.  **Open browser to**: `http://localhost:5173`

---

## 🔌 API Endpoints

*   `GET  /api/health` - Check API connectivity.
*   `POST /api/analyze` - Upload resume (multipart/form-data) and get review.
*   `GET  /api/history` - Retrieve previous analyses from database.

For complete payload samples and error details, refer to the [API Documentation](file:///C:/Users/LEGION/.gemini/antigravity/scratch/ai-resume-reviewer-interview-coach/documents/API_DOCUMENTATION.md).

---

## 🎓 Preparing for Interviews

This project is specifically designed to showcase clean software engineering practices. Make sure you read the [Interview Q&A Notes](file:///C:/Users/LEGION/.gemini/antigravity/scratch/ai-resume-reviewer-interview-coach/documents/INTERVIEW_QA.md) and [System Flow Diagrams](file:///C:/Users/LEGION/.gemini/antigravity/scratch/ai-resume-reviewer-interview-coach/documents/FLOW_DIAGRAM.md) to confidently explain:
1.  Why we use a **Service Layer** and **DTOs**.
2.  How **Spring AI** abstracts model selections.
3.  How we handle **structured JSON parsing** from AI models.
4.  Why **Constructor Injection** is preferred over Field Injection.
