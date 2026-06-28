package com.notesapp.controller;

import com.notesapp.dto.LoginRequest;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

/**
 * Handles login/logout.
 *
 * This is intentionally simple — no JWT, no Spring Security, just credential
 * validation against the values in application.properties. The frontend stores
 * the "logged in" flag in memory and sends it as a header on every request,
 * which is enough for a demo challenge without adding auth complexity.
 */
@RestController
@RequestMapping("/auth")
@RequiredArgsConstructor
public class AuthController {

    @Value("${app.auth.username}")
    private String validUsername;

    @Value("${app.auth.password}")
    private String validPassword;

    @PostMapping("/login")
    public ResponseEntity<Map<String, String>> login(@Valid @RequestBody LoginRequest request) {
        if (validUsername.equals(request.getUsername()) && validPassword.equals(request.getPassword())) {
            // A real app would return a signed JWT here — for this challenge a simple
            // confirmation token is enough to tell the frontend "you're in"
            return ResponseEntity.ok(Map.of(
                "token", "demo-token",
                "username", request.getUsername()
            ));
        }
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                .body(Map.of("error", "Invalid username or password"));
    }
}
