const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:3000/api'
const TOKEN_KEY = 'ht-admin-token'

async function request(path, options = {}) {
  const headers = new Headers(options.headers || {})
  headers.set('Content-Type', 'application/json')
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) headers.set('Authorization', `Bearer ${token}`)

  const response = await fetch(`${API_BASE_URL}${path}`, { ...options, headers })
  const payload = await response.json().catch(() => null)
  if (!response.ok) {
    const message = Array.isArray(payload?.message) ? payload.message.join('; ') : payload?.message
    throw new Error(message || `Request failed: ${response.status}`)
  }
  return payload
}

export const adminApi = {
  login(account, password) {
    return request('/auth/admin/login', { method: 'POST', body: JSON.stringify({ account, password }) })
  },
  me() {
    return request('/auth/me')
  }
}

export { API_BASE_URL, TOKEN_KEY }
