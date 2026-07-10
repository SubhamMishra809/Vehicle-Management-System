package com.example.Vehicle_Management.Repository;

import com.example.Vehicle_Management.Model.Booking;
import com.example.Vehicle_Management.Model.BookingStatus;
import com.example.Vehicle_Management.Model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface BookingRepo extends JpaRepository<Booking, Integer> {

    List<Booking> findByUser(User user);
    List<Booking> findByBookingStatus(
            BookingStatus bookingStatus);

    Long countByBookingStatus(BookingStatus bookingStatus);
}
