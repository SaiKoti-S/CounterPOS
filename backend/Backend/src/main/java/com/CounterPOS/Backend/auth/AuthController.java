package com.CounterPOS.Backend.auth;

import java.security.Principal;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.CounterPOS.Backend.user.User;
import com.CounterPOS.Backend.user.UserRepository;

@RestController
@RequestMapping("/api/auth")
class AuthController {
    private final UserRepository users;

    AuthController(UserRepository users) { this.users = users; }

    record Me(String username, String fullName, String role) {}

    @GetMapping("/me")
    Me me(Principal principal) {
        User u = users.findByUsername(principal.getName()).orElseThrow();
        return new Me(u.getUsername(), u.getFullName(), u.getRole());
    }
}
