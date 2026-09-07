import { useState, type FormEvent } from 'react'
import axios from 'axios'
import { Navigate, useNavigate } from 'react-router-dom'
import api from '../../../config/api'
import { useAuth } from '../../../app/auth/useAuth'

export function LoginPage() {
  const { session, login } = useAuth()
  const navigate = useNavigate()
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  if (session) {
    return <Navigate replace to={session.role === 'admin' ? '/admin/dashboard' : '/student/consolidado'} />
  }

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const normalized = username.trim()

    try {
      if (!normalized) {
        throw new Error('Ingresa un usuario válido.')
      }

      if (normalized.toLowerCase() === 'admin') {
        login({ username: 'admin', role: 'admin' })
        navigate('/admin/dashboard', { replace: true })
        return
      }

      if (!/^\d+$/.test(normalized)) {
        throw new Error('Ingresa un código de estudiante válido.')
      }

      await api.get(`/students/${normalized}`)
      login({ username: normalized, role: 'student', studentId: normalized })
      navigate('/student/consolidado', { replace: true })
    } catch (caughtError) {
      if (axios.isAxiosError(caughtError) && caughtError.response?.status === 404) {
        setError('El código de estudiante no existe.')
        return
      }

      setError(caughtError instanceof Error ? caughtError.message : 'No fue posible iniciar sesión.')
    }
  }

  return (
    <div className="container-fluid min-vh-100 d-flex flex-column bg-light">
      <div className="row align-items-start pt-4 px-3">
        <div className="col text-center">
          <h1 className="h2 fw-bold mb-0">SISTEMA DE MATRICULA</h1>
        </div>
        <div className="col-auto">
          <div className="bg-secondary-subtle border rounded px-4 py-3 fw-semibold text-center">
            LOGO DE LA UNIVERSIDAD
          </div>
        </div>
      </div>

      <div className="row flex-grow-1 align-items-center justify-content-center px-3 py-4">
        <div className="col-12 col-md-4 mx-auto">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              <form className="d-grid gap-3" onSubmit={handleSubmit}>
                <div>
                  <label className="form-label fw-semibold" htmlFor="user">
                    USER
                  </label>
                  <input
                    id="user"
                    className="form-control"
                    type="text"
                    value={username}
                    onChange={(event) => setUsername(event.target.value)}
                  />
                </div>

                <div>
                  <label className="form-label fw-semibold" htmlFor="password">
                    Contraseña
                  </label>
                  <input
                    id="password"
                    className="form-control"
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                  />
                </div>

                {error ? <div className="alert alert-danger mb-0">{error}</div> : null}

                <button type="submit" className="btn btn-primary fw-semibold">
                  INGRESAR
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <div className="row px-3 pb-4">
        <div className="col-12">
          <div className="bg-secondary-subtle border rounded d-flex align-items-center justify-content-center fw-semibold text-center" style={{ minHeight: '120px' }}>
            IMAGEN PROMOCIONAL DE LA UNIVERSIDAD
          </div>
        </div>
      </div>
    </div>
  )
}
