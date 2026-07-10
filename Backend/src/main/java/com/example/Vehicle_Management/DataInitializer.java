package com.example.Vehicle_Management;

import java.time.LocalDateTime;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.Vehicle_Management.Model.Role;
import com.example.Vehicle_Management.Model.User;
import com.example.Vehicle_Management.Repository.UserRepo;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {

        if (!userRepo.existsByRole(Role.ADMIN)) {

            User admin = new User();

            admin.setName("Administrator");
            admin.setEmail("admin@example.com");
            admin.setPassword(passwordEncoder.encode("Admin@123"));
            admin.setPhone("9999999999");
            admin.setAddress("System");
            admin.setRole(Role.ADMIN);
            admin.setCreatedAt(LocalDateTime.now());
            admin.setActive(true);

            // Optional fields
            admin.setOtp(null);
            admin.setOtpGeneratedTime(null);

            userRepo.save(admin);

            System.out.println("=======================================");
            System.out.println(" Default Admin Created Successfully ");
            System.out.println(" Email    : admin@example.com");
            System.out.println(" Password : Admin@123");
            System.out.println("=======================================");
        } else {
            System.out.println("Admin already exists.");
        }
    }
}