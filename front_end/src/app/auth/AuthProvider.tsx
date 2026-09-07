import { useEffect, useMemo, useState, type ReactNode } from 'react'
import { AUTH_ROLE_KEY, AUTH_STUDENT_ID_KEY, AUTH_USERNAME_KEY, AuthContext, buildDisplayName, loadSession, type AuthContextValue, type AuthSession } from './auth-context'

export function AuthProvider({ children }: { children: ReactNode }) {
  const [session, setSession] = useState<AuthSession | null>(() => loadSession())

  useEffect(() => {
    if (session) {
      window.localStorage.setItem(AUTH_ROLE_KEY, session.role === 'admin' ? 'ADMIN' : 'STUDENT')
      window.localStorage.setItem(AUTH_USERNAME_KEY, session.username)
      if (session.studentId) {
        window.localStorage.setItem(AUTH_STUDENT_ID_KEY, session.studentId)
      } else {
        window.localStorage.removeItem(AUTH_STUDENT_ID_KEY)
      }
    } else {
      window.localStorage.removeItem(AUTH_ROLE_KEY)
      window.localStorage.removeItem(AUTH_USERNAME_KEY)
      window.localStorage.removeItem(AUTH_STUDENT_ID_KEY)
    }
  }, [session])

  const value = useMemo<AuthContextValue>(
    () => ({
      session,
      isAuthenticated: session !== null,
      login: (nextSession: Omit<AuthSession, 'displayName'>) => {
        const normalizedSession = {
          ...nextSession,
          username: nextSession.username.trim(),
        }

        setSession({
          ...normalizedSession,
          displayName: buildDisplayName(normalizedSession),
        })
      },
      logout: () => {
        window.localStorage.clear()
        window.sessionStorage.clear()
        setSession(null)
      },
    }),
    [session],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
