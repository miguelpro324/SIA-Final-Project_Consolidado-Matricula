package com.miguelpro324.backend_api.enrollment.spi;

import com.miguelpro324.backend_api.enrollment.core.Campus;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CampusRepository extends JpaRepository<Campus, Integer> {
}
