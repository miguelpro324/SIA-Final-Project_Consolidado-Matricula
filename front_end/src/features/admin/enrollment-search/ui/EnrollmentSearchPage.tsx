import { useEffect, useState } from 'react'
import api from '../../../../config/api'
import { useDebouncedValue } from '../../../../shared/hooks/useDebouncedValue'
import { Sidebar } from '../../../../shared/layout/Sidebar'
import { TopNavigation } from '../../../../shared/layout/TopNavigation'

type SearchStudent = {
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

export function EnrollmentSearchPage() {
  const [query, setQuery] = useState('')
  const debouncedQuery = useDebouncedValue(query)
  const [results, setResults] = useState<SearchStudent[]>([])
  const [selectedStudent, setSelectedStudent] = useState<SearchStudent | null>(null)
  const [currentTerm, setCurrentTerm] = useState<Term | null>(null)
  const [loading, setLoading] = useState(true)
  const [searching, setSearching] = useState(false)
  const [error, setError] = useState('')
  const [tipoMatricula, setTipoMatricula] = useState('REGULAR')

  useEffect(() => {
    const controller = new AbortController()

    async function loadTerm() {
      setLoading(true)
      try {
        const response = await api.get<Term>('/terms/current', { signal: controller.signal })
        setCurrentTerm(response.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudo cargar el semestre actual.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadTerm()

    return () => controller.abort()
  }, [])

  useEffect(() => {
    const controller = new AbortController()

    async function searchStudents() {
      const normalized = debouncedQuery.trim()
      if (!normalized) {
        setResults([])
        return
      }

      setSearching(true)
      setError('')

      try {
        const response = await api.get<SearchStudent[]>('/students/search', {
          params: { q: normalized },
          signal: controller.signal,
        })
        setResults(response.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudo ejecutar la búsqueda.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setSearching(false)
        }
      }
    }

    searchStudents()

    return () => controller.abort()
  }, [debouncedQuery])

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="admin" />
      <main className="flex-grow-1 p-4">
        <TopNavigation title="BUSQUEDA DE ESTUDIANTES" />

        {loading ? (
          <div className="d-flex justify-content-center py-5">
            <div className="spinner-border text-primary" role="status" aria-label="Cargando semestre" />
          </div>
        ) : error ? (
          <div className="alert alert-danger">{error}</div>
        ) : (
          <div className="card shadow-sm border-0">
            <div className="card-body">
              <div className="row g-4">
                <div className="col-lg-5">
                  <label className="form-label fw-semibold" htmlFor="student-query">
                    BUSQUEDA DE ESTUDIANTES
                  </label>
                  <div className="input-group mb-3">
                    <span className="input-group-text">🔎</span>
                    <input id="student-query" className="form-control" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Escriba un nombre, código o escuela" />
                  </div>

                  {searching ? (
                    <div className="d-flex justify-content-center py-3">
                      <div className="spinner-border spinner-border-sm text-primary" role="status" aria-label="Buscando estudiantes" />
                    </div>
                  ) : null}

                  <div className="list-group">
                    {results.map((student) => (
                      <button key={student.codEstudiante} type="button" className="list-group-item list-group-item-action" onClick={() => setSelectedStudent(student)}>
                        <div className="fw-semibold">{student.fullName}</div>
                        <div className="small text-muted">
                          {student.codEstudiante} · {student.escuela}
                        </div>
                      </button>
                    ))}
                  </div>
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
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">SEMESTRE</label>
                      <input className="form-control" value={currentTerm?.denominacion ?? ''} readOnly />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-semibold">TIPO DE MATRICULA</label>
                      <select className="form-select" value={tipoMatricula} onChange={(event) => setTipoMatricula(event.target.value)}>
                        <option value="REGULAR">REGULAR</option>
                        <option value="EXTEMPORANEA">EXTEMPORANEA</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
