package com.miguelpro324.backend_api.enrollment.spi;

import com.miguelpro324.backend_api.enrollment.core.EnrollmentDetail;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnrollmentDetailRepository extends JpaRepository<EnrollmentDetail, Integer> {

  java.util.List<EnrollmentDetail> findByEnrollmentHeader_IdMatricula(Integer idMatricula);
}
