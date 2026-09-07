package com.miguelpro324.backend_api.student.api.dto;

public record StudentRequest(Integer codEstudiante, String nombres, String apellidos, Integer codEp, Integer codCategoria) {
}
