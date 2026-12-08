import { type ReactNode } from 'react'

export type RetroTickerProps = { children: ReactNode; label?: string; speed?: 'slow' | 'normal' | 'fast' }

export function RetroTicker({ children, label = 'News ticker', speed = 'normal' }: RetroTickerProps) {
  return <div className={`venire-ticker venire-ticker--${speed}`} aria-label={label} role="marquee"><div className="venire-ticker__track"><span>{children}</span><span aria-hidden="true">{children}</span></div></div>
}
