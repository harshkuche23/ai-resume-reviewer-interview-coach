package com.resume.coach.controller;

import com.resume.coach.dto.AnalysisResultDto;
import com.resume.coach.repository.ResumeAnalysisRepository;
import com.resume.coach.service.AiService;
import com.resume.coach.service.ResumeParserService;
import org.junit.jupiter.api.Test;
import org.mockito.Mockito;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.mock.web.MockMultipartFile;
import org.springframework.test.web.servlet.MockMvc;

import java.util.ArrayList;
import java.util.List;

import static org.mockito.ArgumentMatchers.any;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.multipart;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ResumeController.class)
public class ResumeControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ResumeParserService parserService;

    @MockBean
    private AiService aiService;

    @MockBean
    private ResumeAnalysisRepository repository;

    @Test
    public void testHealthEndpoint() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"))
                .andExpect(jsonPath("$.service").isNotEmpty());
    }

    @Test
    public void testAnalyzeResumeSuccess() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "test-resume.pdf",
                "application/pdf",
                "Mock PDF content".getBytes()
        );

        AnalysisResultDto mockResult = AnalysisResultDto.builder()
                .summary("Excellent developer profile.")
                .atsScore(90)
                .verdict("Highly Recommended")
                .strengths(List.of("Java", "Spring Boot"))
                .weaknesses(List.of("No cloud experience"))
                .missingSkills(List.of("AWS"))
                .grammarSuggestions(new ArrayList<>())
                .improvementSuggestions(List.of("Add metrics to achievements"))
                .hrQuestions(List.of("Tell me about yourself."))
                .technicalQuestions(List.of("Explain Spring Boot starter."))
                .build();

        Mockito.when(parserService.parse(any())).thenReturn("Extracted Resume Text");
        Mockito.when(aiService.analyzeResume(any())).thenReturn(mockResult);

        mockMvc.perform(multipart("/api/analyze").file(file))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.atsScore").value(90))
                .andExpect(jsonPath("$.verdict").value("Highly Recommended"))
                .andExpect(jsonPath("$.summary").value("Excellent developer profile."))
                .andExpect(jsonPath("$.strengths[0]").value("Java"));
    }

    @Test
    public void testAnalyzeResumeEmptyFile() throws Exception {
        MockMultipartFile file = new MockMultipartFile(
                "file",
                "empty.pdf",
                "application/pdf",
                new byte[0]
        );

        Mockito.when(parserService.parse(any())).thenThrow(new com.resume.coach.exception.InvalidFileException("Uploaded file is empty."));

        mockMvc.perform(multipart("/api/analyze").file(file))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Invalid File Uploaded"))
                .andExpect(jsonPath("$.message").value("Uploaded file is empty."));
    }
}
