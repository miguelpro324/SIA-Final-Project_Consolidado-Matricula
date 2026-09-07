package com.miguelpro324.backend_api.student.api;

import com.miguelpro324.backend_api.academic.spi.ProfessionalSchoolRepository;
import com.miguelpro324.backend_api.enrollment.core.Category;
import com.miguelpro324.backend_api.enrollment.core.Student;
import com.miguelpro324.backend_api.enrollment.spi.CategoryRepository;
import com.miguelpro324.backend_api.enrollment.spi.StudentRepository;
import com.miguelpro324.backend_api.student.api.dto.StudentRequest;
import com.miguelpro324.backend_api.student.api.dto.StudentResponse;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.List;
import java.util.Locale;

@RestController
@RequestMapping("/api/v1/students")
public class StudentController {

  private final StudentRepository studentRepository;
  private final ProfessionalSchoolRepository professionalSchoolRepository;
  private final CategoryRepository categoryRepository;

  public StudentController(StudentRepository studentRepository,
      ProfessionalSchoolRepository professionalSchoolRepository,
      CategoryRepository categoryRepository) {
    this.studentRepository = studentRepository;
    this.professionalSchoolRepository = professionalSchoolRepository;
    this.categoryRepository = categoryRepository;
  }

  @GetMapping
  @Transactional(readOnly = true)
  public List<StudentResponse> list() {
    return studentRepository.findAll().stream()
        .sorted(Comparator.comparing(Student::getCodEstudiante))
        .map(StudentResponse::from)
        .toList();
  }

  @GetMapping("/search")
  @Transactional(readOnly = true)
  public List<StudentResponse> search(@RequestParam(name = "q", defaultValue = "") String q) {
    String normalized = q.trim().toLowerCase(Locale.ROOT);
    return studentRepository.findAll().stream()
        .filter(student -> matches(student, normalized))
        .sorted(Comparator.comparing(Student::getCodEstudiante))
        .map(StudentResponse::from)
        .toList();
  }

  @GetMapping("/{id}")
  @Transactional(readOnly = true)
  public StudentResponse getById(@PathVariable Integer id) {
    return studentRepository.findById(id)
        .map(StudentResponse::from)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
  }

  @PostMapping
  @Transactional
  public StudentResponse create(@RequestBody StudentRequest request) {
    Student student = new Student();
    applyRequest(student, request);
    return StudentResponse.from(studentRepository.save(student));
  }

  @PutMapping("/{id}")
  @Transactional
  public StudentResponse update(@PathVariable Integer id, @RequestBody StudentRequest request) {
    Student student = studentRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Student not found"));
    applyRequest(student, request);
    return StudentResponse.from(studentRepository.save(student));
  }

  private void applyRequest(Student student, StudentRequest request) {
    student.setCodEstudiante(request.codEstudiante());
    student.setNombres(request.nombres());
    String[] surnames = splitApellidos(request.apellidos());
    student.setApellidoPaterno(surnames[0]);
    student.setApellidoMaterno(surnames[1]);
    student.setProfessionalSchool(professionalSchoolRepository.findById(request.codEp())
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "School not found")));
    Category category = categoryRepository.findById(request.codCategoria())
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "Category not found"));
    student.setCategory(category);
  }

  private static boolean matches(Student student, String q) {
    if (q.isBlank()) {
      return true;
    }

    return contains(String.valueOf(student.getCodEstudiante()), q)
        || contains(student.getNombres(), q)
        || contains(student.getApellidoPaterno(), q)
        || contains(student.getApellidoMaterno(), q)
        || contains(student.getProfessionalSchool().getNombreEscuela(), q)
        || contains(student.getCategory().getNombreCategoria(), q);
  }

  private static boolean contains(String value, String q) {
    return value != null && value.toLowerCase(Locale.ROOT).contains(q);
  }

  private static String[] splitApellidos(String apellidos) {
    String cleaned = apellidos == null ? "" : apellidos.trim();
    if (cleaned.isBlank()) {
      return new String[]{"", ""};
    }

    String[] parts = cleaned.split("\\s+", 2);
    return parts.length == 1 ? new String[]{parts[0], ""} : new String[]{parts[0], parts[1]};
  }
}
