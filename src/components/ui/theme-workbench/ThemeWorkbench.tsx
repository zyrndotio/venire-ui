import { Moon, Palette, Sun, Zap } from 'lucide-react'
import { useState } from 'react'

type Theme = 'dark' | 'paper'
type Density = 'compact' | 'comfortable'
type Motion = 'full' | 'reduced'

type ThemeWorkbenchProps = {
  theme: Theme
  density: Density
  motion: Motion
  onThemeChange: (theme: Theme) => void
  onDensityChange: (density: Density) => void
  onMotionChange: (motion: Motion) => void
  compact?: boolean
}

export function ThemeWorkbench({ theme, density, motion, onThemeChange, onDensityChange, onMotionChange, compact = false }: ThemeWorkbenchProps) {
  const [notice, setNotice] = useState('')

  function commit(message: string) {
    setNotice(message)
    window.setTimeout(() => setNotice(''), 1400)
  }

  function setTheme(next: Theme) {
    onThemeChange(next)
    commit(`Theme set to ${next}`)
  }

  function setDensity(next: Density) {
    onDensityChange(next)
    commit(`Density set to ${next}`)
  }

  function setMotion(next: Motion) {
    onMotionChange(next)
    commit(next === 'reduced' ? 'Motion reduced' : 'Motion enabled')
  }

  return (
    <section className="theme-workbench" aria-label="Theme workbench controls">
      {!compact && <div className="theme-workbench__row"><div className="theme-workbench__label"><span className="theme-workbench__title">Theme workbench</span><span className="theme-workbench__hint">Live token control</span></div><Palette size={16} color="var(--signal-info)" /></div>}
      <div className="theme-workbench__row">
        <span className="theme-workbench__hint">Surface</span>
        <div className="segmented-control" role="group" aria-label="Theme mode">
          <button className="segment-button" type="button" data-active={theme === 'dark'} onClick={() => setTheme('dark')}><Moon size={11} /> Dark</button>
          <button className="segment-button" type="button" data-active={theme === 'paper'} onClick={() => setTheme('paper')}><Sun size={11} /> Paper</button>
        </div>
      </div>
      <div className="theme-workbench__row">
        <span className="theme-workbench__hint">Density</span>
        <div className="segmented-control" role="group" aria-label="Density mode">
          <button className="segment-button" type="button" data-active={density === 'compact'} onClick={() => setDensity('compact')}>Compact</button>
          <button className="segment-button" type="button" data-active={density === 'comfortable'} onClick={() => setDensity('comfortable')}>Comfort</button>
        </div>
      </div>
      <div className="theme-workbench__row">
        <span className="theme-workbench__hint">Motion</span>
        <button className="segment-button" type="button" data-active={motion === 'full'} onClick={() => setMotion(motion === 'full' ? 'reduced' : 'full')} aria-pressed={motion === 'full'}><Zap size={11} /> {motion === 'full' ? 'On' : 'Reduced'}</button>
      </div>
      <span className="live-region" role="status" aria-live="polite">{notice}</span>
    </section>
  )
}
