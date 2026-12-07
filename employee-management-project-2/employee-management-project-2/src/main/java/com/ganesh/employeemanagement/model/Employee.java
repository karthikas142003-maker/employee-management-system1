package com.ganesh.employeemanagement.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.*;
import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "employee")
public class Employee {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "empno")
    private Long empno;

    @NotBlank(message = "Employee name is required")
    @Size(max = 100, message = "Employee name must not exceed 100 characters")
    @Pattern(regexp = "^[\\p{L}][\\p{L} .'-]*$", message = "Enter a valid employee name")
    @Column(name = "emp_name", nullable = false, length = 100)
    private String empName;

    @NotBlank(message = "Gender is required")
    @Pattern(regexp = "Male|Female|Other", message = "Gender must be Male, Female or Other")
    @Column(nullable = false, length = 10)
    private String gender;

    @NotNull(message = "Date of joining is required")
    @PastOrPresent(message = "Date of joining cannot be in the future")
    @Column(name = "doj", nullable = false)
    private LocalDate doj;

    @NotNull(message = "Basic salary is required")
    @DecimalMin(value = "0.01", message = "Salary must be greater than zero")
    @Digits(integer = 8, fraction = 2, message = "Salary supports up to 8 integer and 2 decimal digits")
    @Column(name = "bsalary", nullable = false, precision = 10, scale = 2)
    private BigDecimal bsalary;

    public Long getEmpno() { return empno; }
    public void setEmpno(Long empno) { this.empno = empno; }
    public String getEmpName() { return empName; }
    public void setEmpName(String empName) { this.empName = empName == null ? null : empName.trim(); }
    public String getGender() { return gender; }
    public void setGender(String gender) { this.gender = gender; }
    public LocalDate getDoj() { return doj; }
    public void setDoj(LocalDate doj) { this.doj = doj; }
    public BigDecimal getBsalary() { return bsalary; }
    public void setBsalary(BigDecimal bsalary) { this.bsalary = bsalary; }
}
