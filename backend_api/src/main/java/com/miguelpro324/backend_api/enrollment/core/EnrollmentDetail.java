package com.miguelpro324.backend_api.enrollment.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

@Entity
@Table(name = "trsmatricula_detalle")
public class EnrollmentDetail {

  @Id
  @Column(name = "id_detalle", nullable = false, updatable = false)
  private Integer idDetalle;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_matricula", nullable = false)
  @com.fasterxml.jackson.annotation.JsonIgnore
  private EnrollmentHeader enrollmentHeader;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_oferta", nullable = false)
  private AcademicOffering academicOffering;

  @Column(name = "vez", nullable = false)
  private Integer vez;

  @Column(name = "convalidacion", nullable = false)
  private Boolean convalidacion;

  public EnrollmentDetail() {
  }

  public EnrollmentDetail(Integer idDetalle, EnrollmentHeader enrollmentHeader, AcademicOffering academicOffering, Integer vez, Boolean convalidacion) {
    this.idDetalle = idDetalle;
    this.enrollmentHeader = enrollmentHeader;
    this.academicOffering = academicOffering;
    this.vez = vez;
    this.convalidacion = convalidacion;
  }

  public Integer getIdDetalle() {
    return idDetalle;
  }

  public void setIdDetalle(Integer idDetalle) {
    this.idDetalle = idDetalle;
  }

  public EnrollmentHeader getEnrollmentHeader() {
    return enrollmentHeader;
  }

  public void setEnrollmentHeader(EnrollmentHeader enrollmentHeader) {
    this.enrollmentHeader = enrollmentHeader;
  }

  public AcademicOffering getAcademicOffering() {
    return academicOffering;
  }

  public void setAcademicOffering(AcademicOffering academicOffering) {
    this.academicOffering = academicOffering;
  }

  public Integer getVez() {
    return vez;
  }

  public void setVez(Integer vez) {
    this.vez = vez;
  }

  public Boolean getConvalidacion() {
    return convalidacion;
  }

  public void setConvalidacion(Boolean convalidacion) {
    this.convalidacion = convalidacion;
  }
}
