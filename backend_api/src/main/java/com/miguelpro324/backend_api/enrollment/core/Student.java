package com.miguelpro324.backend_api.enrollment.core;

import com.miguelpro324.backend_api.academic.core.ProfessionalSchool;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "maeestudiante")
public class Student {

  @Id
  @Column(name = "cod_estudiante", nullable = false, updatable = false)
  private Integer codEstudiante;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "cod_ep", nullable = false)
  private ProfessionalSchool professionalSchool;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "cod_categoria", nullable = false)
  private Category category;

  @Column(name = "apellido_paterno", length = 100)
  private String apellidoPaterno;

  @Column(name = "apellido_materno", length = 100)
  private String apellidoMaterno;

  @Column(name = "nombres", length = 150)
  private String nombres;

  @Column(name = "apellidos_nombres", insertable = false, updatable = false)
  private String apellidosNombres;

  public Student() {
  }

  public Student(Integer codEstudiante, ProfessionalSchool professionalSchool, Category category, String apellidoPaterno, String apellidoMaterno, String nombres) {
    this.codEstudiante = codEstudiante;
    this.professionalSchool = professionalSchool;
    this.category = category;
    this.apellidoPaterno = apellidoPaterno;
    this.apellidoMaterno = apellidoMaterno;
    this.nombres = nombres;
  }

  public Integer getCodEstudiante() {
    return codEstudiante;
  }

  public void setCodEstudiante(Integer codEstudiante) {
    this.codEstudiante = codEstudiante;
  }

  public ProfessionalSchool getProfessionalSchool() {
    return professionalSchool;
  }

  public void setProfessionalSchool(ProfessionalSchool professionalSchool) {
    this.professionalSchool = professionalSchool;
  }

  public Category getCategory() {
    return category;
  }

  public void setCategory(Category category) {
    this.category = category;
  }

  public String getApellidoPaterno() {
    return apellidoPaterno;
  }

  public void setApellidoPaterno(String apellidoPaterno) {
    this.apellidoPaterno = apellidoPaterno;
  }

  public String getApellidoMaterno() {
    return apellidoMaterno;
  }

  public void setApellidoMaterno(String apellidoMaterno) {
    this.apellidoMaterno = apellidoMaterno;
  }

  public String getNombres() {
    return nombres;
  }

  public void setNombres(String nombres) {
    this.nombres = nombres;
  }

  public String getApellidosNombres() {
    return apellidosNombres;
  }

  public void setApellidosNombres(String apellidosNombres) {
    this.apellidosNombres = apellidosNombres;
  }
}
