package com.miguelpro324.backend_api.enrollment.api;

import com.fasterxml.jackson.annotation.JsonAlias;

import java.util.List;

public record EnrollmentRequest(@JsonAlias("studentID") Integer studentId,
    Integer termId,
    List<Integer> offeringIds,
    String tipoMat) {
}
