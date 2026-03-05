import { FAKE_THERAPISTS, FAKE_ADMIN_RESOURCES } from '../../constants/data'
import { useToast } from '../../context/ToastContext'

export function AdminPanel() {
  const { showToast } = useToast()

  return (
    <div className="animate-fade-in space-y-6">
      <div>
        <h3 className="mb-3 font-medium" style={{ color: 'var(--theme-ink)' }}>Therapists</h3>
        <div className="space-y-3">
          {FAKE_THERAPISTS.map((t) => (
            <div
              key={t.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
              style={{ backgroundColor: 'var(--theme-surface)' }}
            >
              <div>
                <p className="font-medium" style={{ color: 'var(--theme-ink)' }}>{t.name}</p>
                <p className="text-sm" style={{ color: 'var(--theme-muted)' }}>{t.license} · {t.contact}</p>
                <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>MCP ID: {t.mcp_id}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => showToast('Edit therapist (not implemented)')}
                  className="rounded-lg px-3 py-1.5 text-sm"
                  style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
                >
                  Edit
                </button>
                <button
                  onClick={() => showToast('Delete therapist (not implemented)')}
                  className="rounded-lg px-3 py-1.5 text-sm"
                  style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div>
        <h3 className="mb-3 font-medium" style={{ color: 'var(--theme-ink)' }}>Resources</h3>
        <div className="space-y-3">
          {FAKE_ADMIN_RESOURCES.map((r) => (
            <div
              key={r.id}
              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4"
              style={{ backgroundColor: 'var(--theme-surface)' }}
            >
              <div>
                <p className="font-medium" style={{ color: 'var(--theme-ink)' }}>{r.title}</p>
                <p className="text-sm" style={{ color: 'var(--theme-muted)' }}>{r.category}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => showToast('Edit resource (not implemented)')}
                  className="rounded-lg px-3 py-1.5 text-sm"
                  style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
                >
                  Edit
                </button>
                <button
                  onClick={() => showToast('Delete resource (not implemented)')}
                  className="rounded-lg px-3 py-1.5 text-sm"
                  style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
