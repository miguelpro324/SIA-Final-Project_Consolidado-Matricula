package com.miguelpro324.backend_api.finance.core;

import com.miguelpro324.backend_api.academic.core.Term;
import com.miguelpro324.backend_api.enrollment.core.Student;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.math.BigDecimal;
import java.time.LocalDate;

@Entity
@Table(name = "trsobligacionfinanciera")
public class FinancialObligation {

  @Id
  @Column(name = "id_obligacion", nullable = false, updatable = false)
  private Integer idObligacion;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "cod_estudiante", nullable = false)
  private Student student;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_semestre", nullable = false)
  private Term term;

  @Column(name = "nro_cuota", nullable = false)
  private Integer nroCuota;

  @Column(name = "fecha_vencimiento", insertable = false, updatable = false)
  private LocalDate fechaVencimiento;

  @Column(name = "fecha_pago")
  private LocalDate fechaPago;

  @Column(name = "monto_mora", nullable = false, precision = 10, scale = 2)
  private BigDecimal montoMora;

  @Column(name = "estado_pago", nullable = false, length = 50)
  private String estadoPago;

  public FinancialObligation() {
  }

  public FinancialObligation(Integer idObligacion, Student student, Term term, Integer nroCuota, LocalDate fechaVencimiento, BigDecimal montoMora, String estadoPago) {
    this.idObligacion = idObligacion;
    this.student = student;
    this.term = term;
    this.nroCuota = nroCuota;
    this.fechaVencimiento = fechaVencimiento;
    this.montoMora = montoMora;
    this.estadoPago = estadoPago;
  }

  public Integer getIdObligacion() {
    return idObligacion;
  }

  public void setIdObligacion(Integer idObligacion) {
    this.idObligacion = idObligacion;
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

  public Integer getNroCuota() {
    return nroCuota;
  }

  public void setNroCuota(Integer nroCuota) {
    this.nroCuota = nroCuota;
  }

  public LocalDate getFechaVencimiento() {
    return fechaVencimiento;
  }

  public void setFechaVencimiento(LocalDate fechaVencimiento) {
    this.fechaVencimiento = fechaVencimiento;
  }

  public LocalDate getFechaPago() {
    return fechaPago;
  }

  public void setFechaPago(LocalDate fechaPago) {
    this.fechaPago = fechaPago;
  }

  public BigDecimal getMontoMora() {
    return montoMora;
  }

  public void setMontoMora(BigDecimal montoMora) {
    this.montoMora = montoMora;
  }

  public String getEstadoPago() {
    return estadoPago;
  }

  public void setEstadoPago(String estadoPago) {
    this.estadoPago = estadoPago;
  }
}
