package com.miguelpro324.backend_api.finance.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "maeplantarifario")
public class TariffPlan {

  @Id
  @Column(name = "id_plan", nullable = false, updatable = false)
  private Integer idPlan;

  @Column(name = "denominacion", nullable = false, length = 255)
  private String denominacion;

  @Column(name = "estado_activo", nullable = false)
  private Boolean estadoActivo;

  public TariffPlan() {
  }

  public TariffPlan(Integer idPlan, String denominacion, Boolean estadoActivo) {
    this.idPlan = idPlan;
    this.denominacion = denominacion;
    this.estadoActivo = estadoActivo;
  }

  public Integer getIdPlan() {
    return idPlan;
  }

  public void setIdPlan(Integer idPlan) {
    this.idPlan = idPlan;
  }

  public String getDenominacion() {
    return denominacion;
  }

  public void setDenominacion(String denominacion) {
    this.denominacion = denominacion;
  }

  public Boolean getEstadoActivo() {
    return estadoActivo;
  }

  public void setEstadoActivo(Boolean estadoActivo) {
    this.estadoActivo = estadoActivo;
  }
}
