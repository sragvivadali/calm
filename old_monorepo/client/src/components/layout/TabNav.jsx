import { NavLink } from 'react-router-dom'
import { TABS } from '../../constants/data'

export function TabNav() {
  return (
    <nav className="flex shrink overflow-x-auto scrollbar-hide" aria-label="Main">
      {TABS.map((t) => (
        <NavLink
          key={t.id}
          to={t.path}
          className={({ isActive }) =>
            `relative flex shrink-0 items-center gap-1.5 whitespace-nowrap px-3 py-2 text-sm font-medium transition-all hover:opacity-90 md:px-4`
          }
          style={({ isActive }) => ({
            color: isActive ? 'var(--theme-primary)' : 'var(--theme-muted)',
          })}
        >
          {t.label}
          {t.badge != null && (
            <span
              className="flex h-4 min-w-4 items-center justify-center rounded-full px-1 text-xs"
              style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
            >
              {t.badge}
            </span>
          )}
        </NavLink>
      ))}
    </nav>
  )
}
