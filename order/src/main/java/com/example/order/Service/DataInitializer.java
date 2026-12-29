package com.example.order.Service;

import com.example.order.Repository.UserDetailsRepository;
import com.example.order.order.Users;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner initializeAdmin(
            UserDetailsRepository repository,
            PasswordEncoder passwordEncoder) {

        return args -> {

            Users admin = repository.findByUsername("admin")
                    .orElseGet(Users::new);

            admin.setUsername("admin");
            admin.setPassword(passwordEncoder.encode("admin123"));
            admin.setRole("ROLE_ADMIN");

            repository.save(admin);

            System.out.println("Admin user initialized successfully");

            System.out.println("Password matches: " +
                    passwordEncoder.matches("admin123", admin.getPassword()));
        };
    }
}