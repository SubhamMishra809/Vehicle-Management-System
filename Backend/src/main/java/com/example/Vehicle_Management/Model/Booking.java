package com.example.Vehicle_Management.Model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Booking {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer bookingId;
    @Column(unique = true)
    private String bookingNumber;
    @ManyToOne
    private User user;

    @ManyToOne
    private Vehicle vehicle;

    private LocalDate pickupDate;
    private LocalDate returnDate;
    private Integer totalRentalDays;
    private Double totalAmount;
    @Enumerated(EnumType.STRING)
    private BookingStatus bookingStatus;
    private LocalDateTime bookingDate;

    @Enumerated(EnumType.STRING)
    private PaymentStatus paymentStatus;
    private String transactionId;
    private LocalDateTime paymentDate;
}
