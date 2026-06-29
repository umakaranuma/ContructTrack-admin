import { useState } from 'react'
import { Plus, Pencil, CheckCircle, XCircle } from 'lucide-react'
import PackageEditor from '../components/packages/PackageEditor'
import { MOCK_PACKAGES } from '../lib/mockData'

const lkr = (n) => `LKR ${Number(n).toLocaleString('en-LK')}`

const FEATURES = [
  { key: 'daily_logs',        label: 'Daily Logs' },
  { key: 'photo_upload',      label: 'Photos' },
  { key: 'worker_tracking',   label: 'Workers' },
  { key: 'material_requests', label: 'Materials' },
  { key: 'progress_reports',  label: 'Reports' },
  { key: 'whatsapp_alerts',   label: 'WhatsApp' },
  { key: 'api_access',        label: 'API' },
  { key: 'custom_branding',   label: 'Branding' },
]

// Mock package change log
const CHANGE_LOG = [
  { ts: '2025-06-15 11:22', admin: 'thilini@constructtrack.lk', action: 'Updated Pro max_sites 8 → 10' },
  { ts: '2025-05-01 09:05', admin: 'thilini@constructtrack.lk', action: 'Created Enterprise package' },
  { ts: '2025-03-20 14:30', admin: 'sachini@constructtrack.lk', action: 'Updated Lite price 3,900 → 4,900' },
]

/**
 * Packages page — inline-editable package table + PackageEditor modal.
 */
export default function Packages() {
  const [packages, setPackages] = useState(MOCK_PACKAGES)
  const [editorPkg, setEditorPkg] = useState(null) // null = closed, {} = create, pkg = edit
  const [editorOpen, setEditorOpen] = useState(false)

  const openCreate = () => { setEditorPkg(null); setEditorOpen(true) }
  const openEdit = (pkg) => { setEditorPkg(pkg); setEditorOpen(true) }
  const closeEditor = () => setEditorOpen(false)

  const handleSave = async (data) => {
    await new Promise((r) => setTimeout(r, 600))
    if (editorPkg) {
      setPackages((ps) => ps.map((p) => p.id === editorPkg.id ? { ...p, ...data } : p))
    } else {
      setPackages((ps) => [...ps, { id: `pkg${Date.now()}`, active_tenants: 0, ...data }])
    }
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-offwhite">Packages</h2>
        <button onClick={openCreate} className="ct-btn-primary flex items-center gap-2">
          <Plus className="h-4 w-4" />
          New Package
        </button>
      </div>

      {/* Packages table */}
      <div className="ct-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full ct-table">
            <thead>
              <tr>
                <th>Package</th>
                <th>Price / mo</th>
                <th>Sites</th>
                <th>Managers</th>
                <th>Storage</th>
                {FEATURES.map((f) => (
                  <th key={f.key} className="text-center">{f.label}</th>
                ))}
                <th>Tenants</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {packages.map((pkg) => (
                <tr key={pkg.id}>
                  <td>
                    <span className={`font-bold ${
                      pkg.name === 'Enterprise' ? 'text-gold' :
                      pkg.name === 'Pro' ? 'text-blue-400' : 'text-muted'
                    }`}>
                      {pkg.name}
                    </span>
                  </td>
                  <td className="font-semibold tabular-nums">{lkr(pkg.price)}</td>
                  <td className="tabular-nums">{pkg.max_sites === 999 ? '∞' : pkg.max_sites}</td>
                  <td className="tabular-nums">{pkg.max_managers === 999 ? '∞' : pkg.max_managers}</td>
                  <td className="tabular-nums">{pkg.max_storage_gb} GB</td>
                  {FEATURES.map((f) => (
                    <td key={f.key} className="text-center">
                      {pkg.features[f.key]
                        ? <CheckCircle className="h-4 w-4 text-success inline" />
                        : <XCircle className="h-4 w-4 text-muted/40 inline" />
                      }
                    </td>
                  ))}
                  <td className="tabular-nums text-muted">{pkg.active_tenants}</td>
                  <td>
                    <button
                      onClick={() => openEdit(pkg)}
                      className="flex items-center gap-1.5 text-xs text-gold hover:text-gold-light transition-colors"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Package change history */}
      <div className="ct-card overflow-hidden">
        <div className="px-4 py-3 border-b border-navy-border">
          <h3 className="text-sm font-semibold text-offwhite">Package Change History</h3>
        </div>
        <table className="w-full ct-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Admin</th>
              <th>Change</th>
            </tr>
          </thead>
          <tbody>
            {CHANGE_LOG.map((entry, i) => (
              <tr key={i}>
                <td className="font-mono text-xs text-muted">{entry.ts}</td>
                <td className="text-xs text-offwhite">{entry.admin}</td>
                <td className="text-xs text-muted">{entry.action}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Package editor modal */}
      {editorOpen && (
        <PackageEditor
          pkg={editorPkg}
          onClose={closeEditor}
          onSave={handleSave}
        />
      )}
    </div>
  )
}
