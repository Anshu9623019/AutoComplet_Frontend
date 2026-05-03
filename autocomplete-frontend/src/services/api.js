import axios from 'axios'

// Change this to your deployed backend URL in production
const BASE_URL = import.meta.env.VITE_API_URL || '/api/v1'

const api = axios.create({
  baseURL: BASE_URL,
  timeout: 5000,
  headers: { 'Content-Type': 'application/json' }
})

// ── Autocomplete ──────────────────────────────────────────
export const getSuggestions = async (query, limit = 5) => {
  const { data } = await api.get('/suggest', {
    params: { q: query, limit }
  })
  return data // List<String> from your backend
}

// ── Selection tracking (fires when user clicks a result) ──
export const recordSelection = async (query, selected) => {
  try {
    await api.post('/select', { query, selected, latencyMs: 0 })
  } catch {
    // Non-critical — don't block UI
  }
}

// ── Health check ──────────────────────────────────────────
export const checkHealth = async () => {
  try {
    const { data } = await axios.get('/actuator/health', { timeout: 3000 })
    return data?.status === 'UP'
  } catch {
    return false
  }
}

export default api
