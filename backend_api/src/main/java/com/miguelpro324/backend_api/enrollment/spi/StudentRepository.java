package com.miguelpro324.backend_api.enrollment.spi;

import com.miguelpro324.backend_api.enrollment.core.Student;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StudentRepository extends JpaRepository<Student, Integer> {
}
