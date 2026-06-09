package com.resume.coach.repository;

import com.resume.coach.entity.ResumeAnalysis;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ResumeAnalysisRepository extends JpaRepository<ResumeAnalysis, Long> {
    
    // Fetch records in reverse chronological order to show newest analysis first in history
    List<ResumeAnalysis> findAllByOrderByUploadTimeDesc();
}
