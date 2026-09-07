import type { ReactNode } from 'react'

type TopNavigationProps = {
  title: string
  rightContent?: ReactNode
}

export function TopNavigation({ title, rightContent }: TopNavigationProps) {
  return (
    <div className="card border-0 shadow-sm mb-4">
      <div className="card-body">
        <div className="row g-3 align-items-center">
          <div className="col-lg-7">
            <h1 className="h3 mb-1 fw-bold text-uppercase">{title}</h1>
            <p className="mb-0 text-muted">Sistema de matrícula institucional</p>
          </div>
          <div className="col-lg-5">
            {rightContent ?? (
              <div className="bg-secondary-subtle border rounded d-flex align-items-center justify-content-center text-center fw-semibold" style={{ minHeight: '96px' }}>
                IMAGEN PROMOCIONAL DE LA UNIVERSIDAD
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
