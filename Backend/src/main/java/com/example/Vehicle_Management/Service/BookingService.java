package com.example.Vehicle_Management.Service;

import com.example.Vehicle_Management.DTO.BookingRequest;
import com.example.Vehicle_Management.Model.*;
import com.example.Vehicle_Management.Repository.BookingRepo;
import com.example.Vehicle_Management.Repository.UserRepo;
import com.example.Vehicle_Management.Repository.VehicleRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.UUID;

@Service
public class BookingService {

    @Autowired
    private BookingRepo bookingRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private VehicleRepo vehicleRepo;

    @Autowired
    private EmailService emailService;

    public Booking createBooking(BookingRequest dto) {

        Authentication authentication = SecurityContextHolder
                        .getContext()
                        .getAuthentication();

        String email = authentication.getName();

        User user = userRepo.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Vehicle vehicle = vehicleRepo.findById(dto.getVehicleId())
                .orElseThrow(() ->
                        new RuntimeException("Vehicle not found"));

        if (!vehicle.getAvailableForRent()) {
            throw new RuntimeException("Vehicle not available");
        }

        Booking booking = new Booking();

        booking.setUser(user);
        booking.setVehicle(vehicle);

        booking.setPickupDate(dto.getPickupDate());
        booking.setReturnDate(dto.getReturnDate());
        if (!dto.getReturnDate()
                .isAfter(dto.getPickupDate())) {

            throw new RuntimeException(
                    "Return date must be after pickup date");
        }

        long days = ChronoUnit.DAYS.between(
                dto.getPickupDate(),
                dto.getReturnDate());

        booking.setTotalRentalDays((int) days);
        double totalAmount = days * vehicle.getRentalPricePerDay();
        booking.setTotalAmount(totalAmount);

        String bookingNumber = "BK-" +
                UUID.randomUUID()
                        .toString()
                        .substring(0, 8)
                        .toUpperCase();
        booking.setBookingNumber(bookingNumber);
        booking.setBookingStatus(BookingStatus.PENDING);
        booking.setPaymentStatus(PaymentStatus.PENDING);
        booking.setBookingDate(LocalDateTime.now());
        vehicle.setAvailableForRent(false);
        vehicleRepo.save(vehicle);

        return bookingRepo.save(booking);
    }

    public List<Booking> getMyBookings() {
        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();

        String email = authentication.getName();

        User user = userRepo.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        return bookingRepo.findByUser(user);
    }

    public String cancelBooking(Integer bookingId) {

        Authentication authentication =
                SecurityContextHolder
                        .getContext()
                        .getAuthentication();

        String email = authentication.getName();
        User loggedInUser = userRepo.findByEmail(email)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        // OWNER CHECK
        if (!booking.getUser().getId()
                .equals(loggedInUser.getId())) {

            throw new RuntimeException(
                    "You cannot cancel another user's booking");
        }

        // ALREADY CANCELLED CHECK
        if (booking.getBookingStatus()
                == BookingStatus.CANCELLED) {

            throw new RuntimeException(
                    "Booking already cancelled");
        }
        // CHANGE STATUS
        booking.setBookingStatus(BookingStatus.CANCELLED);
        // MAKE VEHICLE AVAILABLE AGAIN
        Vehicle vehicle = booking.getVehicle();
        vehicle.setAvailableForRent(true);
        vehicleRepo.save(vehicle);
        bookingRepo.save(booking);
        return "Booking Cancelled Successfully";
    }

    public List<Booking> getAllBookingsForAdmin() {
        return bookingRepo.findAll();
    }

    public Booking updateBookingStatus(Integer bookingId, BookingStatus status) {

        Booking booking = bookingRepo.findById(bookingId)
                .orElseThrow(() ->
                        new RuntimeException("Booking not found"));

        // PREVENT STATUS CHANGE AFTER COMPLETED OR CANCELLED
        if (booking.getBookingStatus() == BookingStatus.COMPLETED ||
                booking.getBookingStatus() == BookingStatus.CANCELLED) {

            throw new RuntimeException(
                    "Booking status cannot be changed");
        }

        booking.setBookingStatus(status);

        Vehicle vehicle = booking.getVehicle();

        // CONFIRMED
        if (status == BookingStatus.CONFIRMED) {

            vehicle.setAvailableForRent(false);
            vehicle.setVehicleStatus(VehicleStatus.Rented);

            emailService.sendBookingConfirmation(
                    booking.getUser().getEmail(),
                    booking.getUser().getName(),
                    booking.getBookingNumber()
            );
        }

        // COMPLETED
        if (status == BookingStatus.COMPLETED) {

            vehicle.setAvailableForRent(true);
            vehicle.setVehicleStatus(VehicleStatus.Available);

            emailService.sendBookingCompleted(
                    booking.getUser().getEmail(),
                    booking.getUser().getName(),
                    booking.getBookingNumber()
            );
        }

        // CANCELLED
        if (status == BookingStatus.CANCELLED) {

            vehicle.setAvailableForRent(true);
            vehicle.setVehicleStatus(VehicleStatus.Available);

            emailService.sendBookingCancelled(
                    booking.getUser().getEmail(),
                    booking.getUser().getName(),
                    booking.getBookingNumber()
            );
        }

        vehicleRepo.save(vehicle);

        return bookingRepo.save(booking);
    }

    public List<Booking> getBookingsByUser(Integer userId) {
            User user = userRepo.findById(userId)
                    .orElseThrow(() ->
                            new RuntimeException("User not found"));

            return bookingRepo.findByUser(user);

    }

    public List<Booking> getPendingBookings() {
        return bookingRepo.findByBookingStatus(
                BookingStatus.PENDING);
    }

    public List<Booking> getBookingsByStatus(BookingStatus status) {
        return bookingRepo.findByBookingStatus(status);
    }

    public String makePayment(Integer bookingId) {
            Booking booking = bookingRepo.findById(bookingId)
                    .orElseThrow(() ->
                            new RuntimeException("Booking not found"));

            if(booking.getPaymentStatus() ==
                    PaymentStatus.PAID){

                throw new RuntimeException(
                        "Payment already completed");
            }

            booking.setPaymentStatus(
                    PaymentStatus.PAID);

            booking.setPaymentDate(
                    LocalDateTime.now());

            booking.setTransactionId(
                    "TXN-" +
                            UUID.randomUUID()
                                    .toString()
                                    .substring(0,8)
                                    .toUpperCase());

            bookingRepo.save(booking);

        emailService.sendPaymentSuccess(
                booking.getUser().getEmail(),
                booking.getBookingNumber(),
                booking.getTotalAmount()
        );
            return "Payment Successful";

    }
}
