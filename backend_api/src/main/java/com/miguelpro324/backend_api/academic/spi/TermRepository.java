package com.miguelpro324.backend_api.academic.spi;

import com.miguelpro324.backend_api.academic.core.Term;
import org.springframework.data.jpa.repository.JpaRepository;

public interface TermRepository extends JpaRepository<Term, Integer> {

  java.util.Optional<Term> findTopByOrderByIdSemestreDesc();
}
