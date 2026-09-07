import { Sidebar } from './Sidebar'
import { TopNavigation } from './TopNavigation'
import type { Role } from '../../app/auth/auth-context'

type SectionPlaceholderPageProps = {
  role: Role
  title: string
  message: string
}

export function SectionPlaceholderPage({ role, title, message }: SectionPlaceholderPageProps) {
  return (
    <div className="d-flex min-vh-100 bg-light">
      <Sidebar role={role} />
      <main className="flex-grow-1 p-4">
        <TopNavigation title={title} />
        <div className="card shadow-sm border-0">
          <div className="card-body">
            <div className="alert alert-info mb-0">{message}</div>
          </div>
        </div>
      </main>
    </div>
  )
}
