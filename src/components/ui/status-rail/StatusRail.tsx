import { CirclePause, CirclePlay, Info, LoaderCircle, RotateCcw, TriangleAlert, XCircle, CheckCircle2 } from 'lucide-react'

type Severity = 'info' | 'warn' | 'error' | 'success'

type StatusEvent = {
  id: string
  severity: Severity
  message: string
  detail: string
  time: string
}

type StatusRailProps = {
  events: StatusEvent[]
  paused: boolean
  onPausedChange: (paused: boolean) => void
  activeSeverities: Severity[]
  onToggleSeverity: (severity: Severity) => void
  loading?: boolean
  empty?: boolean
  error?: boolean
}

const severityMeta: Record<Severity, { label: string; color: string }> = {
  info: { label: 'Info', color: 'info' },
  warn: { label: 'Warn', color: 'warn' },
  error: { label: 'Error', color: 'err' },
  success: { label: 'Success', color: 'ok' },
}

const severityIcons: Record<Severity, typeof Info> = { info: Info, warn: TriangleAlert, error: XCircle, success: CheckCircle2 }

export function StatusRail({ events, paused, onPausedChange, activeSeverities, onToggleSeverity, loading = false, empty = false, error = false }: StatusRailProps) {
  if (loading) return <div className="loading-state"><LoaderCircle /><span>Connecting to event stream…</span></div>
  if (error) return <div className="error-state"><XCircle /><span>Event stream disconnected</span></div>
  if (empty) return <div className="empty-state"><RotateCcw /><span>Waiting for the first event</span></div>

  return (
    <section className="status-rail" aria-label="Status rail">
      <div className="status-rail__toolbar"><div className="component-card__meta"><span className="signal-dot" data-status={paused ? 'warn' : 'info'} /> {paused ? 'stream paused' : 'stream live'}</div><button className="icon-button" type="button" onClick={() => onPausedChange(!paused)} aria-label={paused ? 'Resume event stream' : 'Pause event stream'}>{paused ? <CirclePlay size={14} /> : <CirclePause size={14} />}</button></div>
      <div className="status-rail__filters" aria-label="Severity filters">
        {(Object.keys(severityMeta) as Severity[]).map((severity) => <button className="filter-button" type="button" key={severity} data-active={activeSeverities.includes(severity)} onClick={() => onToggleSeverity(severity)}>{severityMeta[severity].label}</button>)}
      </div>
      <div className="status-rail__feed" role="log" aria-live={paused ? 'off' : 'polite'}>
        {events.filter((event) => activeSeverities.includes(event.severity)).map((event) => {
          const Icon = severityIcons[event.severity]
          return <div className="status-event" key={event.id}><span className="signal-dot" data-status={severityMeta[event.severity].color} /><div className="status-event__copy"><span className="status-event__message"><Icon size={12} style={{ verticalAlign: 'text-bottom', marginRight: 5 }} />{event.message}</span><span className="component-card__meta">{event.detail}</span></div><span className="event-time">{event.time}</span></div>
        })}
      </div>
    </section>
  )
}

export type { Severity, StatusEvent }
