package com.example.Vehicle_Management.Controller;

import com.example.Vehicle_Management.DTO.BookingRequest;
import com.example.Vehicle_Management.Model.Booking;
import com.example.Vehicle_Management.Model.BookingStatus;
import com.example.Vehicle_Management.Service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/booking")
@CrossOrigin(origins = "http://localhost:5173/")
public class BookingController {

    @Autowired
    private BookingService bookingService;

    @PostMapping("book-vehicle")
    public ResponseEntity<Booking> createBooking(@RequestBody BookingRequest dto) {
        Booking book1 = bookingService.createBooking(dto);
        return new ResponseEntity<>(book1, HttpStatus.OK);
    }

    @GetMapping("my-book")
    public ResponseEntity<List<Booking>> getMyBookings() {
        List<Booking> allbook = bookingService.getMyBookings();
        return new ResponseEntity<>(allbook, HttpStatus.OK);
    }

    @PutMapping("/cancel/{bookingId}")
    public ResponseEntity<String> cancelBooking(@PathVariable Integer bookingId) {
        String s1 = bookingService.cancelBooking(bookingId);
        return new ResponseEntity<>(s1, HttpStatus.OK);
    }

}
