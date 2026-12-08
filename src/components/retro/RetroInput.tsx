import { type InputHTMLAttributes } from 'react'
import { useVenireTheme } from './VenireProvider'

export type RetroInputProps = InputHTMLAttributes<HTMLInputElement> & { label?: string }

export function RetroInput({ label, id, onFocus, onChange, ...props }: RetroInputProps) {
  const { playSound } = useVenireTheme()
  const inputId = id ?? `venire-input-${props.name ?? 'field'}`
  return <label className="venire-input"><span className="venire-input__label">{label}</span><input {...props} id={inputId} onFocus={(event) => { playSound('click'); onFocus?.(event) }} onChange={(event) => { playSound('click'); onChange?.(event) }} /></label>
}
