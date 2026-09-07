package com.miguelpro324.backend_api.finance.spi;

import com.miguelpro324.backend_api.finance.core.TariffMatrix;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface TariffMatrixRepository extends JpaRepository<TariffMatrix, Integer> {

  Optional<TariffMatrix> findFirstByProfessionalSchool_CodEpAndCategory_CodCategoria(Integer codEp, Integer codCategoria);
}
