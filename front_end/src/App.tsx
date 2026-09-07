import { BrowserRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom'
import { AuthProvider } from './app/auth/AuthProvider'
import { useAuth } from './app/auth/useAuth'
import { LoginPage } from './features/auth/ui/LoginPage'
import { AdminDashboardPage } from './features/admin/dashboard/ui/AdminDashboardPage'
import { StudentsManagementPage } from './features/admin/students/ui/StudentsManagementPage'
import { CoursesManagementPage } from './features/admin/courses/ui/CoursesManagementPage'
import { AdminEnrollments } from './features/admin/AdminEnrollments'
import { AdminPayments } from './features/admin/AdminPayments'
import { AdminRegistration } from './features/admin/AdminRegistration'
import { StudentConsolidadoPage } from './features/student/consolidado/ui/StudentConsolidadoPage'
import { StudentPayments } from './features/student/StudentPayments'
import { RegistrationPage } from './features/student/registration/ui/RegistrationPage'
import { SectionPlaceholderPage } from './shared/layout/SectionPlaceholderPage'

function ProtectedRoute({ allowedRoles }: { allowedRoles: Array<'admin' | 'student'> }) {
  const { session } = useAuth()

  if (!session) {
    return <Navigate replace to="/login" />
  }

  if (!allowedRoles.includes(session.role)) {
    return <Navigate replace to={session.role === 'admin' ? '/admin/dashboard' : '/student/consolidado'} />
  }

  return <Outlet />
}

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate replace to="/login" />} />
        <Route path="/login" element={<LoginPage />} />
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin" element={<Navigate replace to="/admin/dashboard" />} />
          <Route path="/admin/dashboard" element={<AdminDashboardPage />} />
          <Route path="/admin/students" element={<StudentsManagementPage />} />
          <Route path="/admin/courses" element={<CoursesManagementPage />} />
          <Route path="/admin/enrollment-search" element={<Navigate replace to="/admin/enrollments" />} />
          <Route path="/admin/enrollments" element={<AdminEnrollments />} />
          <Route path="/admin/registration" element={<AdminRegistration />} />
          <Route path="/admin/payments" element={<AdminPayments />} />
          <Route
            path="/admin/reports"
            element={<SectionPlaceholderPage role="admin" title="REPORTES" message="La sección de reportes mostrará métricas y exportaciones independientes de pagos." />}
          />
        </Route>
        <Route element={<ProtectedRoute allowedRoles={['student']} />}>
          <Route path="/student" element={<Navigate replace to="/student/consolidado" />} />
          <Route path="/student/consolidado" element={<StudentConsolidadoPage />} />
          <Route path="/student/registration" element={<RegistrationPage />} />
          <Route path="/student/payments" element={<StudentPayments />} />
          <Route
            path="/student/reports"
            element={<SectionPlaceholderPage role="student" title="REPORTES" message="La sección de reportes del estudiante tendrá su propia vista." />}
          />
        </Route>
        <Route path="*" element={<Navigate replace to="/" />} />
      </Routes>
    </BrowserRouter>
  )
}

function App() {
  return (
    <AuthProvider>
      <AppRouter />
    </AuthProvider>
  )
}

export default App
