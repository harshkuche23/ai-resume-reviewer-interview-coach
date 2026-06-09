package com.resume.coach.service.impl;

import com.resume.coach.dto.AnalysisResultDto;
import com.resume.coach.exception.AnalysisException;
import com.resume.coach.service.AiService;
import com.resume.coach.util.JsonUtils;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class SpringAiServiceImpl implements AiService {

    private static final Logger log = LoggerFactory.getLogger(SpringAiServiceImpl.class);

    private final ChatModel chatModel;

    @Value("classpath:prompts/resume-analysis-prompt.txt")
    private Resource promptResource;

    @Value("${spring.ai.openai.api-key:}")
    private String apiKey;

    // Constructor Injection
    public SpringAiServiceImpl(ChatModel chatModel) {
        this.chatModel = chatModel;
    }

    @Override
    public AnalysisResultDto analyzeResume(String resumeText) {
        // Enforce Offline Demo Mode if no valid API key is configured
        if (apiKey == null || apiKey.trim().isEmpty() || "placeholder-key".equals(apiKey.trim())) {
            log.warn("==================================================================================");
            log.warn(" [OFFLINE DEMO MODE] OPENAI_API_KEY is not configured or is set to placeholder.");
            log.warn(" Generating realistic, dynamic mock analysis to allow sandbox testing.");
            log.warn(" Set a valid OPENAI_API_KEY in your environment to connect to the live model.");
            log.warn("==================================================================================");
            return generateOfflineMockAnalysis(resumeText);
        }

        try {
            PromptTemplate promptTemplate = new PromptTemplate(promptResource);
            Prompt prompt = promptTemplate.create(Map.of("resumeText", resumeText));
            
            var chatResponse = chatModel.call(prompt);
            
            if (chatResponse == null || chatResponse.getResult() == null || chatResponse.getResult().getOutput() == null) {
                throw new AnalysisException("AI model returned an empty response.");
            }
            
            String rawOutput = chatResponse.getResult().getOutput().getContent();
            return JsonUtils.parseJson(rawOutput, AnalysisResultDto.class);
        } catch (Exception e) {
            throw new AnalysisException("AI Analysis failed: " + e.getMessage(), e);
        }
    }

    /**
     * Extracts the candidate's name from the first few lines of the resume text.
     */
    private String extractCandidateName(String text) {
        if (text == null || text.trim().isEmpty()) {
            return "Candidate";
        }
        
        String[] lines = text.split("\\r?\\n");
        for (int i = 0; i < Math.min(lines.length, 5); i++) {
            String line = lines[i].trim();
            // Look for a non-empty line that contains only letters and spaces (common for names)
            if (line.length() > 2 && line.length() < 40 && line.matches("^[a-zA-Z\\s]+$")) {
                String name = line.toLowerCase();
                if (!name.contains("resume") && !name.contains("curriculum") && !name.contains("cv") && !name.contains("page")) {
                    // Title-case the name
                    String[] words = line.split("\\s+");
                    StringBuilder titleCased = new StringBuilder();
                    for (String w : words) {
                        if (!w.isEmpty()) {
                            titleCased.append(Character.toUpperCase(w.charAt(0)))
                                      .append(w.substring(1).toLowerCase())
                                      .append(" ");
                        }
                    }
                    return titleCased.toString().trim();
                }
            }
        }
        return "Candidate";
    }

    /**
     * Generates a realistic, responsive mock analysis based on keywords in the resume.
     * This acts as an offline sandbox, ensuring the application runs out-of-the-box.
     */
    private AnalysisResultDto generateOfflineMockAnalysis(String resumeText) {
        String lowerText = resumeText != null ? resumeText.toLowerCase() : "";
        String candidateName = extractCandidateName(resumeText);
        
        // Calculate a stable but variable score based on the resume content length and name hash
        // This ensures different resumes get different scores (e.g. 75 to 92)
        int lengthFactor = (resumeText != null ? resumeText.length() : 0) % 15;
        int nameHashFactor = Math.abs(candidateName.hashCode()) % 8;
        int dynamicScore = 75 + lengthFactor + nameHashFactor;
        if (dynamicScore > 98) {
            dynamicScore = 98; // Clamp score
        }

        String verdict;
        if (dynamicScore >= 85) {
            verdict = "Highly Recommended";
        } else if (dynamicScore >= 75) {
            verdict = "Strong Candidate";
        } else {
            verdict = "Needs Improvement";
        }

        AnalysisResultDto.AnalysisResultDtoBuilder builder = AnalysisResultDto.builder();
        builder.atsScore(dynamicScore);
        builder.verdict(verdict);
        
        if (lowerText.contains("java") || lowerText.contains("spring")) {
            builder.summary(candidateName + " is an experienced Java Software Engineer demonstrating a solid foundation in backend services, RESTful API design, and Spring Boot frameworks. The profile reflects deep capabilities in data lifecycle persistence and SQL optimization strategies.")
                   .strengths(List.of(
                       "Proficient implementation of Java core features and Spring Boot microservices.",
                       "Proven history of database lifecycle optimization (as seen in JPA locking and indexing).",
                       "Exhibits clean code practices and constructor injection alignment."
                   ))
                   .weaknesses(List.of(
                       "Lack of containerization tools (Docker, Kubernetes) mentioned in the profile.",
                       "Minimal cloud architecture (AWS/GCP/Azure) credentials listed on the resume.",
                       "No visible Unit testing metrics (e.g., coverage percentages) listed for recent roles."
                   ))
                   .missingSkills(List.of(
                       "Docker", "Kubernetes", "Amazon Web Services (AWS)", "CI/CD Pipelines"
                   ))
                   .grammarSuggestions(List.of(
                       "Clean up naming uniformity: double-check variable spacing in technical lists (e.g. 'spring Boot' -> 'Spring Boot')."
                   ))
                   .improvementSuggestions(List.of(
                       "Incorporate a dedicated technologies matrix at the top of the page to simplify recruiter parsing.",
                       "Quantify achievements under the FinTech Solution role (e.g. list the actual scaling numbers or data sizes handled)."
                   ))
                   .hrQuestions(List.of(
                       "Describe a situation where you had a tight deadline and had to sacrifice code quality or scope. How did you negotiate?",
                       "Why does transitioning to high-throughput systems interest you, " + candidateName + "?",
                       "How do you typically mentor or coordinate task distributions within a development team?"
                   ))
                   .technicalQuestions(List.of(
                       "Explain how you implemented optimistic locking in your Spring Data JPA project, and how it handles concurrency conflicts.",
                       "What are the performance implications of using @OneToMany lazy loading in Hibernate, and how do you resolve the N+1 select problem?",
                       "Under what conditions would you select a ConcurrentHashMap over a synchronized Map block?"
                   ));
        } else if (lowerText.contains("react") || lowerText.contains("javascript") || lowerText.contains("html")) {
            builder.summary(candidateName + " is a visually-driven Frontend Developer with a background in designing mobile-first responsive web apps, single-page application architectures, and React state management flows.")
                   .strengths(List.of(
                       "Hands-on experience building components using React hooks and functional styling.",
                       "Sound understanding of modern JavaScript features (ES6+) and bundlers (Vite).",
                       "Detailed focus on UI/UX responsiveness and design alignment."
                   ))
                   .weaknesses(List.of(
                       "Limited backend integration credentials (e.g. Node.js or Java controllers).",
                       "No active mention of automated frontend test suites (Jest, Cypress, RTL).",
                       "No visibility of asset optimizations (lazy loading, code-splitting) to boost web vitals."
                   ))
                   .missingSkills(List.of(
                       "TypeScript", "Jest / Cypress Testing", "State managers (Redux/Zustand)", "REST API design (Node/Java)"
                   ))
                   .grammarSuggestions(List.of(
                       "Fix language syntax matching: ensure standard capitalizations are used (e.g. 'javascript' -> 'JavaScript')."
                   ))
                   .improvementSuggestions(List.of(
                       "Detail your experience with performance tuning (e.g., bundle size reduction, SEO tags setup).",
                       "Provide direct URLs to hosted web portfolios or active public GitHub repositories."
                   ))
                   .hrQuestions(List.of(
                       "Describe a time a designer provided a layout that was technically unfeasible. How did you align on a solution?",
                       "How do you maintain proficiency in the fast-evolving frontend ecosystem, " + candidateName + "?",
                       "Tell me about a time you had to optimize page load speeds under tight bandwidth constraints."
                   ))
                   .technicalQuestions(List.of(
                       "How does React's Virtual DOM reconciliation work, and why are 'keys' critical when rendering lists?",
                       "Explain the difference between local state, context API state, and global store management (Redux).",
                       "What is the difference between micro-tasks (like Promises) and macro-tasks (like setTimeout) in the JavaScript Event Loop?"
                   ));
        } else {
            // General engineering profile
            builder.summary(candidateName + " is a Software Engineering professional showing familiarity with general coding practices, version control workflows, and the software development lifecycle (SDLC).")
                   .strengths(List.of(
                       "Solid familiarity with software engineering guidelines and workflows.",
                       "Collaborative team player with hands-on Git version control experience."
                   ))
                   .weaknesses(List.of(
                       "Profile is highly generic; lacks clear specialization in a specific domain (backend, devops, cloud).",
                       "Projects descriptions are task-oriented rather than achievement/metric-oriented.",
                       "Lack of advanced frameworks or tool architectures mentioned in recent roles."
                   ))
                   .missingSkills(List.of(
                       "System Design", "Unit Testing (JUnit/Jest)", "SQL & Database Schema Design", "CI/CD Pipelines"
                   ))
                   .grammarSuggestions(List.of(
                       "Align document indentation and margins uniformly."
                   ))
                   .improvementSuggestions(List.of(
                       "Refocus the resume layout around a target specialization (e.g., Java developer, React coder).",
                       "Rephrase bullet descriptions from 'worked on bugs' to specific outcomes (e.g., 'analyzed and resolved 50+ memory leaks')."
                   ))
                   .hrQuestions(List.of(
                       "What inspired you to enter software engineering, " + candidateName + ", and what are your goals for the next year?",
                       "Tell me about a time you had to grasp a brand-new programming language or framework in a matter of days."
                   ))
                   .technicalQuestions(List.of(
                       "Explain the difference between inheritance and composition in OOP, and why composition is often preferred.",
                       "What are the runtime complexities of QuickSort compared to standard insertion sort?",
                       "Explain the primary differences in scaling and query structure between SQL and NoSQL databases."
                   ));
        }
        
        return builder.build();
    }
}
