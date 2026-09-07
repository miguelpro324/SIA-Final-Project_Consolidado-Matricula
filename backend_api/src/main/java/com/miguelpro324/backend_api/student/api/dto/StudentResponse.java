package com.miguelpro324.backend_api.student.api.dto;

import com.miguelpro324.backend_api.enrollment.core.Student;

public record StudentResponse(Integer codEstudiante, String nombres, String apellidos, String fullName,
    Integer codEp, String escuela, Integer codCategoria, String categoria) {

  public static StudentResponse from(Student student) {
    String apellidos = (student.getApellidoPaterno() == null ? "" : student.getApellidoPaterno())
        + (student.getApellidoMaterno() == null || student.getApellidoMaterno().isBlank() ? "" : " " + student.getApellidoMaterno());
    String fullName = (apellidos + ", " + student.getNombres()).replaceAll("^,\\s*", "").trim();

    return new StudentResponse(
        student.getCodEstudiante(),
        student.getNombres(),
        apellidos.trim(),
        fullName,
        student.getProfessionalSchool().getCodEp(),
        student.getProfessionalSchool().getNombreEscuela(),
        student.getCategory().getCodCategoria(),
        student.getCategory().getNombreCategoria());
  }
}
