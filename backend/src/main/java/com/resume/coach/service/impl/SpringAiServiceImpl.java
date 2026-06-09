package com.resume.coach.service.impl;

import com.resume.coach.dto.AnalysisResultDto;
import com.resume.coach.exception.AnalysisException;
import com.resume.coach.service.AiService;
import com.resume.coach.util.JsonUtils;
import org.springframework.ai.chat.model.ChatModel;
import org.springframework.ai.chat.prompt.Prompt;
import org.springframework.ai.chat.prompt.PromptTemplate;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
public class SpringAiServiceImpl implements AiService {

    private final ChatModel chatModel;

    @Value("classpath:prompts/resume-analysis-prompt.txt")
    private Resource promptResource;

    // Constructor Injection (SOLID, Clean Code)
    public SpringAiServiceImpl(ChatModel chatModel) {
        this.chatModel = chatModel;
    }

    @Override
    public AnalysisResultDto analyzeResume(String resumeText) {
        try {
            PromptTemplate promptTemplate = new PromptTemplate(promptResource);
            Prompt prompt = promptTemplate.create(Map.of("resumeText", resumeText));
            
            // Invoke the Spring AI LLM client
            var chatResponse = chatModel.call(prompt);
            
            if (chatResponse == null || chatResponse.getResult() == null || chatResponse.getResult().getOutput() == null) {
                throw new AnalysisException("AI model returned an empty response.");
            }
            
            String rawOutput = chatResponse.getResult().getOutput().getContent();
            
            // Deserialize JSON output to DTO
            return JsonUtils.parseJson(rawOutput, AnalysisResultDto.class);
        } catch (Exception e) {
            throw new AnalysisException("AI Analysis failed: " + e.getMessage(), e);
        }
    }
}
