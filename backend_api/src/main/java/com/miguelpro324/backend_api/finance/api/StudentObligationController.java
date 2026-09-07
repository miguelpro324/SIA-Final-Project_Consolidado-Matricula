package com.miguelpro324.backend_api.finance.api;

import com.miguelpro324.backend_api.finance.api.dto.FinancialObligationResponse;
import com.miguelpro324.backend_api.finance.spi.FinancialObligationRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/students")
public class StudentObligationController {

  private final FinancialObligationRepository financialObligationRepository;

  public StudentObligationController(FinancialObligationRepository financialObligationRepository) {
    this.financialObligationRepository = financialObligationRepository;
  }

  @GetMapping("/{studentId}/obligations")
  @Transactional(readOnly = true)
  public List<FinancialObligationResponse> listByStudent(@PathVariable Integer studentId) {
    return financialObligationRepository.findByStudent_CodEstudianteOrderByNroCuotaAsc(studentId).stream()
        .map(FinancialObligationResponse::from)
        .toList();
  }
}
