/**
 * Disclaimer modal shown when navigating to Journal from login or home.
 * Triggered via location state: navigate('/journal', { state: { showDisclaimer: true } })
 */

import { useLocation, useNavigate } from 'react-router-dom'
import { useTheme } from '../../context/ThemeContext'
import { LIGHT_PALETTE } from '../../constants/theme'

function WarningIcon({ size = 32 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M10.29 3.86L1.82 18a2 2 0 001.71 3h16.94a2 2 0 001.71-3L13.71 3.86a2 2 0 00-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" />
      <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  )
}

export function DisclaimerModal() {
  const { theme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()

  const open = location.pathname === '/journal' && location.state?.showDisclaimer === true

  const handleDismiss = () => {
    navigate('/journal', { replace: true, state: {} })
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}
      role="dialog"
      aria-modal="true"
      aria-labelledby="disclaimer-title"
    >
      <div
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6 shadow-xl md:p-8"
        style={{
          backgroundColor: 'var(--theme-surface)',
          border: '1px solid var(--theme-accent)',
        }}
      >
        <div className="flex flex-col items-center text-center">
          <div
            className="mb-4 flex h-14 w-14 items-center justify-center rounded-full"
            style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-primary)' }}
          >
            <WarningIcon />
          </div>
          <h2 id="disclaimer-title" className="text-xl font-semibold" style={{ color: 'var(--theme-ink)' }}>
            Important notice
          </h2>
          <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--theme-muted)' }}>
            Calm is a companion for day-to-day support and is not a substitute for professional care or emergency services.
          </p>
        </div>

        <div
          className="mt-6 rounded-xl border-2 p-4 md:p-5"
          style={{
            borderColor: 'var(--theme-primary)',
            backgroundColor: 'var(--theme-bg)',
          }}
        >
          <p className="text-sm font-semibold" style={{ color: 'var(--theme-ink)' }}>
            If you or someone you know is in immediate danger or crisis:
          </p>
          <ul className="mt-3 space-y-2 text-sm" style={{ color: 'var(--theme-ink)' }}>
            <li>
              <strong>Emergency:</strong> Call <strong>911</strong> (US) or your local emergency number.
            </li>
            <li>
              <strong>988 Suicide & Crisis Lifeline:</strong> Call or text <strong>988</strong> (US) — 24/7, free and confidential.
            </li>
            <li>
              <strong>Crisis Text Line:</strong> Text <strong>HOME</strong> to <strong>741741</strong> — 24/7 support.
            </li>
          </ul>
        </div>

        <p className="mt-5 text-center text-xs" style={{ color: 'var(--theme-muted)' }}>
          By continuing, you acknowledge this disclaimer. Reach out to qualified professionals and crisis services whenever you need immediate help.
        </p>

        <button
          type="button"
          onClick={handleDismiss}
          className="mt-6 w-full rounded-xl py-3 text-sm font-medium transition hover:opacity-90"
          style={{
            backgroundColor: 'var(--theme-primary)',
            color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff',
          }}
        >
          I understand — Continue
        </button>
      </div>
    </div>
  )
}
