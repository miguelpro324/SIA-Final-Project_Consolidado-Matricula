package com.miguelpro324.backend_api.enrollment.core;

import com.miguelpro324.backend_api.academic.core.Course;
import com.miguelpro324.backend_api.academic.core.Term;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "trsofertaacademica")
public class AcademicOffering {

  @Id
  @Column(name = "id_oferta", nullable = false, updatable = false)
  private Integer idOferta;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "cod_asignatura", nullable = false)
  private Course course;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_semestre", nullable = false)
  private Term term;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_sede", nullable = false)
  private Campus campus;

  @Column(name = "seccion", nullable = false, length = 50)
  private String seccion;

  @Column(name = "grupo", nullable = false, length = 50)
  private String grupo;

  public AcademicOffering() {
  }

  public AcademicOffering(Integer idOferta, Course course, Term term, Campus campus, String seccion, String grupo) {
    this.idOferta = idOferta;
    this.course = course;
    this.term = term;
    this.campus = campus;
    this.seccion = seccion;
    this.grupo = grupo;
  }

  public Integer getIdOferta() {
    return idOferta;
  }

  public void setIdOferta(Integer idOferta) {
    this.idOferta = idOferta;
  }

  public Course getCourse() {
    return course;
  }

  public void setCourse(Course course) {
    this.course = course;
  }

  public Term getTerm() {
    return term;
  }

  public void setTerm(Term term) {
    this.term = term;
  }

  public Campus getCampus() {
    return campus;
  }

  public void setCampus(Campus campus) {
    this.campus = campus;
  }

  public String getSeccion() {
    return seccion;
  }

  public void setSeccion(String seccion) {
    this.seccion = seccion;
  }

  public String getGrupo() {
    return grupo;
  }

  public void setGrupo(String grupo) {
    this.grupo = grupo;
  }
}
