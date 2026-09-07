import { createContext } from 'react'

export type Role = 'admin' | 'student'

export type AuthSession = {
  username: string
  role: Role
  displayName: string
  studentId?: string
}

export type AuthContextValue = {
  session: AuthSession | null
  isAuthenticated: boolean
  login: (session: Omit<AuthSession, 'displayName'>) => void
  logout: () => void
}

export const AUTH_ROLE_KEY = 'role'
export const AUTH_USERNAME_KEY = 'username'
export const AUTH_STUDENT_ID_KEY = 'studentId'

export const AuthContext = createContext<AuthContextValue | undefined>(undefined)

export function resolveRole(role: string | null): Role | null {
  const normalized = role?.trim().toLowerCase()
  if (normalized === 'admin') {
    return 'admin'
  }

  if (normalized === 'student') {
    return 'student'
  }

  return null
}

export function buildDisplayName(session: Omit<AuthSession, 'displayName'>) {
  if (session.role === 'admin') {
    return 'Administrador'
  }

  return session.studentId ?? (session.username.trim() || 'Estudiante')
}

export function loadSession(): AuthSession | null {
  const role = resolveRole(window.localStorage.getItem(AUTH_ROLE_KEY))
  if (!role) {
    return null
  }

  const username = window.localStorage.getItem(AUTH_USERNAME_KEY) ?? (role === 'admin' ? 'admin' : '')
  const studentId = window.localStorage.getItem(AUTH_STUDENT_ID_KEY) ?? undefined

  return {
    username,
    role,
    displayName: buildDisplayName({ username, role, studentId }),
    studentId,
  }
}
