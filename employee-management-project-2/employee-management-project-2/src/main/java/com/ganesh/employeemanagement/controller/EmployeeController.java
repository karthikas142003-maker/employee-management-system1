package com.ganesh.employeemanagement.controller;

import com.ganesh.employeemanagement.model.Employee;
import com.ganesh.employeemanagement.service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/employees")
public class EmployeeController {
    private final EmployeeService service;
    public EmployeeController(EmployeeService service) { this.service = service; }

    @GetMapping public List<Employee> all(@RequestParam(required = false) String search) { return service.getAll(search); }
    @GetMapping("/{id}") public Employee byId(@PathVariable Long id) { return service.getById(id); }
    @PostMapping public ResponseEntity<Employee> create(@Valid @RequestBody Employee employee) {
        return ResponseEntity.status(HttpStatus.CREATED).body(service.create(employee));
    }
    @PutMapping("/{id}") public Employee update(@PathVariable Long id, @Valid @RequestBody Employee employee) {
        return service.update(id, employee);
    }
    @DeleteMapping("/{id}") public ResponseEntity<Void> delete(@PathVariable Long id) {
        service.delete(id); return ResponseEntity.noContent().build();
    }
}
