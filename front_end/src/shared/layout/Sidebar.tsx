import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../app/auth/useAuth'
import { NavLink } from 'react-router-dom'
import type { Role } from '../../app/auth/auth-context'

type SidebarProps = {
  role: Role
}

const adminItems = [
  { label: 'DASHBOARD', to: '/admin/dashboard' },
  { label: 'ESTUDIANTES', to: '/admin/students' },
  { label: 'ASIGNATURAS', to: '/admin/courses' },
  { label: 'MATRICULAS', to: '/admin/enrollments' },
  { label: 'PAGOS', to: '/admin/payments' },
  { label: 'REPORTES', to: '/admin/reports' },
]

const studentItems = [
  { label: 'CONSOLIDADO', to: '/student/consolidado' },
  { label: 'REGISTRO', to: '/student/registration' },
  { label: 'MIS PAGOS', to: '/student/payments' },
  { label: 'REPORTES', to: '/student/reports' },
]

export function Sidebar({ role }: SidebarProps) {
  const navigate = useNavigate()
  const { logout } = useAuth()
  const items = role === 'admin' ? adminItems : studentItems

  const handleLogout = () => {
    logout()
    navigate('/login', { replace: true })
  }

  return (
    <aside className="bg-dark text-white d-flex flex-column justify-content-between p-3 border-end flex-shrink-0 sticky-top align-self-start" style={{ width: '280px' }}>
      <div>
        <div className="bg-secondary-subtle text-dark border rounded d-flex align-items-center justify-content-center text-center fw-semibold mb-4" style={{ minHeight: '90px' }}>
          LOGO DE LA UNIVERSIDAD
        </div>

        <nav className="d-grid gap-2">
          {items.map((item) => (
            <NavLink
              key={item.label}
              to={item.to}
              className={({ isActive }) => `btn text-start fw-semibold ${isActive ? 'btn-light' : 'btn-outline-light'}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>

      <div className="pt-4 d-grid gap-2">
        <div className="text-center small text-uppercase fw-semibold">
          NAME DE LA U
        </div>
        <button type="button" className="btn btn-outline-light fw-semibold" onClick={handleLogout}>
          CERRAR SESION
        </button>
      </div>
    </aside>
  )
}
