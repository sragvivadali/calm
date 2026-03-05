import React, { useEffect, useRef, useState } from 'react'
import { useTheme } from '../../context/ThemeContext'
import { LIGHT_PALETTE } from '../../constants/theme'
import { FAKE_CHAT_MESSAGES, CONVERSATION_TAGS } from '../../constants/data'

const fmtTime = (ts) => {
  const d = new Date(ts)
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

const fmtDate = (ts) => {
  const d = new Date(ts)
  const now = new Date()
  if (d.toDateString() === now.toDateString()) return 'Today'
  const yesterday = new Date(now)
  yesterday.setDate(yesterday.getDate() - 1)
  if (d.toDateString() === yesterday.toDateString()) return 'Yesterday'
  return d.toLocaleDateString([], { month: 'short', day: 'numeric' })
}

const makeMsg = (text, role = 'user') => ({
  id: Date.now() + Math.random(),
  role,
  text,
  ts: Date.now(),
  sharedWithTherapist: false,
})

export function ChatPanel() {
  const { theme } = useTheme()
  const listRef = useRef(null)
  const inputRef = useRef(null)

  // Conversation history: { id, title, tag, messages, createdAt }
  const [conversations, setConversations] = useState(() => {
    const first = {
      id: 'initial',
      title: "I've been feeling more anxious lately.",
      tag: 'Anxiety',
      messages: FAKE_CHAT_MESSAGES,
      createdAt: Date.now() - 86400000 * 2,
    }
    return [first]
  })
  const [activeId, setActiveId] = useState('initial')
  const [messages, setMessages] = useState(FAKE_CHAT_MESSAGES)
  const [input, setInput] = useState('')
  const [isSending, setIsSending] = useState(false)
  const [isAssistantTyping, setIsAssistantTyping] = useState(false)

  // Keep active conversation in sync with messages
  useEffect(() => {
    if (activeId === null) return
    const conv = conversations.find((c) => c.id === activeId)
    if (conv) setMessages(conv.messages)
  }, [activeId])

  useEffect(() => {
    const el = listRef.current
    if (!el) return
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [messages, isAssistantTyping])

  const handleSend = async () => {
    const text = input.trim()
    if (!text || isSending) return
    setInput('')
    setIsSending(true)

    const userMsg = makeMsg(text, 'user')
    const newMessages = [...messages, userMsg]

    if (activeId === null) {
      const id = `conv-${Date.now()}`
      const conv = {
        id,
        title: text.slice(0, 40) + (text.length > 40 ? '…' : ''),
        tag: 'General',
        messages: newMessages,
        createdAt: Date.now(),
      }
      setConversations((prev) => [conv, ...prev])
      setActiveId(id)
      setMessages(newMessages)
    } else {
      setMessages(newMessages)
      setConversations((prev) =>
        prev.map((c) => (c.id === activeId ? { ...c, messages: newMessages } : c))
      )
    }

    setIsAssistantTyping(true)
    setTimeout(() => {
      const assistantReply = makeMsg('Thanks for sharing — I hear you.', 'assistant')
      const withReply = [...newMessages, assistantReply]
      setMessages(withReply)
      setConversations((prev) =>
        prev.map((c) => (c.id === activeId ? { ...c, messages: withReply } : c))
      )
      setIsAssistantTyping(false)
      setIsSending(false)
    }, 700)
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleNewChat = () => {
    setActiveId(null)
    setMessages([])
  }

  const handleSelectConversation = (id) => {
    setActiveId(id)
    const conv = conversations.find((c) => c.id === id)
    if (conv) setMessages(conv.messages)
  }

  const handleDeleteConversation = (id, e) => {
    e.stopPropagation()
    if (!confirm('Delete this conversation?')) return
    const nextList = conversations.filter((c) => c.id !== id)
    setConversations(nextList)
    if (activeId === id) {
      const nextConv = nextList[0]
      setActiveId(nextConv?.id ?? null)
      setMessages(nextConv ? nextConv.messages : [])
    }
  }

  const handleTagChange = (id, newTag, e) => {
    e.stopPropagation()
    setConversations((prev) =>
      prev.map((c) => (c.id === id ? { ...c, tag: newTag } : c))
    )
  }

  const activeConv = conversations.find((c) => c.id === activeId)

  return (
    <div className="animate-fade-in flex gap-0 rounded-2xl overflow-hidden shadow-2xl min-h-[min(calc(100vh-12rem),640px)]">
      {/* History sidebar */}
      <div
        className="w-56 shrink-0 flex flex-col border-r"
        style={{
          borderColor: 'var(--theme-accent)',
          backgroundColor: 'var(--theme-surface)',
        }}
      >
        <div className="px-3 py-4 border-b" style={{ borderColor: 'var(--theme-accent)' }}>
          <h2 className="text-sm font-semibold" style={{ color: 'var(--theme-ink)' }}>History</h2>
          <button
            type="button"
            onClick={handleNewChat}
            className="mt-3 w-full rounded-lg py-2 text-sm font-medium transition"
            style={{
              backgroundColor: 'var(--theme-primary)',
              color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff',
            }}
          >
            + New chat
          </button>
        </div>
        <div className="flex-1 overflow-y-auto py-2">
          {conversations.map((c) => (
            <div
              key={c.id}
              onClick={() => handleSelectConversation(c.id)}
              className={`group mx-2 mb-1 flex cursor-pointer flex-col rounded-lg px-3 py-2 transition ${
                activeId === c.id ? 'ring-1' : 'hover:bg-black/5'
              }`}
              style={{
                backgroundColor: activeId === c.id ? 'var(--theme-accent)' : 'transparent',
                ringColor: 'var(--theme-primary)',
              }}
            >
              <div className="flex items-start justify-between gap-1">
                <span className="truncate text-xs font-medium leading-snug" style={{ color: 'var(--theme-ink)' }}>
                  {c.title}
                </span>
                <button
                  type="button"
                  onClick={(e) => handleDeleteConversation(c.id, e)}
                  className="shrink-0 rounded p-1 opacity-0 group-hover:opacity-100 transition text-red-500 hover:bg-red-500/10"
                  aria-label="Delete conversation"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6M8 6V4a2 2 0 012-2h4a2 2 0 012 2v2" /><line x1="10" y1="11" x2="10" y2="17" /><line x1="14" y1="11" x2="14" y2="17" /></svg>
                </button>
              </div>
              <div className="mt-1.5 flex items-center gap-1.5 flex-wrap">
                <select
                  value={c.tag}
                  onChange={(e) => handleTagChange(c.id, e.target.value, e)}
                  onClick={(e) => e.stopPropagation()}
                  className="rounded border text-[10px] px-1.5 py-0.5 cursor-pointer max-w-full"
                  style={{
                    borderColor: 'var(--theme-accent)',
                    backgroundColor: 'var(--theme-bg)',
                    color: 'var(--theme-ink)',
                  }}
                >
                  {CONVERSATION_TAGS.map((tag) => (
                    <option key={tag} value={tag}>{tag}</option>
                  ))}
                </select>
                <span className="text-[10px] opacity-70" style={{ color: 'var(--theme-ink)' }}>{fmtDate(c.createdAt)}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main chat area */}
    <div
      className="flex flex-1 flex-col min-w-0"
      style={{
        background:
          theme === 'light'
            ? 'linear-gradient(180deg, var(--theme-surface) 0%, rgba(255,255,255,0.6) 100%)'
            : 'linear-gradient(180deg, var(--theme-surface) 0%, rgba(0,0,0,0.2) 100%)',
      }}
    >
      {/* Header */}
      <div
        className="flex items-center justify-between px-6 py-5 border-b"
        style={{ borderColor: 'var(--theme-accent)' }}
      >
        <div className="flex items-center gap-3">
          <div
            aria-hidden
            className="h-10 w-10 rounded-full flex items-center justify-center text-lg font-medium shadow-sm"
            style={{
              background: 'linear-gradient(135deg, var(--theme-primary), rgba(0,0,0,0.03))',
              color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff',
            }}
          >
            S
          </div>
          <div>
            <div className="text-sm font-semibold" style={{ color: 'var(--theme-ink)' }}>
              Support Bot
            </div>
            <div className="text-xs opacity-70" style={{ color: 'var(--theme-ink)' }}>
              Here to listen — private & supportive
            </div>
          </div>
        </div>
        <div className="text-xs opacity-80">Last active: {fmtTime(Date.now() - 1000 * 60 * 3)}</div>
      </div>

      {/* Messages area */}
      <div
        ref={listRef}
        className="flex-1 overflow-y-auto px-6 pt-8 pb-6"
        aria-live="polite"
        aria-label="Chat messages"
        role="log"
      >
        <div className="space-y-4">
          {/* Render grouped messages: messages are rendered in sequence; small visual grouping if same role and near */}
          {messages.map((m, i) => {
            const sameAsPrev = i > 0 && messages[i - 1].role === m.role
            const alignRight = m.role === 'user'
            return (
              <div
                key={m.id}
                className={`flex items-end ${alignRight ? 'justify-end' : 'justify-start'}`}
              >
                {/* optional avatar for assistant */}
                {!alignRight && (
                  <div className="mr-3 mt-1 flex-shrink-0">
                    <div
                      className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium"
                      style={{
                        backgroundColor: 'var(--theme-accent)',
                        color: 'var(--theme-ink)',
                        boxShadow: '0 1px 2px rgba(0,0,0,0.05)',
                      }}
                      aria-hidden
                    >
                      B
                    </div>
                  </div>
                )}

                <div className="max-w-[86%]">
                  <div
                    className={`relative rounded-2xl px-4 py-3 shadow-sm break-words ${alignRight ? 'ml-6 text-right' : 'mr-2 text-left'}`}
                    style={{
                      background: alignRight
                        ? theme === 'light'
                          ? 'linear-gradient(180deg, var(--theme-primary), rgba(0,0,0,0.03))'
                          : 'linear-gradient(180deg, rgba(255,255,255,0.04), var(--theme-primary))'
                        : 'var(--theme-bg)',
                      color: alignRight && theme === 'light' ? LIGHT_PALETTE.ink : 'var(--theme-ink)',
                      borderRadius: '14px',
                      boxShadow: '0 6px 20px rgba(15,15,15,0.03)',
                    }}
                    aria-label={`${m.role} message`}
                  >
                    <div className="text-sm leading-relaxed whitespace-pre-wrap">{m.text}</div>

                    {/* small metadata line */}
                    <div className="mt-2 flex items-center justify-between gap-2 text-[11px] opacity-80">
                      <div className="flex items-center gap-2">
                        {m.sharedWithTherapist && (
                          <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-xs" style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}>
                            🔒 Shared
                          </span>
                        )}
                      </div>
                      <div className="ml-2">{m.ts ? fmtTime(m.ts) : ''}</div>
                    </div>

                    {/* bubble tail (subtle) */}
                    <div
                      aria-hidden
                      style={{
                        position: 'absolute',
                        bottom: 6,
                        right: alignRight ? -6 : 'auto',
                        left: !alignRight ? -6 : 'auto',
                        width: 12,
                        height: 12,
                        transform: 'rotate(45deg)',
                        background: alignRight
                          ? theme === 'light'
                            ? 'linear-gradient(180deg, var(--theme-primary), rgba(0,0,0,0.03))'
                            : 'linear-gradient(180deg, rgba(255,255,255,0.04), var(--theme-primary))'
                          : 'var(--theme-bg)',
                        borderRadius: 2,
                        boxShadow: '0 6px 18px rgba(15,15,15,0.02)',
                        zIndex: 0,
                      }}
                    />
                  </div>
                </div>
              </div>
            )
          })}

          {/* typing indicator */}
          {isAssistantTyping && (
            <div className="flex items-center gap-3">
              <div
                className="h-8 w-8 rounded-full flex items-center justify-center text-sm font-medium"
                style={{ backgroundColor: 'var(--theme-accent)', color: 'var(--theme-ink)' }}
              >
                B
              </div>
              <div
                className="rounded-2xl px-4 py-2 shadow-sm"
                style={{ backgroundColor: 'var(--theme-bg)', color: 'var(--theme-ink)' }}
              >
                <div className="flex items-center gap-1">
                  <span className="inline-block h-2.5 w-2.5 rounded-full animate-pulse" />
                  <span className="inline-block h-2.5 w-2.5 rounded-full animate-pulse delay-200" />
                  <span className="inline-block h-2.5 w-2.5 rounded-full animate-pulse delay-400" />
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Composer */}
      <div
        className="shrink-0 border-t px-6 pb-6 pt-4"
        style={{ borderColor: 'var(--theme-accent)' }}
      >
        <form
          onSubmit={(e) => {
            e.preventDefault()
            handleSend()
          }}
          className="flex items-end gap-3"
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Type your message …"
            rows={1}
            className="flex-1 resize-none rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2"
            style={{
              borderColor: 'var(--theme-accent)',
              backgroundColor: 'var(--theme-bg)',
              color: 'var(--theme-ink)',
              maxHeight: 160,
            }}
            aria-label="Message input"
          />

          <div className="flex gap-2 items-center">
            <button
              type="submit"
              disabled={isSending}
              className="rounded-xl px-5 py-3 text-sm font-medium transition hover:opacity-95 disabled:opacity-50 flex items-center gap-2"
              style={{
                backgroundColor: 'var(--theme-primary)',
                color: theme === 'light' ? LIGHT_PALETTE.ink : '#fff',
                boxShadow: '0 6px 18px rgba(0,0,0,0.06)',
              }}
            >
              {isSending ? 'Sending…' : 'Send'}
            </button>

            {/* small toggle / extras (placeholder) */}
            <button
              type="button"
              className="rounded-md px-3 py-2 text-xs border"
              style={{
                borderColor: 'transparent',
                background: 'transparent',
                color: 'var(--theme-ink)',
                opacity: 0.85,
              }}
              onClick={() => {
                // example: clear conversation
                if (confirm('Clear the conversation? This will only clear local state.')) {
                  setMessages([])
                }
              }}
            >
              Clear
            </button>
          </div>
        </form>
      </div>
    </div>
    </div>
  )
}