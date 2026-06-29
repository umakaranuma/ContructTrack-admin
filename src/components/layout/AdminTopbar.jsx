import { useLocation } from 'react-router-dom'
import { Bell, RefreshCw } from 'lucide-react'
import useAuthStore from '../../store/authStore'

/**
 * AdminTopbar — thin header bar showing current page title + admin identity pill.
 */

// Map pathname prefixes to human-readable titles
const PAGE_TITLES = {
  '/admin/tenants':  'Tenants',
  '/admin/packages': 'Packages',
  '/admin/payments': 'Payments',
  '/admin/users':    'Mobile Users',
  '/admin/analytics':'Platform Analytics',
  '/admin/system':   'System Settings',
  '/admin/admins':   'Admin Users',
  '/admin/audit':    'Audit Log',
  '/admin':          'Dashboard',
}

const ROLE_COLORS = {
  super_admin: 'bg-gold/20 text-gold border-gold/30',
  support:     'bg-blue-500/20 text-blue-400 border-blue-500/30',
  finance:     'bg-purple-500/20 text-purple-400 border-purple-500/30',
}

const ROLE_LABELS = {
  super_admin: 'Super Admin',
  support:     'Support',
  finance:     'Finance',
}

export default function AdminTopbar() {
  const location = useLocation()
  const { admin } = useAuthStore()

  // Find the best matching title
  const title = Object.entries(PAGE_TITLES)
    .sort((a, b) => b[0].length - a[0].length) // longest match first
    .find(([path]) => location.pathname === path || location.pathname.startsWith(path + '/'))
    ?.[1] ?? 'Admin'

  const roleStyle = ROLE_COLORS[admin?.role] || ROLE_COLORS.support
  const roleLabel = ROLE_LABELS[admin?.role] || admin?.role

  return (
    <header className="fixed top-0 left-56 right-0 z-20 h-14 bg-navy-secondary border-b border-navy-border flex items-center px-6 gap-4">
      {/* Page title */}
      <h1 className="text-sm font-semibold text-offwhite flex-1">{title}</h1>

      {/* Breadcrumb hint for tenant detail */}
      {location.pathname.match(/\/admin\/tenants\/.+/) && (
        <span className="text-xs text-muted">Tenant Detail</span>
      )}

      {/* Right-side controls */}
      <div className="flex items-center gap-3">
        {/* Notification bell placeholder */}
        <button className="relative p-1.5 rounded-md text-muted hover:text-offwhite transition-colors">
          <Bell className="h-4 w-4" />
          <span className="absolute top-1 right-1 h-1.5 w-1.5 rounded-full bg-danger" />
        </button>

        {/* Refresh hint */}
        <button
          onClick={() => window.location.reload()}
          className="p-1.5 rounded-md text-muted hover:text-offwhite transition-colors"
          title="Refresh page data"
        >
          <RefreshCw className="h-4 w-4" />
        </button>

        {/* Role badge */}
        <span className={`text-xs font-medium px-2.5 py-1 rounded-full border ${roleStyle}`}>
          {roleLabel}
        </span>

        {/* Admin name */}
        <span className="text-xs text-muted">{admin?.email}</span>
      </div>
    </header>
  )
}
