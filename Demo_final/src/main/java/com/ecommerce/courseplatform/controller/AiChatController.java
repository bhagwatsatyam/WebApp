//package com.ecommerce.courseplatform.controller;
//
//import com.ecommerce.courseplatform.dto.ChatRequest;
//import com.ecommerce.courseplatform.dto.ChatResponse;
//import com.ecommerce.courseplatform.service.AiChatService;
//import jakarta.validation.Valid;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.http.ResponseEntity;
//import org.springframework.web.bind.annotation.*;
//
//@RestController
//@RequestMapping("/api/ai")
//@CrossOrigin(origins = "*")
//public class AiChatController {
//
//    @Autowired
//    private AiChatService aiChatService;
//
//    @PostMapping("/chat")
//    public ResponseEntity<ChatResponse> chat(@Valid @RequestBody ChatRequest chatRequest) {
//        ChatResponse response = aiChatService.generateResponse(chatRequest);
//        return ResponseEntity.ok(response);
//    }
//}
