package com.miguelpro324.backend_api.enrollment.spi;

import com.miguelpro324.backend_api.enrollment.core.AcademicOffering;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AcademicOfferingRepository extends JpaRepository<AcademicOffering, Integer> {

  java.util.List<AcademicOffering> findByTerm_IdSemestre(Integer idSemestre);

  long countByTerm_IdSemestre(Integer idSemestre);
}
