import { useEffect, useState, type FormEvent } from 'react'
import api from '../../../../config/api'
import { Sidebar } from '../../../../shared/layout/Sidebar'
import { TopNavigation } from '../../../../shared/layout/TopNavigation'

type StudentRow = {
  codEstudiante: number
  nombres: string
  apellidos: string
  fullName: string
  codEp: number
  escuela: string
  codCategoria: number
  categoria: string
}

type SchoolOption = {
  codEp: number
  nombreEscuela: string
}

type CategoryOption = {
  codCategoria: number
  nombreCategoria: string
}

type StudentFormState = {
  codEstudiante: string
  nombres: string
  apellidos: string
  codEp: string
  codCategoria: string
}

const emptyForm: StudentFormState = {
  codEstudiante: '',
  nombres: '',
  apellidos: '',
  codEp: '',
  codCategoria: '',
}

export function StudentsManagementPage() {
  const [students, setStudents] = useState<StudentRow[]>([])
  const [schools, setSchools] = useState<SchoolOption[]>([])
  const [categories, setCategories] = useState<CategoryOption[]>([])
  const [form, setForm] = useState<StudentFormState>(emptyForm)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')
  const [editingId, setEditingId] = useState<number | null>(null)

  useEffect(() => {
    const controller = new AbortController()

    async function loadData() {
      setLoading(true)
      setError('')

      try {
        const [studentsResponse, schoolsResponse, categoriesResponse] = await Promise.all([
          api.get<StudentRow[]>('/students', { signal: controller.signal }),
          api.get<SchoolOption[]>('/schools', { signal: controller.signal }),
          api.get<CategoryOption[]>('/categories', { signal: controller.signal }),
        ])

        setStudents(studentsResponse.data)
        setSchools(schoolsResponse.data)
        setCategories(categoriesResponse.data)
      } catch (caughtError) {
        if (!controller.signal.aborted) {
          setError(caughtError instanceof Error ? caughtError.message : 'No se pudieron cargar los estudiantes.')
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }

    loadData()

    return () => controller.abort()
  }, [])

  const beginEdit = (student: StudentRow) => {
    setEditingId(student.codEstudiante)
    setForm({
      codEstudiante: String(student.codEstudiante),
      nombres: student.nombres,
      apellidos: student.apellidos,
      codEp: String(student.codEp),
      codCategoria: String(student.codCategoria),
    })
    setSuccess('')
  }

  const resetForm = () => {
    setEditingId(null)
    setForm(emptyForm)
  }

  const submitForm = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSaving(true)
    setError('')
    setSuccess('')

    const payload = {
      codEstudiante: Number(form.codEstudiante),
      nombres: form.nombres,
      apellidos: form.apellidos,
      codEp: Number(form.codEp),
      codCategoria: Number(form.codCategoria),
    }

    try {
      if (editingId) {
        await api.put(`/students/${editingId}`, payload)
      } else {
        await api.post('/students', payload)
      }

      const refreshed = await api.get<StudentRow[]>('/students')
      setStudents(refreshed.data)
      resetForm()
      setSuccess(editingId ? 'Estudiante actualizado.' : 'Estudiante creado.')
    } catch (caughtError) {
      setError(caughtError instanceof Error ? caughtError.message : 'No se pudo guardar el estudiante.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role="admin" />
      <main className="flex-grow-1 p-4">
        <TopNavigation title="ADMINISTRACION DE ESTUDIANTES" />

        {error ? <div className="alert alert-danger">{error}</div> : null}
        {success ? <div className="alert alert-success">{success}</div> : null}

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card shadow-sm border-0">
              <div className="card-header bg-white border-0">
                <h2 className="h5 mb-0 fw-bold text-uppercase">Lista de estudiantes</h2>
              </div>
              <div className="card-body table-responsive">
                {loading ? (
                  <div className="d-flex justify-content-center py-5">
                    <div className="spinner-border text-primary" role="status" aria-label="Cargando estudiantes" />
                  </div>
                ) : (
                  <table className="table table-striped align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Código</th>
                        <th>Nombre</th>
                        <th>Escuela</th>
                        <th>Categoría</th>
                        <th />
                      </tr>
                    </thead>
                    <tbody>
                      {students.map((student) => (
                        <tr key={student.codEstudiante}>
                          <td>{student.codEstudiante}</td>
                          <td>{student.fullName}</td>
                          <td>{student.escuela}</td>
                          <td>{student.categoria}</td>
                          <td className="text-end">
                            <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => beginEdit(student)}>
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
                <h2 className="h5 mb-0 fw-bold text-uppercase">{editingId ? 'Editar estudiante' : 'Nuevo estudiante'}</h2>
              </div>
              <div className="card-body">
                <form className="d-grid gap-3" onSubmit={submitForm}>
                  <div>
                    <label className="form-label fw-semibold">Codigo</label>
                    <input className="form-control" value={form.codEstudiante} onChange={(event) => setForm({ ...form, codEstudiante: event.target.value })} />
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Nombres</label>
                    <input className="form-control" value={form.nombres} onChange={(event) => setForm({ ...form, nombres: event.target.value })} />
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Apellidos</label>
                    <input className="form-control" value={form.apellidos} onChange={(event) => setForm({ ...form, apellidos: event.target.value })} />
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Escuela</label>
                    <select className="form-select" value={form.codEp} onChange={(event) => setForm({ ...form, codEp: event.target.value })}>
                      <option value="">Seleccione</option>
                      {schools.map((school) => (
                        <option key={school.codEp} value={school.codEp}>
                          {school.nombreEscuela}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="form-label fw-semibold">Categoria</label>
                    <select className="form-select" value={form.codCategoria} onChange={(event) => setForm({ ...form, codCategoria: event.target.value })}>
                      <option value="">Seleccione</option>
                      {categories.map((category) => (
                        <option key={category.codCategoria} value={category.codCategoria}>
                          {category.nombreCategoria}
                        </option>
                      ))}
                    </select>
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
