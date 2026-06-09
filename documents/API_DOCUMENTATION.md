# REST API Documentation

This document describes the API endpoints, data models, error codes, and sample payloads for the **AI Resume Reviewer & Interview Coach** backend service.

---

## 1. Global Settings
- **Base URL**: `http://localhost:8080`
- **Content Type**: `application/json` (unless specified otherwise)
- **CORS Configuration**: Enabled globally (`@CrossOrigin(origins = "*")`) to support local development integration.

---

## 2. API Endpoints

### A. Check API Health
Checks the connectivity and status of the Spring Boot application.

*   **URL**: `/api/health`
*   **Method**: `GET`
*   **Headers**: None
*   **Response (200 OK)**:
    ```json
    {
      "status": "UP",
      "timestamp": "2026-06-09T14:20:00.123456",
      "service": "AI Resume Reviewer & Interview Coach API"
    }
    ```

---

### B. Analyze Resume
Uploads a resume file, parses its text, sends it to Spring AI, saves the audit, and returns the analysis results.

*   **URL**: `/api/analyze`
*   **Method**: `POST`
*   **Content-Type**: `multipart/form-data`
*   **Parameters**:
    *   `file` (MultipartFile): The resume document. Supported formats: **PDF (`.pdf`)**, **Word (`.docx`)**, or **Text (`.txt`)**. Max file size: **10MB**.
*   **Headers**: None
*   **Response (200 OK)**:
    ```json
    {
      "summary": "Accomplished Senior Software Engineer with 6+ years of expertise in building enterprise-grade scalable microservices using Java, Spring Boot, and cloud architectures. Strong background in system design and SQL optimization.",
      "atsScore": 88,
      "strengths": [
        "Robust experience with Java 21, Spring Boot, and Hibernate JPA.",
        "Demonstrated history of designing highly concurrent systems.",
        "Clear metric-driven achievement records (e.g., 'reduced query times by 40%')."
      ],
      "weaknesses": [
        "Limited exposure to frontend technologies like React or Vue.",
        "Lack of cloud orchestration tools (Kubernetes/Docker) mentioned in the profile."
      ],
      "missingSkills": [
        "Docker",
        "Kubernetes",
        "AWS (Amazon Web Services)",
        "TypeScript"
      ],
      "grammarSuggestions": [
        "Spelling error on page 2: 'microservises' -> corrected to 'microservices'.",
        "Inconsistent capitalization: 'spring Boot' -> corrected to 'Spring Boot'."
      ],
      "improvementSuggestions": [
        "Add a technical skills grid at the top of the resume for faster recruiter scanning.",
        "Elaborate on database replication details in the banking application project description."
      ],
      "hrQuestions": [
        "Tell me about a time you had to resolve a performance issue under a tight release window.",
        "Why are you looking to transition from your current position, and what interests you about our engineering scale?"
      ],
      "technicalQuestions": [
        "How do you configure optimistic locking in Spring Data JPA, and how does it prevent concurrency anomalies?",
        "Can you explain the thread safety differences between HashMap and ConcurrentHashMap?"
      ],
      "verdict": "Highly Recommended"
    }
    ```

---

### C. Get Analysis History
Retrieves the list of all historical analyses sorted in reverse chronological order (newest first).

*   **URL**: `/api/history`
*   **Method**: `GET`
*   **Headers**: None
*   **Response (200 OK)**:
    ```json
    [
      {
        "id": 1,
        "filename": "john_doe_resume.pdf",
        "uploadTime": "2026-06-09T14:15:30.456",
        "atsScore": 88,
        "verdict": "Highly Recommended",
        "summary": "Accomplished Senior Software Engineer with 6+ years of expertise...",
        "analysisResult": {
          "summary": "Accomplished Senior Software Engineer with 6+ years of expertise...",
          "atsScore": 88,
          "strengths": [
            "Robust experience with Java 21, Spring Boot, and Hibernate JPA."
          ],
          "weaknesses": [
            "Limited exposure to frontend technologies like React or Vue."
          ],
          "missingSkills": [
            "Docker",
            "Kubernetes"
          ],
          "grammarSuggestions": [],
          "improvementSuggestions": [],
          "hrQuestions": [],
          "technicalQuestions": [],
          "verdict": "Highly Recommended"
        }
      }
    ]
    ```

---

## 3. Error Responses

In the event of an error, the `GlobalExceptionHandler` returns a structured error object.

### A. Invalid File Type (400 Bad Request)
*   **Trigger**: Uploading an unsupported file format (e.g. `.png` or `.exe`).
*   **Response**:
    ```json
    {
      "timestamp": "2026-06-09T14:21:05.112233",
      "status": 400,
      "error": "Invalid File Uploaded",
      "message": "Unsupported file type: .png. Only PDF, DOCX, and TXT are supported."
    }
    ```

### B. File Size Exceeded (413 Payload Too Large)
*   **Trigger**: Uploading a file larger than 10MB.
*   **Response**:
    ```json
    {
      "timestamp": "2026-06-09T14:22:15.445566",
      "status": 413,
      "error": "File Too Large",
      "message": "Maximum upload size exceeded. Please upload a file smaller than 10MB."
    }
    ```

### C. AI Analysis Error (500 Internal Server Error)
*   **Trigger**: Missing API keys, or model response failures.
*   **Response**:
    ```json
    {
      "timestamp": "2026-06-09T14:23:45.778899",
      "status": 500,
      "error": "Analysis Failed",
      "message": "AI Analysis failed: API key not provided. Set the OPENAI_API_KEY environment variable."
    }
    ```
