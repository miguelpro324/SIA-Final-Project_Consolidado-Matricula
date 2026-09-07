package com.miguelpro324.backend_api.finance.spi;

import com.miguelpro324.backend_api.finance.core.PaymentCalendar;
import com.miguelpro324.backend_api.finance.core.PaymentCalendarId;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PaymentCalendarRepository extends JpaRepository<PaymentCalendar, PaymentCalendarId> {

  List<PaymentCalendar> findById_IdSemestreOrderById_NroCuotaAsc(Integer idSemestre);
}
