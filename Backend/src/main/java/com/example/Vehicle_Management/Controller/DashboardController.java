package com.example.Vehicle_Management.Controller;

import com.example.Vehicle_Management.DTO.Dashboard;
import com.example.Vehicle_Management.Service.DashboardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/dashboard")
@CrossOrigin(origins = "http://localhost:5173/")
public class DashboardController {

        @Autowired
        private DashboardService dashboardService;

        @GetMapping
        @PreAuthorize("hasRole('ADMIN')")
        public ResponseEntity<Dashboard> dashboard(){

            Dashboard newDashboard = dashboardService.getDashboardStats();
            return new ResponseEntity<>(newDashboard, HttpStatus.OK);
        }
}
