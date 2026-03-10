import { NavLink } from 'react-router-dom'
import { TabNav } from './TabNav'
import { UserMenu } from '../ui/UserMenu'
import { Lotus } from '../graphics/Lotus'

export function Header() {
  return (
    <header
      className="sticky top-0 z-40 flex flex-wrap items-center gap-2 px-3 py-2 shadow-sm md:gap-4 md:px-6 md:py-3"
      style={{ backgroundColor: 'var(--theme-surface)' }}
    >
      <NavLink to="/journal" className="flex shrink-0 items-center gap-2" style={{ color: 'var(--theme-ink)' }}>
        <Lotus size={28} className="shrink-0" />
        <h1 className="text-lg font-semibold tracking-tight md:text-xl">Calm</h1>
      </NavLink>
      <div className="min-w-0 flex-1">
        <TabNav />
      </div>
      <div className="flex shrink-0 items-center gap-1">
        <UserMenu />
      </div>
    </header>
  )
}
