package com.miguelpro324.backend_api.enrollment.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "maesede")
public class Campus {

  @Id
  @Column(name = "id_sede", nullable = false, updatable = false)
  private Integer idSede;

  @Column(name = "nombre_sede", nullable = false, length = 255)
  private String nombreSede;

  public Campus() {
  }

  public Campus(Integer idSede, String nombreSede) {
    this.idSede = idSede;
    this.nombreSede = nombreSede;
  }

  public Integer getIdSede() {
    return idSede;
  }

  public void setIdSede(Integer idSede) {
    this.idSede = idSede;
  }

  public String getNombreSede() {
    return nombreSede;
  }

  public void setNombreSede(String nombreSede) {
    this.nombreSede = nombreSede;
  }
}
