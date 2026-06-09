# Setup & Installation Guide

This document describes how to configure, run, and compile the **AI Resume Reviewer & Interview Coach** application.

---

## 1. Prerequisites

Ensure you have the following installed on your local development machine:
- **Java 21 Development Kit (JDK)** (e.g. OpenJDK 21 or Oracle JDK 21)
- **Node.js** (v18 or higher recommended; v24.13.0 tested)
- **NPM** (packaged with Node.js; v11.6.2 tested)
- **Git** (for version control cloning)
- An active API key from **OpenAI** (`OPENAI_API_KEY`) or **Google Gemini** (`GEMINI_API_KEY`)

---

## 2. Configuration Settings

### Backend Properties
The server settings are configured inside:
[`backend/src/main/resources/application.yml`](file:///C:/Users/LEGION/.gemini/antigravity/scratch/ai-resume-reviewer-interview-coach/backend/src/main/resources/application.yml)

### Port Configuration
- **Backend API**: Runs on port `8080`.
- **Frontend App**: Runs on port `5173` (Vite dev server default).

---

## 3. Step-by-Step Installation

### Step A: Clone the Repository (Local Workspace)
Open a terminal in your workspace directory:
```bash
git clone <repository-url>
cd ai-resume-reviewer-interview-coach
```

### Step B: Set Up Environment Key
Export your AI provider API key. Replace `<your_api_key>` with your actual credential:

**Windows PowerShell:**
```powershell
$env:OPENAI_API_KEY="<your_api_key>"
# OR
$env:GEMINI_API_KEY="<your_api_key>"
```

**Windows CMD:**
```cmd
set OPENAI_API_KEY=<your_api_key>
:: OR
set GEMINI_API_KEY=<your_api_key>
```

**Linux / macOS Terminal:**
```bash
export OPENAI_API_KEY="<your_api_key>"
# OR
export GEMINI_API_KEY="<your_api_key>"
```

---

## 4. Running the Backend (Spring Boot)

1. Open a terminal and navigate to the `/backend` folder:
   ```bash
   cd backend
   ```
2. Compile and run the application using the Maven wrapper:
   - **Windows:**
     ```powershell
     .\mvnw spring-boot:run
     ```
   - **Linux / macOS:**
     ```bash
     chmod +x mvnw
     ./mvnw spring-boot:run
     ```
3. Verify the server is running by accessing the health endpoint in your browser:
   [http://localhost:8080/api/health](http://localhost:8080/api/health)
4. To view the in-memory H2 database console:
   - URL: [http://localhost:8080/h2-console](http://localhost:8080/h2-console)
   - JDBC URL: `jdbc:h2:mem:resumedb`
   - User Name: `sa`
   - Password: (leave blank)

---

## 5. Running the Frontend (React + Vite)

1. Open a separate terminal and navigate to the `/frontend` folder:
   ```bash
   cd frontend
   ```
2. Install dependencies (if not already done):
   ```bash
   npm install
   ```
3. Run the Vite development server:
   ```bash
   npm run dev
   ```
4. Open your browser and navigate to the displayed URL (typically):
   [http://localhost:5173](http://localhost:5173)

---

## 6. Build and Compilation Command Summary

### Backend
- **Compile & Run Unit Tests**:
  ```bash
  .\mvnw clean test
  ```
- **Package executable JAR**:
  ```bash
  .\mvnw clean package -DskipTests
  ```
  The packaged JAR will be generated at `backend/target/coach-0.0.1-SNAPSHOT.jar`.

### Frontend
- **Lint Code (optional)**:
  ```bash
  npm run lint
  ```
- **Build production assets**:
  ```bash
  npm run build
  ```
  This creates compiled HTML, CSS, and JS chunks inside the `frontend/dist` folder.
