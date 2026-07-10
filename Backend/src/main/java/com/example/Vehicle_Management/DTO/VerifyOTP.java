package com.example.Vehicle_Management.DTO;

import lombok.Data;

@Data
public class VerifyOTP {

    private String email;

    private String otp;

    private String newPassword;
}
