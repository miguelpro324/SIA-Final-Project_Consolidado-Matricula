package com.miguelpro324.backend_api.enrollment.api;

import com.miguelpro324.backend_api.enrollment.core.EnrollmentHeader;
import com.miguelpro324.backend_api.enrollment.core.EnrollmentService;
import com.miguelpro324.backend_api.enrollment.api.dto.EnrollmentFormResponse;
import com.miguelpro324.backend_api.enrollment.api.dto.EnrollmentListResponse;
import com.miguelpro324.backend_api.enrollment.spi.EnrollmentHeaderRepository;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Comparator;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/v1/enrollments")
public class EnrollmentController {

  private final EnrollmentService enrollmentService;
  private final EnrollmentHeaderRepository enrollmentHeaderRepository;

  public EnrollmentController(EnrollmentService enrollmentService, EnrollmentHeaderRepository enrollmentHeaderRepository) {
    this.enrollmentService = enrollmentService;
    this.enrollmentHeaderRepository = enrollmentHeaderRepository;
  }

  @GetMapping
  @Transactional(readOnly = true)
  public List<EnrollmentListResponse> list() {
    return enrollmentHeaderRepository.findAll().stream()
        .sorted(Comparator.comparing(EnrollmentHeader::getIdMatricula))
        .map(EnrollmentListResponse::from)
        .toList();
  }

  @GetMapping("/{id}")
  @Transactional(readOnly = true)
  public EnrollmentFormResponse getById(@PathVariable Integer id) {
    EnrollmentHeader header = enrollmentHeaderRepository.findById(id)
        .orElseThrow(() -> new org.springframework.web.server.ResponseStatusException(HttpStatus.NOT_FOUND, "Enrollment not found"));

    return new EnrollmentFormResponse(
        header.getIdMatricula(),
        com.miguelpro324.backend_api.student.api.dto.StudentResponse.from(header.getStudent()),
        header.getTerm().getIdSemestre(),
        header.getTerm().getDenominacion(),
        header.getTipoMat(),
        header.getDetails().stream()
            .map(detail -> detail.getAcademicOffering().getIdOferta())
            .collect(Collectors.toList()));
  }

  @PostMapping
  public ResponseEntity<Void> enroll(@RequestBody EnrollmentRequest request) {
    EnrollmentHeader ignored = enrollmentService.processEnrollment(request.studentId(), request.termId(), request.offeringIds());
    return ResponseEntity.status(HttpStatus.CREATED).build();
  }

  @PutMapping("/{id}")
  public ResponseEntity<Void> update(@PathVariable Integer id, @RequestBody EnrollmentRequest request) {
    enrollmentService.updateEnrollment(id, request.studentId(), request.termId(), request.offeringIds(), request.tipoMat());
    return ResponseEntity.ok().build();
  }
}
