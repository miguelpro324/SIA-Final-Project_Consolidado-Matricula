import { useEffect, useMemo, useState } from 'react'
import api from '../../config/api'
import { Sidebar } from '../../shared/layout/Sidebar'
import { TopNavigation } from '../../shared/layout/TopNavigation'

type PaymentRow = {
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
  fechaPago: string | null
}

const dateFormatter = new Intl.DateTimeFormat('es-PE', { dateStyle: 'short' })

function formatDate(value: string | null) {
  if (!value) {
    return '-'
  }

  const parsed = new Date(`${value}T00:00:00`)
  return Number.isNaN(parsed.getTime()) ? value : dateFormatter.format(parsed)
}

export function AdminPayments() {
  const [rows, setRows] = useState<PaymentRow[]>([])
  const [loading, setLoading] = useState(true)
  const [savingId, setSavingId] = useState<number | null>(null)
  const [error, setError] = useState('')

  const pendingCount = useMemo(
    () => rows.filter((row) => row.estadoPago.toLowerCase() !== 'pagado').length,
    [rows],
  )

  useEffect(() => {
    const controller = new AbortController()

    async function loadPayments() {
      setLoading(true)
      setError('')

      try {
        const response = await api.get<PaymentRow[]>('/finance/obligations', { signal: controller.signal })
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

    loadPayments()

    return () => controller.abort()
  }, [])

  const markAsPaid = async (idObligacion: number) => {
    setSavingId(idObligacion)
    setError('')

    try {
      await api.put(`/finance/obligations/${idObligacion}/pay`)
      const response = await api.get<PaymentRow[]>('/finance/obligations')
      setRows(response.data)
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'No se pudo actualizar el pago.')
    } finally {
      setSavingId(null)
    }
  }

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="admin" />

      <main className="flex-grow-1 p-4">
        <TopNavigation title="PAGOS Y OBLIGACIONES" />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Cargando pagos" />
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : (
          <>
            <div className="alert alert-info">Obligaciones pendientes: {pendingCount}</div>

            <div className="card border-0 shadow-sm">
              <div className="card-body table-responsive">
                <table className="table table-striped table-hover align-middle mb-0">
                  <thead>
                    <tr>
                      <th>ID Obligación</th>
                      <th>Código Estudiante</th>
                      <th>Nro. Cuota</th>
                      <th>Semestre</th>
                      <th>Monto</th>
                      <th>Mora</th>
                      <th>Fecha de Vencimiento</th>
                      <th>Estado</th>
                      <th>Acción</th>
                    </tr>
                  </thead>
                  <tbody>
                    {rows.map((row) => {
                      const isPaid = row.estadoPago.toLowerCase() === 'pagado'

                      return (
                        <tr key={row.idObligacion}>
                          <td>{row.idObligacion}</td>
                          <td>{row.codEstudiante}</td>
                          <td>{row.nroCuota}</td>
                          <td>{row.semestre}</td>
                          <td>{Number(row.monto).toFixed(2)}</td>
                          <td>{Number(row.mora).toFixed(2)}</td>
                          <td>{formatDate(row.fechaVencimiento)}</td>
                          <td>
                            <span className={`badge ${isPaid ? 'text-bg-success' : 'text-bg-warning'}`}>{row.estadoPago}</span>
                          </td>
                          <td>
                            {!isPaid ? (
                              <button
                                type="button"
                                className="btn btn-sm btn-primary"
                                disabled={savingId === row.idObligacion}
                                onClick={() => markAsPaid(row.idObligacion)}
                              >
                                {savingId === row.idObligacion ? (
                                  <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" />
                                ) : null}
                                Marcar como Pagado
                              </button>
                            ) : (
                              <span className="text-muted small">Pagado el {formatDate(row.fechaPago)}</span>
                            )}
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
