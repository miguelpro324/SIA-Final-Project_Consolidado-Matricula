package com.miguelpro324.backend_api.enrollment.core;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "maecategoria")
public class Category {

  @Id
  @Column(name = "cod_categoria", nullable = false, updatable = false)
  private Integer codCategoria;

  @Column(name = "nombre_categoria", nullable = false, length = 255)
  private String nombreCategoria;

  public Category() {
  }

  public Category(Integer codCategoria, String nombreCategoria) {
    this.codCategoria = codCategoria;
    this.nombreCategoria = nombreCategoria;
  }

  public Integer getCodCategoria() {
    return codCategoria;
  }

  public void setCodCategoria(Integer codCategoria) {
    this.codCategoria = codCategoria;
  }

  public String getNombreCategoria() {
    return nombreCategoria;
  }

  public void setNombreCategoria(String nombreCategoria) {
    this.nombreCategoria = nombreCategoria;
  }
}
