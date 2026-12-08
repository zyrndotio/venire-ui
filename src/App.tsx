import { Activity, Check, Command, Copy, Cpu, Gauge, Menu, Radio, Settings2, Split, Terminal, X } from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { ComponentContract } from './components/docs/ComponentContract'
import { CopyableCode } from './components/ui/copyable-code/CopyableCode'
import { CommandPalette, type CommandItem } from './components/ui/command-palette/CommandPalette'
import { SplitPane } from './components/ui/split-pane/SplitPane'
import { StatusRail, type Severity, type StatusEvent } from './components/ui/status-rail/StatusRail'
import { TelemetryCard } from './components/ui/telemetry-card/TelemetryCard'
import { ThemeWorkbench } from './components/ui/theme-workbench/ThemeWorkbench'

type Theme = 'dark' | 'paper'
type Density = 'compact' | 'comfortable'
type Motion = 'full' | 'reduced'
type ComponentId = 'copyable-code' | 'split-pane' | 'theme-workbench' | 'telemetry-card' | 'status-rail' | 'command-palette'

type ComponentRecord = { id: ComponentId; label: string; kicker: string; description: string; icon: typeof Copy; contract: string[]; code: string }

const componentRecords: ComponentRecord[] = [
  { id: 'copyable-code', label: 'Copyable Code', kicker: '01 / transport', description: 'Code surfaces that make the handoff explicit: line numbers, syntax color, and a receipt when the snippet reaches the clipboard.', icon: Copy, contract: ['Keyboard-reachable copy action', 'Visual confirmation + aria-live receipt', 'Loading and error states'], code: `import { CopyableCode } from '@kestrel-ui/react'\n\n<CopyableCode\n  language="tsx"\n  title="signal.tsx"\n  code={snippet}\n/>` },
  { id: 'split-pane', label: 'Split Pane', kicker: '02 / workbench', description: 'A keyboard-resizable instrument panel for pairing live output with implementation notes without losing context.', icon: Split, contract: ['ArrowLeft / ArrowRight resize', 'Home / End jump to bounds', 'Stacks cleanly below 740px'], code: `<SplitPane\n  preview={<LivePreview />}\n  details={<ComponentNotes />}\n  minSize={30}\n  maxSize={70}\n/>` },
  { id: 'theme-workbench', label: 'Theme Workbench', kicker: '03 / control', description: 'A dockable control surface for switching theme, density, and motion modes while the system is running.', icon: Settings2, contract: ['Dark / Paper token switch', 'Compact / Comfortable density', 'Full / reduced motion override'], code: `<ThemeWorkbench\n  theme={theme}\n  density={density}\n  motion={motion}\n  onThemeChange={setTheme}\n  onDensityChange={setDensity}\n  onMotionChange={setMotion}\n/>` },
  { id: 'telemetry-card', label: 'Telemetry Card', kicker: '04 / signal', description: 'Dense metrics for developer tooling: one number, one delta, one sparkline, and one unambiguous status signal.', icon: Gauge, contract: ['Semantic delta tones', 'Lightweight inline SVG sparkline', 'Loading, empty, and error receipts'], code: `<TelemetryCard\n  label="Build throughput"\n  value="842 ms"\n  delta="-18%"\n  status="ok"\n  points={trend}\n/>` },
  { id: 'status-rail', label: 'Status Rail', kicker: '05 / stream', description: 'A live event/build log that stays readable under pressure with severity filters and an explicit pause control.', icon: Radio, contract: ['Info / warn / error / success filters', 'Pause and resume stream', 'Timestamped aria-live event log'], code: `<StatusRail\n  events={events}\n  paused={paused}\n  activeSeverities={severities}\n  onPausedChange={setPaused}\n/>` },
  { id: 'command-palette', label: 'Command Palette', kicker: '06 / command', description: 'A Cmd/Ctrl+K command deck with fuzzy filtering, arrow navigation, and async action acknowledgements.', icon: Command, contract: ['Cmd/Ctrl+K global shortcut', 'Arrow navigation + Enter', 'Async pending and completion state'], code: `<CommandPalette\n  open={paletteOpen}\n  onOpenChange={setPaletteOpen}\n  commands={commands}\n/>` },
]

