package com.miguelpro324.backend_api.finance.core;

import com.miguelpro324.backend_api.enrollment.core.Student;
import com.miguelpro324.backend_api.finance.spi.FinancialObligationRepository;
import com.miguelpro324.backend_api.finance.spi.PaymentCalendarRepository;
import com.miguelpro324.backend_api.finance.spi.TariffMatrixRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.ArrayList;
import java.util.List;

@Service
public class ObligationService {

  private static final BigDecimal CREDIT_THRESHOLD = new BigDecimal("12.00");
  private static final BigDecimal CREDIT_BASE = new BigDecimal("22.00");

  private final TariffMatrixRepository tariffMatrixRepository;
  private final PaymentCalendarRepository paymentCalendarRepository;
  private final FinancialObligationRepository financialObligationRepository;

  public ObligationService(TariffMatrixRepository tariffMatrixRepository,
      PaymentCalendarRepository paymentCalendarRepository,
      FinancialObligationRepository financialObligationRepository) {
    this.tariffMatrixRepository = tariffMatrixRepository;
    this.paymentCalendarRepository = paymentCalendarRepository;
    this.financialObligationRepository = financialObligationRepository;
  }

  @Transactional
  public void generateObligationsForStudent(Student student, Integer termId, BigDecimal totalCredits) {
    TariffMatrix tariffMatrix = tariffMatrixRepository
        .findFirstByProfessionalSchool_CodEpAndCategory_CodCategoria(
            student.getProfessionalSchool().getCodEp(),
            student.getCategory().getCodCategoria())
        .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Tariff matrix not found"));

    List<PaymentCalendar> paymentCalendars = paymentCalendarRepository.findById_IdSemestreOrderById_NroCuotaAsc(termId);
    if (paymentCalendars.isEmpty()) {
      throw new ResponseStatusException(HttpStatus.NOT_FOUND, "Payment calendar not found");
    }

    financialObligationRepository.deleteByStudent_CodEstudianteAndTerm_IdSemestre(student.getCodEstudiante(), termId);

    BigDecimal totalAmount = totalCredits.compareTo(CREDIT_THRESHOLD) < 0
        ? tariffMatrix.getMonto().multiply(totalCredits).divide(CREDIT_BASE, 2, RoundingMode.HALF_UP)
        : tariffMatrix.getMonto();

    BigDecimal quotaAmount = totalAmount.divide(BigDecimal.valueOf(paymentCalendars.size()), 2, RoundingMode.HALF_UP);
    long nextId = financialObligationRepository.count() + 1;
    List<FinancialObligation> obligations = new ArrayList<>();

    for (PaymentCalendar paymentCalendar : paymentCalendars) {
      obligations.add(new FinancialObligation(
          Math.toIntExact(nextId++),
          student,
          paymentCalendar.getTerm(),
          paymentCalendar.getId().getNroCuota(),
          null,
          quotaAmount,
          "Pendiente"));
    }

    financialObligationRepository.saveAll(obligations);
  }
}
