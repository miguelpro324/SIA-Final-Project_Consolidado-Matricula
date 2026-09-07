package com.miguelpro324.backend_api.enrollment.core;

import com.miguelpro324.backend_api.academic.core.Term;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.OneToMany;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "trsmatricula_cabecera")
public class EnrollmentHeader {

  @Id
  @Column(name = "id_matricula", nullable = false, updatable = false)
  private Integer idMatricula;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "cod_estudiante", nullable = false)
  private Student student;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_semestre", nullable = false)
  private Term term;

  @Column(name = "tipo_mat", nullable = false, length = 50)
  private String tipoMat;

  @Column(name = "semestre_base", nullable = false)
  private Integer semestreBase;

  @Column(name = "total_creditos", nullable = false, precision = 5, scale = 2)
  private BigDecimal totalCreditos;

  @OneToMany(mappedBy = "enrollmentHeader", fetch = FetchType.LAZY, cascade = jakarta.persistence.CascadeType.ALL, orphanRemoval = true)
  private List<EnrollmentDetail> details = new ArrayList<>();

  public EnrollmentHeader() {
  }

  public EnrollmentHeader(Integer idMatricula, Student student, Term term, String tipoMat, Integer semestreBase, BigDecimal totalCreditos) {
    this.idMatricula = idMatricula;
    this.student = student;
    this.term = term;
    this.tipoMat = tipoMat;
    this.semestreBase = semestreBase;
    this.totalCreditos = totalCreditos;
  }

  public Integer getIdMatricula() {
    return idMatricula;
  }

  public void setIdMatricula(Integer idMatricula) {
    this.idMatricula = idMatricula;
  }

  public Student getStudent() {
    return student;
  }

  public void setStudent(Student student) {
    this.student = student;
  }

  public Term getTerm() {
    return term;
  }

  public void setTerm(Term term) {
    this.term = term;
  }

  public String getTipoMat() {
    return tipoMat;
  }

  public void setTipoMat(String tipoMat) {
    this.tipoMat = tipoMat;
  }

  public Integer getSemestreBase() {
    return semestreBase;
  }

  public void setSemestreBase(Integer semestreBase) {
    this.semestreBase = semestreBase;
  }

  public BigDecimal getTotalCreditos() {
    return totalCreditos;
  }

  public void setTotalCreditos(BigDecimal totalCreditos) {
    this.totalCreditos = totalCreditos;
  }

  public List<EnrollmentDetail> getDetails() {
    return details;
  }

  public void addDetail(EnrollmentDetail detail) {
    details.add(detail);
    detail.setEnrollmentHeader(this);
  }
}
