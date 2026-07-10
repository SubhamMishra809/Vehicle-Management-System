package com.example.Vehicle_Management.Repository;

import com.example.Vehicle_Management.Model.Vehicle;
import com.example.Vehicle_Management.Model.VehicleStatus;
import com.example.Vehicle_Management.Model.VehicleType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface VehicleRepo extends JpaRepository<Vehicle,Integer> {

    Long countByVehicleStatus(VehicleStatus status);

    List<Vehicle> findByCity(String city);

    List<Vehicle> findByVehicleType(VehicleType vehicleType);
}
