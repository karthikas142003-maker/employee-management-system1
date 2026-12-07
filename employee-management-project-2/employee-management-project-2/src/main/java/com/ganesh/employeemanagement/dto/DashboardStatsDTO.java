package com.ganesh.employeemanagement.dto;

import com.ganesh.employeemanagement.model.Employee;
import java.math.BigDecimal;
import java.util.List;

public record DashboardStatsDTO(long totalEmployees, long maleEmployees, long femaleEmployees,
                                long otherEmployees, BigDecimal totalSalaryExpenditure,
                                List<Employee> recentlyAddedEmployees) {}
