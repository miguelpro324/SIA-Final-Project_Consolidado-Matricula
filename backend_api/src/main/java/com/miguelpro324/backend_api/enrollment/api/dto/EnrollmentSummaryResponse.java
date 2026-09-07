package com.miguelpro324.backend_api.enrollment.api.dto;

import com.miguelpro324.backend_api.academic.core.Term;
import com.miguelpro324.backend_api.student.api.dto.StudentResponse;

import java.math.BigDecimal;
import java.util.List;

public record EnrollmentSummaryResponse(StudentResponse student, Integer termId, String termLabel,
    BigDecimal totalCreditos, List<EnrollmentDetailResponse> details) {

  public static EnrollmentSummaryResponse from(StudentResponse student, Term term, BigDecimal totalCreditos,
      List<EnrollmentDetailResponse> details) {
    return new EnrollmentSummaryResponse(student, term.getIdSemestre(), term.getDenominacion(), totalCreditos, details);
  }
}
