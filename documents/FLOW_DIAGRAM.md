# System Flow Diagrams

This document contains visual ASCII diagrams outlining the architecture, file upload process, and data flows of the **AI Resume Reviewer & Interview Coach** application.

## 1. High-Level Architecture Diagram

```
+-------------------------------------------------------------+
|                     User Browser / Client                   |
+-------------------------------------------------------------+
                              |
                     HTTP     |  Multipart File (POST)
                      &       |  REST JSON responses (GET/POST)
                     JSON     v
+-------------------------------------------------------------+
|                  Vite + React Dashboard UI                  |
|          (Components: Analyzer, Results, History)            |
+-------------------------------------------------------------+
                              |
               REST API       |  /api/analyze (Multipart POST)
                 CORS         |  /api/history (GET)
                              v
+-------------------------------------------------------------+
|                    Spring Boot API Server                   |
|                                                             |
|   +------------------+             +--------------------+   |
|   | ResumeController |             |  ResumeParserServ  |   |
|   +--------+---------+             +---------+----------+   |
|            |                                 |              |
|            v                                 v              |
|   +--------+---------+             +---------+----------+   |
|   |    AiService     |             |  Apache PDFBox/POI |   |
|   +--------+---------+             +--------------------+   |
|            |                                                |
|            v                                                |
|   +--------+---------+             +--------------------+   |
|   |  Spring AI BOM   |             |  JPA / Hibernate   |   |
|   +------------------+             +---------+----------+   |
+------------|---------------------------------|--------------+
             |                                 |
     REST    |  OpenAI API                     |  JDBC
     JSON    |  Gemini API                     v
             |                        +------------------+
             v                        |   H2 In-Memory   |
+--------------------------+          |     Database     |
|   OpenAI / Gemini LLM    |          +------------------+
+--------------------------+
```

---

## 2. Resume Upload & Analysis Sequence Flow

This sequence shows step-by-step what happens when a user drops a resume and clicks "Analyze".

```
Browser               Frontend            Controller            Parser             AiService            LLM Client           Database
   |                      |                   |                    |                   |                   |                     |
   |-- 1. Drag & Drop --->|                   |                    |                   |                   |                     |
   |   PDF/DOCX/TXT file  |                   |                    |                   |                   |                     |
   |                      |                   |                    |                   |                   |                     |
   |-- 2. Click Analyze ->|                   |                    |                   |                   |                     |
   |                      |-- 3. POST file -->|                    |                   |                   |                     |
   |                      |   /api/analyze    |                    |                   |                   |                     |
   |                      |                   |-- 4. Parse file -->|                   |                   |                     |
   |                      |                   |   extract text     |                   |                   |                     |
   |                      |                   |                    |-- 5. Return txt ->|                   |                     |
   |                      |                   |                                        |-- 6. Evaluate --->|                     |
   |                      |                   |                                        |   prompt template |                     |
   |                      |                   |                                        |                   |-- 7. Call LLM ----->|
   |                      |                   |                                        |                   |   with prompt       |
   |                      |                   |                                        |                   |                     |
   |                      |                   |                                        |                   |<-- 8. Return JSON --|
   |                      |                   |                                        |                   |   wrapped response  |
   |                      |                   |                                        |<-- 9. DTO object -|                     |
   |                      |                   |                                        |   (Jackson map)   |                     |
   |                      |                   |-- 10. Save to DB --------------------------------------------------------------->|
   |                      |                   |   (Entity history: filename, upload time, score, raw json payload)              |
   |                      |<-- 11. DTO JSON --|                                                                                  |
   |                      |   Response data   |                                                                                  |
   |<-- 12. Render -------|                   |                                                                                  |
   |   ATS Dashboard &    |                   |                                                                                  |
   |   Interview Accordion|                   |                                                                                  |
```

---

## 3. History Retrieval Flow

This flow shows how previous runs are populated.

```
Browser               Frontend            Controller                                                Database
   |                      |                   |                                                         |
   |-- 1. Click History ->|                   |                                                         |
   |                      |-- 2. GET -------->|                                                         |
   |                      |   /api/history    |-- 3. findAllByOrderByUploadTimeDesc() ----------------->|
   |                      |                   |                                                         |
   |                      |                   |<-- 4. List<ResumeAnalysis> Entities --------------------|
   |                      |                   |                                                         |
   |                      |-- 5. Deserialize ->|                                                         |
   |                      |   entity raw json |                                                         |
   |                      |   into DTO nested |                                                         |
   |                      |   fields          |                                                         |
   |                      |                   |                                                         |
   |                      |<-- 6. JSON List --|                                                         |
   |                      |   HistoryDTOs     |                                                         |
   |<-- 7. Populate ------|                   |                                                         |
   |   Dashboard grid     |                   |                                                         |
```
