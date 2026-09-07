package com.miguelpro324.backend_api.enrollment.api.dto;

import com.miguelpro324.backend_api.enrollment.core.EnrollmentHeader;

import java.math.BigDecimal;

public record EnrollmentListResponse(Integer idMatricula, Integer codEstudiante, String nombresEstudiante,
    String apellidosEstudiante, String semestre, BigDecimal totalCreditos) {

  public static EnrollmentListResponse from(EnrollmentHeader header) {
    String apellidos = (header.getStudent().getApellidoPaterno() == null ? "" : header.getStudent().getApellidoPaterno())
        + (header.getStudent().getApellidoMaterno() == null || header.getStudent().getApellidoMaterno().isBlank() ? ""
            : " " + header.getStudent().getApellidoMaterno());
    return new EnrollmentListResponse(
        header.getIdMatricula(),
        header.getStudent().getCodEstudiante(),
        header.getStudent().getNombres(),
        apellidos.trim(),
        header.getTerm().getDenominacion(),
        header.getTotalCreditos());
  }
}
