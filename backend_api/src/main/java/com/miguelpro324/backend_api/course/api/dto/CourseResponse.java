package com.miguelpro324.backend_api.course.api.dto;

import com.miguelpro324.backend_api.academic.core.Course;

import java.math.BigDecimal;

public record CourseResponse(Integer codAsignatura, String nombre, BigDecimal credTeoria, BigDecimal credPractica, BigDecimal totalCreditos) {

  public static CourseResponse from(Course course) {
    BigDecimal totalCreditos = course.getCredTeoria().add(course.getCredPractica());
    return new CourseResponse(course.getCodAsignatura(), course.getNombre(), course.getCredTeoria(), course.getCredPractica(), totalCreditos);
  }
}
