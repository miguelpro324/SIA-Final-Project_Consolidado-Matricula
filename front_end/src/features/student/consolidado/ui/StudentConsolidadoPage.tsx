import { useEffect, useMemo, useState } from 'react'
import axios from 'axios'
import { Navigate } from 'react-router-dom'
import api from '../../../../config/api'
import { Sidebar } from '../../../../shared/layout/Sidebar'
import { TopNavigation } from '../../../../shared/layout/TopNavigation'

type StudentSummary = {
  codEstudiante: number
  nombres: string
  apellidos: string
  fullName: string
  codEp: number
  escuela: string
  codCategoria: number
  categoria: string
}

type EnrollmentDetail = {
  idDetalle: number
  idOferta: number
  codAsignatura: number
  nombreAsignatura: string
  creditos: string | number
  grupo: string
  seccion: string
  sede: string
}

type EnrollmentSummary = {
  student: StudentSummary
  termId: number
  termLabel: string
  totalCreditos: string | number
  details: EnrollmentDetail[]
}

export function StudentConsolidadoPage() {
  const studentId = window.localStorage.getItem('studentId')
  const invalidStudentId = !studentId || Number.isNaN(Number(studentId))
  const [summary, setSummary] = useState<EnrollmentSummary | null>(null)
  const [loading, setLoading] = useState(!invalidStudentId)
  const [error, setError] = useState('')
  const [warning, setWarning] = useState('')

  useEffect(() => {
    if (invalidStudentId) {
      return
    }

    const controller = new AbortController()

    async function loadSummary() {
      setLoading(true)
      setError('')
      setWarning('')

      try {
        const currentTermResponse = await api.get<{ idSemestre: number; denominacion: string }>('/terms/current', { signal: controller.signal })

        const enrollmentResponse = await api.get<EnrollmentSummary>(
          `/enrollments/students/${studentId}/consolidado`,
          {
            params: {
              termId: currentTermResponse.data.idSemestre,
            },
            signal: controller.signal,
          },
        )

        setSummary(enrollmentResponse.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          if (axios.isAxiosError(caughtError) && caughtError.response?.status === 404) {
            setWarning('No hay matrícula registrada para este estudiante en el semestre actual.')
            setSummary(null)
          } else {
            setError(caughtError instanceof Error ? caughtError.message : 'No se pudo cargar el consolidado.')
          }
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadSummary()

    return () => controller.abort()
  }, [invalidStudentId, studentId])

  const totalCredits = useMemo(() => Number(summary?.totalCreditos ?? 0), [summary])
  const creditLimit = 22
  const remainingCredits = creditLimit - totalCredits
  const nearCreditLimit = remainingCredits <= 2 && remainingCredits >= 0

  if (invalidStudentId) {
    return <Navigate replace to="/login" />
  }

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="student" />

      <main className="flex-grow-1 p-4">
        <TopNavigation title="CONSOLIDADO DEL ESTUDIANTE" />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Cargando consolidado" />
          </div>
        ) : warning ? (
          <div className="alert alert-warning">{warning}</div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : summary ? (
          <>
            <div className="card border-0 shadow-sm mb-4">
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="text-muted small text-uppercase fw-semibold">Nombre</div>
                    <div className="fs-5 fw-bold">{summary.student.fullName}</div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-muted small text-uppercase fw-semibold">Escuela profesional</div>
                    <div className="fs-5 fw-bold">{summary.student.escuela}</div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-muted small text-uppercase fw-semibold">Categoria</div>
                    <div className="fs-5 fw-bold">{summary.student.categoria}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row g-4 mb-4">
              <div className="col-md-6">
                <div className="card border-0 shadow-sm h-100">
                  <div className="card-body">
                    <div className="text-uppercase small text-muted fw-semibold">Semestre</div>
                    <div className="display-6 fw-bold">{summary.termLabel}</div>
                    <div className="text-muted">Código: {summary.student.codEstudiante}</div>
                  </div>
                </div>
              </div>
              <div className="col-md-6">
                <div className={`card border-0 shadow-sm h-100 ${nearCreditLimit ? 'border-warning' : 'border-success'}`}>
                  <div className="card-body">
                    <div className="text-uppercase small text-muted fw-semibold">Total de créditos</div>
                    <div className={`display-6 fw-bold ${nearCreditLimit ? 'text-warning' : 'text-success'}`}>
                      {totalCredits}
                    </div>
                    <div className="text-muted">
                      Límite del sistema: {creditLimit} créditos · Restantes: {Math.max(remainingCredits, 0)}
                    </div>
                    {nearCreditLimit ? (
                      <div className="alert alert-warning mt-3 mb-0">
                        El total de créditos está cerca del límite permitido por el sistema.
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            {totalCredits < 12 ? (
              <div className="alert alert-info shadow-sm">
                El estudiante tiene menos de 12 créditos, por lo que aplica la tarifa especial correspondiente.
              </div>
            ) : null}

            <div className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0">
                <h2 className="h5 mb-0 fw-bold text-uppercase">Cursos matriculados</h2>
              </div>
              <div className="card-body table-responsive">
                <table className="table table-striped align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Código</th>
                      <th>Curso</th>
                      <th>Créditos</th>
                      <th>Grupo / Sección</th>
                    </tr>
                  </thead>
                  <tbody>
                    {summary.details.map((detail) => (
                      <tr key={detail.idDetalle}>
                        <td>{detail.codAsignatura}</td>
                        <td>{detail.nombreAsignatura}</td>
                        <td>{Number(detail.creditos)}</td>
                        <td>
                          {detail.grupo} / {detail.seccion}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        ) : null}
      </main>
    </div>
  )
}
