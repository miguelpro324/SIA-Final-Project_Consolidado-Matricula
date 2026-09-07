import { useEffect, useState } from 'react'
import { Navigate } from 'react-router-dom'
import api from '../../config/api'
import { Sidebar } from '../../shared/layout/Sidebar'
import { TopNavigation } from '../../shared/layout/TopNavigation'

type ObligationRow = {
  idObligacion: number
  codEstudiante: number
  nombresEstudiante: string
  apellidosEstudiante: string
  nroCuota: number
  semestre: string
  monto: string | number
  mora: string | number
  fechaVencimiento: string | null
  estadoPago: string
}

export function StudentPayments() {
  const studentId = window.localStorage.getItem('studentId')
  const invalidStudentId = !studentId || Number.isNaN(Number(studentId))
  const [rows, setRows] = useState<ObligationRow[]>([])
  const [loading, setLoading] = useState(!invalidStudentId)
  const [error, setError] = useState('')

  useEffect(() => {
    if (invalidStudentId) {
      return
    }

    const controller = new AbortController()

    async function loadObligations() {
      setLoading(true)
      setError('')

      try {
        const response = await api.get<ObligationRow[]>(`/students/${studentId}/obligations`, {
          signal: controller.signal,
        })
        setRows(response.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudieron cargar los pagos.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadObligations()

    return () => controller.abort()
  }, [invalidStudentId, studentId])

  if (invalidStudentId) {
    return <Navigate replace to="/login" />
  }

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="student" />

      <main className="flex-grow-1 p-4">
        <TopNavigation title="ESTADO DE CUENTA" />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Cargando pagos" />
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : (
          <div className="card border-0 shadow-sm">
            <div className="card-body table-responsive">
              <table className="table table-striped align-middle mb-0">
                <thead>
                  <tr>
                    <th>Nro. Cuota</th>
                    <th>Fecha de Vencimiento</th>
                    <th>Monto</th>
                    <th>Mora</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => {
                    const isPending = row.estadoPago.toLowerCase() !== 'pagado'

                    return (
                      <tr key={row.idObligacion}>
                        <td>{row.nroCuota}</td>
                        <td>{row.fechaVencimiento ?? '-'}</td>
                        <td>{Number(row.monto).toFixed(2)}</td>
                        <td>{Number(row.mora).toFixed(2)}</td>
                        <td>
                          <span className={`badge ${isPending ? 'bg-warning text-dark' : 'bg-success'}`}>
                            {isPending ? 'Pendiente' : 'Pagado'}
                          </span>
                        </td>
                      </tr>
                    )
                  })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
