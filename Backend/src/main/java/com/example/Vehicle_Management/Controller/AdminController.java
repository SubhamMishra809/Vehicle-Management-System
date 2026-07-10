package com.example.Vehicle_Management.Controller;

import com.example.Vehicle_Management.Model.Role;
import com.example.Vehicle_Management.Model.User;
import com.example.Vehicle_Management.Model.Vehicle;
import com.example.Vehicle_Management.Model.VehicleStatus;
import com.example.Vehicle_Management.Repository.UserRepo;
import com.example.Vehicle_Management.Service.VehicleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/admin")
@CrossOrigin(origins = "http://localhost:5173/")
public class AdminController {

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Autowired
    private VehicleService vehicleService;

    // IT IS USE TO CREATE A NEW ADMIN
    @PostMapping("/create-admin")
    @PreAuthorize("hasRole('ADMIN')")
    public User createAdmin(@RequestBody User user){
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole(Role.ADMIN);
        return userRepo.save(user);
    }
    // IT USE TO MAKE A USER AS ADMIN
    @PutMapping("/update-user/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public String makeAdmin(@PathVariable Integer id) {

        User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setRole(Role.ADMIN);
        userRepo.save(user);
        return "User promoted to admin";
    }
    // TO ADD NEW VEHICLE
    @PostMapping("/add-vehicle")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Vehicle> addVehicle(@RequestPart Vehicle vehicle,@RequestPart MultipartFile imageFile) throws IOException {
        Vehicle newvehicle = vehicleService.addVehicle(vehicle,imageFile);
        return new ResponseEntity<>(newvehicle, HttpStatus.OK);
    }
    // TO SEE ALL USER
    @GetMapping("/all-users")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<User>> getAllUsers(){
        List<User> users = userRepo.findAll();
        return new ResponseEntity<>(users, HttpStatus.OK);
    }
    // ADMIN CAN UPDATE HIS PROFILE
    @PutMapping("/update-profile/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<User> updateAdminProfile(@PathVariable Integer id, @RequestBody User updatedUser){
        User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("Admin not found"));
        user.setName(updatedUser.getName());
        user.setPhone(updatedUser.getPhone());
        user.setAddress(updatedUser.getAddress());
        userRepo.save(user);
        return new ResponseEntity<>(user, HttpStatus.OK);
    }

    // TO SEE ALL VEHICLE
    @GetMapping("/all-vehicles")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<List<Vehicle>> getAllVehicles(){
        List<Vehicle> vehicles = vehicleService.getAllVehicles();
        return new ResponseEntity<>(vehicles, HttpStatus.OK);
    }

    // GET VEHICLE BUY ID
    @GetMapping("/vehicle/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Vehicle> getVehicleById(@PathVariable Integer id){
        Vehicle vehicle = vehicleService.getVehicleById(id);
        return new ResponseEntity<>(vehicle, HttpStatus.OK);
    }

    // FOR UPDATE VEHICLE-STATUS  (INSTEAD OF DELETE A VEHICLE USE THIS)
    @PutMapping("/update-vehicle-status/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Vehicle> updateVehicleStatus(
            @PathVariable Integer id,
            @RequestParam VehicleStatus status){

        Vehicle vehicle = vehicleService.updateVehicleStatus(id, status);

        return new ResponseEntity<>(vehicle, HttpStatus.OK);
    }

    // FOR BLOCK A USER
    @PutMapping("/block-user/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> blockUser(@PathVariable Integer id){
        User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(false);
        userRepo.save(user);
        return new ResponseEntity<>("User Blocked Successfully", HttpStatus.OK);
    }

    // FOR UNBLOCK A USER
    @PutMapping("/unblock-user/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<String> unblockUser(@PathVariable Integer id){
        User user = userRepo.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        user.setActive(true);
        userRepo.save(user);
        return new ResponseEntity<>("User Unblocked Successfully", HttpStatus.OK);
    }

    // IT IS USE FOR UPDATE VEHICLE
    @PutMapping("/update-vehicle/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Vehicle> updateVehicle(@PathVariable Integer id, @RequestBody Vehicle updatedVehicle){
        Vehicle vehicle = vehicleService.updateVehicle(id, updatedVehicle);
        return new ResponseEntity<>(vehicle, HttpStatus.OK);
    }

    @PutMapping("/update-vehicle-image/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Vehicle> updateVehicleImage(@PathVariable Integer id,@RequestPart MultipartFile image) throws IOException {

        Vehicle newVehicle = vehicleService.updateImage(id,image);
        return new ResponseEntity<>(newVehicle, HttpStatus.OK);
    }


    @GetMapping("/add")
    @PreAuthorize("hasRole('ADMIN')")
    public String demo(){
        return "admin";
    }

}
