import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { LIGHT_PALETTE } from '../../constants/theme'
import { FAKE_GROUPS, FAKE_GROUP_CHAT } from '../../constants/data'

export function GroupsList() {
  const { theme } = useTheme()
  const [groups, setGroups] = useState(FAKE_GROUPS)

  const handleJoin = (id) => {
    setGroups((g) => g.map((gr) => (gr.id === id ? { ...gr, joined: !gr.joined } : gr)))
  }

  return (
    <div className="animate-fade-in space-y-6">
      <div className="space-y-3">
        {groups.map((g) => (
          <div
            key={g.id}
            className="rounded-2xl p-4 shadow-md"
            style={{ backgroundColor: 'var(--theme-surface)' }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="font-medium" style={{ color: 'var(--theme-ink)' }}>{g.name}</h3>
                <p className="mt-1 text-sm" style={{ color: 'var(--theme-muted)' }}>{g.desc}</p>
                <div className="mt-2 flex items-center gap-2">
                  <span className="text-xs" style={{ color: 'var(--theme-muted)' }}>{g.members} members</span>
                  <span
                    className="rounded-full px-2 py-0.5 text-xs"
                    style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
                  >
                    {g.tag}
                  </span>
                </div>
              </div>
              <button
                onClick={() => handleJoin(g.id)}
                className="shrink-0 rounded-lg px-4 py-2 text-sm font-medium transition"
                style={{
                  backgroundColor: g.joined ? 'var(--theme-muted)' : 'var(--theme-primary)',
                  color: g.joined ? 'var(--theme-surface)' : (theme === 'light' ? LIGHT_PALETTE.ink : '#fff'),
                }}
              >
                {g.joined ? 'Joined' : 'Join'}
              </button>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-2xl p-4 shadow-md" style={{ backgroundColor: 'var(--theme-surface)' }}>
        <h3 className="mb-3 font-medium" style={{ color: 'var(--theme-ink)' }}>Daily Check-ins – Chat preview</h3>
        <div className="space-y-2">
          {FAKE_GROUP_CHAT.map((c) => (
            <div key={c.id} className="rounded-lg px-3 py-2" style={{ backgroundColor: 'var(--theme-bg)' }}>
              <span className="text-xs font-medium" style={{ color: 'var(--theme-primary)' }}>{c.user}</span>
              <p className="text-sm" style={{ color: 'var(--theme-ink)' }}>{c.text}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
