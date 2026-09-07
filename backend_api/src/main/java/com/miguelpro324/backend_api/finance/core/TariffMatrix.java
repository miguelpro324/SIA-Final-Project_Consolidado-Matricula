package com.miguelpro324.backend_api.finance.core;

import com.miguelpro324.backend_api.academic.core.ProfessionalSchool;
import com.miguelpro324.backend_api.academic.core.Term;
import com.miguelpro324.backend_api.enrollment.core.Category;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.Table;

import java.math.BigDecimal;

@Entity
@Table(name = "trsmatriztarifaria")
public class TariffMatrix {

  @Id
  @Column(name = "id_tarifa", nullable = false, updatable = false)
  private Integer idTarifa;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_semestre", nullable = false)
  private Term term;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_plan", nullable = false)
  private TariffPlan tariffPlan;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "id_concepto", nullable = false)
  private PaymentConcept paymentConcept;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "cod_ep", nullable = false)
  private ProfessionalSchool professionalSchool;

  @ManyToOne(fetch = FetchType.LAZY)
  @JoinColumn(name = "cod_categoria", nullable = false)
  private Category category;

  @Column(name = "monto", nullable = false, precision = 10, scale = 2)
  private BigDecimal monto;

  @Column(name = "moneda", nullable = false, length = 10)
  private String moneda;

  public TariffMatrix() {
  }

  public TariffMatrix(Integer idTarifa, Term term, TariffPlan tariffPlan, PaymentConcept paymentConcept, ProfessionalSchool professionalSchool, Category category, BigDecimal monto, String moneda) {
    this.idTarifa = idTarifa;
    this.term = term;
    this.tariffPlan = tariffPlan;
    this.paymentConcept = paymentConcept;
    this.professionalSchool = professionalSchool;
    this.category = category;
    this.monto = monto;
    this.moneda = moneda;
  }

  public Integer getIdTarifa() {
    return idTarifa;
  }

  public void setIdTarifa(Integer idTarifa) {
    this.idTarifa = idTarifa;
  }

  public Term getTerm() {
    return term;
  }

  public void setTerm(Term term) {
    this.term = term;
  }

  public TariffPlan getTariffPlan() {
    return tariffPlan;
  }

  public void setTariffPlan(TariffPlan tariffPlan) {
    this.tariffPlan = tariffPlan;
  }

  public PaymentConcept getPaymentConcept() {
    return paymentConcept;
  }

  public void setPaymentConcept(PaymentConcept paymentConcept) {
    this.paymentConcept = paymentConcept;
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

  public BigDecimal getMonto() {
    return monto;
  }

  public void setMonto(BigDecimal monto) {
    this.monto = monto;
  }

  public String getMoneda() {
    return moneda;
  }

  public void setMoneda(String moneda) {
    this.moneda = moneda;
  }
}
