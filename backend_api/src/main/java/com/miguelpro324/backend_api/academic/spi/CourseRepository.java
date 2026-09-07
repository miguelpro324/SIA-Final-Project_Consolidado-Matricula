package com.miguelpro324.backend_api.academic.spi;

import com.miguelpro324.backend_api.academic.core.Course;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CourseRepository extends JpaRepository<Course, Integer> {
}
