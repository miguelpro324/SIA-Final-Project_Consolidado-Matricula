package com.miguelpro324.backend_api.finance.spi;

import com.miguelpro324.backend_api.finance.core.FinancialObligation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface FinancialObligationRepository extends JpaRepository<FinancialObligation, Integer> {

  long countByEstadoPagoIgnoreCase(String estadoPago);

  List<FinancialObligation> findByStudent_CodEstudianteOrderByNroCuotaAsc(Integer codEstudiante);

  void deleteByStudent_CodEstudianteAndTerm_IdSemestre(Integer codEstudiante, Integer idSemestre);
}
