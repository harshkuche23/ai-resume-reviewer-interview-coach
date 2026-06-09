package com.resume.coach.util;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import com.resume.coach.exception.AnalysisException;

public class JsonUtils {

    private static final ObjectMapper OBJECT_MAPPER = new ObjectMapper()
            .registerModule(new JavaTimeModule());

    /**
     * Extracts and cleans JSON content from LLM markdown code blocks if present.
     */
    public static String extractJson(String text) {
        if (text == null) {
            return "";
        }
        text = text.trim();
        
        // Remove markdown block backticks if they surround the JSON
        if (text.startsWith("```json")) {
            text = text.substring(7);
        } else if (text.startsWith("```")) {
            text = text.substring(3);
        }
        
        if (text.endsWith("```")) {
            text = text.substring(0, text.length() - 3);
        }
        
        return text.trim();
    }

    /**
     * Parses a JSON string to an object of the specified class.
     */
    public static <T> T parseJson(String jsonStr, Class<T> clazz) {
        try {
            String cleanJson = extractJson(jsonStr);
            return OBJECT_MAPPER.readValue(cleanJson, clazz);
        } catch (Exception e) {
            throw new AnalysisException("Failed to parse AI response into DTO: " + e.getMessage(), e);
        }
    }

    /**
     * Serializes an object to JSON string.
     */
    public static String toJson(Object obj) {
        try {
            return OBJECT_MAPPER.writeValueAsString(obj);
        } catch (Exception e) {
            throw new RuntimeException("Failed to serialize object to JSON: " + e.getMessage(), e);
        }
    }
}
