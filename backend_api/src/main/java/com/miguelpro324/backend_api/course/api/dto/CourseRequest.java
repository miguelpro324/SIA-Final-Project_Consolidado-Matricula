package com.miguelpro324.backend_api.course.api.dto;

import java.math.BigDecimal;

public record CourseRequest(Integer codAsignatura, String nombre, BigDecimal credTeoria, BigDecimal credPractica) {
}
