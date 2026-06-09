package com.resume.coach.dto;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ResumeHistoryDto {
    private Long id;
    private String filename;
    private LocalDateTime uploadTime;
    private int atsScore;
    private String verdict;
    private String summary;
    private AnalysisResultDto analysisResult;
}
