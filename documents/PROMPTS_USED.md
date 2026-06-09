# Prompts Used & Structured Output Enforcement

This document covers the details of prompt engineering, model instructions, and schema enforcement techniques applied in the **AI Resume Reviewer & Interview Coach** backend.

---

## 1. System Prompt Template

The primary prompt template is stored on the classpath at:
[`backend/src/main/resources/prompts/resume-analysis-prompt.txt`](file:///C:/Users/LEGION/.gemini/antigravity/scratch/ai-resume-reviewer-interview-coach/backend/src/main/resources/prompts/resume-analysis-prompt.txt)

This isolates prompt logic from the Java compilation code, enabling prompt engineering tweaks without restarting or redeploying the core application.

### Raw Prompt Content

```text
You are an expert recruiter and Technical Interview Coach.
Analyze the following resume text and provide a comprehensive feedback assessment.

You must output your response in JSON format.
The JSON must strictly conform to the following schema:
{
  "summary": "A high-level professional summary of the candidate's profile.",
  "atsScore": 85, // An integer between 0 and 100 based on standard ATS parameters
  "strengths": [
    "List key professional strengths demonstrated in the resume..."
  ],
  "weaknesses": [
    "List key weaknesses, gaps, or areas of concern in the resume..."
  ],
  "missingSkills": [
    "List essential or highly recommended industry skills that are missing based on their profile..."
  ],
  "grammarSuggestions": [
    "List any grammatical, syntactic, or spelling errors found, with suggestions..."
  ],
  "improvementSuggestions": [
    "Provide specific, actionable steps to improve the resume presentation, phrasing, or structure..."
  ],
  "hrQuestions": [
    "Generate 3-5 challenging HR behavior or fit questions tailored specifically to this candidate's background and experience."
  ],
  "technicalQuestions": [
    "Generate 3-5 advanced technical questions tailored specifically to the technologies, skills, or roles described in this resume."
  ],
  "verdict": "Final overall verdict (e.g., 'Highly Recommended', 'Strong Candidate', 'Needs Improvement')"
}

IMPORTANT RULES:
1. Return ONLY the raw JSON. Do NOT include any introductory or concluding text.
2. Ensure the JSON is valid and can be parsed directly.
3. Be objective, thorough, and constructive in your evaluation.

Candidate Resume Text:
-------------------------------------------
{resumeText}
-------------------------------------------
```

---

## 2. Dynamic Variable Injection

We leverage Spring AI's `PromptTemplate` and `Prompt` abstractions to safely interpolate dynamic inputs.

```java
PromptTemplate promptTemplate = new PromptTemplate(promptResource);
Prompt prompt = promptTemplate.create(Map.of("resumeText", resumeText));
```

This prevents prompt injection risks by segregating system instructions from user-uploaded text data.

---

## 3. Strict Schema Enforcement & Parsing

Large Language Models sometimes append markdown block tags to their JSON output:

````markdown
```json
{
  "summary": "..."
}
```
````

To guarantee deserialization success and prevent typical parsing errors, the backend uses a custom cleaning utility:
[`JsonUtils.java`](file:///C:/Users/LEGION/.gemini/antigravity/scratch/ai-resume-reviewer-interview-coach/backend/src/main/java/com/resume/coach/util/JsonUtils.java)

### Clean-up Algorithm

```java
public static String extractJson(String text) {
    if (text == null) return "";
    text = text.trim();
    
    // Strip markdown code brackets if present
    if (text.startsWith("```json")) {
        text = text.substring(7);
    } else if (text.startsWith("```")) {
        text = text.substring(3);
    }
    
    if (text.endsWith("```")) {
        text = text.substring(0, text.length() - 3);
    }
    
    return text.trim();
}
```

This cleaned string is then passed to Jackson `ObjectMapper` to bind values directly into `AnalysisResultDto.java` DTO.
```java
return OBJECT_MAPPER.readValue(cleanJson, clazz);
```
This multi-layered approach guarantees that:
- Prompts are fully configurable.
- Output JSON matches the UI dashboard expectations.
- Common LLM quirks are gracefully handled without crashing the API.
