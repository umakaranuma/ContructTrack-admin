import { useState, useMemo } from 'react'
import { Copy, X, RotateCcw, Ban } from 'lucide-react'
import StatusBadge from '../components/shared/StatusBadge'
import FilterBar from '../components/shared/FilterBar'
import DataTable from '../components/shared/DataTable'
import ExportButton from '../components/shared/ExportButton'
import { MOCK_MOBILE_USERS } from '../lib/mockData'

// Mock login history for detail modal
const MOCK_LOGIN_HISTORY = [
  { ts: '2025-06-29 08:30:12', device: 'Android 14, Samsung S23', ip: '192.168.1.10' },
  { ts: '2025-06-28 17:45:33', device: 'Android 13, Redmi Note 12', ip: '192.168.1.10' },
  { ts: '2025-06-27 09:10:05', device: 'Android 14, Samsung S23', ip: '203.94.12.5' },
]

/**
 * MobileUsers — table of all manager/worker accounts across all tenants.
 * Includes a detail modal with login history, password reset, and suspend.
 */
export default function MobileUsers() {
  const [filters, setFilters] = useState({ search: '', status: '' })
  const [detailUser, setDetailUser] = useState(null)

  const handleFilter = (k, v) => setFilters((f) => ({ ...f, [k]: v }))

  const filtered = useMemo(() => MOCK_MOBILE_USERS.filter((u) => {
    const s = filters.search.toLowerCase()
    const matchS = !s || u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s) || u.ref_code.toLowerCase().includes(s)
    const matchSt = !filters.status || u.status === filters.status
    return matchS && matchSt
  }), [filters])

  const copyRef = (code) => navigator.clipboard.writeText(code)

  const columns = [
    {
      key: 'name',
      header: 'Name',
      render: (val, row) => (
        <div>
          <button onClick={() => setDetailUser(row)} className="font-medium text-offwhite hover:text-gold transition-colors text-left">
            {val}
          </button>
          <div className="text-xs text-muted">{row.email}</div>
        </div>
      ),
    },
    { key: 'phone', header: 'Phone', render: (v) => <span className="font-mono text-xs text-muted">{v}</span> },
    {
      key: 'ref_code',
      header: 'Ref Code',
      render: (v) => (
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-xs text-offwhite">{v}</span>
          <button onClick={() => copyRef(v)} className="text-muted hover:text-gold transition-colors" title="Copy">
            <Copy className="h-3 w-3" />
          </button>
        </div>
      ),
    },
    { key: 'nic', header: 'NIC', render: (v) => <span className="font-mono text-xs text-muted">{v}</span> },
    { key: 'registered', header: 'Registered', render: (v) => <span className="text-xs text-muted">{v}</span> },
    { key: 'tenants', header: 'Tenants', render: (v) => <span className="tabular-nums text-sm">{v}</span> },
    { key: 'last_active', header: 'Last Active', render: (v) => <span className="text-xs text-muted">{v}</span> },
    { key: 'status', header: 'Status', render: (v) => <StatusBadge status={v} /> },
    {
      key: 'id',
      header: 'Actions',
      sortable: false,
      render: (_, row) => (
        <button onClick={() => setDetailUser(row)} className="text-xs text-gold hover:text-gold-light transition-colors">
          View
        </button>
      ),
    },
  ]

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-offwhite">Mobile Users</h2>
          <p className="text-xs text-muted mt-0.5">{filtered.length} of {MOCK_MOBILE_USERS.length} users</p>
        </div>
        <ExportButton
          columns={[
            { key: 'name', header: 'Name' }, { key: 'email', header: 'Email' },
            { key: 'phone', header: 'Phone' }, { key: 'ref_code', header: 'Ref Code' },
            { key: 'nic', header: 'NIC' }, { key: 'registered', header: 'Registered' },
            { key: 'status', header: 'Status' },
          ]}
          data={filtered}
          filename="mobile-users"
        />
      </div>

      <FilterBar
        filters={[
          { key: 'status', label: 'Status', options: [
            { value: 'active', label: 'Active' },
            { value: 'suspended', label: 'Suspended' },
          ]},
        ]}
        values={filters}
        onChange={handleFilter}
        onReset={() => setFilters({ search: '', status: '' })}
      />

      <DataTable columns={columns} data={filtered} pageSize={20} emptyMessage="No users match your filters." />

      {/* User Detail Modal */}
      {detailUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setDetailUser(null)} />
          <div className="relative ct-card w-full max-w-lg max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between px-5 py-4 border-b border-navy-border sticky top-0 bg-navy-secondary">
              <h3 className="text-sm font-semibold text-offwhite">{detailUser.name}</h3>
              <button onClick={() => setDetailUser(null)} className="text-muted hover:text-offwhite">
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="p-5 space-y-5">
              {/* Profile info */}
              <div className="grid grid-cols-2 gap-4">
                {[
                  { label: 'Email', value: detailUser.email },
                  { label: 'Phone', value: detailUser.phone },
                  { label: 'NIC', value: detailUser.nic },
                  { label: 'Registered', value: detailUser.registered },
                  { label: 'Last Active', value: detailUser.last_active },
                  { label: 'Status', value: <StatusBadge status={detailUser.status} /> },
                ].map((f) => (
                  <div key={f.label}>
                    <span className="ct-label">{f.label}</span>
                    <div className="text-sm text-offwhite mt-0.5">{f.value}</div>
                  </div>
                ))}
              </div>

              {/* Ref code with copy */}
              <div>
                <span className="ct-label">Reference Code</span>
                <div className="flex items-center gap-2 mt-1">
                  <span className="font-mono text-offwhite text-base">{detailUser.ref_code}</span>
                  <button
                    onClick={() => copyRef(detailUser.ref_code)}
                    className="flex items-center gap-1.5 text-xs ct-btn-secondary px-3 py-1.5"
                  >
                    <Copy className="h-3.5 w-3.5" />
                    Copy
                  </button>
                </div>
              </div>

              {/* Login history */}
              <div>
                <h4 className="text-sm font-semibold text-offwhite mb-2">Login History</h4>
                <div className="space-y-1.5">
                  {MOCK_LOGIN_HISTORY.map((h, i) => (
                    <div key={i} className="flex items-start gap-3 text-xs p-2 rounded-md bg-navy-primary">
                      <div className="flex-1">
                        <div className="text-muted font-mono">{h.ts}</div>
                        <div className="text-offwhite mt-0.5">{h.device}</div>
                      </div>
                      <div className="text-muted font-mono">{h.ip}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3 pt-2 border-t border-navy-border">
                <button className="flex items-center gap-2 ct-btn-secondary text-xs flex-1 justify-center">
                  <RotateCcw className="h-3.5 w-3.5" />
                  Reset Password
                </button>
                <button className="flex items-center gap-2 text-xs flex-1 justify-center px-4 py-2 rounded-md bg-danger/10 border border-danger/30 text-danger hover:bg-danger/20 transition-colors">
                  <Ban className="h-3.5 w-3.5" />
                  Suspend User
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
