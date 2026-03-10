/**
 * Backend API base URL. When set, login/signup go through the backend instead of Supabase directly.
 * In dev, if unset we use /api so Vite proxy can forward to the backend.
 */
const BASE = (import.meta.env.VITE_API_URL?.replace(/\/$/, '') || (import.meta.env.DEV ? '/api' : '')) || null

export function getAuthApiUrl() {
  return BASE || null
}

export async function authLogin(email, password) {
  if (!BASE) throw new Error('VITE_API_URL is not set')
  const res = await fetch(`${BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || res.statusText || 'Login failed')
  return data
}

export async function authSignup(email, password, fullName) {
  if (!BASE) throw new Error('VITE_API_URL is not set')
  const res = await fetch(`${BASE}/auth/signup`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, fullName: fullName || undefined }),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || res.statusText || 'Sign up failed')
  return data
}
