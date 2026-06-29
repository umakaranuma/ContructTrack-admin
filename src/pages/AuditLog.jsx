/**
 * Audit Log — /admin/audit
 * Immutable log of all admin panel actions. Supports filtering and CSV export.
 */
import { useState } from 'react'
import ExportButton from '../components/shared/ExportButton'
import FilterBar from '../components/shared/FilterBar'
import LoadingSpinner from '../components/shared/LoadingSpinner'

// Dummy audit entries — replaced by /api/admin/audit/ response
const DUMMY_AUDIT = [
  { id: 1, ts: '2026-06-29 10:14:22', admin: 'Rajan Perera',    action: 'tenant.suspend',        target: 'HomeCraft Builders',   ip: '203.94.96.10', detail: 'Reason: Payment overdue' },
  { id: 2, ts: '2026-06-29 09:52:01', admin: 'Amali Fernando',  action: 'tenant.password_reset',  target: 'owner@skyline.lk',     ip: '203.94.96.11', detail: 'Support request #441' },
  { id: 3, ts: '2026-06-28 16:30:44', admin: 'Rajan Perera',    action: 'package.update',         target: 'Pro Package',          ip: '203.94.96.10', detail: 'max_sites 5→6' },
  { id: 4, ts: '2026-06-28 14:11:09', admin: 'Lakshan Bandara', action: 'payment.manual_entry',   target: 'BuildPro (Pvt) Ltd',   ip: '203.94.96.12', detail: 'LKR 50,000 · BOC slip' },
  { id: 5, ts: '2026-06-27 11:04:55', admin: 'Rajan Perera',    action: 'admin.create',           target: 'finance@constructtrack.lk', ip: '203.94.96.10', detail: 'Role: Finance' },
  { id: 6, ts: '2026-06-27 09:22:30', admin: 'Amali Fernando',  action: 'tenant.reactivate',      target: 'Peak Builders',        ip: '203.94.96.11', detail: 'Trial extended +7 days' },
  { id: 7, ts: '2026-06-26 17:45:10', admin: 'Rajan Perera',    action: 'payment.refund',         target: 'Skyline Constructions', ip: '203.94.96.10', detail: 'LKR 20,000 · PH-2025-009' },
  { id: 8, ts: '2026-06-26 14:00:33', admin: 'Lakshan Bandara', action: 'tenant.package_change',  target: 'HomeCraft Builders',   ip: '203.94.96.12', detail: 'Lite → Pro' },
]

// Action colour coding by type
function actionBadge(action) {
  const [ns] = action.split('.')
  const colors = {
    tenant:  'bg-blue-500/20 text-blue-400',
    payment: 'bg-green-500/20 text-green-400',
    package: 'bg-gold/20 text-gold',
    admin:   'bg-purple-500/20 text-purple-400',
    user:    'bg-amber-500/20 text-amber-400',
  }
  return colors[ns] ?? 'bg-white/10 text-muted'
}

const ACTION_OPTIONS = [
  { label: 'All Actions', value: '' },
  { label: 'Tenant', value: 'tenant' },
  { label: 'Payment', value: 'payment' },
  { label: 'Package', value: 'package' },
  { label: 'Admin', value: 'admin' },
]

const ADMIN_OPTIONS = [
  { label: 'All Admins', value: '' },
  { label: 'Rajan Perera', value: 'Rajan Perera' },
  { label: 'Amali Fernando', value: 'Amali Fernando' },
  { label: 'Lakshan Bandara', value: 'Lakshan Bandara' },
]

export default function AuditLog() {
  const [actionFilter, setActionFilter] = useState('')
  const [adminFilter, setAdminFilter]   = useState('')
  const [search, setSearch]             = useState('')
  const [page, setPage]                 = useState(1)
  const PER_PAGE = 20

  const filtered = DUMMY_AUDIT.filter(entry => {
    const matchAction = !actionFilter || entry.action.startsWith(actionFilter)
    const matchAdmin  = !adminFilter  || entry.admin === adminFilter
    const matchSearch = !search       || JSON.stringify(entry).toLowerCase().includes(search.toLowerCase())
    return matchAction && matchAdmin && matchSearch
  })

  const paged = filtered.slice(0, page * PER_PAGE)

  function exportCSV() {
    const header = 'Timestamp,Admin,Action,Target,IP,Detail'
    const rows = filtered.map(e =>
      `"${e.ts}","${e.admin}","${e.action}","${e.target}","${e.ip}","${e.detail}"`
    )
    const blob = new Blob([[header, ...rows].join('\n')], { type: 'text/csv' })
    const url  = URL.createObjectURL(blob)
    const a    = document.createElement('a')
    a.href = url; a.download = 'audit-log.csv'; a.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Audit Log</h1>
          <p className="text-muted text-sm mt-1">
            Immutable record of all admin actions — {filtered.length} entries
          </p>
        </div>
        <button
          onClick={exportCSV}
          className="btn-outline text-sm flex items-center gap-2"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          Export CSV
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-3 flex-wrap">
        <input
          type="text"
          placeholder="Search entries…"
          value={search}
          onChange={e => setSearch(e.target.value)}
          className="input-field w-56"
        />
        <select value={actionFilter} onChange={e => setActionFilter(e.target.value)} className="input-field w-40">
          {ACTION_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
        <select value={adminFilter} onChange={e => setAdminFilter(e.target.value)} className="input-field w-44">
          {ADMIN_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
      </div>

      {/* Log table */}
      <div className="card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 bg-white/2 text-muted text-xs uppercase">
              <th className="text-left px-5 py-3">Timestamp</th>
              <th className="text-left px-5 py-3">Admin</th>
              <th className="text-left px-5 py-3">Action</th>
              <th className="text-left px-5 py-3">Target</th>
              <th className="text-left px-5 py-3">IP Address</th>
              <th className="text-left px-5 py-3">Detail</th>
            </tr>
          </thead>
          <tbody>
            {paged.map(entry => (
              <tr key={entry.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                <td className="px-5 py-3 font-mono text-xs text-muted whitespace-nowrap">{entry.ts}</td>
                <td className="px-5 py-3 text-off-white text-sm">{entry.admin}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2 py-0.5 rounded-full font-mono ${actionBadge(entry.action)}`}>
                    {entry.action}
                  </span>
                </td>
                <td className="px-5 py-3 text-off-white text-sm">{entry.target}</td>
                <td className="px-5 py-3 font-mono text-xs text-muted">{entry.ip}</td>
                <td className="px-5 py-3 text-muted text-xs max-w-xs truncate">{entry.detail}</td>
              </tr>
            ))}
            {paged.length === 0 && (
              <tr>
                <td colSpan={6} className="px-5 py-12 text-center text-muted">No audit entries match your filters.</td>
              </tr>
            )}
          </tbody>
        </table>

        {/* Load more */}
        {paged.length < filtered.length && (
          <div className="px-5 py-4 border-t border-white/5 text-center">
            <button
              onClick={() => setPage(p => p + 1)}
              className="btn-outline text-sm"
            >
              Load more ({filtered.length - paged.length} remaining)
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
