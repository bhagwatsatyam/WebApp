//package com.ecommerce.courseplatform.service;
//
//import com.ecommerce.courseplatform.dto.ChatRequest;
//import com.ecommerce.courseplatform.dto.ChatResponse;
//import com.google.genai.generativeai.GenerativeModel;
//import com.google.genai.types.GenerateContentResponse;
//import org.slf4j.Logger;
//import org.slf4j.LoggerFactory;
//import org.springframework.beans.factory.annotation.Value;
//import org.springframework.stereotype.Service;
//
//@Service
//public class AiChatService {
//
//    private final GenerativeModel model;
//    private static final Logger logger = LoggerFactory.getLogger(AiChatService.class);
//
//    private static final String SYSTEM_PROMPT =
//            "You are a helpful assistant for an online course platform. " +
//                    "You help users find courses, understand course content, and navigate the platform. " +
//                    "Always be friendly, helpful, and professional.";
//
//    public AiChatService(
//            @Value("${app.gemini.api-key}") String geminiApiKey,
//            @Value("${app.gemini.model}") String modelName) {
//
//        if (geminiApiKey == null || geminiApiKey.isBlank()) {
//            throw new IllegalArgumentException("Gemini API key is missing! Set app.gemini.api-key in properties.");
//        }
//        // Create the model instance once when the application starts
//        this.model = new GenerativeModel(modelName, geminiApiKey);
//    }
//
//    public ChatResponse generateResponse(ChatRequest chatRequest) {
//        try {
//            String prompt = SYSTEM_PROMPT + "\n\nUser question: " + chatRequest.getMessage();
//
//            // Use the single, pre-configured model instance
//            GenerateContentResponse response = this.model.generateContent(prompt);
//
//            String aiText = response.text();
//
//            if (aiText == null || aiText.isBlank()) {
//                aiText = "Sorry, I couldn’t generate a response right now.";
//            }
//            return new ChatResponse(aiText);
//
//        } catch (Exception e) {
//            logger.error("Error calling Gemini API: {}", e.getMessage(), e);
//            return new ChatResponse("I'm sorry, I'm having trouble processing your request right now.");
//        }
//    }
//}