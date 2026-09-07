import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import api from '../../config/api'
import { Sidebar } from '../../shared/layout/Sidebar'
import { TopNavigation } from '../../shared/layout/TopNavigation'

type EnrollmentRow = {
  idMatricula: number
  codEstudiante: number
  nombresEstudiante: string
  apellidosEstudiante: string
  semestre: string
  totalCreditos: string | number
}

export function AdminEnrollments() {
  const [rows, setRows] = useState<EnrollmentRow[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadEnrollments() {
      setLoading(true)
      setError('')

      try {
        const response = await api.get<EnrollmentRow[]>('/enrollments', { signal: controller.signal })
        setRows(response.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudieron cargar las matriculas.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadEnrollments()

    return () => controller.abort()
  }, [])

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="admin" />

      <main className="flex-grow-1 p-4">
        <TopNavigation title="MATRICULAS ACTIVAS" />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Cargando matriculas" />
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : (
          <div className="d-grid gap-3">
            <div className="d-flex justify-content-end">
              <Link to="/admin/registration" className="btn btn-primary fw-semibold">
                NUEVA MATRICULA
              </Link>
            </div>

            <div className="card border-0 shadow-sm">
              <div className="card-body table-responsive">
              <table className="table table-striped table-hover align-middle mb-0">
                <thead>
                  <tr>
                    <th>ID Matrícula</th>
                    <th>Código Estudiante</th>
                    <th>Nombres Estudiante</th>
                    <th>Semestre</th>
                    <th>Créditos Totales</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.idMatricula}>
                      <td>{row.idMatricula}</td>
                      <td>{row.codEstudiante}</td>
                      <td>{`${row.nombresEstudiante} ${row.apellidosEstudiante}`.trim()}</td>
                      <td>{row.semestre}</td>
                      <td>{Number(row.totalCreditos).toFixed(2)}</td>
                      <td>
                        <Link to={`/admin/registration?enrollmentId=${row.idMatricula}`} className="btn btn-sm btn-outline-primary fw-semibold">
                          EDITAR
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
