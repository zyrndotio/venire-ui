import { useState } from 'react'
import { RetroBadge, RetroButton, RetroInput, RetroTicker, RetroWindow, useVenireTheme, type RetroTheme } from './index'

const themes: Array<{ id: RetroTheme; label: string; detail: string }> = [
  { id: '80s', label: '1980s CRT', detail: 'Phosphor green terminal signal' },
  { id: '90s', label: '1990s desktop', detail: 'Windows 95/98 bevels' },
  { id: 'web1', label: 'Web 1.0', detail: 'Starfields and neon ridges' },
  { id: 'web2', label: 'Web 2.0', detail: 'Glossy aqua gradients' },
]

function ThemeControls() {
  const { theme, setTheme, soundEnabled, toggleSound } = useVenireTheme()
  return <div className="venire-toolbar" aria-label="Theme controls">
    {themes.map((item) => <RetroButton key={item.id} tone={theme === item.id ? 'primary' : 'default'} onClick={() => setTheme(item.id)}>{item.label}</RetroButton>)}
    <RetroButton onClick={toggleSound}>{soundEnabled ? 'Sound: on' : 'Sound: off'}</RetroButton>
  </div>
}

function PlaygroundContent() {
  const { theme, setTheme } = useVenireTheme()
  const [closed, setClosed] = useState(false)
  const current = themes.find((item) => item.id === theme) ?? themes[1]
  return <main className="venire-playground venire-crt">
    <div className="venire-page">
      <header className="venire-header">
        <div>
          <h1 className="venire-title">Venire UI</h1>
          <p className="venire-subtitle">A multi-era retro styling package for interfaces that remember where the web came from.</p>
        </div>
        <div className="venire-row"><RetroBadge variant="live" /><RetroBadge variant="counter" value="008042" /></div>
      </header>
      <ThemeControls />
      <RetroTicker speed="slow">Now viewing: {current.label} — {current.detail} · Venire ships CSS and React components from one package ·</RetroTicker>
      <section className="venire-demo-grid" style={{ marginTop: 18 }}>
        <div className="venire-stack">
          {!closed ? <RetroWindow title={`VENIRE.EXE — ${current.label}`} width="100%" onClose={() => setClosed(true)}>
            <div className="venire-stack">
              <div className="venire-row"><RetroBadge variant="construction" /><span>Theme: {theme}</span></div>
              <p className="venire-caption">Drag this titlebar with Pointer Events. Minimize or close it to test the era framing and sound feedback.</p>
              <RetroInput label="Operator name" name="operator" placeholder="Type something retro…" />
              <div className="venire-row"><RetroButton tone="primary">Commit signal</RetroButton><RetroButton tone="danger">Abort</RetroButton></div>
            </div>
          </RetroWindow> : <div className="venire-card"><h2>Window closed</h2><p className="venire-caption">The OS-style window is gone. Restore it to continue the demo.</p><RetroButton onClick={() => setClosed(false)}>Restore window</RetroButton></div>}
        </div>
        <aside className="venire-card venire-stack">
          <h2>Era switcher</h2>
          <p className="venire-caption">The provider updates <code>data-retro-theme</code> on the document root. The CSS package works without React.</p>
          <div className="venire-stack">{themes.map((item) => <button className="venire-button" type="button" key={item.id} onClick={() => setTheme(item.id)}>{item.label}: {item.detail}</button>)}</div>
          <RetroBadge variant="construction" />
        </aside>
      </section>
    </div>
  </main>
}

export default function App() {
  return <PlaygroundContent />
}
