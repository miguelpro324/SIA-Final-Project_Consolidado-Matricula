package com.miguelpro324.backend_api.enrollment.api;

import com.miguelpro324.backend_api.academic.core.Course;
import com.miguelpro324.backend_api.academic.core.Term;
import com.miguelpro324.backend_api.academic.spi.TermRepository;
import com.miguelpro324.backend_api.enrollment.api.dto.EnrollmentDetailResponse;
import com.miguelpro324.backend_api.enrollment.api.dto.EnrollmentSummaryResponse;
import com.miguelpro324.backend_api.enrollment.api.dto.OfferingResponse;
import com.miguelpro324.backend_api.enrollment.core.AcademicOffering;
import com.miguelpro324.backend_api.enrollment.core.EnrollmentDetail;
import com.miguelpro324.backend_api.enrollment.core.EnrollmentHeader;
import com.miguelpro324.backend_api.enrollment.core.Student;
import com.miguelpro324.backend_api.enrollment.spi.AcademicOfferingRepository;
import com.miguelpro324.backend_api.enrollment.spi.EnrollmentDetailRepository;
import com.miguelpro324.backend_api.enrollment.spi.EnrollmentHeaderRepository;
import com.miguelpro324.backend_api.enrollment.spi.StudentRepository;
import com.miguelpro324.backend_api.student.api.dto.StudentResponse;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/v1/enrollments")
public class EnrollmentSummaryController {

  private final EnrollmentHeaderRepository enrollmentHeaderRepository;
  private final EnrollmentDetailRepository enrollmentDetailRepository;
  private final AcademicOfferingRepository academicOfferingRepository;
  private final StudentRepository studentRepository;
  private final TermRepository termRepository;

  public EnrollmentSummaryController(EnrollmentHeaderRepository enrollmentHeaderRepository,
      EnrollmentDetailRepository enrollmentDetailRepository,
      AcademicOfferingRepository academicOfferingRepository,
      StudentRepository studentRepository,
      TermRepository termRepository) {
    this.enrollmentHeaderRepository = enrollmentHeaderRepository;
    this.enrollmentDetailRepository = enrollmentDetailRepository;
    this.academicOfferingRepository = academicOfferingRepository;
    this.studentRepository = studentRepository;
    this.termRepository = termRepository;
  }

  @GetMapping("/offerings")
  @Transactional(readOnly = true)
  public List<OfferingResponse> offerings(@RequestParam(name = "termId", required = false) Integer termId) {
    Integer resolvedTermId = termId != null ? termId : currentTerm().getIdSemestre();
    return academicOfferingRepository.findByTerm_IdSemestre(resolvedTermId).stream()
        .sorted(Comparator.comparing(AcademicOffering::getIdOferta))
        .map(this::toOfferingResponse)
        .toList();
  }

  @GetMapping("/students/{studentId}/consolidado")
  @Transactional(readOnly = true)
  public EnrollmentSummaryResponse consolidated(@PathVariable Integer studentId,
      @RequestParam(name = "termId", required = false) Integer termId) {
    Student student = studentRepository.findById(studentId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
    Term resolvedTerm = termId == null ? currentTerm() : termRepository.findById(termId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Term not found"));

    EnrollmentHeader header = enrollmentHeaderRepository
        .findTopByStudent_CodEstudianteAndTerm_IdSemestreOrderByIdMatriculaDesc(studentId, resolvedTerm.getIdSemestre())
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enrollment not found"));

    List<EnrollmentDetailResponse> details = enrollmentDetailRepository.findByEnrollmentHeader_IdMatricula(header.getIdMatricula()).stream()
        .sorted(Comparator.comparing(EnrollmentDetail::getIdDetalle))
        .map(this::toDetailResponse)
        .toList();

    return EnrollmentSummaryResponse.from(StudentResponse.from(student), resolvedTerm, header.getTotalCreditos(), details);
  }

  private Term currentTerm() {
    return academicOfferingRepository.findAll().stream()
        .map(AcademicOffering::getTerm)
        .max(Comparator.comparing(Term::getIdSemestre))
        .orElseGet(() -> termRepository.findTopByOrderByIdSemestreDesc()
            .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Current term not found")));
  }

  private OfferingResponse toOfferingResponse(AcademicOffering offering) {
    Course course = offering.getCourse();
    BigDecimal credits = course.getCredTeoria().add(course.getCredPractica()).setScale(2, RoundingMode.HALF_UP);
    return new OfferingResponse(
        offering.getIdOferta(),
        course.getCodAsignatura(),
        course.getNombre(),
        credits,
        offering.getGrupo(),
        offering.getSeccion(),
        offering.getCampus().getIdSede(),
        offering.getCampus().getNombreSede(),
        offering.getTerm().getIdSemestre(),
        offering.getTerm().getDenominacion());
  }

  private EnrollmentDetailResponse toDetailResponse(EnrollmentDetail detail) {
    AcademicOffering offering = detail.getAcademicOffering();
    Course course = offering.getCourse();
    BigDecimal credits = course.getCredTeoria().add(course.getCredPractica()).setScale(2, RoundingMode.HALF_UP);
    return new EnrollmentDetailResponse(
        detail.getIdDetalle(),
        offering.getIdOferta(),
        course.getCodAsignatura(),
        course.getNombre(),
        credits,
        offering.getGrupo(),
        offering.getSeccion(),
        offering.getCampus().getNombreSede());
  }
}
