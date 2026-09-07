package com.miguelpro324.backend_api.academic.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "maesemestre")
public class Term {

  @Id
  @Column(name = "id_semestre", nullable = false, updatable = false)
  private Integer idSemestre;

  @Column(name = "denominacion", nullable = false, length = 100)
  private String denominacion;

  public Term() {
  }

  public Term(Integer idSemestre, String denominacion) {
    this.idSemestre = idSemestre;
    this.denominacion = denominacion;
  }

  public Integer getIdSemestre() {
    return idSemestre;
  }

  public void setIdSemestre(Integer idSemestre) {
    this.idSemestre = idSemestre;
  }

  public String getDenominacion() {
    return denominacion;
  }

  public void setDenominacion(String denominacion) {
    this.denominacion = denominacion;
  }
}
