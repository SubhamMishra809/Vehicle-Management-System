package com.example.Vehicle_Management.Model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Vehicle {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer vehicleId;

    @Column(unique = true, nullable = false)
    private String registrationNumber;
    private String brand;
    private String model;
    private String variant;
    @Enumerated(EnumType.STRING)
    private VehicleType vehicleType;
    private String color;
    @Enumerated(EnumType.STRING)
    private FuelType fuelType;
    @Enumerated(EnumType.STRING)
    private TransmissionType transmissionType;
    private Integer seatingCapacity;
    private Double mileage;
    @Enumerated(EnumType.STRING)
    private VehicleStatus vehicleStatus;
    private Boolean availableForRent;
    private Double rentalPricePerDay;
    @Column(length = 1000)
    private String description;

    // AREA
    private String city;
    private String area;
    // IMAGE
    private String imageName;
    private String imageType;
    @Lob
    private byte[] imageData;

    private LocalDate purchaseDate;
    private LocalDate insuranceExpiryDate;
    private LocalDate lastServiceDate;
    private Boolean isActive = true;

    @OneToMany(mappedBy = "vehicle")
    @JsonIgnore
    private List<Booking> bookings;
}
