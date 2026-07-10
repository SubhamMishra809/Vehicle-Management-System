package com.example.Vehicle_Management.Service;

import com.example.Vehicle_Management.Model.Vehicle;
import com.example.Vehicle_Management.Model.VehicleStatus;
import com.example.Vehicle_Management.Repository.VehicleRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@Service
public class VehicleService {

    @Autowired
    private VehicleRepo vehicleRepo;

    public Vehicle addVehicle(Vehicle vehicle,MultipartFile image) throws IOException {

        Vehicle newvehicle = new Vehicle();

        newvehicle.setRegistrationNumber(vehicle.getRegistrationNumber());
        newvehicle.setBrand(vehicle.getBrand());
        newvehicle.setModel(vehicle.getModel());
        newvehicle.setVariant(vehicle.getVariant());
        newvehicle.setVehicleType(vehicle.getVehicleType());
        newvehicle.setColor(vehicle.getColor());
        newvehicle.setFuelType(vehicle.getFuelType());
        newvehicle.setTransmissionType(vehicle.getTransmissionType());
        newvehicle.setSeatingCapacity(vehicle.getSeatingCapacity());
        newvehicle.setMileage(vehicle.getMileage());
        newvehicle.setVehicleStatus(vehicle.getVehicleStatus());
        newvehicle.setRentalPricePerDay(vehicle.getRentalPricePerDay());
        newvehicle.setDescription(vehicle.getDescription());

        newvehicle.setImageName(image.getOriginalFilename());
        newvehicle.setImageType(image.getContentType());
        newvehicle.setImageData(image.getBytes());

        newvehicle.setIsActive(true);
        newvehicle.setAvailableForRent(true);

        newvehicle.setPurchaseDate(vehicle.getPurchaseDate());
        newvehicle.setInsuranceExpiryDate(vehicle.getInsuranceExpiryDate());
        newvehicle.setLastServiceDate(vehicle.getLastServiceDate());

        newvehicle.setArea(vehicle.getArea());
        newvehicle.setCity(vehicle.getCity());

        return vehicleRepo.save(newvehicle);
    }

    public List<Vehicle> getAllVehicles() {
        return vehicleRepo.findAll();
    }

    public Vehicle getVehicleById(Integer id) {
        return vehicleRepo.findById(id).orElseThrow(() ->
                new RuntimeException(
                        "Vehicle not found"
                ));
    }


    public Vehicle updateVehicleStatus(Integer id, VehicleStatus status) {
        Vehicle vehicle = vehicleRepo.findById(id).orElseThrow(() ->
                new RuntimeException(
                        "Vehicle not found"
                ));
        vehicle.setVehicleStatus(status);
        return vehicleRepo.save(vehicle);
    }

    public Vehicle updateVehicle(Integer id, Vehicle vehicle) {
        Vehicle newvehicle = vehicleRepo.findById(id).orElseThrow(() ->
                new RuntimeException(
                        "Vehicle not found"
                ));
        newvehicle.setBrand(vehicle.getBrand());
        newvehicle.setModel(vehicle.getModel());
        newvehicle.setVariant(vehicle.getVariant());
//        newvehicle.setVehicleType(vehicle.getVehicleType());
        newvehicle.setColor(vehicle.getColor());
//        newvehicle.setFuelType(vehicle.getFuelType());
//        newvehicle.setTransmissionType(vehicle.getTransmissionType());
        newvehicle.setSeatingCapacity(vehicle.getSeatingCapacity());
        newvehicle.setMileage(vehicle.getMileage());
        newvehicle.setVehicleStatus(vehicle.getVehicleStatus());
        newvehicle.setRentalPricePerDay(vehicle.getRentalPricePerDay());
        newvehicle.setDescription(vehicle.getDescription());

        newvehicle.setIsActive(vehicle.getIsActive());
        newvehicle.setAvailableForRent(vehicle.getAvailableForRent());

        newvehicle.setPurchaseDate(vehicle.getPurchaseDate());
        newvehicle.setInsuranceExpiryDate(vehicle.getInsuranceExpiryDate());
        newvehicle.setLastServiceDate(vehicle.getLastServiceDate());

//        newvehicle.setArea(vehicle.getArea());
//        newvehicle.setCity(vehicle.getCity());
        if(vehicle.getCity() != null)
            newvehicle.setCity(vehicle.getCity());

        if(vehicle.getArea() != null)
            newvehicle.setArea(vehicle.getArea());

        if(vehicle.getFuelType() != null)
            newvehicle.setFuelType(vehicle.getFuelType());

        if(vehicle.getVehicleType() != null)
            newvehicle.setVehicleType(vehicle.getVehicleType());

        if(vehicle.getTransmissionType() != null)
            newvehicle.setTransmissionType(vehicle.getTransmissionType());

        return vehicleRepo.save(newvehicle);
    }

    public Vehicle updateImage(Integer id, MultipartFile image) throws IOException {

        Vehicle newvehicle = vehicleRepo.findById(id).orElseThrow(() ->
                new RuntimeException("Vehicle not found"));

        newvehicle.setImageName(image.getOriginalFilename());
        newvehicle.setImageType(image.getContentType());
        newvehicle.setImageData(image.getBytes());

        return vehicleRepo.save(newvehicle);

    }


}
