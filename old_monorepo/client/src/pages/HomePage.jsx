import { useNavigate } from 'react-router-dom'
import { Lotus } from '../components/graphics/Lotus'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { HappyPeopleIllustration } from '../components/graphics/HappyPeopleIllustration'
import { useTheme } from '../context/ThemeContext'
import { LIGHT_PALETTE, DARK_PALETTE } from '../constants/theme'

export function HomePage() {
  const navigate = useNavigate()
  const { theme } = useTheme()

  return (
    <div
      className="relative min-h-screen flex flex-col transition-colors duration-300"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
    >
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center pb-4">
        <Lotus size="200px" className="mb-8" bloom />
      <h1 className="home-title text-4xl font-light tracking-[0.3em] md:text-5xl" style={{ color: 'var(--theme-ink)' }}>
        Calm
      </h1>
      <p className="home-title mt-3 text-sm tracking-widest uppercase" style={{ color: 'var(--theme-muted)' }}>
        Your online companion
      </p>
      <button
        onClick={() => navigate('/login')}
        className="home-enter mt-12 rounded-full px-8 py-3 text-sm font-medium tracking-wide transition hover:opacity-90"
        style={{
          backgroundColor: 'var(--theme-primary)',
          color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff',
        }}
      >
        Continue →
      </button>
      </div>
      <HappyPeopleIllustration />
    </div>
  )
}
