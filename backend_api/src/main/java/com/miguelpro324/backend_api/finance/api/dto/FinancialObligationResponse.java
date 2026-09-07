package com.miguelpro324.backend_api.finance.api.dto;

import com.miguelpro324.backend_api.finance.core.FinancialObligation;

import java.math.BigDecimal;
import java.time.LocalDate;

public record FinancialObligationResponse(Integer idObligacion, Integer codEstudiante, String nombresEstudiante,
    String apellidosEstudiante, Integer nroCuota, String semestre, BigDecimal monto, BigDecimal mora,
    LocalDate fechaVencimiento, String estadoPago, LocalDate fechaPago) {

  public static FinancialObligationResponse from(FinancialObligation obligation) {
    String apellidos = (obligation.getStudent().getApellidoPaterno() == null ? "" : obligation.getStudent().getApellidoPaterno())
        + (obligation.getStudent().getApellidoMaterno() == null || obligation.getStudent().getApellidoMaterno().isBlank() ? ""
            : " " + obligation.getStudent().getApellidoMaterno());
    return new FinancialObligationResponse(
        obligation.getIdObligacion(),
        obligation.getStudent().getCodEstudiante(),
        obligation.getStudent().getNombres(),
        apellidos.trim(),
        obligation.getNroCuota(),
        obligation.getTerm().getDenominacion(),
        obligation.getMontoMora(),
        BigDecimal.ZERO.setScale(2),
        obligation.getFechaVencimiento(),
        obligation.getEstadoPago(),
        obligation.getFechaPago());
  }
}
