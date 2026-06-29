import { MOCK_AUDIT_LOG } from '../../../lib/mockData'

const ACTION_COLORS = {
  TENANT_SUSPEND:   'text-danger bg-danger/10 border-danger/20',
  TENANT_REACTIVATE:'text-success bg-success/10 border-success/20',
  PAYMENT_MANUAL:   'text-blue-400 bg-blue-400/10 border-blue-400/20',
  PACKAGE_CHANGE:   'text-gold bg-gold/10 border-gold/20',
  TRIAL_EXTEND:     'text-warning bg-warning/10 border-warning/20',
  ADMIN_CREATE:     'text-purple-400 bg-purple-400/10 border-purple-400/20',
}

/**
 * AuditTab — immutable audit trail of all admin actions on this tenant.
 */
export default function AuditTab({ tenantId }) {
  // Filter to just this tenant's audit events (in real app, fetched per tenant)
  const events = MOCK_AUDIT_LOG.filter((e) =>
    e.target.includes('t1') || e.target.includes('Akura') // simulate tenant filter
  )

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-offwhite">Audit Trail</h4>
        <span className="text-xs text-muted">{events.length} events</span>
      </div>
      <div className="ct-card overflow-hidden">
        <table className="w-full ct-table">
          <thead>
            <tr>
              <th>Timestamp</th>
              <th>Admin</th>
              <th>Action</th>
              <th>IP Address</th>
              <th>Details</th>
            </tr>
          </thead>
          <tbody>
            {events.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-muted">No audit events for this tenant.</td>
              </tr>
            ) : (
              events.map((e) => (
                <tr key={e.id}>
                  <td className="font-mono text-xs text-muted whitespace-nowrap">{e.ts}</td>
                  <td className="text-xs text-offwhite">{e.admin}</td>
                  <td>
                    <span className={`text-xs font-mono font-medium px-2 py-0.5 rounded border ${ACTION_COLORS[e.action] || 'text-muted bg-muted/10 border-muted/20'}`}>
                      {e.action}
                    </span>
                  </td>
                  <td className="font-mono text-xs text-muted">{e.ip}</td>
                  <td className="text-xs text-muted max-w-xs truncate">{e.detail || '—'}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
