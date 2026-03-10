import { FAKE_RESOURCES } from '../../constants/data'

export function ResourcesList() {
  return (
    <div className="animate-fade-in space-y-4">
      {FAKE_RESOURCES.map((r) => (
        <a
          key={r.id}
          href={r.link}
          className="block rounded-2xl p-4 shadow-md transition hover:shadow-lg"
          style={{ backgroundColor: 'var(--theme-surface)' }}
        >
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-medium" style={{ color: 'var(--theme-ink)' }}>{r.title}</h3>
              <p className="mt-1 text-sm" style={{ color: 'var(--theme-muted)' }}>{r.summary}</p>
              <div className="mt-2 flex items-center gap-2">
                <span
                  className="rounded-full px-2.5 py-0.5 text-xs"
                  style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
                >
                  {r.tag}
                </span>
                {r.verified && (
                  <span className="text-xs" style={{ color: 'var(--theme-primary)' }}>✓ Verified</span>
                )}
              </div>
            </div>
          </div>
        </a>
      ))}
    </div>
  )
}
