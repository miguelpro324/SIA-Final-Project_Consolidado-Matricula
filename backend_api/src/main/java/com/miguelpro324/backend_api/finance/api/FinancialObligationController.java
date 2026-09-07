package com.miguelpro324.backend_api.finance.api;

import com.miguelpro324.backend_api.finance.api.dto.FinancialObligationResponse;
import com.miguelpro324.backend_api.finance.core.FinancialObligation;
import com.miguelpro324.backend_api.finance.spi.FinancialObligationRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/v1/finance/obligations")
public class FinancialObligationController {

  private final FinancialObligationRepository financialObligationRepository;

  public FinancialObligationController(FinancialObligationRepository financialObligationRepository) {
    this.financialObligationRepository = financialObligationRepository;
  }

  @GetMapping
  @Transactional(readOnly = true)
  public List<FinancialObligationResponse> list() {
    return financialObligationRepository.findAll().stream()
        .sorted(Comparator.comparing(FinancialObligation::getIdObligacion))
        .map(FinancialObligationResponse::from)
        .toList();
  }

  @PutMapping("/{id}/pay")
  @Transactional
  public ResponseEntity<FinancialObligationResponse> pay(@PathVariable Integer id) {
    FinancialObligation obligation = financialObligationRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Financial obligation not found"));

    obligation.setEstadoPago("Pagado");
    obligation.setFechaPago(LocalDate.now());

    return ResponseEntity.ok(FinancialObligationResponse.from(financialObligationRepository.save(obligation)));
  }
}
