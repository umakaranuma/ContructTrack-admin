import axios from 'axios'

/**
 * Axios instance pre-configured for the ConstructTrack admin API.
 * Automatically attaches Bearer JWT from localStorage on every request.
 * On 401 responses, clears stored auth and redirects to login.
 */
const api = axios.create({
  baseURL: import.meta.env.VITE_ADMIN_API_BASE_URL || 'http://localhost:8000',
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor — inject auth token
api.interceptors.request.use(
  (config) => {
    try {
      const stored = localStorage.getItem('ct-admin-auth')
      if (stored) {
        const parsed = JSON.parse(stored)
        const token = parsed?.state?.token
        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
      }
    } catch {
      // ignore parse errors
    }
    return config
  },
  (error) => Promise.reject(error)
)

// Response interceptor — handle 401 by clearing session
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('ct-admin-auth')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default api
