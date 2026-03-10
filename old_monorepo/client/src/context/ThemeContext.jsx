import { createContext, useContext, useState, useEffect } from 'react'
import { LIGHT_PALETTE, DARK_PALETTE } from '../constants/theme'

const ThemeContext = createContext(null)

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState('light')

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-theme', theme)
    const p = theme === 'light' ? LIGHT_PALETTE : DARK_PALETTE
    root.style.setProperty('--theme-bg', p.bg)
    root.style.setProperty('--theme-surface', p.surface)
    root.style.setProperty('--theme-primary', p.primary)
    root.style.setProperty('--theme-accent', p.accent)
    root.style.setProperty('--theme-muted', p.muted)
    root.style.setProperty('--theme-ink', theme === 'light' ? p.ink : p.muted)
    if (theme === 'dark') root.style.setProperty('--theme-pink', p.pink)
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'light' ? 'dark' : 'light'))

  return (
    <ThemeContext.Provider value={{ theme, setTheme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  const ctx = useContext(ThemeContext)
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider')
  return ctx
}
