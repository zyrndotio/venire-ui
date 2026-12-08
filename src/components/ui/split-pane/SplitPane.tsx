import { type CSSProperties, type KeyboardEvent, type ReactNode, useState } from 'react'
import { cn } from '../../../lib/cn'

type SplitPaneProps = {
  preview: ReactNode
  details: ReactNode
  defaultSize?: number
  minSize?: number
  maxSize?: number
  className?: string
}

export function SplitPane({ preview, details, defaultSize = 52, minSize = 30, maxSize = 70, className }: SplitPaneProps) {
  const [size, setSize] = useState(defaultSize)

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const step = event.shiftKey ? 10 : 4
    if (event.key === 'ArrowLeft') {
      event.preventDefault()
      setSize((value) => Math.max(minSize, value - step))
    }
    if (event.key === 'ArrowRight') {
      event.preventDefault()
      setSize((value) => Math.min(maxSize, value + step))
    }
    if (event.key === 'Home') {
      event.preventDefault()
      setSize(minSize)
    }
    if (event.key === 'End') {
      event.preventDefault()
      setSize(maxSize)
    }
  }

  const style = { '--split': `${size}%` } as CSSProperties

  return (
    <div className={cn('split-pane', className)} style={style}>
      <section className="split-pane__side" data-side="preview" aria-label="Live preview">{preview}</section>
      <button
        className="split-handle"
        type="button"
        role="separator"
        aria-label="Resize preview and details panels"
        aria-orientation="vertical"
        aria-valuemin={minSize}
        aria-valuemax={maxSize}
        aria-valuenow={size}
        onKeyDown={handleKeyDown}
      />
      <section className="split-pane__side" data-side="details" aria-label="Component details">{details}</section>
    </div>
  )
}
