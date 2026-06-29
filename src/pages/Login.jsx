import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Navigate } from 'react-router-dom'
import { Eye, EyeOff, Lock, Mail, AlertCircle } from 'lucide-react'
import { useState } from 'react'
import useAuthStore from '../store/authStore'

// For UI dev: bypass real API and log in with mock credentials
const DEV_MOCK = {
  email: 'admin@constructtrack.lk',
  password: 'admin123',
  response: {
    token: 'mock-jwt-token',
    admin: { id: 'a1', name: 'Thilini Ranasinghe', email: 'admin@constructtrack.lk', role: 'super_admin' },
  },
}

const schema = z.object({
  email: z.string().email('Enter a valid email'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

export default function Login() {
  const token = useAuthStore((s) => s.token)
  const setAuth = useAuthStore((s) => s.setAuth)
  const [showPw, setShowPw] = useState(false)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: zodResolver(schema),
  })

  // Already authenticated → go to dashboard
  if (token) return <Navigate to="/admin" replace />

  const onSubmit = async (data) => {
    setError(null)
    setLoading(true)
    try {
      // Mock login for development — replace with real API call
      await new Promise((r) => setTimeout(r, 600))
      if (data.email === DEV_MOCK.email && data.password === DEV_MOCK.password) {
        setAuth(DEV_MOCK.response.token, DEV_MOCK.response.admin)
      } else {
        setError('Invalid email or password.')
      }
    } catch {
      setError('Login failed. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-navy-primary flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Brand */}
        <div className="text-center mb-8">
          <div className="inline-flex h-16 w-16 rounded-2xl bg-navy-secondary border border-gold/30 items-center justify-center mb-4">
            <span className="text-2xl font-black text-gold">CT</span>
          </div>
          <h1 className="text-xl font-bold text-offwhite">ConstructTrack</h1>
          <p className="text-sm text-muted mt-1">Internal Admin Console</p>
        </div>

        {/* Card */}
        <div className="ct-card p-6">
          <h2 className="text-base font-semibold text-offwhite mb-5">Sign in to continue</h2>

          {/* Dev hint */}
          <div className="mb-4 p-3 rounded-md bg-gold/10 border border-gold/20 text-xs text-gold/80">
            Dev mode: use <span className="font-mono">admin@constructtrack.lk</span> / <span className="font-mono">admin123</span>
          </div>

          {error && (
            <div className="mb-4 flex items-center gap-2 p-3 rounded-md bg-danger/10 border border-danger/20 text-sm text-danger">
              <AlertCircle className="h-4 w-4 flex-shrink-0" />
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {/* Email */}
            <div>
              <label className="ct-label">Email address</label>
              <div className="relative mt-1">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
                <input
                  type="email"
                  className={`ct-input w-full pl-9 ${errors.email ? 'border-danger' : ''}`}
                  placeholder="admin@constructtrack.lk"
                  {...register('email')}
                />
              </div>
              {errors.email && <p className="text-xs text-danger mt-1">{errors.email.message}</p>}
            </div>

            {/* Password */}
            <div>
              <label className="ct-label">Password</label>
              <div className="relative mt-1">
                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
                <input
                  type={showPw ? 'text' : 'password'}
                  className={`ct-input w-full pl-9 pr-9 ${errors.password ? 'border-danger' : ''}`}
                  placeholder="••••••••"
                  {...register('password')}
                />
                <button
                  type="button"
                  onClick={() => setShowPw((v) => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-offwhite"
                >
                  {showPw ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
              {errors.password && <p className="text-xs text-danger mt-1">{errors.password.message}</p>}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="ct-btn-primary w-full mt-2"
            >
              {loading ? 'Signing in…' : 'Sign in'}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-muted mt-6">
          ConstructTrack © {new Date().getFullYear()} — Internal use only
        </p>
      </div>
    </div>
  )
}
