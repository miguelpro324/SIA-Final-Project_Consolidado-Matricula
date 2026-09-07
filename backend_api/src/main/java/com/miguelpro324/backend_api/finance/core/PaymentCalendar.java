package com.miguelpro324.backend_api.finance.core;

import com.miguelpro324.backend_api.academic.core.Term;

import jakarta.persistence.Column;
import jakarta.persistence.EmbeddedId;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.MapsId;
import jakarta.persistence.Table;

import java.time.LocalDate;

@Entity
@Table(name = "cfgcalendariopagos")
public class PaymentCalendar {

  @EmbeddedId
  private PaymentCalendarId id;

  @ManyToOne(fetch = FetchType.LAZY)
  @MapsId("idSemestre")
  @JoinColumn(name = "id_semestre", referencedColumnName = "id_semestre")
  private Term term;

  @Column(name = "fecha_vencimiento", nullable = false)
  private LocalDate fechaVencimiento;

  public PaymentCalendar() {
  }

  public PaymentCalendar(PaymentCalendarId id, Term term, LocalDate fechaVencimiento) {
    this.id = id;
    this.term = term;
    this.fechaVencimiento = fechaVencimiento;
  }

  public PaymentCalendarId getId() {
    return id;
  }

  public void setId(PaymentCalendarId id) {
    this.id = id;
  }

  public Term getTerm() {
    return term;
  }

  public void setTerm(Term term) {
    this.term = term;
  }

  public LocalDate getFechaVencimiento() {
    return fechaVencimiento;
  }

  public void setFechaVencimiento(LocalDate fechaVencimiento) {
    this.fechaVencimiento = fechaVencimiento;
  }
}
