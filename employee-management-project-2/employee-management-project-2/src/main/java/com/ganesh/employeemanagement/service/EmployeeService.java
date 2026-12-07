package com.ganesh.employeemanagement.service;

import com.ganesh.employeemanagement.model.Employee;
import com.ganesh.employeemanagement.dto.DashboardStatsDTO;
import java.util.List;

public interface EmployeeService {
    List<Employee> getAll(String search);
    Employee getById(Long id);
    Employee create(Employee employee);
    Employee update(Long id, Employee employee);
    void delete(Long id);
    DashboardStatsDTO getDashboardStats();
}
