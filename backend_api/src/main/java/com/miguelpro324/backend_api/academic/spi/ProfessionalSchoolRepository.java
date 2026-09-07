package com.miguelpro324.backend_api.academic.spi;

import com.miguelpro324.backend_api.academic.core.ProfessionalSchool;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProfessionalSchoolRepository extends JpaRepository<ProfessionalSchool, Integer> {
}
