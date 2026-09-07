package com.miguelpro324.backend_api.academic.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "maeescuelaprofesional")
public class ProfessionalSchool {

  @Id
  @Column(name = "cod_ep", nullable = false, updatable = false)
  private Integer codEp;

  @Column(name = "nombre_escuela", nullable = false, length = 255)
  private String nombreEscuela;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_area", referencedColumnName = "id_area")
  private AcademicArea academicArea;

  protected ProfessionalSchool() {
  }

  public ProfessionalSchool(Integer codEp, String nombreEscuela, AcademicArea academicArea) {
    this.codEp = codEp;
    this.nombreEscuela = nombreEscuela;
    this.academicArea = academicArea;
  }

  public Integer getCodEp() {
    return codEp;
  }

  public void setCodEp(Integer codEp) {
    this.codEp = codEp;
  }

  public String getNombreEscuela() {
    return nombreEscuela;
  }

  public void setNombreEscuela(String nombreEscuela) {
    this.nombreEscuela = nombreEscuela;
  }

  public AcademicArea getAcademicArea() {
    return academicArea;
  }

  public void setAcademicArea(AcademicArea academicArea) {
    this.academicArea = academicArea;
  }
}
