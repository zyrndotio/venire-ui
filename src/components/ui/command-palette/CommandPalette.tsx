import { Check, Command, LoaderCircle, Search, X } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'

type CommandItem = {
  id: string
  label: string
  description: string
  shortcut?: string
  action: () => void | Promise<void>
}

type CommandPaletteProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
  commands: CommandItem[]
}

export function CommandPalette({ open, onOpenChange, commands }: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIndex, setActiveIndex] = useState(0)
  const [pendingId, setPendingId] = useState<string | null>(null)
  const [notice, setNotice] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase()
    if (!normalized) return commands
    return commands.filter((command) => `${command.label} ${command.description}`.toLowerCase().includes(normalized))
  }, [commands, query])

  useEffect(() => {
    function onKeyDown(event: globalThis.KeyboardEvent) {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        onOpenChange(true)
      }
      if (event.key === 'Escape' && open) onOpenChange(false)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onOpenChange, open])

  useEffect(() => {
    if (open) {
      setQuery('')
      setActiveIndex(0)
      window.setTimeout(() => inputRef.current?.focus(), 0)
    }
  }, [open])

  if (!open) return null

  async function runCommand(command: CommandItem) {
    setPendingId(command.id)
    try {
      await command.action()
      setNotice(`${command.label} completed`)
      window.setTimeout(() => setNotice(''), 1600)
      onOpenChange(false)
    } catch {
      setNotice(`${command.label} failed`)
    } finally {
      setPendingId(null)
    }
  }

  function onInputKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActiveIndex((index) => Math.min(filtered.length - 1, index + 1))
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActiveIndex((index) => Math.max(0, index - 1))
    }
    if (event.key === 'Enter' && filtered[activeIndex]) {
      event.preventDefault()
      void runCommand(filtered[activeIndex])
    }
  }

  return (
    <>
      <div className="palette-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) onOpenChange(false) }}>
        <div className="command-palette" role="dialog" aria-modal="true" aria-label="Command palette">
          <div className="command-palette__input"><Search /><input ref={inputRef} value={query} onChange={(event) => { setQuery(event.target.value); setActiveIndex(0) }} onKeyDown={onInputKeyDown} placeholder="Search commands…" aria-label="Search commands" /><button className="icon-button" type="button" onClick={() => onOpenChange(false)} aria-label="Close command palette"><X size={14} /></button></div>
          <div className="command-palette__body">
            {filtered.length ? filtered.map((command, index) => <button className="command-item" type="button" key={command.id} data-active={index === activeIndex} onMouseEnter={() => setActiveIndex(index)} onClick={() => void runCommand(command)} disabled={pendingId !== null}>
              <span className="command-item__copy"><span className="command-item__title">{pendingId === command.id ? <LoaderCircle size={12} className="animate-spin" /> : pendingId === null && notice.startsWith(command.label) ? <Check size={12} /> : <Command size={12} />} {command.label}</span><span className="command-item__description">{command.description}</span></span><span className="command-item__shortcut">{command.shortcut}</span>
            </button>) : <div className="empty-state"><Search /><span>No matching commands</span></div>}
          </div>
          <div className="command-palette__footer"><span><span className="kbd">↑↓</span> navigate</span><span><span className="kbd">Enter</span> run · <span className="kbd">Esc</span> close</span></div>
        </div>
      </div>
      <span className="live-region" role="status" aria-live="polite">{notice}</span>
    </>
  )
}

export type { CommandItem }
