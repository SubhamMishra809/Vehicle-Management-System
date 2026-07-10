package com.example.Vehicle_Management.Service;

import com.example.Vehicle_Management.DTO.Dashboard;
import com.example.Vehicle_Management.Model.BookingStatus;
import com.example.Vehicle_Management.Model.Role;
import com.example.Vehicle_Management.Model.VehicleStatus;
import com.example.Vehicle_Management.Repository.BookingRepo;
import com.example.Vehicle_Management.Repository.UserRepo;
import com.example.Vehicle_Management.Repository.VehicleRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class DashboardService {
    @Autowired
    private UserRepo userRepo;

    @Autowired
    private VehicleRepo vehicleRepo;

    @Autowired
    private BookingRepo bookingRepo;

    public Dashboard getDashboardStats(){

        Dashboard response = new Dashboard();

        response.setTotalUsers(
                userRepo.countByRole(Role.USER));

        response.setActiveUsers(
                userRepo.countByRoleAndActive(Role.USER, true));

        response.setBlockedUsers(
                userRepo.countByRoleAndActive(Role.USER, false));

        response.setTotalVehicles(vehicleRepo.count());

        response.setAvailableVehicles(
                vehicleRepo.countByVehicleStatus(VehicleStatus.Available));

        response.setRentedVehicles(
                vehicleRepo.countByVehicleStatus(VehicleStatus.Rented));

        response.setMaintenanceVehicles(
                vehicleRepo.countByVehicleStatus(VehicleStatus.Maintenance));

        response.setRetiredVehicles(
                vehicleRepo.countByVehicleStatus(VehicleStatus.Retired));

        response.setPendingBookings(
                bookingRepo.countByBookingStatus(BookingStatus.PENDING));

        response.setConfirmedBookings(
                bookingRepo.countByBookingStatus(BookingStatus.CONFIRMED));

        response.setActiveBookings(
                bookingRepo.countByBookingStatus(BookingStatus.ACTIVE));

        response.setCompletedBookings(
                bookingRepo.countByBookingStatus(BookingStatus.COMPLETED));

        response.setCancelledBookings(
                bookingRepo.countByBookingStatus(BookingStatus.CANCELLED));

        return response;
    }
}

