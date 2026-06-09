package com.resume.coach.service;

import org.springframework.web.multipart.MultipartFile;

public interface ResumeParserService {
    String parse(MultipartFile file);
}
