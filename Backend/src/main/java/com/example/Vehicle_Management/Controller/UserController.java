package com.example.Vehicle_Management.Controller;

import com.example.Vehicle_Management.DTO.*;
import com.example.Vehicle_Management.Model.User;
import com.example.Vehicle_Management.Repository.UserRepo;
import com.example.Vehicle_Management.Security.JWTservice;

import com.example.Vehicle_Management.Service.UserService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@CrossOrigin(origins = "http://localhost:5173/")
public class UserController {

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JWTservice jwtservice;

    @PostMapping("/register")
    public ResponseEntity<User> registerUser(@RequestBody RegisterRequest registerRequest) {

        User user1 = userService.registerUsers(registerRequest);
        return new ResponseEntity<>(user1, HttpStatus.OK);
    }

    @PostMapping("/login")
    public String login(@RequestBody LoginRequest loginRequest) {

        User user = userRepo.findByEmail(loginRequest.getEmail()).orElseThrow(() -> new RuntimeException("User not found"));
        // BLOCK CHECK
        if(!user.getActive()){
            throw new RuntimeException("Account is blocked");
        }

        Authentication authentication = authenticationManager
                .authenticate(new UsernamePasswordAuthenticationToken(loginRequest.getEmail(), loginRequest.getPassword()));

        if(authentication.isAuthenticated()) {
            return jwtservice.generateToken(loginRequest.getEmail());
        }
        return "fail";
    }

    @PutMapping("/update-profile")
    public ResponseEntity<User> updateUser(@RequestBody UpdateRequest updateRequest, Principal principal) {

        User user1 = userService.updateUser(principal.getName(), updateRequest);

        return new ResponseEntity<>(user1, HttpStatus.OK);
    }

    @PostMapping("/forgot-password")
    public ResponseEntity<String> forgotPassword(@RequestBody ForgotPasswordRequest request){

        String response = userService.sendOtp(request.getEmail());

        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @PostMapping("/verify-otp")
    public ResponseEntity<String> verifyOtp(@RequestBody VerifyOTP request){
        String response = userService.verifyOtp(request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }

    @GetMapping("/view-profile")
    public ResponseEntity<UserProfile> viewProfile(
            Principal principal) {

        return ResponseEntity.ok(userService.viewProfile(principal.getName()));
    }

}
