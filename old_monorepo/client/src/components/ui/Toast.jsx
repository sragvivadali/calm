import { useTheme } from '../../context/ThemeContext'
import { LIGHT_PALETTE } from '../../constants/theme'

export function Toast({ message }) {
  const { theme } = useTheme()

  if (!message) return null

  return (
    <div
      className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-xl px-5 py-3 text-sm font-medium shadow-lg animate-fade-in"
      style={{
        backgroundColor: 'var(--theme-primary)',
        color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff',
      }}
    >
      {message}
    </div>
  )
}
