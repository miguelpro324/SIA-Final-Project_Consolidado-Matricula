import { useEffect, useState, type FormEvent } from 'react'
import api from '../../../../config/api'
import { Sidebar } from '../../../../shared/layout/Sidebar'
import { TopNavigation } from '../../../../shared/layout/TopNavigation'

type CourseRow = {
  codAsignatura: number
  nombre: string
  credTeoria: string | number
  credPractica: string | number
  totalCreditos: string | number
}

type CourseFormState = {
  codAsignatura: string
  nombre: string
  credTeoria: string
  credPractica: string
}

const emptyCourseForm: CourseFormState = {
  codAsignatura: '',
  nombre: '',
  credTeoria: '',
  credPractica: '',
}

export function CoursesManagementPage() {
  const [courses, setCourses] = useState<CourseRow[]>([])
  const [form, setForm] = useState<CourseFormState>(emptyCourseForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadCourses() {
      setLoading(true)
      setError('')

      try {
        const response = await api.get<CourseRow[]>('/courses', { signal: controller.signal })
        setCourses(response.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudieron cargar las asignaturas.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadCourses()

    return () => controller.abort()
  }, [])

  const beginEdit = (course: CourseRow) => {
    setEditingId(course.codAsignatura)
    setForm({
      codAsignatura: String(course.codAsignatura),
      nombre: course.nombre,
      credTeoria: String(course.credTeoria),
      credPractica: String(course.credPractica),
    })
    setSuccess('')
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(emptyCourseForm)
  }

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    const payload = {
      codAsignatura: Number(form.codAsignatura),
      nombre: form.nombre,
      credTeoria: Number(form.credTeoria),
      credPractica: Number(form.credPractica),
    }

    try {
      if (editingId) {
        await api.put(`/courses/${editingId}`, payload)
      } else {
        await api.post('/courses', payload)
      }

      const refreshed = await api.get<CourseRow[]>('/courses')
      setCourses(refreshed.data)
      resetForm()
      setSuccess(editingId ? 'Asignatura actualizada.' : 'Asignatura creada.')
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'No se pudo guardar la asignatura.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="admin" />
      <main className="flex-grow-1 p-4">
        <TopNavigation title="ADMINISTRACION DE ASIGNATURAS" />

        {error ? <div className="alert alert-danger">{error}</div> : null}
        {success ? <div className="alert alert-success">{success}</div> : null}

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-0">
                <h2 className="h5 mb-0 fw-bold text-uppercase">Lista de asignaturas</h2>
              </div>
              <div className="card-body table-responsive">
                {loading ? (
                  <div className="d-flex justify-content-center py-5">
                    <div className="spinner-border text-primary" role="status" aria-label="Cargando asignaturas" />
                  </div>
                ) : (
                  <table className="table table-striped align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Código</th>
                        <th>Nombre</th>
                        <th>Teoría</th>
                        <th>Práctica</th>
                        <th>Total</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {courses.map((course) => (
                        <tr key={course.codAsignatura}>
                          <td>{course.codAsignatura}</td>
                          <td>{course.nombre}</td>
                          <td>{course.credTeoria}</td>
                          <td>{course.credPractica}</td>
                          <td>{course.totalCreditos}</td>
                          <td className="text-end">
                            <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => beginEdit(course)}>
                              Editar
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                )}
              </div>
            </div>
          </div>

          <div className="col-lg-5">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-0">
                <h2 className="h5 mb-0 fw-bold text-uppercase">{editingId ? 'Editar asignatura' : 'Nueva asignatura'}</h2>
              </div>
              <div className="card-body">
                <form className="d-grid gap-3" onSubmit={submitForm}>
                  <div>
                    <label className="form-label fw-semibold">Código</label>
                    <input className="form-control" value={form.codAsignatura} onChange={(event) => setForm({ ...form, codAsignatura: event.target.value })} />
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Nombre</label>
                    <input className="form-control" value={form.nombre} onChange={(event) => setForm({ ...form, nombre: event.target.value })} />
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Créditos teóricos</label>
                    <input className="form-control" type="number" step="0.01" value={form.credTeoria} onChange={(event) => setForm({ ...form, credTeoria: event.target.value })} />
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Créditos prácticos</label>
                    <input className="form-control" type="number" step="0.01" value={form.credPractica} onChange={(event) => setForm({ ...form, credPractica: event.target.value })} />
                  </div>
                  <div className="d-flex gap-2">
                    <button type="submit" className="btn btn-primary" disabled={saving}>
                      {saving ? <span className="spinner-border spinner-border-sm me-2" aria-hidden="true" /> : null}
                      {editingId ? 'Actualizar' : 'Guardar'}
                    </button>
                    <button type="button" className="btn btn-outline-secondary" onClick={resetForm}>
                      Limpiar
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
