package com.example.Vehicle_Management.Service;

import com.example.Vehicle_Management.Model.Vehicle;
import com.example.Vehicle_Management.Model.VehicleType;
import com.example.Vehicle_Management.Repository.VehicleRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class VehicleServiceUser {

    @Autowired
    private VehicleRepo vehicleRepo;


    public List<Vehicle> getAllVehicles() {
        return vehicleRepo.findAll();
    }

    public Vehicle getVehicleById(Integer id) {
        return  vehicleRepo.findById(id).orElseThrow(() -> new RuntimeException("Vehicle not found"));
    }

    public List<Vehicle> getVehiclesByCity(String city) {
        return vehicleRepo.findByCity(city);
    }

    public List<Vehicle> getVehicleByType(VehicleType vehicleType) {
        return vehicleRepo.findByVehicleType(vehicleType);
    }
}
