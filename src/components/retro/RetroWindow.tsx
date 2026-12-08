import { type PointerEvent, type ReactNode, useRef, useState } from 'react'
import { useVenireTheme } from './VenireProvider'

export type RetroWindowProps = {
  title: string
  children: ReactNode
  defaultPosition?: { x: number; y: number }
  width?: number | string
  onClose?: () => void
  className?: string
}

export function RetroWindow({ title, children, defaultPosition = { x: 0, y: 0 }, width = 420, onClose, className = '' }: RetroWindowProps) {
  const { playSound } = useVenireTheme()
  const [position, setPosition] = useState(defaultPosition)
  const [minimized, setMinimized] = useState(false)
  const dragRef = useRef<{ pointerId: number; offsetX: number; offsetY: number } | null>(null)

  function startDrag(event: PointerEvent<HTMLDivElement>) {
    dragRef.current = { pointerId: event.pointerId, offsetX: event.clientX - position.x, offsetY: event.clientY - position.y }
    event.currentTarget.setPointerCapture(event.pointerId)
  }

  function moveDrag(event: PointerEvent<HTMLDivElement>) {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return
    setPosition({ x: event.clientX - dragRef.current.offsetX, y: event.clientY - dragRef.current.offsetY })
  }

  function endDrag(event: PointerEvent<HTMLDivElement>) {
    if (dragRef.current?.pointerId === event.pointerId) dragRef.current = null
  }

  return <section className={`venire-window ${className}`} style={{ width, transform: `translate(${position.x}px, ${position.y}px)` }} aria-label={title}>
    <div className="venire-window__titlebar" onPointerDown={startDrag} onPointerMove={moveDrag} onPointerUp={endDrag} onPointerCancel={endDrag}>
      <span className="venire-window__title">{title}</span>
      <div className="venire-window__controls">
        <button type="button" className="venire-window__control" aria-label={minimized ? 'Restore window' : 'Minimize window'} onPointerDown={(event) => event.stopPropagation()} onClick={() => { setMinimized((value) => !value); playSound('click') }}>{minimized ? '□' : '_'}</button>
        <button type="button" className="venire-window__control" aria-label="Close window" onPointerDown={(event) => event.stopPropagation()} onClick={() => { onClose?.(); playSound('close') }}>×</button>
      </div>
    </div>
    {!minimized && <div className="venire-window__body">{children}</div>}
  </section>
}
