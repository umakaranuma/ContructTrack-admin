import { Routes, Route, Navigate, Outlet } from 'react-router-dom'
import useAuthStore from './store/authStore'
import AdminSidebar from './components/layout/AdminSidebar'
import AdminTopbar from './components/layout/AdminTopbar'

// Pages
import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Tenants from './pages/Tenants'
import TenantDetail from './pages/TenantDetail'
import Packages from './pages/Packages'
import Payments from './pages/Payments'
import MobileUsers from './pages/MobileUsers'
import Analytics from './pages/Analytics'
import SystemSettings from './pages/SystemSettings'
import AdminUsers from './pages/AdminUsers'
import AuditLog from './pages/AuditLog'

/**
 * ProtectedLayout — wraps all admin pages with sidebar + topbar.
 * Redirects to /login if not authenticated.
 */
function ProtectedLayout() {
  const token = useAuthStore((s) => s.token)
  if (!token) return <Navigate to="/login" replace />

  return (
    <div className="min-h-screen bg-navy-primary">
      <AdminSidebar />
      <AdminTopbar />
      {/* Main content — offset for fixed sidebar + topbar */}
      <main className="ml-56 pt-14 min-h-screen">
        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  )
}

/**
 * SuperAdminOnly — redirects non-super_admin users with an access denied message.
 */
function SuperAdminOnly() {
  const admin = useAuthStore((s) => s.admin)
  if (admin?.role !== 'super_admin') {
    return (
      <div className="flex flex-col items-center justify-center py-24 gap-4">
        <div className="text-4xl">🔒</div>
        <h2 className="text-xl font-bold text-danger">Access Denied</h2>
        <p className="text-muted text-sm">This section is restricted to Super Admins only.</p>
      </div>
    )
  }
  return <Outlet />
}

export default function App() {
  return (
    <Routes>
      {/* Public */}
      <Route path="/login" element={<Login />} />

      {/* Protected admin routes */}
      <Route element={<ProtectedLayout />}>
        <Route path="/admin" element={<Dashboard />} />
        <Route path="/admin/tenants" element={<Tenants />} />
        <Route path="/admin/tenants/:tenantId" element={<TenantDetail />} />
        <Route path="/admin/packages" element={<Packages />} />
        <Route path="/admin/payments" element={<Payments />} />
        <Route path="/admin/users" element={<MobileUsers />} />
        <Route path="/admin/analytics" element={<Analytics />} />
        <Route path="/admin/audit" element={<AuditLog />} />

        {/* Super Admin only */}
        <Route element={<SuperAdminOnly />}>
          <Route path="/admin/system" element={<SystemSettings />} />
          <Route path="/admin/admins" element={<AdminUsers />} />
        </Route>
      </Route>

      {/* Default redirect */}
      <Route path="*" element={<Navigate to="/admin" replace />} />
    </Routes>
  )
}
