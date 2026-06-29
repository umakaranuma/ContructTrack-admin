/**
 * TenantTable — searchable, filterable, bulk-action tenant list.
 * Used on the /admin/tenants page.
 */
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import StatusBadge from '../shared/StatusBadge'

// Package pill colours
const PKG_COLORS = {
  Lite:       'bg-white/10 text-muted',
  Pro:        'bg-gold/20 text-gold',
  Enterprise: 'bg-purple-500/20 text-purple-400',
}

export default function TenantTable({ tenants = [], onBulkSuspend, onBulkReminder }) {
  const navigate  = useNavigate()
  const [selected, setSelected] = useState(new Set())

  function toggleAll(checked) {
    setSelected(checked ? new Set(tenants.map(t => t.id)) : new Set())
  }

  function toggleOne(id) {
    setSelected(prev => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })
  }

  const allChecked = tenants.length > 0 && selected.size === tenants.length

  return (
    <div>
      {/* Bulk action bar — only shown when rows are selected */}
      {selected.size > 0 && (
        <div className="flex items-center gap-3 mb-3 px-5 py-3 bg-gold/10 border border-gold/30 rounded-lg">
          <span className="text-gold text-sm font-medium">{selected.size} selected</span>
          <button
            onClick={() => onBulkSuspend?.(Array.from(selected))}
            className="btn-outline text-xs py-1 px-3 text-red-400 border-red-400/40 hover:bg-red-500/10"
          >
            Suspend Selected
          </button>
          <button
            onClick={() => onBulkReminder?.(Array.from(selected))}
            className="btn-outline text-xs py-1 px-3"
          >
            Send Renewal Reminder
          </button>
          <button onClick={() => setSelected(new Set())} className="text-muted hover:text-off-white text-xs ml-auto">
            Clear selection
          </button>
        </div>
      )}

      <div className="card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 bg-white/2 text-muted text-xs uppercase">
              <th className="px-5 py-3 w-10">
                <input
                  type="checkbox"
                  checked={allChecked}
                  onChange={e => toggleAll(e.target.checked)}
                  className="accent-gold"
                />
              </th>
              <th className="text-left px-4 py-3">Company</th>
              <th className="text-left px-4 py-3">Owner</th>
              <th className="text-left px-4 py-3">Package</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-right px-4 py-3">Sites</th>
              <th className="text-right px-4 py-3">Managers</th>
              <th className="text-left px-4 py-3">Registered</th>
              <th className="text-left px-4 py-3">Last Active</th>
              <th className="text-right px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {tenants.length === 0 ? (
              <tr>
                <td colSpan={10} className="px-5 py-12 text-center text-muted">
                  No tenants match your filters.
                </td>
              </tr>
            ) : tenants.map(t => (
              <tr
                key={t.id}
                className="border-b border-white/5 hover:bg-white/2 transition-colors"
              >
                <td className="px-5 py-3">
                  <input
                    type="checkbox"
                    checked={selected.has(t.id)}
                    onChange={() => toggleOne(t.id)}
                    className="accent-gold"
                    onClick={e => e.stopPropagation()}
                  />
                </td>
                <td className="px-4 py-3">
                  <p className="text-off-white font-medium">{t.company_name}</p>
                </td>
                <td className="px-4 py-3">
                  <p className="text-off-white text-sm">{t.owner_name}</p>
                  <p className="text-muted text-xs">{t.owner_email}</p>
                </td>
                <td className="px-4 py-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${PKG_COLORS[t.package] ?? PKG_COLORS.Lite}`}>
                    {t.package}
                  </span>
                </td>
                <td className="px-4 py-3">
                  <StatusBadge status={t.status} />
                </td>
                <td className="px-4 py-3 text-right font-mono text-off-white">{t.sites_count ?? 0}</td>
                <td className="px-4 py-3 text-right font-mono text-off-white">{t.managers_count ?? 0}</td>
                <td className="px-4 py-3 text-muted text-xs font-mono">{t.created_at?.slice(0, 10)}</td>
                <td className="px-4 py-3 text-muted text-xs">{t.last_active ?? '—'}</td>
                <td className="px-4 py-3 text-right">
                  <button
                    onClick={() => navigate(`/admin/tenants/${t.id}`)}
                    className="text-xs text-gold hover:text-gold-light transition-colors"
                  >
                    View →
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
