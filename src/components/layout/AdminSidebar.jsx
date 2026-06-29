import { NavLink, useLocation } from 'react-router-dom'
import {
  LayoutDashboard, Building2, Package, CreditCard,
  Users, BarChart3, Settings, ShieldCheck, FileText,
  LogOut, ChevronRight,
} from 'lucide-react'
import useAuthStore from '../../store/authStore'

/**
 * AdminSidebar — persistent left navigation for the admin panel.
 * Highlights active route, respects role visibility rules.
 */

const NAV_ITEMS = [
  { to: '/admin',          icon: LayoutDashboard, label: 'Dashboard',      exact: true },
  { to: '/admin/tenants',  icon: Building2,       label: 'Tenants' },
  { to: '/admin/packages', icon: Package,         label: 'Packages' },
  { to: '/admin/payments', icon: CreditCard,      label: 'Payments' },
  { to: '/admin/users',    icon: Users,           label: 'Mobile Users' },
  { to: '/admin/analytics',icon: BarChart3,       label: 'Analytics' },
  { to: '/admin/system',   icon: Settings,        label: 'System Settings', roles: ['super_admin'] },
  { to: '/admin/admins',   icon: ShieldCheck,     label: 'Admin Users',     roles: ['super_admin'] },
  { to: '/admin/audit',    icon: FileText,        label: 'Audit Log' },
]

export default function AdminSidebar() {
  const location = useLocation()
  const { admin, logout } = useAuthStore()

  // Check role visibility
  const isVisible = (item) => {
    if (!item.roles) return true
    return item.roles.includes(admin?.role)
  }

  return (
    <aside className="fixed inset-y-0 left-0 z-30 w-56 bg-navy-secondary border-r border-navy-border flex flex-col">
      {/* Logo / brand */}
      <div className="h-14 flex items-center gap-3 px-4 border-b border-navy-border flex-shrink-0">
        <div className="h-8 w-8 rounded-md bg-gold flex items-center justify-center flex-shrink-0">
          <span className="text-navy-primary font-black text-xs">CT</span>
        </div>
        <div className="min-w-0">
          <div className="text-sm font-bold text-offwhite leading-none">ConstructTrack</div>
          <div className="text-xs text-muted mt-0.5">Admin Console</div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-3 px-2 space-y-0.5">
        {NAV_ITEMS.filter(isVisible).map((item) => {
          const Icon = item.icon
          // exact match for dashboard, prefix match for everything else
          const isActive = item.exact
            ? location.pathname === item.to
            : location.pathname.startsWith(item.to)

          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={`
                flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors group
                ${isActive
                  ? 'bg-gold/10 text-gold border border-gold/20'
                  : 'text-muted hover:text-offwhite hover:bg-navy-light border border-transparent'
                }
              `}
            >
              <Icon className={`h-4 w-4 flex-shrink-0 ${isActive ? 'text-gold' : 'text-muted group-hover:text-offwhite'}`} />
              <span className="flex-1 truncate">{item.label}</span>
              {isActive && <ChevronRight className="h-3.5 w-3.5 text-gold/60" />}
            </NavLink>
          )
        })}
      </nav>

      {/* User info + logout */}
      <div className="border-t border-navy-border p-3 flex-shrink-0">
        <div className="flex items-center gap-2 mb-2">
          <div className="h-7 w-7 rounded-full bg-navy-light flex items-center justify-center flex-shrink-0">
            <span className="text-xs font-semibold text-gold">
              {admin?.name?.[0]?.toUpperCase() || 'A'}
            </span>
          </div>
          <div className="min-w-0 flex-1">
            <div className="text-xs font-medium text-offwhite truncate">{admin?.name || 'Admin'}</div>
            <div className="text-xs text-muted truncate">
              {admin?.role === 'super_admin' ? 'Super Admin' : admin?.role === 'support' ? 'Support' : 'Finance'}
            </div>
          </div>
        </div>
        <button
          onClick={logout}
          className="w-full flex items-center gap-2 px-3 py-1.5 rounded-md text-xs text-muted hover:text-danger hover:bg-danger/10 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5" />
          Sign out
        </button>
      </div>
    </aside>
  )
}
