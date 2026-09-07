package com.miguelpro324.backend_api.enrollment.api.dto;

import com.miguelpro324.backend_api.student.api.dto.StudentResponse;

import java.util.List;

public record EnrollmentFormResponse(Integer idMatricula, StudentResponse student, Integer termId, String termLabel,
    String tipoMat, List<Integer> offeringIds) {
}
