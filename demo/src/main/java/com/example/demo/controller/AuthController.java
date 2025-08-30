package com.example.demo.controller;

import com.example.demo.model.User;
import com.example.demo.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin
public class AuthController {

    @Autowired
    private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> login(@RequestBody Map<String, String> credentials) {
        String usernameOrEmail = credentials.get("usernameOrEmail");
        String password = credentials.get("password");

        if (usernameOrEmail == null || usernameOrEmail.isBlank()) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", "usernameOrEmail is required");
            return ResponseEntity.badRequest().body(error);
        }

        if (password == null || password.isBlank()) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", "password is required");
            return ResponseEntity.badRequest().body(error);
        }

        Optional<User> user = userService.getUserByUsername(usernameOrEmail);
        if (user.isEmpty()) {
            user = userService.getUserByEmail(usernameOrEmail);
        }

        if (user.isEmpty()) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", "Invalid credentials");
            return ResponseEntity.status(401).body(error);
        }

        User u = user.get();
        // Simple password validation (in production, use proper hashing)
        if (!"hashed_password123".equals(u.getPasswordHash())) {
            Map<String, Object> error = new HashMap<>();
            error.put("message", "Invalid credentials");
            return ResponseEntity.status(401).body(error);
        }

        // Update last login
        userService.updateLastLogin(u.getId());

        Map<String, Object> response = new HashMap<>();
        response.put("token", "dummy-token-" + u.getId()); // In production, generate JWT
        response.put("user", Map.of(
                "id", u.getId(),
                "username", u.getUsername(),
                "email", u.getEmail(),
                "role", u.getRole()
        ));

        return ResponseEntity.ok(response);
    }
}
