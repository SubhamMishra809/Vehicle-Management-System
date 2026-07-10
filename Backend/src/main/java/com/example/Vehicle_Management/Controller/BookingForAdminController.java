package com.example.Vehicle_Management.Controller;

import com.example.Vehicle_Management.Model.Booking;
import com.example.Vehicle_Management.Model.BookingStatus;
import com.example.Vehicle_Management.Model.Vehicle;
import com.example.Vehicle_Management.Model.VehicleStatus;
import com.example.Vehicle_Management.Service.BookingService;
import com.example.Vehicle_Management.Service.VehicleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/admin-book")
@CrossOrigin(origins = "http://localhost:5173/")
public class BookingForAdminController {

    @Autowired
    private BookingService bookingService;

    @Autowired
    private VehicleService vehicleService;

    // 1. GET ALL BOOKINGS
    @GetMapping("/all-bok")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Booking>> getAllBookings() {
        List<Booking> bookings = bookingService.getAllBookingsForAdmin();
        return ResponseEntity.ok(bookings);
    }

    // 2. UPDATE BOOKING STATUS
    @PutMapping("/update-status/{bookingId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Booking> updateBookingStatus(
            @PathVariable Integer bookingId,
            @RequestParam BookingStatus status) {

        Booking booking = bookingService.updateBookingStatus(bookingId, status);

        return ResponseEntity.ok(booking);
    }

    // 3. GET BOOKINGS OF SPECIFIC USER
    @GetMapping("/user/{userId}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Booking>> getBookingsByUser(
            @PathVariable Integer userId) {

        List<Booking> bookings =
                bookingService.getBookingsByUser(userId);

        return ResponseEntity.ok(bookings);
    }

    // 4. GET PENDING BOOKINGS
    @GetMapping("/pending")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Booking>> getPendingBookings() {

        List<Booking> bookings =
                bookingService.getPendingBookings();
        return ResponseEntity.ok(bookings);
    }

    @GetMapping("/check-status/{status}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Booking>> getBookingsByStatus(
            @PathVariable BookingStatus status) {

        List<Booking> bookings =
                bookingService.getBookingsByStatus(status);

        return ResponseEntity.ok(bookings);
    }



}
