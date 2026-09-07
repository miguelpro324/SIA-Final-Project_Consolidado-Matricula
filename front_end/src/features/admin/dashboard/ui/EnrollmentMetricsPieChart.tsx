type PieChartProps = {
  students: number
  activeEnrollments: number
  pendingQuotas: number
}

type Segment = {
  label: string
  value: number
  color: string
}

const viewBoxSize = 36
const radius = 15.9155
const circumference = 100

function formatSegment(segment: Segment, offset: number, total: number) {
  const dash = total === 0 ? 0 : (segment.value / total) * circumference

  return (
    <circle
      key={segment.label}
      cx={18}
      cy={18}
      r={radius}
      fill="none"
      stroke={segment.color}
      strokeWidth={5}
      strokeDasharray={`${dash} ${circumference - dash}`}
      strokeDashoffset={offset}
      transform="rotate(-90 18 18)"
    />
  )
}

export function EnrollmentMetricsPieChart({ students, activeEnrollments, pendingQuotas }: PieChartProps) {
  const segments: Segment[] = [
    { label: 'Estudiantes', value: students, color: '#0d6efd' },
    { label: 'Matriculas activas', value: activeEnrollments, color: '#198754' },
    { label: 'Cuotas pendientes', value: pendingQuotas, color: '#ffc107' },
  ]

  const total = segments.reduce((sum, segment) => sum + segment.value, 0)
  let offset = 0

  return (
    <div className="d-flex flex-column align-items-center justify-content-center h-100">
      <svg viewBox={`0 0 ${viewBoxSize} ${viewBoxSize}`} className="w-100" style={{ maxWidth: '280px', height: '280px' }} role="img" aria-label="Distribución de estudiantes, matrículas activas y cuotas pendientes">
        <circle cx={18} cy={18} r={radius} fill="#f8f9fa" />
        {segments.map((segment) => {
          const segmentNode = formatSegment(segment, offset, total)
          offset -= (segment.value / total) * circumference
          return segmentNode
        })}
        <text x="18" y="17" textAnchor="middle" className="fw-bold" fontSize="4">
          {students}
        </text>
        <text x="18" y="22" textAnchor="middle" fill="#6c757d" fontSize="2.6">
          estudiantes
        </text>
      </svg>
    </div>
  )
}
