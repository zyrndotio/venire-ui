import { createContext, type ReactNode, useContext, useEffect, useMemo, useState } from 'react'
import { playRetroSound, type RetroSoundName } from '../../utils/sound'

export type RetroTheme = '80s' | '90s' | 'web1' | 'web2'

export type VenireProviderProps = {
  children: ReactNode
  defaultTheme?: RetroTheme
  defaultSoundEnabled?: boolean
}

type VenireContextValue = {
  theme: RetroTheme
  soundEnabled: boolean
  setTheme: (theme: RetroTheme) => void
  toggleSound: () => void
  playSound: (sound?: RetroSoundName) => void
}

const VenireContext = createContext<VenireContextValue | null>(null)

export function VenireProvider({ children, defaultTheme = '90s', defaultSoundEnabled = true }: VenireProviderProps) {
  const [theme, setTheme] = useState<RetroTheme>(defaultTheme)
  const [soundEnabled, setSoundEnabled] = useState(defaultSoundEnabled)

  useEffect(() => {
    document.documentElement.dataset.retroTheme = theme
  }, [theme])

  const value = useMemo<VenireContextValue>(() => ({
    theme,
    soundEnabled,
    setTheme,
    toggleSound: () => setSoundEnabled((enabled) => !enabled),
    playSound: (sound = 'click') => {
      if (soundEnabled) playRetroSound(theme, sound)
    },
  }), [soundEnabled, theme])

  return <VenireContext.Provider value={value}>{children}</VenireContext.Provider>
}

export function useVenireTheme() {
  const context = useContext(VenireContext)
  if (!context) throw new Error('useVenireTheme must be used inside a VenireProvider')
  return context
}
