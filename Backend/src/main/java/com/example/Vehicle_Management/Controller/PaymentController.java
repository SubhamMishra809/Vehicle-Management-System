package com.example.Vehicle_Management.Controller;

import com.example.Vehicle_Management.Service.BookingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/payment")
@CrossOrigin(origins = "http://localhost:5173/")
public class PaymentController {

    @Autowired
    private BookingService bookingService;

    @PostMapping("/pay/{bookingId}")
    public ResponseEntity<String> makePayment(@PathVariable Integer bookingId){

        String response = bookingService.makePayment(bookingId);

        return ResponseEntity.ok(response);
    }
}
