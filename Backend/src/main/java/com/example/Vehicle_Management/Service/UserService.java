package com.example.Vehicle_Management.Service;

import com.example.Vehicle_Management.DTO.RegisterRequest;
import com.example.Vehicle_Management.DTO.UpdateRequest;
import com.example.Vehicle_Management.DTO.UserProfile;
import com.example.Vehicle_Management.DTO.VerifyOTP;
import com.example.Vehicle_Management.Model.Role;
import com.example.Vehicle_Management.Model.User;
import com.example.Vehicle_Management.Repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Random;

@Service
public class UserService {

    @Autowired
    private JavaMailSender mailSender;

    @Autowired
    private UserRepo userRepo;
    private BCryptPasswordEncoder pass = new BCryptPasswordEncoder(12);


    public User registerUsers(RegisterRequest registerRequest) {

        if(userRepo.findByEmail(registerRequest.getEmail()).isPresent()){
            throw new RuntimeException("Email already exists");
        }
        User user = new User();

        user.setEmail(registerRequest.getEmail());
        user.setName(registerRequest.getName());
        user.setCreatedAt(LocalDateTime.now());
        user.setActive(true);
        user.setRole(Role.USER);
        user.setPassword(pass.encode(registerRequest.getPassword()));

        return userRepo.save(user);
    }


    public User updateUser(String email,
                           UpdateRequest updateRequest) {

        User user = userRepo.findByEmail(email).orElseThrow(() -> new RuntimeException("User not found"));
        user.setAddress(updateRequest.getAddress());
        user.setName(updateRequest.getName());
        user.setPhone(updateRequest.getPhone());
        return userRepo.save(user);
    }

    public String sendOtp(String email) {
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Random random = new Random();
        int otp = 100000 + random.nextInt(900000);
        user.setOtp(String.valueOf(otp));
        user.setOtpGeneratedTime(LocalDateTime.now());
        userRepo.save(user);

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(user.getEmail());
        message.setSubject("Password Reset OTP");
        message.setText("Your OTP is: " + otp);

        mailSender.send(message);

        return "OTP Sent Successfully";
    }

    public String verifyOtp(VerifyOTP request) {
        User user = userRepo.findByEmail(request.getEmail()).orElseThrow(() ->
                new RuntimeException("User not found"));

        // OTP MATCH CHECK
        if (!user.getOtp().equals(request.getOtp())) {
            throw new RuntimeException("Invalid OTP");
        }

        // OTP EXPIRY CHECK
        if (LocalDateTime.now().isAfter(user.getOtpGeneratedTime().plusMinutes(10))) {

            throw new RuntimeException("OTP Expired");
        }
        user.setPassword(pass.encode(request.getNewPassword()));
        user.setOtp(null);
        user.setOtpGeneratedTime(null);
        userRepo.save(user);
        return "Password Updated Successfully";
    }

    public UserProfile viewProfile(String name) {
        User user = userRepo.findByEmail(name)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        UserProfile dto = new UserProfile();

        dto.setId(user.getId());
        dto.setName(user.getName());
        dto.setEmail(user.getEmail());
        dto.setPhone(user.getPhone());
        dto.setAddress(user.getAddress());
        dto.setRole(user.getRole());

        return dto;
    }
}
