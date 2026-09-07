import { useEffect, useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import api from '../../../../config/api'
import { Sidebar } from '../../../../shared/layout/Sidebar'
import { TopNavigation } from '../../../../shared/layout/TopNavigation'

type StudentLookup = {
  codEstudiante: number
  fullName: string
  escuela: string
  categoria: string
}

type Term = {
  idSemestre: number
  denominacion: string
}

type Offering = {
  idOferta: number
  codAsignatura: number
  nombreAsignatura: string
  creditos: string | number
  grupo: string
  seccion: string
  sede: string
}

export function RegistrationPage() {
  const navigate = useNavigate()
  const studentId = window.localStorage.getItem('studentId')
  const invalidStudentId = !studentId || Number.isNaN(Number(studentId))
  const [student, setStudent] = useState<StudentLookup | null>(null)
  const [term, setTerm] = useState<Term | null>(null)
  const [offerings, setOfferings] = useState<Offering[]>([])
  const [selectedIds, setSelectedIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (invalidStudentId) {
      return
    }

    const controller = new AbortController()

    async function loadData() {
      setLoading(true)
      setError('')

      try {
        const [studentResponse, termResponse] = await Promise.all([
          api.get<StudentLookup>(`/students/${studentId}`, { signal: controller.signal }),
          api.get<Term>('/terms/current', { signal: controller.signal }),
        ])

        const offeringsResponse = await api.get<Offering[]>('/enrollments/offerings', {
          params: { termId: termResponse.data.idSemestre },
          signal: controller.signal,
        })

        setStudent(studentResponse.data)
        setTerm(termResponse.data)
        setOfferings(offeringsResponse.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudo cargar la matrícula.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => controller.abort()
  }, [invalidStudentId, studentId])

  const selectedOfferings = useMemo(
    () => offerings.filter((offering) => selectedIds.includes(offering.idOferta)),
    [offerings, selectedIds],
  )

  const totalCredits = useMemo(
    () => selectedOfferings.reduce((sum, offering) => sum + Number(offering.creditos), 0),
    [selectedOfferings],
  )

  const overLimit = totalCredits > 22

  if (invalidStudentId) {
    return <Navigate replace to="/login" />
  }

  const toggleOffering = (idOferta: number) => {
    setSelectedIds((current) =>
      current.includes(idOferta) ? current.filter((value) => value !== idOferta) : [...current, idOferta],
    )
  }

  const submitRegistration = async () => {
    if (!student || !term || selectedIds.length === 0) {
      setError('Selecciona al menos un curso.')
      return
    }

    setSubmitting(true)
    setError('')
    setSuccess('')

    try {
      await api.post('/enrollments', {
        studentId: student.codEstudiante,
        termId: term.idSemestre,
        offeringIds: selectedIds,
      })
      setSuccess('Matrícula registrada correctamente.')
      navigate('/student/consolidado', { replace: true })
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'No se pudo registrar la matrícula.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="student" />
      <main className="flex-grow-1 p-4">
        <TopNavigation title="REGISTRO DE MATRICULA" />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Cargando cursos disponibles" />
          </div>
        ) : (
          <>
            {error ? <div className="alert alert-danger">{error}</div> : null}
            {success ? <div className="alert alert-success">{success}</div> : null}

            <div className="card shadow-sm border-0 mb-4">
              <div className="card-body">
                <div className="row g-3">
                  <div className="col-md-4">
                    <div className="text-muted small text-uppercase fw-semibold">Estudiante</div>
                    <div className="fw-bold">{student?.fullName ?? ''}</div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-muted small text-uppercase fw-semibold">Escuela</div>
                    <div className="fw-bold">{student?.escuela ?? ''}</div>
                  </div>
                  <div className="col-md-4">
                    <div className="text-muted small text-uppercase fw-semibold">Semestre</div>
                    <div className="fw-bold">{term?.denominacion ?? ''}</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-0">
                <h2 className="h5 mb-0 fw-bold text-uppercase">CURSOS DISPONIBLES</h2>
              </div>
              <div className="card-body table-responsive">
                <table className="table table-striped align-middle mb-0">
                  <thead>
                    <tr>
                      <th />
                      <th>Curso</th>
                      <th>Créditos</th>
                      <th>Grupo</th>
                      <th>Sede</th>
                    </tr>
                  </thead>
                  <tbody>
                    {offerings.map((offering) => (
                      <tr key={offering.idOferta}>
                        <td>
                          <input type="checkbox" className="form-check-input" checked={selectedIds.includes(offering.idOferta)} onChange={() => toggleOffering(offering.idOferta)} />
                        </td>
                        <td>{offering.nombreAsignatura}</td>
                        <td>{Number(offering.creditos)}</td>
                        <td>
                          {offering.grupo} / {offering.seccion}
                        </td>
                        <td>{offering.sede}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="card-footer bg-white border-0 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                <div className={`fw-bold fs-5 ${overLimit ? 'text-danger' : ''}`}>CREDITOS SELECCIONADOS: {totalCredits}/22</div>
                <button type="button" className="btn btn-primary" disabled={overLimit || submitting || selectedIds.length === 0} onClick={submitRegistration}>
                  {submitting ? <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" /> : null}
                  REGISTRAR MATRICULA
                </button>
              </div>
            </div>
          </>
        )}
      </main>
    </div>
  )
}
