package com.miguelpro324.backend_api.enrollment.core;

import com.miguelpro324.backend_api.academic.core.Course;
import com.miguelpro324.backend_api.academic.core.Term;
import com.miguelpro324.backend_api.academic.spi.TermRepository;
import com.miguelpro324.backend_api.enrollment.spi.AcademicOfferingRepository;
import com.miguelpro324.backend_api.enrollment.spi.EnrollmentDetailRepository;
import com.miguelpro324.backend_api.enrollment.spi.EnrollmentHeaderRepository;
import com.miguelpro324.backend_api.enrollment.spi.StudentRepository;
import com.miguelpro324.backend_api.finance.core.ObligationService;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
public class EnrollmentService {

  private static final BigDecimal MAX_CREDITS = new BigDecimal("22.00");

  private final StudentRepository studentRepository;
  private final TermRepository termRepository;
  private final AcademicOfferingRepository academicOfferingRepository;
  private final EnrollmentHeaderRepository enrollmentHeaderRepository;
  private final EnrollmentDetailRepository enrollmentDetailRepository;
  private final ObligationService obligationService;

  public EnrollmentService(StudentRepository studentRepository,
      TermRepository termRepository,
      AcademicOfferingRepository academicOfferingRepository,
      EnrollmentHeaderRepository enrollmentHeaderRepository,
      EnrollmentDetailRepository enrollmentDetailRepository,
      ObligationService obligationService) {
    this.studentRepository = studentRepository;
    this.termRepository = termRepository;
    this.academicOfferingRepository = academicOfferingRepository;
    this.enrollmentHeaderRepository = enrollmentHeaderRepository;
    this.enrollmentDetailRepository = enrollmentDetailRepository;
    this.obligationService = obligationService;
  }

  @Transactional
  public EnrollmentHeader processEnrollment(Integer studentId, Integer termId, List<Integer> offeringIds) {
    return saveEnrollment(studentId, termId, offeringIds, "REGULAR");
  }

  @Transactional
  public EnrollmentHeader updateEnrollment(Integer idMatricula, Integer studentId, Integer termId, List<Integer> offeringIds, String tipoMat) {
    EnrollmentHeader header = enrollmentHeaderRepository.findById(idMatricula)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Enrollment not found"));

    header.getDetails().clear();
    return saveEnrollment(studentId, termId, offeringIds, tipoMat, header);
  }

  private EnrollmentHeader saveEnrollment(Integer studentId, Integer termId, List<Integer> offeringIds, String tipoMat) {
    EnrollmentHeader header = new EnrollmentHeader();
    return saveEnrollment(studentId, termId, offeringIds, tipoMat, header);
  }

  private EnrollmentHeader saveEnrollment(Integer studentId, Integer termId, List<Integer> offeringIds, String tipoMat, EnrollmentHeader header) {
    Student student = studentRepository.findById(studentId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
    Term term = termRepository.findById(termId)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Term not found"));

    List<AcademicOffering> offerings = academicOfferingRepository.findAllById(offeringIds);
    if (offerings.size() != offeringIds.size()) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "One or more offerings were not found");
    }

    BigDecimal totalCredits = offerings.stream()
        .map(EnrollmentService::creditsFor)
        .reduce(BigDecimal.ZERO, BigDecimal::add)
        .setScale(2, RoundingMode.HALF_UP);

    if (totalCredits.compareTo(MAX_CREDITS) > 0) {
      throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Enrollment exceeds 22 credits");
    }

    boolean isNew = header.getIdMatricula() == null;
    if (isNew) {
      header.setIdMatricula(nextHeaderId());
    }
    header.setStudent(student);
    header.setTerm(term);
    header.setTipoMat(normalizeTipoMat(tipoMat));
    header.setSemestreBase(term.getIdSemestre());
    header.setTotalCreditos(totalCredits);

    long nextDetailId = nextDetailId();
    for (AcademicOffering offering : offerings) {
      EnrollmentDetail detail = new EnrollmentDetail(
          Math.toIntExact(nextDetailId++),
          header,
          offering,
          1,
          Boolean.FALSE);
      header.addDetail(detail);
    }

    EnrollmentHeader savedHeader = enrollmentHeaderRepository.save(header);
    obligationService.generateObligationsForStudent(student, term.getIdSemestre(), totalCredits);

    return savedHeader;
  }

  private Integer nextHeaderId() {
    return Math.toIntExact(enrollmentHeaderRepository.count() + 1);
  }

  private long nextDetailId() {
    return enrollmentDetailRepository.findAll().stream()
        .map(EnrollmentDetail::getIdDetalle)
        .mapToLong(Integer::longValue)
        .max()
        .orElse(0L) + 1L;
  }

  private static BigDecimal creditsFor(AcademicOffering offering) {
    Course course = offering.getCourse();
    return course.getCredTeoria().add(course.getCredPractica());
  }

  private static String normalizeTipoMat(String tipoMat) {
    return tipoMat == null || tipoMat.isBlank() ? "REGULAR" : tipoMat.trim().toUpperCase();
  }
}
