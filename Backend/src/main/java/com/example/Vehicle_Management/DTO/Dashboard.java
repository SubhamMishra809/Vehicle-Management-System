package com.example.Vehicle_Management.DTO;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;


@Data
@NoArgsConstructor
@AllArgsConstructor
public class Dashboard {

    private Long totalUsers;
    private Long activeUsers;
    private Long blockedUsers;

    private Long totalVehicles;
    private Long availableVehicles;
    private Long rentedVehicles;
    private Long maintenanceVehicles;
    private Long retiredVehicles;

    private Long pendingBookings;
    private Long confirmedBookings;
    private Long activeBookings;
    private Long completedBookings;
    private Long cancelledBookings;
}
