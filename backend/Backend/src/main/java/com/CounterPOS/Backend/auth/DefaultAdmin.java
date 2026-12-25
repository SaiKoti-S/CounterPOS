package com.CounterPOS.Backend.auth;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.CounterPOS.Backend.user.User;
import com.CounterPOS.Backend.user.UserRepository;

@Component
class DefaultAdmin implements CommandLineRunner {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final String password;

    DefaultAdmin(UserRepository users, PasswordEncoder encoder,
                 @Value("${counterpos.admin.password}") String password) {
        this.users = users;
        this.encoder = encoder;
        this.password = password;
    }

    @Override
    public void run(String... args) {
        if (users.count() == 0) {
            users.save(new User("admin", encoder.encode(password), "Administrator", "ADMIN"));
        }
    }
}
