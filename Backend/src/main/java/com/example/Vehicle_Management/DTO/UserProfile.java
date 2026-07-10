package com.example.Vehicle_Management.DTO;

import com.example.Vehicle_Management.Model.Role;
import lombok.Data;

@Data
public class UserProfile {
    private Integer id;
    private String name;
    private String email;
    private String phone;
    private String address;
    private Role role;
}
