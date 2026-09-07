import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import api from '../../config/api'
import { Sidebar } from '../../shared/layout/Sidebar'
import { TopNavigation } from '../../shared/layout/TopNavigation'

type StudentSearchResult = {
  codEstudiante: number
  nombres: string
  apellidos: string
  fullName: string
  codEp: number
  escuela: string
  codCategoria: number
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
  sede: string
}

type EnrollmentFormResponse = {
  idMatricula: number
  student: StudentSearchResult
  termId: number
  termLabel: string
  tipoMat: string
  offeringIds: number[]
}

export function AdminRegistration() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const enrollmentId = searchParams.get('enrollmentId')
  const editMode = enrollmentId !== null
  const [query, setQuery] = useState('')
  const [searchResults, setSearchResults] = useState<StudentSearchResult[]>([])
  const [selectedStudent, setSelectedStudent] = useState<StudentSearchResult | null>(null)
  const [selectedType, setSelectedType] = useState('REGULAR')
  const [term, setTerm] = useState<Term | null>(null)
  const [offerings, setOfferings] = useState<Offering[]>([])
  const [selectedOfferingIds, setSelectedOfferingIds] = useState<number[]>([])
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    const controller = new AbortController()

    async function loadEnrollmentData() {
      setLoading(true)
      setError('')

      try {
        if (enrollmentId) {
          const enrollmentResponse = await api.get<EnrollmentFormResponse>(`/enrollments/${enrollmentId}`, {
            signal: controller.signal,
          })

          const enrollment = enrollmentResponse.data
          const offeringsResponse = await api.get<Offering[]>('/enrollments/offerings', {
            params: { termId: enrollment.termId },
            signal: controller.signal,
          })

          setSelectedStudent(enrollment.student)
          setQuery(enrollment.student.codEstudiante.toString())
          setSelectedType(enrollment.tipoMat || 'REGULAR')
          setSelectedOfferingIds(enrollment.offeringIds)
          setTerm({ idSemestre: enrollment.termId, denominacion: enrollment.termLabel })
          setOfferings(offeringsResponse.data)
          return
        }

        const termResponse = await api.get<Term>('/terms/current', { signal: controller.signal })
        const offeringsResponse = await api.get<Offering[]>('/enrollments/offerings', {
          params: { termId: termResponse.data.idSemestre },
          signal: controller.signal,
        })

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

    loadEnrollmentData()

    return () => controller.abort()
  }, [enrollmentId])

  useEffect(() => {
    const controller = new AbortController()
    const normalized = query.trim()

    if (!normalized) {
      setSearchResults([])
      setSearching(false)
      return () => controller.abort()
    }

    const timeoutId = window.setTimeout(async () => {
      setSearching(true)
      setError('')

      try {
        const response = await api.get<StudentSearchResult[]>('/students/search', {
          params: { q: normalized },
          signal: controller.signal,
        })
        setSearchResults(response.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudo ejecutar la búsqueda.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearching(false)
        }
      }
    }, 300)

    return () => {
      controller.abort()
      window.clearTimeout(timeoutId)
    }
  }, [query])

  const selectedOfferings = useMemo(
    () => offerings.filter((offering) => selectedOfferingIds.includes(offering.idOferta)),
    [offerings, selectedOfferingIds],
  )

  const totalCredits = useMemo(
    () => selectedOfferings.reduce((sum, offering) => sum + Number(offering.creditos), 0),
    [selectedOfferings],
  )

  const overLimit = totalCredits > 22

  const chooseStudent = (student: StudentSearchResult) => {
    setSelectedStudent(student)
    setQuery(student.codEstudiante.toString())
    setSearchResults([])
    setError('')
  }

  const toggleOffering = (idOferta: number) => {
    setSelectedOfferingIds((current) =>
      current.includes(idOferta) ? current.filter((value) => value !== idOferta) : [...current, idOferta],
    )
  }

  const resetForm = () => {
    setQuery('')
    setSearchResults([])
    setSelectedStudent(null)
    setSelectedType('REGULAR')
    setSelectedOfferingIds([])
  }

  const handleSubmit = async () => {
    if (!selectedStudent || !term) {
      setError('Selecciona un estudiante antes de registrar la matrícula.')
      return
    }

    if (selectedOfferingIds.length === 0) {
      setError('Selecciona al menos un curso.')
      return
    }

    if (overLimit) {
      setError('El total de créditos supera el máximo permitido.')
      return
    }

    setSubmitting(true)
    setError('')
    setSuccess('')

    try {
      const payload = {
        studentId: selectedStudent.codEstudiante,
        termId: term.idSemestre,
        offeringIds: selectedOfferingIds,
        tipoMat: selectedType,
      }

      if (editMode && enrollmentId) {
        await api.put(`/enrollments/${enrollmentId}`, payload)
      } else {
        await api.post('/enrollments', payload)
      }
      setSuccess('Matrícula registrada correctamente.')
      resetForm()
      navigate('/admin/enrollments', { replace: true })
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'No se pudo registrar la matrícula.')
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="admin" />

      <main className="flex-grow-1 p-4">
        <TopNavigation title={editMode ? 'EDITAR MATRICULA' : 'REGISTRO DE MATRICULA'} />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Cargando matrícula administrativa" />
          </div>
        ) : (
          <div className="d-grid gap-4">
            {error ? <div className="alert alert-danger mb-0">{error}</div> : null}
            {success ? <div className="alert alert-success mb-0">{success}</div> : null}

            <section className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0">
                <h2 className="h5 mb-0 fw-bold text-uppercase">BUSQUEDA DE ESTUDIANTES</h2>
              </div>
              <div className="card-body">
                <div className="row g-4">
                  <div className="col-lg-5">
                    <label className="form-label fw-semibold" htmlFor="student-search">
                      BUSQUEDA DE ESTUDIANTES
                    </label>
                    <div className="input-group mb-3">
                      <span className="input-group-text">🔎</span>
                      <input
                        id="student-search"
                        className="form-control"
                        value={query}
                        onChange={(event) => setQuery(event.target.value)}
                        placeholder="Escriba un nombre o código"
                      />
                    </div>

                    {searching ? (
                      <div className="d-flex justify-content-center py-3">
                        <div className="spinner-border spinner-border-sm text-primary" role="status" aria-label="Buscando estudiantes" />
                      </div>
                    ) : null}

                    <div className="list-group">
                      {searchResults.map((student) => (
                        <button
                          key={student.codEstudiante}
                          type="button"
                          className={`list-group-item list-group-item-action ${selectedStudent?.codEstudiante === student.codEstudiante ? 'active' : ''}`}
                          onClick={() => chooseStudent(student)}
                        >
                          <div className="fw-semibold">{student.fullName}</div>
                          <div className="small">
                            {student.codEstudiante} · {student.escuela}
                          </div>
                        </button>
                      ))}
                    </div>

                    {!searching && query.trim() && searchResults.length === 0 ? (
                      <div className="alert alert-secondary mt-3 mb-0">Sin resultados.</div>
                    ) : null}
                  </div>

                  <div className="col-lg-7">
                    <div className="row g-3">
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">CODIGO</label>
                        <input className="form-control" value={selectedStudent?.codEstudiante ?? ''} readOnly />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">NOMBRE</label>
                        <input className="form-control" value={selectedStudent?.nombres ?? ''} readOnly />
                      </div>
                      <div className="col-md-4">
                        <label className="form-label fw-semibold">APELLIDOS</label>
                        <input className="form-control" value={selectedStudent?.apellidos ?? ''} readOnly />
                      </div>
                      <div className="col-md-6">
                        <label className="form-label fw-semibold">ESCUELA</label>
                        <input className="form-control" value={selectedStudent?.escuela ?? ''} readOnly />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label fw-semibold">SEMESTRE</label>
                        <input className="form-control" value={term?.denominacion ?? ''} readOnly />
                      </div>
                      <div className="col-md-3">
                        <label className="form-label fw-semibold">TIPO DE MATRICULA</label>
                        <select className="form-select" value={selectedType} onChange={(event) => setSelectedType(event.target.value)}>
                          <option value="REGULAR">Regular</option>
                          <option value="EXTEMPORANEA">Extemporanea</option>
                        </select>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section className="card border-0 shadow-sm">
              <div className="card-header bg-white border-0">
                <h2 className="h5 mb-0 fw-bold text-uppercase">CURSOS DISPONIBLES</h2>
              </div>
              <div className="card-body table-responsive">
                <table className="table table-striped align-middle mb-0">
                  <thead>
                    <tr>
                      <th>Seleccion</th>
                      <th>Nombre</th>
                      <th>Creditos</th>
                      <th>Grupo</th>
                      <th>Campus</th>
                    </tr>
                  </thead>
                  <tbody>
                    {offerings.map((offering) => (
                      <tr key={offering.idOferta}>
                        <td>
                          <input
                            type="checkbox"
                            className="form-check-input"
                            checked={selectedOfferingIds.includes(offering.idOferta)}
                            onChange={() => toggleOffering(offering.idOferta)}
                          />
                        </td>
                        <td>{offering.nombreAsignatura}</td>
                        <td>{Number(offering.creditos)}</td>
                        <td>{offering.grupo}</td>
                        <td>{offering.sede}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="card-footer bg-white border-0 d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
                <div className={`fw-bold fs-5 ${overLimit ? 'text-danger' : ''}`}>
                  CREDITOS SELECCIONADOS: {totalCredits}/22
                </div>
                <button
                  type="button"
                  className="btn btn-primary fw-semibold"
                  disabled={submitting || overLimit || !selectedStudent || selectedOfferingIds.length === 0}
                  onClick={handleSubmit}
                >
                  {submitting ? <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" /> : null}
                  {editMode ? 'ACTUALIZAR MATRICULA' : 'REGISTRAR MATRICULA'}
                </button>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  )
}
