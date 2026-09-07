package com.miguelpro324.backend_api.course.api;

import com.miguelpro324.backend_api.academic.core.Course;
import com.miguelpro324.backend_api.academic.spi.CourseRepository;
import com.miguelpro324.backend_api.course.api.dto.CourseRequest;
import com.miguelpro324.backend_api.course.api.dto.CourseResponse;
import org.springframework.http.HttpStatus;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.server.ResponseStatusException;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/v1/courses")
public class CourseController {

  private final CourseRepository courseRepository;

  public CourseController(CourseRepository courseRepository) {
    this.courseRepository = courseRepository;
  }

  @GetMapping
  @Transactional(readOnly = true)
  public List<CourseResponse> list() {
    return courseRepository.findAll().stream()
        .sorted(Comparator.comparing(Course::getCodAsignatura))
        .map(CourseResponse::from)
        .toList();
  }

  @PostMapping
  @Transactional
  public CourseResponse create(@RequestBody CourseRequest request) {
    Course course = new Course();
    apply(course, request);
    return CourseResponse.from(courseRepository.save(course));
  }

  @PutMapping("/{id}")
  @Transactional
  public CourseResponse update(@PathVariable Integer id, @RequestBody CourseRequest request) {
    Course course = courseRepository.findById(id)
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Course not found"));
    apply(course, request);
    return CourseResponse.from(courseRepository.save(course));
  }

  private static void apply(Course course, CourseRequest request) {
    course.setCodAsignatura(request.codAsignatura());
    course.setNombre(request.nombre());
    course.setCredTeoria(request.credTeoria());
    course.setCredPractica(request.credPractica());
  }
}
