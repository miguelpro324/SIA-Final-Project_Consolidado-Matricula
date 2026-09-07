package com.miguelpro324.backend_api.enrollment.spi;

import com.miguelpro324.backend_api.enrollment.core.EnrollmentHeader;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnrollmentHeaderRepository extends JpaRepository<EnrollmentHeader, Integer> {

  java.util.List<EnrollmentHeader> findByStudent_CodEstudiante(Integer codEstudiante);

  java.util.Optional<EnrollmentHeader> findTopByStudent_CodEstudianteAndTerm_IdSemestreOrderByIdMatriculaDesc(Integer codEstudiante, Integer idSemestre);

  long countByTerm_IdSemestre(Integer idSemestre);
}
