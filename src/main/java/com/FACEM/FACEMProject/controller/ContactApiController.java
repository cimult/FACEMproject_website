package com.FACEM.FACEMProject.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api")
public class ContactApiController {

    @PostMapping("/contact")
    public ResponseEntity<Map<String, Object>> submitContact(@RequestBody Map<String, Object> payload) {
        return ResponseEntity.ok(Map.of("success", true));
    }

    @PostMapping("/newsletter")
    public ResponseEntity<Map<String, Object>> subscribeNewsletter(@RequestBody Map<String, String> payload) {
        String email = payload.get("email");
        if (email == null || email.isBlank()) {
            return ResponseEntity.badRequest().body(Map.of("success", false, "message", "Email requis"));
        }
        return ResponseEntity.ok(Map.of("success", true));
    }
}
