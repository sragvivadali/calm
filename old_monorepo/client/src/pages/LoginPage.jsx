import { useState } from 'react'
import { useNavigate, useLocation, Navigate } from 'react-router-dom'
import { ThemeToggle } from '../components/ui/ThemeToggle'
import { HappyPeopleIllustration } from '../components/graphics/HappyPeopleIllustration'
import { useTheme } from '../context/ThemeContext'
import { useAuth } from '../context/AuthContext'
import { LIGHT_PALETTE } from '../constants/theme'

export function LoginPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { theme } = useTheme()
  const { signIn, signUp, isAuthenticated, loading: authLoading } = useAuth()
  const [authMode, setAuthMode] = useState('login')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [message, setMessage] = useState('')

  const redirectTo = location.state?.from?.pathname || '/journal'

  if (authLoading) {
    return (
      <div
        className="flex min-h-screen items-center justify-center"
        style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-muted)' }}
      >
        <span className="text-sm">Loading…</span>
      </div>
    )
  }

  if (isAuthenticated) {
    return <Navigate to={redirectTo} replace state={location.state} />
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    setMessage('')
    setLoading(true)
    try {
      if (authMode === 'login') {
        await signIn(email, password)
        navigate(redirectTo, { replace: true, state: { showDisclaimer: true } })
      } else {
        await signUp(email, password, { fullName: name || undefined })
        setMessage('Account created. Check your email to confirm, or sign in if already confirmed.')
        setEmail('')
        setPassword('')
        setName('')
      }
    } catch (err) {
      setError(err.message || 'Something went wrong.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div
      className="relative min-h-screen flex flex-col transition-colors duration-300"
      style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
    >
      <div className="absolute top-4 right-4 z-10">
        <ThemeToggle />
      </div>
      <div className="flex flex-1 flex-col items-center justify-center px-4 py-8 sm:py-12">
        <h1 className="text-2xl font-light tracking-widest" style={{ color: 'var(--theme-ink)' }}>Calm</h1>
        <p className="mt-1 text-sm" style={{ color: 'var(--theme-muted)' }}>Mental health companion</p>

        <div
          className="mt-8 w-full max-w-sm rounded-2xl p-6 shadow-sm"
          style={{ backgroundColor: 'var(--theme-surface)' }}
        >
          <div className="flex gap-2 border-b pb-3" style={{ borderColor: 'var(--theme-accent)' }}>
            <button
              type="button"
              onClick={() => { setAuthMode('login'); setError(''); setMessage(''); }}
              className="flex-1 rounded-lg py-2 text-sm font-medium transition"
              style={{
                backgroundColor: authMode === 'login' ? 'var(--theme-primary)' : 'transparent',
                color: authMode === 'login' ? (theme === 'light' ? LIGHT_PALETTE.ink : '#fff') : 'var(--theme-muted)',
              }}
            >
              Log in
            </button>
            <button
              type="button"
              onClick={() => { setAuthMode('signup'); setError(''); setMessage(''); }}
              className="flex-1 rounded-lg py-2 text-sm font-medium transition"
              style={{
                backgroundColor: authMode === 'signup' ? 'var(--theme-primary)' : 'transparent',
                color: authMode === 'signup' ? (theme === 'light' ? LIGHT_PALETTE.ink : '#fff') : 'var(--theme-muted)',
              }}
            >
              Sign up
            </button>
          </div>

          {error && (
            <div
              className="mt-4 rounded-lg px-3 py-2 text-sm"
              style={{ backgroundColor: 'rgba(197, 48, 48, 0.15)', color: '#c53030' }}
              role="alert"
            >
              {error}
            </div>
          )}
          {message && (
            <div
              className="mt-4 rounded-lg px-3 py-2 text-sm"
              style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
              role="status"
            >
              {message}
            </div>
          )}

          <form onSubmit={handleSubmit} className="mt-4 space-y-4">
            {authMode === 'signup' && (
              <div>
                <label className="block text-sm font-medium" style={{ color: 'var(--theme-muted)' }}>Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your name"
                  className="mt-1 w-full rounded-xl border px-3 py-2.5 text-sm outline-none"
                  style={{ borderColor: 'var(--theme-accent)', backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
                />
              </div>
            )}
            <div>
              <label className="block text-sm font-medium" style={{ color: 'var(--theme-muted)' }}>Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                required
                autoComplete="email"
                className="mt-1 w-full rounded-xl border px-3 py-2.5 text-sm outline-none"
                style={{ borderColor: 'var(--theme-accent)', backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
              />
            </div>
            <div>
              <label className="block text-sm font-medium" style={{ color: 'var(--theme-muted)' }}>Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                minLength={6}
                autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                className="mt-1 w-full rounded-xl border px-3 py-2.5 text-sm outline-none"
                style={{ borderColor: 'var(--theme-accent)', backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-xl py-3 text-sm font-medium transition hover:opacity-90 disabled:opacity-60"
              style={{
                backgroundColor: 'var(--theme-primary)',
                color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff',
              }}
            >
              {loading ? 'Please wait…' : (authMode === 'login' ? 'Log in' : 'Create account')}
            </button>
          </form>
        </div>
      </div>
      <HappyPeopleIllustration />
    </div>
  )
}
