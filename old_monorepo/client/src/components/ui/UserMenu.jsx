import { useState, useRef, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'

function UserIcon({ className = '', size = 22 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      <circle cx="12" cy="8" r="4" />
      <path d="M4 20c0-4 4-6 8-6s8 2 8 6" />
    </svg>
  )
}

export function UserMenu() {
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const navigate = useNavigate()
  const { user, signOut } = useAuth()

  useEffect(() => {
    function handleClickOutside(e) {
      if (menuRef.current && !menuRef.current.contains(e.target)) setOpen(false)
    }
    if (open) {
      document.addEventListener('click', handleClickOutside)
      return () => document.removeEventListener('click', handleClickOutside)
    }
  }, [open])

  const handleSignOut = async () => {
    setOpen(false)
    await signOut()
    navigate('/')
  }

  return (
    <div className="relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="rounded-full p-2 transition hover:opacity-80 focus:outline-none focus:ring-2"
        style={{
          color: 'var(--theme-ink)',
          backgroundColor: 'var(--theme-accent)',
        }}
        title="Account menu"
        aria-label="Account menu"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <UserIcon />
      </button>

      {open && (
        <div
          className="absolute right-0 top-full z-50 mt-2 min-w-[160px] rounded-xl py-1 shadow-lg"
          style={{ backgroundColor: 'var(--theme-surface)', border: '1px solid var(--theme-accent)' }}
        >
          {user?.email && (
            <div className="border-b px-4 py-2.5 text-xs" style={{ borderColor: 'var(--theme-accent)', color: 'var(--theme-muted)' }}>
              {user.email}
            </div>
          )}
          <button
            type="button"
            onClick={() => { setOpen(false); /* navigate to profile */ }}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition hover:opacity-90"
            style={{ color: 'var(--theme-ink)' }}
          >
            Profile
          </button>
          <button
            type="button"
            onClick={() => { setOpen(false); /* navigate to settings */ }}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm transition hover:opacity-90"
            style={{ color: 'var(--theme-ink)' }}
          >
            Settings
          </button>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-medium transition hover:opacity-90"
            style={{ color: '#c53030' }}
          >
            Sign out
          </button>
        </div>
      )}
    </div>
  )
}
