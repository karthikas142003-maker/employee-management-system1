package com.ganesh.employeemanagement.service;

import com.ganesh.employeemanagement.dto.DashboardStatsDTO;
import com.ganesh.employeemanagement.exception.ResourceNotFoundException;
import com.ganesh.employeemanagement.model.Employee;
import com.ganesh.employeemanagement.repository.EmployeeRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class EmployeeServiceImpl implements EmployeeService {
    private final EmployeeRepository repository;
    public EmployeeServiceImpl(EmployeeRepository repository) { this.repository = repository; }

    @Override @Transactional(readOnly = true)
    public List<Employee> getAll(String search) {
        return search == null || search.isBlank()
                ? repository.findAll(org.springframework.data.domain.Sort.by(org.springframework.data.domain.Sort.Direction.DESC, "empno"))
                : repository.search(search.trim());
    }
    @Override @Transactional(readOnly = true)
    public Employee getById(Long id) {
        if (id == null || id < 1) throw new IllegalArgumentException("Employee ID must be a positive number.");
        return repository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Employee " + id + " was not found."));
    }
    @Override public Employee create(Employee employee) {
        employee.setEmpno(null);
        return repository.save(employee);
    }
    @Override public Employee update(Long id, Employee input) {
        Employee existing = getById(id);
        existing.setEmpName(input.getEmpName());
        existing.setGender(input.getGender());
        existing.setDoj(input.getDoj());
        existing.setBsalary(input.getBsalary());
        return repository.save(existing);
    }
    @Override public void delete(Long id) { repository.delete(getById(id)); }
    @Override @Transactional(readOnly = true)
    public DashboardStatsDTO getDashboardStats() {
        return new DashboardStatsDTO(repository.count(), repository.countByGender("Male"),
                repository.countByGender("Female"), repository.countByGender("Other"),
                repository.totalSalary(), repository.findTop5ByOrderByEmpnoDesc());
    }
}
