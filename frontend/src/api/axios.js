import axios from 'axios'

// ─────────────────────────────────────────────────────────────────
// AXIOS INSTANCE
// All API files import this instead of raw axios.
// Change baseURL here once and it applies everywhere.
// ─────────────────────────────────────────────────────────────────
const api = axios.create({
  baseURL: 'http://localhost:8080/api',
  headers: { 'Content-Type': 'application/json' },
})

// ── Request interceptor ────────────────────────────────────────
// Runs before every request — good place to attach auth token
api.interceptors.request.use(
  (config) => {
    // const token = localStorage.getItem('token')
    // if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  },
  (error) => Promise.reject(error)
)

// ── Response interceptor ───────────────────────────────────────
// Runs after every response — good place to handle global errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status
    if (status === 401) console.warn('Unauthorized — redirect to login')
    if (status === 403) console.warn('Forbidden')
    if (status === 404) console.warn('Resource not found')
    if (status === 500) console.warn('Server error')
    return Promise.reject(error)
  }
)

export default api
