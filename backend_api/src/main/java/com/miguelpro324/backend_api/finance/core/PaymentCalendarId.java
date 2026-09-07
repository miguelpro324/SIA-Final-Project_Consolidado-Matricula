package com.miguelpro324.backend_api.finance.core;

import jakarta.persistence.Column;
import jakarta.persistence.Embeddable;

import java.io.Serializable;
import java.util.Objects;

@Embeddable
public class PaymentCalendarId implements Serializable {

  @Column(name = "id_semestre", nullable = false)
  private Integer idSemestre;

  @Column(name = "nro_cuota", nullable = false)
  private Integer nroCuota;

  public PaymentCalendarId() {
  }

  public PaymentCalendarId(Integer idSemestre, Integer nroCuota) {
    this.idSemestre = idSemestre;
    this.nroCuota = nroCuota;
  }

  public Integer getIdSemestre() {
    return idSemestre;
  }

  public void setIdSemestre(Integer idSemestre) {
    this.idSemestre = idSemestre;
  }

  public Integer getNroCuota() {
    return nroCuota;
  }

  public void setNroCuota(Integer nroCuota) {
    this.nroCuota = nroCuota;
  }

  @Override
  public boolean equals(Object o) {
    if (this == o) {
      return true;
    }
    if (o == null || getClass() != o.getClass()) {
      return false;
    }
    PaymentCalendarId that = (PaymentCalendarId) o;
    return Objects.equals(idSemestre, that.idSemestre) && Objects.equals(nroCuota, that.nroCuota);
  }

  @Override
  public int hashCode() {
    return Objects.hash(idSemestre, nroCuota);
  }
}
