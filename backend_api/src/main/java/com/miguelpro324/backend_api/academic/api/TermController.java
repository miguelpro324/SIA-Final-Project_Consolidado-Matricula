package com.miguelpro324.backend_api.academic.api;

import com.miguelpro324.backend_api.academic.core.Term;
import com.miguelpro324.backend_api.academic.spi.TermRepository;
import com.miguelpro324.backend_api.enrollment.spi.AcademicOfferingRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/v1/terms")
public class TermController {

  private final TermRepository termRepository;
  private final AcademicOfferingRepository academicOfferingRepository;

  public TermController(TermRepository termRepository, AcademicOfferingRepository academicOfferingRepository) {
    this.termRepository = termRepository;
    this.academicOfferingRepository = academicOfferingRepository;
  }

  @GetMapping
  public List<Term> list() {
    return termRepository.findAll().stream()
        .sorted(Comparator.comparing(Term::getIdSemestre).reversed())
        .toList();
  }

  @GetMapping("/current")
  @Transactional(readOnly = true)
  public TermResponse current() {
    Term currentTerm = academicOfferingRepository.findAll().stream()
        .map(offer -> offer.getTerm())
        .max(Comparator.comparing(Term::getIdSemestre))
        .orElseGet(() -> termRepository.findTopByOrderByIdSemestreDesc()
            .orElseThrow(() -> new IllegalStateException("No terms available")));

    Term resolved = termRepository.findById(currentTerm.getIdSemestre()).orElse(currentTerm);
    return new TermResponse(resolved.getIdSemestre(), resolved.getDenominacion());
  }

  public record TermResponse(Integer idSemestre, String denominacion) {
  }
}