const initialEvents: StatusEvent[] = [
  { id: 'evt-1', severity: 'success', message: 'Token contract committed', detail: 'build / design-system', time: '08:31:04' },
  { id: 'evt-2', severity: 'info', message: 'Preview server listening', detail: 'runtime / port 3000', time: '08:31:01' },
  { id: 'evt-3', severity: 'warn', message: 'Reduced motion preference detected', detail: 'a11y / motion', time: '08:30:58' },
  { id: 'evt-4', severity: 'error', message: 'No stale snapshots found', detail: 'test / visual', time: '08:30:52' },
]

function App() {
  const [selectedId, setSelectedId] = useState<ComponentId>('copyable-code')
  const [theme, setTheme] = useState<Theme>('dark')
  const [density, setDensity] = useState<Density>('comfortable')
  const [motion, setMotion] = useState<Motion>('full')
  const [paletteOpen, setPaletteOpen] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [previewState, setPreviewState] = useState<'default' | 'loading' | 'empty' | 'error'>('default')
  const [events, setEvents] = useState(initialEvents)
  const [paused, setPaused] = useState(false)
  const [activeSeverities, setActiveSeverities] = useState<Severity[]>(['info', 'warn', 'error', 'success'])
  const selected = componentRecords.find((record) => record.id === selectedId) ?? componentRecords[0]

  useEffect(() => {
    const root = document.documentElement
    root.dataset.theme = theme
    root.dataset.density = density
    root.dataset.motion = motion
  }, [density, motion, theme])

  useEffect(() => {
    if (paused) return
    const timer = window.setInterval(() => {
      const heartbeat: StatusEvent = { id: `evt-${Date.now()}`, severity: 'info', message: 'Heartbeat acknowledged', detail: 'stream / healthy', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }) }
      setEvents((current) => [heartbeat, ...current].slice(0, 6))
    }, 6000)
    return () => window.clearInterval(timer)
  }, [paused])

  const commands = useMemo<CommandItem[]>(() => [
    { id: 'copy', label: 'Copy active usage', description: 'Copy the selected component snippet', shortcut: '⌘ C', action: async () => { await navigator.clipboard.writeText(selected.code) } },
    { id: 'dark', label: 'Switch to dark canvas', description: 'Use the default obsidian surface hierarchy', shortcut: 'D', action: () => setTheme('dark') },
    { id: 'paper', label: 'Switch to paper canvas', description: 'Use the warm archival alternative', shortcut: 'P', action: () => setTheme('paper') },
    { id: 'reset', label: 'Reset preview state', description: 'Return the current component to its default state', shortcut: 'R', action: () => setPreviewState('default') },
  ], [selected.code])

  function toggleSeverity(severity: Severity) {
    setActiveSeverities((current) => current.includes(severity) ? current.filter((item) => item !== severity) : [...current, severity])
  }

  function renderPreview() {
    if (selected.id === 'copyable-code') return <CopyableCode code={`const receipt = {\n  state: 'acknowledged',\n  signal: 'cyan',\n  timestamp: '08:31:04',\n}` } title="receipt.ts" loading={previewState === 'loading'} error={previewState === 'error' ? 'Clipboard transport unavailable' : undefined} />
    if (selected.id === 'split-pane') return <SplitPane preview={<div className="component-card"><div className="component-card__header"><span className="component-card__title">Preview surface</span><span className="component-card__meta">live</span></div><div className="component-card__body"><TelemetryCard label="Render latency" value="18 ms" delta="-12%" status="ok" statusLabel="nominal" /></div></div>} details={<div className="detail-stack"><div className="detail-block"><span className="detail-label">Divider contract</span><p className="detail-copy">Focus the rail, then use Arrow keys for tactile 4% steps. Shift accelerates; Home and End snap to bounds.</p></div><span className="kbd">← → / Home End</span></div>} />
    if (selected.id === 'theme-workbench') return <ThemeWorkbench theme={theme} density={density} motion={motion} onThemeChange={setTheme} onDensityChange={setDensity} onMotionChange={setMotion} />
    if (selected.id === 'telemetry-card') return <TelemetryCard label="Build throughput" value="842 ms" delta="-18%" deltaTone="ok" status="ok" statusLabel="nominal / live" loading={previewState === 'loading'} empty={previewState === 'empty'} error={previewState === 'error'} />
    if (selected.id === 'status-rail') return <StatusRail events={events} paused={paused} onPausedChange={setPaused} activeSeverities={activeSeverities} onToggleSeverity={toggleSeverity} loading={previewState === 'loading'} empty={previewState === 'empty'} error={previewState === 'error'} />
    return <div className="component-card"><div className="component-card__header"><div><span className="component-card__title">Command deck</span><div className="component-card__meta">Keyboard first / async receipts</div></div><button className="primary-button" type="button" onClick={() => setPaletteOpen(true)}><Command size={13} /> Open palette</button></div><div className="component-card__body"><p className="detail-copy">Open with <span className="kbd">⌘ K</span> or <span className="kbd">Ctrl K</span>. Search, arrow, execute.</p></div></div>
  }

  return <div className="kestrel-app">
    <div className="kestrel-shell">
      <aside className="kestrel-rail" data-open={sidebarOpen}>
        <div className="kestrel-brand"><span className="kestrel-mark">K/</span><span className="kestrel-brand-name">KESTREL UI<span className="kestrel-brand-meta">instrument kit / v0.1</span></span><button className="icon-button" type="button" onClick={() => setSidebarOpen(false)} aria-label="Close navigation"><X size={14} /></button></div>
        <nav className="kestrel-nav" aria-label="Component navigation"><div className="nav-section-label">Surface index</div>{componentRecords.map((record, index) => { const Icon = record.icon; return <button className="nav-item" type="button" key={record.id} data-active={record.id === selectedId} onClick={() => { setSelectedId(record.id); setPreviewState('default'); setSidebarOpen(false) }}><Icon /><span>{record.label}</span><span className="nav-index">0{index + 1}</span></button> })}</nav>
        <div className="rail-footer"><div className="rail-status"><span className="signal-dot" data-status="ok" /> Preview healthy</div><div className="rail-status"><Activity size={13} color="var(--signal-info)" /> CSS-first runtime</div></div>
      </aside>
      <main className="kestrel-main">
        <div className="topbar"><div className="topbar-meta"><button className="icon-button" type="button" onClick={() => setSidebarOpen(true)} aria-label="Open navigation"><Menu size={15} /></button><Terminal size={13} color="var(--signal-info)" /><strong>WORKBENCH / COMPONENTS</strong><span>·</span><span>ready for inspection</span></div><button className="command-trigger" type="button" onClick={() => setPaletteOpen(true)}><Command size={14} /> Find a command <span className="kbd">⌘ K</span></button></div>
        <section className="hero-block"><div><p className="eyebrow">Kestrel UI / Design system</p><h1 className="hero-title">Ship the signal.<br /><em>Not the noise.</em></h1><p className="hero-description">A sharp, tactile component kit for developer tooling and expressive interfaces. Every state gets a receipt, every surface keeps its edge.</p></div><div className="hero-stats"><div className="hero-stat"><span className="hero-stat-value">06</span><span className="hero-stat-label">primitives</span></div><div className="hero-stat"><span className="hero-stat-value">60</span><span className="hero-stat-label">fps target</span></div></div></section>
        <div className="workbench-toolbar"><span className="toolbar-note">Selected surface: <strong>{selected.label}</strong> / {selected.kicker}</span><div className="toolbar-actions"><button className="ghost-button" type="button" onClick={() => setPreviewState('default')}><Check size={13} /> Reset</button><ThemeWorkbench compact theme={theme} density={density} motion={motion} onThemeChange={setTheme} onDensityChange={setDensity} onMotionChange={setMotion} /></div></div>
        <SplitPane preview={<><div className="panel-heading"><div><span className="panel-kicker">Live preview / {selected.kicker}</span><h2 className="panel-title">{selected.label}</h2><p className="panel-description">{selected.description}</p></div><span className="signal-dot" data-status="info" /></div><div className="control-strip" aria-label="Preview state controls">{(['default', 'loading', 'empty', 'error'] as const).map((state) => <button key={state} className="chip-button" type="button" data-active={previewState === state} onClick={() => setPreviewState(state)}>{state}</button>)}</div><div className="preview-stage">{renderPreview()}</div></>} details={<><div className="panel-heading"><div><span className="panel-kicker">Contract / receipt</span><h2 className="panel-title">Built for pressure</h2></div><Cpu size={17} color="var(--signal-info)" /></div><ComponentContract description={selected.description} contract={selected.contract} code={selected.code} id={selected.id} /></>} />
        <footer style={{ display: 'flex', justifyContent: 'space-between', gap: 12, paddingTop: 18, color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.08em', textTransform: 'uppercase' }}><span>Kestrel UI / made for sharp interfaces</span><span>React 19 · Tailwind v4 · CSS-first</span></footer>
      </main>
    </div>
    <CommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} commands={commands} />
  </div>
}

export default App
