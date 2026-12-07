package com.ganesh.employeemanagement.repository;

import com.ganesh.employeemanagement.model.Employee;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import java.math.BigDecimal;
import java.util.List;

public interface EmployeeRepository extends JpaRepository<Employee, Long> {
    List<Employee> findByEmpNameContainingIgnoreCaseOrderByEmpnoDesc(String name);
    @Query("select e from Employee e where cast(e.empno as string) like concat('%', :term, '%') or lower(e.empName) like lower(concat('%', :term, '%')) order by e.empno desc")
    List<Employee> search(@Param("term") String term);
    long countByGender(String gender);
    @Query("select coalesce(sum(e.bsalary), 0) from Employee e")
    BigDecimal totalSalary();
    List<Employee> findTop5ByOrderByEmpnoDesc();
}
