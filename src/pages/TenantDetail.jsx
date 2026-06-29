import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import StatusBadge from '../components/shared/StatusBadge'
import ProfileTab  from '../components/tenants/TenantDetail/ProfileTab'
import PackageTab  from '../components/tenants/TenantDetail/PackageTab'
import SitesTab    from '../components/tenants/TenantDetail/SitesTab'
import UsersTab    from '../components/tenants/TenantDetail/UsersTab'
import PaymentsTab from '../components/tenants/TenantDetail/PaymentsTab'
import UsageTab    from '../components/tenants/TenantDetail/UsageTab'
import AuditTab    from '../components/tenants/TenantDetail/AuditTab'
import useAuthStore from '../store/authStore'
import { MOCK_TENANT_DETAIL } from '../lib/mockData'

const TABS = [
  { key: 'profile',  label: 'Profile' },
  { key: 'package',  label: 'Package & Subscription' },
  { key: 'sites',    label: 'Sites' },
  { key: 'users',    label: 'Users' },
  { key: 'payments', label: 'Payment History' },
  { key: 'usage',    label: 'Usage' },
  { key: 'audit',    label: 'Audit' },
]

/**
 * TenantDetail — 7-tab layout for per-tenant admin operations.
 */
export default function TenantDetail() {
  const { tenantId } = useParams()
  const [activeTab, setActiveTab] = useState('profile')
  const [saving, setSaving] = useState(false)

  const { admin } = useAuthStore()
  const isSuperAdmin = admin?.role === 'super_admin'
  const isSupport = ['super_admin', 'support'].includes(admin?.role)

  // In production: useTenant(tenantId) — using mock for now
  const tenant = MOCK_TENANT_DETAIL

  const handleSaveProfile = async (data) => {
    setSaving(true)
    await new Promise((r) => setTimeout(r, 600))
    setSaving(false)
  }

  return (
    <div className="space-y-4">
      {/* Breadcrumb + header */}
      <div className="flex items-start gap-4">
        <Link to="/admin/tenants" className="mt-0.5 text-muted hover:text-gold transition-colors">
          <ArrowLeft className="h-5 w-5" />
        </Link>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-3 flex-wrap">
            <h2 className="text-lg font-bold text-offwhite">{tenant.company}</h2>
            <StatusBadge status={tenant.status} />
            <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${
              tenant.package === 'Enterprise' ? 'text-gold border-gold/30 bg-gold/10' :
              tenant.package === 'Pro' ? 'text-blue-400 border-blue-400/30 bg-blue-400/10' :
              'text-muted border-muted/30 bg-muted/10'
            }`}>
              {tenant.package}
            </span>
          </div>
          <p className="text-xs text-muted mt-1">
            {tenant.owner_email} · Tenant ID: <span className="font-mono">{tenantId}</span>
          </p>
        </div>
      </div>

      {/* Tab navigation */}
      <div className="border-b border-navy-border overflow-x-auto">
        <nav className="flex gap-0 -mb-px">
          {TABS.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`
                px-4 py-2.5 text-sm font-medium border-b-2 whitespace-nowrap transition-colors
                ${activeTab === tab.key
                  ? 'border-gold text-gold'
                  : 'border-transparent text-muted hover:text-offwhite hover:border-navy-border'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>

      {/* Tab content */}
      <div className="pt-2">
        {activeTab === 'profile'  && <ProfileTab  tenant={tenant} canEdit={isSupport} onSave={handleSaveProfile} saving={saving} />}
        {activeTab === 'package'  && <PackageTab  tenant={tenant} canEdit={isSupport} isSuperAdmin={isSuperAdmin} />}
        {activeTab === 'sites'    && <SitesTab    tenantId={tenantId} />}
        {activeTab === 'users'    && <UsersTab    tenantId={tenantId} />}
        {activeTab === 'payments' && <PaymentsTab tenantId={tenantId} canEdit={isSupport} />}
        {activeTab === 'usage'    && <UsageTab    tenant={tenant} />}
        {activeTab === 'audit'    && <AuditTab    tenantId={tenantId} />}
      </div>
    </div>
  )
}
