import { create } from 'zustand'
import { persist } from 'zustand/middleware'

/**
 * Zustand auth store — persists JWT + admin profile to localStorage.
 * Role-based access: super_admin > support > finance
 */
const useAuthStore = create(
  persist(
    (set, get) => ({
      token: null,
      admin: null, // { id, name, email, role, avatar }

      setAuth: (token, admin) => set({ token, admin }),

      logout: () => set({ token: null, admin: null }),

      isAuthenticated: () => Boolean(get().token),

      // Role checks
      isSuperAdmin: () => get().admin?.role === 'super_admin',
      isSupport: () => ['super_admin', 'support'].includes(get().admin?.role),
      isFinance: () => ['super_admin', 'finance'].includes(get().admin?.role),

      // Role display label
      roleLabel: () => {
        const role = get().admin?.role
        const labels = {
          super_admin: 'Super Admin',
          support: 'Support',
          finance: 'Finance',
        }
        return labels[role] || role
      },
    }),
    {
      name: 'ct-admin-auth', // localStorage key
      partialize: (state) => ({ token: state.token, admin: state.admin }),
    }
  )
)

export default useAuthStore
