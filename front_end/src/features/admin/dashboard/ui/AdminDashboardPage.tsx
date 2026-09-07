import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../../../config/api'
import { Sidebar } from '../../../../shared/layout/Sidebar'
import { TopNavigation } from '../../../../shared/layout/TopNavigation'
import { EnrollmentMetricsPieChart } from './EnrollmentMetricsPieChart'

type DashboardReport = {
  totalStudents: number
  coursesOffered: number
  activeEnrollments: number
  pendingQuotas: number
  currentTermId: number
  currentTermLabel: string
  totalCourses: number
}

export function AdminDashboardPage() {
  const navigate = useNavigate()
  const [report, setReport] = useState<DashboardReport | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadReport() {
      setLoading(true)
      setError('')

      try {
        const response = await api.get<DashboardReport>('/reports/dashboard', {
          signal: controller.signal,
        })
        setReport(response.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudo cargar el dashboard.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadReport()

    return () => controller.abort()
  }, [])

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="admin" />

      <main className="flex-grow-1 p-4">
        <TopNavigation
          title="SISTEMA DE MATRICULA"
          rightContent={
            <div className="bg-secondary-subtle border rounded d-flex align-items-center justify-content-center text-center fw-semibold" style={{ minHeight: '96px' }}>
              IMAGEN PROMOCIONAL DE LA UNIVERSIDAD
            </div>
          }
        />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Cargando dashboard" />
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : report ? (
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-white border-0">
              <h2 className="h5 mb-0 fw-bold text-uppercase">INFORMACION GENERAL</h2>
            </div>
            <div className="card-body">
              <div className="row g-4">
                <div className="col-lg-5">
                  <div className="row row-cols-1 row-cols-md-2 g-3">
                    <div className="col">
                      <div className="card h-100 border">
                        <div className="card-body">
                          <div className="text-uppercase small text-muted fw-semibold">ESTUDIANTES</div>
                          <div className="display-6 fw-bold text-primary">{report.totalStudents}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col">
                      <div className="card h-100 border">
                        <div className="card-body">
                          <div className="text-uppercase small text-muted fw-semibold">CURSOS OFERTADOS</div>
                          <div className="display-6 fw-bold text-success">{report.coursesOffered}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col">
                      <div className="card h-100 border">
                        <div className="card-body">
                          <div className="text-uppercase small text-muted fw-semibold">MATRICULAS ACTIVAS</div>
                          <div className="display-6 fw-bold text-warning">{report.activeEnrollments}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col">
                      <div className="card h-100 border">
                        <div className="card-body">
                          <div className="text-uppercase small text-muted fw-semibold">CUOTAS PENDIENTES</div>
                          <div className="display-6 fw-bold text-danger">{report.pendingQuotas}</div>
                        </div>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="card border-primary-subtle bg-primary-subtle">
                        <div className="card-body d-flex justify-content-between align-items-center">
                          <span className="fw-semibold text-uppercase">SEMESTRE ACTUAL</span>
                          <span className="fw-bold fs-5">{report.currentTermLabel}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-lg-7">
                  <div className="card border h-100">
                    <div className="card-body">
                      <div className="d-flex flex-column flex-md-row gap-3 align-items-md-center justify-content-between mb-4">
                        <label className="form-label fw-semibold text-uppercase mb-0" htmlFor="student-search">
                          BUSQUEDA DE ESTUDIANTES
                        </label>
                        <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => navigate('/admin/enrollment-search')}>
                          Abrir búsqueda
                        </button>
                      </div>
                      <div className="input-group mb-4">
                        <span className="input-group-text">🔎</span>
                        <input id="student-search" type="search" className="form-control" placeholder="Buscar por nombre, código o escuela profesional" disabled />
                        <button type="button" className="btn btn-primary" disabled>
                          BUSCAR
                        </button>
                      </div>

                      <div className="row g-4 align-items-center">
                        <div className="col-md-7">
                          <div style={{ height: '280px' }}>
                            <EnrollmentMetricsPieChart students={report.totalStudents} activeEnrollments={report.activeEnrollments} pendingQuotas={report.pendingQuotas} />
                          </div>
                        </div>
                        <div className="col-md-5">
                          <div className="d-grid gap-3">
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge text-bg-primary" style={{ width: '1rem', height: '1rem' }} />
                              <div>
                                <div className="fw-semibold">Estudiantes</div>
                                <div className="text-muted small">{report.totalStudents}</div>
                              </div>
                            </div>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge text-bg-success" style={{ width: '1rem', height: '1rem' }} />
                              <div>
                                <div className="fw-semibold">Matriculas activas</div>
                                <div className="text-muted small">{report.activeEnrollments}</div>
                              </div>
                            </div>
                            <div className="d-flex align-items-center gap-3">
                              <span className="badge text-bg-warning" style={{ width: '1rem', height: '1rem' }} />
                              <div>
                                <div className="fw-semibold">Cuotas pendientes</div>
                                <div className="text-muted small">{report.pendingQuotas}</div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  )
}
