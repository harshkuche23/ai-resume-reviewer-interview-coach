package com.resume.coach.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AnalysisResultDto {
    private String summary;
    private int atsScore;
    private List<String> strengths;
    private List<String> weaknesses;
    private List<String> missingSkills;
    private List<String> grammarSuggestions;
    private List<String> improvementSuggestions;
    private List<String> hrQuestions;
    private List<String> technicalQuestions;
    private String verdict;
}
