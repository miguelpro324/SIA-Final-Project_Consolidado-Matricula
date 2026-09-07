package com.miguelpro324.backend_api.academic.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

import java.math.BigDecimal;

@Entity
@Table(name = "maeasignatura")
public class Course {

  @Id
  @Column(name = "cod_asignatura", nullable = false, updatable = false)
  private Integer codAsignatura;

  @Column(name = "nombre", nullable = false, length = 255)
  private String nombre;

  @Column(name = "creditos_teo", nullable = false, precision = 4, scale = 2)
  private BigDecimal credTeoria;

  @Column(name = "creditos_pra", nullable = false, precision = 4, scale = 2)
  private BigDecimal credPractica;

  public Course() {
  }

  public Course(Integer codAsignatura, String nombre, BigDecimal credTeoria, BigDecimal credPractica) {
    this.codAsignatura = codAsignatura;
    this.nombre = nombre;
    this.credTeoria = credTeoria;
    this.credPractica = credPractica;
  }

  public Integer getCodAsignatura() {
    return codAsignatura;
  }

  public void setCodAsignatura(Integer codAsignatura) {
    this.codAsignatura = codAsignatura;
  }

  public String getNombre() {
    return nombre;
  }

  public void setNombre(String nombre) {
    this.nombre = nombre;
  }

  public BigDecimal getCredTeoria() {
    return credTeoria;
  }

  public void setCredTeoria(BigDecimal credTeoria) {
    this.credTeoria = credTeoria;
  }

  public BigDecimal getCredPractica() {
    return credPractica;
  }

  public void setCredPractica(BigDecimal credPractica) {
    this.credPractica = credPractica;
  }
}
