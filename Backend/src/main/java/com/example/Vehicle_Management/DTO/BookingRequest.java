package com.example.Vehicle_Management.DTO;

import lombok.Data;

import java.time.LocalDate;

@Data
public class BookingRequest {
    private Integer vehicleId;
    private LocalDate pickupDate;
    private LocalDate returnDate;
}
