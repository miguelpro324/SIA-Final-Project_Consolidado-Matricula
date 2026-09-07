package com.miguelpro324.backend_api.finance.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "maeconceptopago")
public class PaymentConcept {

  @Id
  @Column(name = "id_concepto", nullable = false, updatable = false)
  private Integer idConcepto;

  @Column(name = "descripcion", nullable = false, length = 255)
  private String descripcion;

  @Column(name = "tipo_calculo", nullable = false, length = 50)
  private String tipoCalculo;

  public PaymentConcept() {
  }

  public PaymentConcept(Integer idConcepto, String descripcion, String tipoCalculo) {
    this.idConcepto = idConcepto;
    this.descripcion = descripcion;
    this.tipoCalculo = tipoCalculo;
  }

  public Integer getIdConcepto() {
    return idConcepto;
  }

  public void setIdConcepto(Integer idConcepto) {
    this.idConcepto = idConcepto;
  }

  public String getDescripcion() {
    return descripcion;
  }

  public void setDescripcion(String descripcion) {
    this.descripcion = descripcion;
  }

  public String getTipoCalculo() {
    return tipoCalculo;
  }

  public void setTipoCalculo(String tipoCalculo) {
    this.tipoCalculo = tipoCalculo;
  }
}
