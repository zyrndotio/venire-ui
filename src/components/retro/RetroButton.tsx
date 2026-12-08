import { type ButtonHTMLAttributes } from 'react'
import { useVenireTheme } from './VenireProvider'

export type RetroButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { tone?: 'default' | 'primary' | 'danger' }

export function RetroButton({ tone = 'default', onClick, children, ...props }: RetroButtonProps) {
  const { playSound } = useVenireTheme()
  return <button {...props} className={`venire-button venire-button--${tone} ${props.className ?? ''}`} onClick={(event) => { playSound('click'); onClick?.(event) }}>{children}</button>
}
