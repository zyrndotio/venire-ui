import { type ReactNode } from 'react'

export type RetroBadgeProps = { children?: ReactNode; variant?: 'counter' | 'construction' | 'live'; value?: string }

export function RetroBadge({ children, variant = 'counter', value = '000042' }: RetroBadgeProps) {
  const content = children ?? (variant === 'counter' ? value : variant === 'construction' ? 'UNDER CONSTRUCTION' : '● LIVE')
  return <span className={`venire-badge venire-badge--${variant}`} role="status">{content}</span>
}
