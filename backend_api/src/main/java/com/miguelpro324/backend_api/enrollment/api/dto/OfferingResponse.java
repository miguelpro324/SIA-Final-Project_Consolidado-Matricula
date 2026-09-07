package com.miguelpro324.backend_api.enrollment.api.dto;

import java.math.BigDecimal;

public record OfferingResponse(Integer idOferta, Integer codAsignatura, String nombreAsignatura, BigDecimal creditos,
    String grupo, String seccion, Integer idSede, String sede, Integer idSemestre, String semestre) {
}
