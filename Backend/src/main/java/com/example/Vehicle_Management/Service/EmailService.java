package com.example.Vehicle_Management.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    @Autowired
    private JavaMailSender mailSender;

    public void sendBookingConfirmation(
            String email,
            String customerName,
            String bookingNumber) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(email);
        message.setSubject("Booking Confirmed");

        message.setText(
                "Hello " + customerName + ",\n\n" +
                        "Great news! Your vehicle booking has been confirmed.\n\n" +
                        "Booking Number: " + bookingNumber + "\n" +
                        "Status: CONFIRMED\n\n" +
                        "Please keep this booking number for future reference.\n\n" +
                        "Thank you for choosing our service.\n\n" +
                        "Vehicle Rental Management Team"
        );

        mailSender.send(message);
    }

    public void sendBookingCompleted(
            String email,
            String name,
            String bookingNumber) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(email);
        message.setSubject("Booking Completed");

        message.setText(
                "Hello " + name + ",\n\n" +
                        "Your booking with Booking Number: "
                        + bookingNumber +
                        " has been completed successfully.\n\n" +
                        "Thank you for using our Vehicle Rental Service.\n\n" +
                        "Regards,\nVehicle Rental Team"
        );

        mailSender.send(message);
    }

    public void sendBookingCancelled(
            String email,
            String name,
            String bookingNumber) {

        SimpleMailMessage message = new SimpleMailMessage();

        message.setTo(email);
        message.setSubject("Booking Cancelled");

        message.setText(
                "Hello " + name + ",\n\n" +
                        "Your booking (" + bookingNumber + ") has been cancelled.\n\n" +
                        "If this was not expected, please contact support.\n\n" +
                        "Regards,\nVehicle Rental Team"
        );

        mailSender.send(message);
    }
    public void sendPaymentSuccess(
            String email,
            String bookingNumber,
            Double amount){

        SimpleMailMessage message =
                new SimpleMailMessage();

        message.setTo(email);

        message.setSubject(
                "Payment Successful");

        message.setText(
                "Payment for Booking "
                        + bookingNumber +
                        " of Rs." +
                        amount +
                        " was successful."
        );

        mailSender.send(message);
    }
}
