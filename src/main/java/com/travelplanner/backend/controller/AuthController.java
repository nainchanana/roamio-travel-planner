package com.travelplanner.backend.controller;

import com.travelplanner.backend.dto.LoginRequest;
import com.travelplanner.backend.dto.RegisterRequest;
import com.travelplanner.backend.dto.AuthResponse;
import com.travelplanner.backend.service.AuthService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/auth")
@CrossOrigin(origins = "http://localhost:4200")
public class AuthController {

  @Autowired
  private AuthService authService;

  @PostMapping("/register")
  public ResponseEntity<AuthResponse> register(@RequestBody RegisterRequest request) {
    String message = authService.register(request);
    return ResponseEntity.ok(new AuthResponse(message));
  }

  @PostMapping("/login")
  public ResponseEntity<AuthResponse> login(@RequestBody LoginRequest request) {
    String message = authService.login(request);
    return ResponseEntity.ok(new AuthResponse(message));
  }

  @GetMapping("/test")
  public String test() {
    return "Backend working ✅";
  }
}
