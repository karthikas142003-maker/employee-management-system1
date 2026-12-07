package com.ganesh.employeemanagement.controller;

import com.ganesh.employeemanagement.dto.DashboardStatsDTO;
import com.ganesh.employeemanagement.service.EmployeeService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {
    private final EmployeeService service;
    public DashboardController(EmployeeService service) { this.service = service; }
    @GetMapping("/stats") public DashboardStatsDTO stats() { return service.getDashboardStats(); }
}
