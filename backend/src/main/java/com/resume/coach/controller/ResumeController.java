package com.resume.coach.controller;

import com.resume.coach.dto.AnalysisResultDto;
import com.resume.coach.dto.ResumeHistoryDto;
import com.resume.coach.entity.ResumeAnalysis;
import com.resume.coach.repository.ResumeAnalysisRepository;
import com.resume.coach.service.AiService;
import com.resume.coach.service.ResumeParserService;
import com.resume.coach.util.JsonUtils;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.time.LocalDateTime;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*") // Allow frontend integration
public class ResumeController {

    private final ResumeParserService parserService;
    private final AiService aiService;
    private final ResumeAnalysisRepository repository;

    // Constructor Injection (SOLID / Clean Code)
    public ResumeController(ResumeParserService parserService, AiService aiService, ResumeAnalysisRepository repository) {
        this.parserService = parserService;
        this.aiService = aiService;
        this.repository = repository;
    }

    @PostMapping("/analyze")
    public ResponseEntity<AnalysisResultDto> analyzeResume(@RequestParam("file") MultipartFile file) {
        // 1. Extract text from uploaded resume
        String extractedText = parserService.parse(file);

        // 2. Perform AI review
        AnalysisResultDto analysisResult = aiService.analyzeResume(extractedText);

        // 3. Save to database history
        ResumeAnalysis entity = ResumeAnalysis.builder()
                .filename(file.getOriginalFilename())
                .uploadTime(LocalDateTime.now())
                .atsScore(analysisResult.getAtsScore())
                .verdict(analysisResult.getVerdict())
                .summary(analysisResult.getSummary())
                .rawJsonResult(JsonUtils.toJson(analysisResult))
                .build();
        repository.save(entity);

        // 4. Return results JSON
        return ResponseEntity.ok(analysisResult);
    }

    @GetMapping("/history")
    public ResponseEntity<List<ResumeHistoryDto>> getHistory() {
        List<ResumeAnalysis> entities = repository.findAllByOrderByUploadTimeDesc();
        List<ResumeHistoryDto> history = entities.stream()
                .map(this::mapToHistoryDto)
                .collect(Collectors.toList());
        return ResponseEntity.ok(history);
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, Object>> getHealth() {
        Map<String, Object> status = new HashMap<>();
        status.put("status", "UP");
        status.put("timestamp", LocalDateTime.now());
        status.put("service", "AI Resume Reviewer & Interview Coach API");
        return ResponseEntity.ok(status);
    }

    private ResumeHistoryDto mapToHistoryDto(ResumeAnalysis entity) {
        return ResumeHistoryDto.builder()
                .id(entity.getId())
                .filename(entity.getFilename())
                .uploadTime(entity.getUploadTime())
                .atsScore(entity.getAtsScore())
                .verdict(entity.getVerdict())
                .summary(entity.getSummary())
                .analysisResult(JsonUtils.parseJson(entity.getRawJsonResult(), AnalysisResultDto.class))
                .build();
    }
}
