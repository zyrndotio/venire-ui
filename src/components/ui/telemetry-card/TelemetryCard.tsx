import { ArrowDownRight, ArrowUpRight, LoaderCircle, Minus, TriangleAlert } from 'lucide-react'

type TelemetryStatus = 'ok' | 'warn' | 'err' | 'info'

type TelemetryCardProps = {
  label: string
  value: string
  delta: string
  deltaTone?: 'ok' | 'warn' | 'err'
  status: TelemetryStatus
  statusLabel: string
  points?: number[]
  loading?: boolean
  empty?: boolean
  error?: boolean
}

function sparklinePoints(points: number[]) {
  const min = Math.min(...points)
  const max = Math.max(...points)
  const range = max - min || 1
  return points.map((point, index) => `${(index / (points.length - 1)) * 100},${46 - ((point - min) / range) * 38}`).join(' ')
}

export function TelemetryCard({ label, value, delta, deltaTone = 'ok', status, statusLabel, points = [24, 31, 26, 39, 35, 42, 37, 49, 44, 56], loading = false, empty = false, error = false }: TelemetryCardProps) {
  if (loading) return <div className="loading-state"><LoaderCircle /><span>Sampling telemetry…</span></div>
  if (error) return <div className="error-state"><TriangleAlert /><span>Telemetry unavailable</span></div>
  if (empty) return <div className="empty-state"><Minus /><span>No signal recorded yet</span></div>

  const line = sparklinePoints(points)
  const area = `0,54 ${line} 100,54`
  const DeltaIcon = deltaTone === 'ok' ? ArrowUpRight : deltaTone === 'err' ? ArrowDownRight : Minus

  return (
    <article className="telemetry-card" aria-label={`${label} telemetry`}>
      <div className="telemetry-card__top">
        <div><div className="telemetry-card__label">{label}</div><div className="telemetry-card__value">{value}</div></div>
        <span className="telemetry-card__delta" data-tone={deltaTone}><DeltaIcon size={12} />{delta}</span>
      </div>
      <svg className="telemetry-card__chart" viewBox="0 0 100 56" role="img" aria-label={`${label} trend sparkline`} preserveAspectRatio="none">
        <polyline points={area} />
        <polyline points={line} fill="none" stroke="var(--signal-info)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <div className="telemetry-card__bottom"><span><span className="signal-dot" data-status={status} /> {statusLabel}</span><span>last 24h / live</span></div>
    </article>
  )
}
