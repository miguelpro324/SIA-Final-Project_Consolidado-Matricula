package com.miguelpro324.backend_api.catalog.api;

import com.miguelpro324.backend_api.academic.spi.ProfessionalSchoolRepository;
import com.miguelpro324.backend_api.enrollment.core.Category;
import com.miguelpro324.backend_api.enrollment.core.Campus;
import com.miguelpro324.backend_api.enrollment.spi.CampusRepository;
import com.miguelpro324.backend_api.enrollment.spi.CategoryRepository;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Comparator;
import java.util.List;

@RestController
@RequestMapping("/api/v1")
public class CatalogController {

  private final ProfessionalSchoolRepository professionalSchoolRepository;
  private final CategoryRepository categoryRepository;
  private final CampusRepository campusRepository;

  public CatalogController(ProfessionalSchoolRepository professionalSchoolRepository,
      CategoryRepository categoryRepository,
      CampusRepository campusRepository) {
    this.professionalSchoolRepository = professionalSchoolRepository;
    this.categoryRepository = categoryRepository;
    this.campusRepository = campusRepository;
  }

  @GetMapping("/schools")
  public List<SchoolResponse> schools() {
    return professionalSchoolRepository.findAll().stream()
        .sorted(Comparator.comparing(school -> school.getCodEp()))
        .map(school -> new SchoolResponse(school.getCodEp(), school.getNombreEscuela()))
        .toList();
  }

  @GetMapping("/categories")
  public List<CategoryResponse> categories() {
    return categoryRepository.findAll().stream()
        .sorted(Comparator.comparing(Category::getCodCategoria))
        .map(category -> new CategoryResponse(category.getCodCategoria(), category.getNombreCategoria()))
        .toList();
  }

  @GetMapping("/campuses")
  public List<CampusResponse> campuses() {
    return campusRepository.findAll().stream()
        .sorted(Comparator.comparing(Campus::getIdSede))
        .map(campus -> new CampusResponse(campus.getIdSede(), campus.getNombreSede()))
        .toList();
  }

  public record SchoolResponse(Integer codEp, String nombreEscuela) {
  }

  public record CategoryResponse(Integer codCategoria, String nombreCategoria) {
  }

  public record CampusResponse(Integer idSede, String nombreSede) {
  }
}
