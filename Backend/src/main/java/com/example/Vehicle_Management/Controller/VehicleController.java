package com.example.Vehicle_Management.Controller;

import com.example.Vehicle_Management.Model.Vehicle;
import com.example.Vehicle_Management.Model.VehicleType;
import com.example.Vehicle_Management.Service.VehicleServiceUser;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/vehicle")
@CrossOrigin(origins = "http://localhost:5173/")
public class VehicleController {

    @Autowired
    private VehicleServiceUser vehicleServiceUser;

    // GET /vehicles
    @GetMapping("/allVehicle")
    public ResponseEntity<List<Vehicle>> getAllVehicles() {
        List<Vehicle> vehicle1 = vehicleServiceUser.getAllVehicles();

        return new ResponseEntity<>(vehicle1, HttpStatus.OK);
    }

    // GET /vehicles/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Vehicle> getVehicleById(@PathVariable Integer id) {
        Vehicle vehicle1 = vehicleServiceUser.getVehicleById(id);
        return new ResponseEntity<>(vehicle1, HttpStatus.OK);
    }

    // GET /vehicles/city/{city}
    @GetMapping("/city/{city}")
    public ResponseEntity<List<Vehicle>> getVehiclesByCity(@PathVariable String city) {
         List<Vehicle> vehicle = vehicleServiceUser.getVehiclesByCity(city);
         return new ResponseEntity<>(vehicle,HttpStatus.OK);
    }

    // GET /vehicles/type/{type}
    @GetMapping("/type/{type}")
    public ResponseEntity<List<Vehicle>> getVehiclesByType(@PathVariable VehicleType type) {
        List<Vehicle> vehicle = vehicleServiceUser.getVehicleByType(type);
        return new ResponseEntity<>(vehicle,HttpStatus.OK);
    }

    @GetMapping("/{id}/image")
    public ResponseEntity<byte[]> getVehicleImage(
            @PathVariable Integer id) {

        Vehicle vehicle = vehicleServiceUser.getVehicleById(id);

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(vehicle.getImageType()))
                .body(vehicle.getImageData());
    }
}
