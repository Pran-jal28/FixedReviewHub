package com.prrs.controller;



import com.prrs.DTO.UserRequestDTO;
import com.prrs.config.CustomUserDetailsService;

import com.prrs.model.User;
import com.prrs.service.JwtService;
import com.prrs.service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.*;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired private AuthenticationManager authenticationManager;
    @Autowired private JwtService jwtService;
    @Autowired private CustomUserDetailsService userDetailsService;
    @Autowired private UserService userService;

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(body.get("email"), body.get("password"))
            );
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(401).body(Map.of("error", "Invalid credentials"));
        }

        UserDetails userDetails = userDetailsService.loadUserByUsername(body.get("email"));
        String token = jwtService.generateToken(userDetails);

        // Also fetch the full user for the response
        User user = userService.getUserByEmail(body.get("email"));

        return ResponseEntity.ok(Map.of(
                "token", token,
                "user", Map.of(
                        "id", user.getUserId(),
                        "email", user.getEmail(),
                        "name", user.getFirstName() + " " + user.getLastName()
                )
        ));
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserRequestDTO user) {
        try {
            User saved = userService.register(user);
            UserDetails userDetails = userDetailsService.loadUserByUsername(saved.getEmail());
            String token = jwtService.generateToken(userDetails);

            return ResponseEntity.ok(Map.of(
                    "token", token,
                    "user", Map.of(
                            "id", saved.getUserId(),
                            "email", saved.getEmail(),
                            "name", saved.getFirstName() + " " + saved.getLastName()
                    )
            ));
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
