package com.travelplanner.backend.service;

import org.springframework.stereotype.Service;

import com.travelplanner.backend.dto.LoginRequest;
import com.travelplanner.backend.dto.RegisterRequest;
import com.travelplanner.backend.model.User;
import com.travelplanner.backend.repo.UserRepository;

@Service
public class AuthService {

    private final UserRepository userRepository;

    public AuthService(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    public String register(RegisterRequest request) {
        // very simple / demo only: store plain password
        // (okay for class project, not okay for real production!)
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            return "Email already registered";
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPasswordHash(request.getPassword());  // no hashing for now

        userRepository.save(user);
        return "Registered";
    }

    public String login(LoginRequest request) {
        return userRepository.findByEmail(request.getEmail())
                .filter(u -> request.getPassword().equals(u.getPasswordHash()))
                .map(u -> "Login successful")
                .orElse("Invalid email or password");
    }
}
