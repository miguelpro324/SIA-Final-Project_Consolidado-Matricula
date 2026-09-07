package com.miguelpro324.backend_api.academic.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "maeareaacademica")
public class AcademicArea {

  @Id
  @Column(name = "id_area", nullable = false, updatable = false)
  private Integer idArea;

  @Column(name = "nombre_area", nullable = false, length = 255)
  private String nombreArea;

  public AcademicArea() {
  }

  public AcademicArea(Integer idArea, String nombreArea) {
    this.idArea = idArea;
    this.nombreArea = nombreArea;
  }

  public Integer getIdArea() {
    return idArea;
  }

  public void setIdArea(Integer idArea) {
    this.idArea = idArea;
  }

  public String getNombreArea() {
    return nombreArea;
  }

  public void setNombreArea(String nombreArea) {
    this.nombreArea = nombreArea;
  }
}
