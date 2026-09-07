package com.miguelpro324.backend_api.report.api;

import com.miguelpro324.backend_api.academic.core.Term;
import com.miguelpro324.backend_api.academic.spi.CourseRepository;
import com.miguelpro324.backend_api.academic.spi.TermRepository;
import com.miguelpro324.backend_api.enrollment.spi.AcademicOfferingRepository;
import com.miguelpro324.backend_api.enrollment.spi.EnrollmentHeaderRepository;
import com.miguelpro324.backend_api.enrollment.spi.StudentRepository;
import com.miguelpro324.backend_api.finance.spi.FinancialObligationRepository;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Comparator;

@RestController
@RequestMapping("/api/v1/reports")
public class ReportsController {

  private final StudentRepository studentRepository;
  private final CourseRepository courseRepository;
  private final AcademicOfferingRepository academicOfferingRepository;
  private final EnrollmentHeaderRepository enrollmentHeaderRepository;
  private final FinancialObligationRepository financialObligationRepository;
  private final TermRepository termRepository;

  public ReportsController(StudentRepository studentRepository,
      CourseRepository courseRepository,
      AcademicOfferingRepository academicOfferingRepository,
      EnrollmentHeaderRepository enrollmentHeaderRepository,
      FinancialObligationRepository financialObligationRepository,
      TermRepository termRepository) {
    this.studentRepository = studentRepository;
    this.courseRepository = courseRepository;
    this.academicOfferingRepository = academicOfferingRepository;
    this.enrollmentHeaderRepository = enrollmentHeaderRepository;
    this.financialObligationRepository = financialObligationRepository;
    this.termRepository = termRepository;
  }

  @GetMapping("/dashboard")
  @Transactional(readOnly = true)
  public DashboardReport dashboard() {
    Term currentTerm = academicOfferingRepository.findAll().stream()
        .map(offer -> offer.getTerm())
        .max(Comparator.comparing(Term::getIdSemestre))
        .orElseGet(() -> termRepository.findTopByOrderByIdSemestreDesc()
            .orElseThrow(() -> new IllegalStateException("No current term available")));

    long activeEnrollments = enrollmentHeaderRepository.countByTerm_IdSemestre(currentTerm.getIdSemestre());
    long coursesOffered = academicOfferingRepository.countByTerm_IdSemestre(currentTerm.getIdSemestre());
    long pendingQuotas = financialObligationRepository.countByEstadoPagoIgnoreCase("PENDIENTE");

    return new DashboardReport(
        studentRepository.count(),
        coursesOffered,
        activeEnrollments,
        pendingQuotas,
        currentTerm.getIdSemestre(),
        currentTerm.getDenominacion(),
        courseRepository.count());
  }

  public record DashboardReport(long totalStudents, long coursesOffered, long activeEnrollments, long pendingQuotas, Integer currentTermId,
      String currentTermLabel, long totalCourses) {
  }
}
