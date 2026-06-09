package com.resume.coach.service.impl;

import com.resume.coach.exception.InvalidFileException;
import com.resume.coach.service.ResumeParserService;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.io.InputStream;
import java.nio.charset.StandardCharsets;

@Service
public class ResumeParserServiceImpl implements ResumeParserService {

    @Override
    public String parse(MultipartFile file) {
        if (file == null || file.isEmpty()) {
            throw new InvalidFileException("Uploaded file is empty.");
        }

        String filename = file.getOriginalFilename();
        if (filename == null) {
            throw new InvalidFileException("Filename cannot be null.");
        }

        String extension = getFileExtension(filename);

        try {
            switch (extension.toLowerCase()) {
                case "pdf":
                    return parsePdf(file);
                case "docx":
                    return parseDocx(file);
                case "txt":
                    return parseTxt(file);
                default:
                    throw new InvalidFileException("Unsupported file type: ." + extension + ". Only PDF, DOCX, and TXT are supported.");
            }
        } catch (IOException e) {
            throw new InvalidFileException("Failed to read file: " + e.getMessage());
        }
    }

    private String parsePdf(MultipartFile file) throws IOException {
        try (PDDocument document = Loader.loadPDF(file.getBytes())) {
            PDFTextStripper stripper = new PDFTextStripper();
            String text = stripper.getText(document);
            if (text == null || text.trim().isEmpty()) {
                throw new InvalidFileException("The uploaded PDF file does not contain any readable text.");
            }
            return text;
        }
    }

    private String parseDocx(MultipartFile file) throws IOException {
        try (InputStream is = file.getInputStream();
             XWPFDocument doc = new XWPFDocument(is);
             XWPFWordExtractor extractor = new XWPFWordExtractor(doc)) {
            String text = extractor.getText();
            if (text == null || text.trim().isEmpty()) {
                throw new InvalidFileException("The uploaded DOCX file does not contain any readable text.");
            }
            return text;
        }
    }

    private String parseTxt(MultipartFile file) throws IOException {
        String text = new String(file.getBytes(), StandardCharsets.UTF_8);
        if (text.trim().isEmpty()) {
            throw new InvalidFileException("The uploaded TXT file is empty.");
        }
        return text;
    }

    private String getFileExtension(String filename) {
        int lastIndex = filename.lastIndexOf('.');
        if (lastIndex == -1) {
            return "";
        }
        return filename.substring(lastIndex + 1);
    }
}
