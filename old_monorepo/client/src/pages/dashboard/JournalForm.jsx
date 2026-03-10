import { useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { useToast } from '../../context/ToastContext'
import { LIGHT_PALETTE } from '../../constants/theme'

const INITIAL_FORM = {
  howWasDay: 5,
  goodThing1: '', goodThing2: '', goodThing3: '',
  lookedForward1: '', lookedForward2: '', lookedForward3: '',
  whatLearned: '',
  other: '',
}

function formatEntryDate(entry) {
  const date = entry.id ? new Date(entry.id) : new Date(entry.timestamp)
  return date.toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })
}

export function JournalForm() {
  const { theme } = useTheme()
  const { showToast } = useToast()
  const [form, setForm] = useState(INITIAL_FORM)
  const [entries, setEntries] = useState([])
  const [selectedEntryId, setSelectedEntryId] = useState(null)

  const handleSave = () => {
    const entry = { id: Date.now(), ...form, timestamp: new Date().toLocaleString() }
    setEntries((e) => [entry, ...e])
    setForm(INITIAL_FORM)
    setSelectedEntryId(null)
    showToast('Journal entry saved')
  }

  const selectedEntry = selectedEntryId ? entries.find((e) => e.id === selectedEntryId) : null

  return (
    <div className="animate-fade-in flex gap-4">
      {/* History sidebar */}
      <aside
        className="w-56 shrink-0 rounded-2xl p-4 shadow-md"
        style={{ backgroundColor: 'var(--theme-surface)', maxHeight: 'min(70vh, 520px)' }}
      >
        <h4 className="mb-3 text-sm font-semibold" style={{ color: 'var(--theme-ink)' }}>History</h4>
        <div className="flex flex-col gap-1 overflow-y-auto" style={{ maxHeight: 'calc(min(70vh, 520px) - 3rem)' }}>
          {entries.length === 0 ? (
            <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>No past entries yet.</p>
          ) : (
            entries.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => setSelectedEntryId(e.id)}
                className="rounded-xl px-3 py-2.5 text-left text-sm transition"
                style={{
                  backgroundColor: selectedEntryId === e.id ? 'var(--theme-accent)' : 'var(--theme-bg)',
                  color: 'var(--theme-ink)',
                }}
              >
                <span className="block font-medium">{formatEntryDate(e)}</span>
                <span className="mt-0.5 block text-xs opacity-80">{e.timestamp.split(',')[1]}</span>
              </button>
            ))
          )}
        </div>
      </aside>

      {/* Main: form or selected past entry */}
      <div className="min-w-0 flex-1 space-y-4">
        {selectedEntry ? (
          <div
            className="rounded-2xl p-5 shadow-md"
            style={{ backgroundColor: 'var(--theme-surface)' }}
          >
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-medium" style={{ color: 'var(--theme-ink)' }}>Past entry</h3>
              <button
                type="button"
                onClick={() => setSelectedEntryId(null)}
                className="rounded-lg px-3 py-1.5 text-sm"
                style={{ backgroundColor: 'var(--theme-primary)', color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff' }}
              >
                New entry
              </button>
            </div>
            <p className="text-xs" style={{ color: 'var(--theme-muted)' }}>{selectedEntry.timestamp}</p>
            <div className="mt-4 space-y-3 text-sm">
              <p><strong>How was your day:</strong> {typeof selectedEntry.howWasDay === 'number' ? `${selectedEntry.howWasDay}/10` : selectedEntry.howWasDay || '—'}</p>
              {(selectedEntry.goodThing1 || selectedEntry.goodThing2 || selectedEntry.goodThing3) && (
                <p><strong>Good things:</strong> {[selectedEntry.goodThing1, selectedEntry.goodThing2, selectedEntry.goodThing3].filter(Boolean).join(', ')}</p>
              )}
              {(selectedEntry.lookedForward1 || selectedEntry.lookedForward2 || selectedEntry.lookedForward3) && (
                <p><strong>Looked forward to:</strong> {[selectedEntry.lookedForward1, selectedEntry.lookedForward2, selectedEntry.lookedForward3].filter(Boolean).join(', ')}</p>
              )}
              {selectedEntry.whatLearned && <p><strong>Learned:</strong> {selectedEntry.whatLearned}</p>}
              {selectedEntry.other && <p><strong>Other:</strong> {selectedEntry.other}</p>}
            </div>
          </div>
        ) : (
          <div
            className="rounded-2xl p-5 shadow-md"
            style={{ backgroundColor: 'var(--theme-surface)' }}
          >
            <h3 className="mb-4 font-medium" style={{ color: 'var(--theme-ink)' }}>Today&apos;s Prompts</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium" style={{ color: 'var(--theme-muted)' }}>
                  How was your day? <span className="font-normal">(1–10)</span>
                </label>
                <div className="mt-2 flex items-center gap-3">
                  <input
                    type="range"
                    min={1}
                    max={10}
                    value={form.howWasDay}
                    onChange={(e) => setForm((f) => ({ ...f, howWasDay: Number(e.target.value) }))}
                    className="h-2 flex-1 rounded-full accent-[var(--theme-primary)]"
                    style={{ backgroundColor: 'var(--theme-accent)' }}
                  />
                  <span className="w-8 text-sm font-medium" style={{ color: 'var(--theme-ink)' }}>{form.howWasDay}</span>
                </div>
              </div>
          <div>
            <label className="block text-sm font-medium" style={{ color: 'var(--theme-muted)' }}>
              3 good things
            </label>
            <div className="mt-1 space-y-2">
              {[1, 2, 3].map((i) => (
                <input
                  key={i}
                  type="text"
                  value={form[`goodThing${i}`]}
                  onChange={(e) => setForm((f) => ({ ...f, [`goodThing${i}`]: e.target.value }))}
                  placeholder={`Good thing ${i}`}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{ borderColor: 'var(--theme-accent)', backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium" style={{ color: 'var(--theme-muted)' }}>
              3 things I looked forward to (today/tomorrow)
            </label>
            <div className="mt-1 space-y-2">
              {[1, 2, 3].map((i) => (
                <input
                  key={i}
                  type="text"
                  value={form[`lookedForward${i}`]}
                  onChange={(e) => setForm((f) => ({ ...f, [`lookedForward${i}`]: e.target.value }))}
                  placeholder={`Thing ${i}`}
                  className="w-full rounded-xl border px-3 py-2 text-sm outline-none"
                  style={{ borderColor: 'var(--theme-accent)', backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
                />
              ))}
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium" style={{ color: 'var(--theme-muted)' }}>
              What you learned today
            </label>
            <textarea
              value={form.whatLearned}
              onChange={(e) => setForm((f) => ({ ...f, whatLearned: e.target.value }))}
              rows={2}
              className="mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none"
              style={{ borderColor: 'var(--theme-accent)', backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
            />
          </div>
          <div>
            <label className="block text-sm font-medium" style={{ color: 'var(--theme-muted)' }}>
              Other thoughts
            </label>
            <textarea
              value={form.other}
              onChange={(e) => setForm((f) => ({ ...f, other: e.target.value }))}
              rows={2}
              className="mt-1 w-full rounded-xl border px-3 py-2 text-sm outline-none"
              style={{ borderColor: 'var(--theme-accent)', backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
            />
          </div>
          <button
            onClick={handleSave}
            className="mt-2 rounded-xl px-5 py-2.5 text-sm font-medium transition hover:opacity-90"
            style={{ backgroundColor: 'var(--theme-primary)', color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff' }}
          >
            Save
          </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
