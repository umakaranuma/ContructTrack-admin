import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'
import useAuthStore from '../store/authStore'

/**
 * useAuth — login mutation + logout helper.
 * Decodes JWT claims to extract admin role for role-based UI.
 */
export function useAuth() {
  const navigate = useNavigate()
  const { setAuth, logout: storeLogout, admin, token, isSuperAdmin, isSupport, isFinance, roleLabel } = useAuthStore()

  const loginMutation = useMutation({
    mutationFn: async ({ email, password }) => {
      const response = await api.post('/api/admin/auth/login/', { email, password })
      return response.data
    },
    onSuccess: (data) => {
      // Backend returns { token, admin: { id, name, email, role } }
      setAuth(data.token, data.admin)
      navigate('/admin')
    },
  })

  const logout = () => {
    storeLogout()
    navigate('/login')
  }

  return {
    admin,
    token,
    loginMutation,
    logout,
    isSuperAdmin: isSuperAdmin(),
    isSupport: isSupport(),
    isFinance: isFinance(),
    roleLabel: roleLabel(),
    isAuthenticated: Boolean(token),
  }
}
