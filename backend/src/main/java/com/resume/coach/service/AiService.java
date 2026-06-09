package com.resume.coach.service;

import com.resume.coach.dto.AnalysisResultDto;

public interface AiService {
    AnalysisResultDto analyzeResume(String resumeText);
}
