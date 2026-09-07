package com.miguelpro324.backend_api.enrollment.api.dto;

import java.math.BigDecimal;

public record EnrollmentDetailResponse(Integer idDetalle, Integer idOferta, Integer codAsignatura, String nombreAsignatura,
    BigDecimal creditos, String grupo, String seccion, String sede) {
}
