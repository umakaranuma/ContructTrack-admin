import { Copy } from 'lucide-react'
import StatusBadge from '../../shared/StatusBadge'

// Mock users for a tenant
const MOCK_USERS = [
  { id: 'u1', name: 'Kasun Perera', email: 'kasun@akura.lk', role: 'Owner', ref_code: 'OWN-K1P2', last_active: '2025-06-28 18:42', sites: 'All', status: 'active' },
  { id: 'u2', name: 'Nuwan Bandara', email: 'nuwan@akura.lk', role: 'Manager', ref_code: 'MGR-N3B4', last_active: '2025-06-29 08:15', sites: 'Rajagiriya Tower, Kotte Complex', status: 'active' },
  { id: 'u3', name: 'Chaminda Silva', email: 'chaminda@akura.lk', role: 'Manager', ref_code: 'MGR-C5S6', last_active: '2025-06-27 16:30', sites: 'Battaramulla Residencies', status: 'active' },
  { id: 'u4', name: 'Ishan Mendis', email: 'ishan@akura.lk', role: 'Manager', ref_code: 'MGR-I7M8', last_active: '2025-05-15 09:00', sites: 'Malabe Road', status: 'suspended' },
]

/**
 * UsersTab — owner account + all managers for the tenant.
 * Shows reference codes for manager app login, assigned sites, last active.
 */
export default function UsersTab({ tenantId }) {
  const copyRef = (code) => {
    navigator.clipboard.writeText(code)
  }

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-offwhite">User Accounts</h4>
        <span className="text-xs text-muted">{MOCK_USERS.length} users</span>
      </div>
      <div className="ct-card overflow-hidden">
        <table className="w-full ct-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
              <th>Ref Code</th>
              <th>Assigned Sites</th>
              <th>Last Active</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_USERS.map((u) => (
              <tr key={u.id}>
                <td>
                  <div className="font-medium text-offwhite">{u.name}</div>
                  <div className="text-xs text-muted">{u.email}</div>
                </td>
                <td>
                  <span className={`text-xs font-semibold ${u.role === 'Owner' ? 'text-gold' : 'text-muted'}`}>
                    {u.role}
                  </span>
                </td>
                <td>
                  <div className="flex items-center gap-1.5">
                    <span className="font-mono text-xs text-offwhite">{u.ref_code}</span>
                    <button
                      onClick={() => copyRef(u.ref_code)}
                      className="text-muted hover:text-gold transition-colors"
                      title="Copy ref code"
                    >
                      <Copy className="h-3 w-3" />
                    </button>
                  </div>
                </td>
                <td>
                  <span className="text-xs text-muted">{u.sites}</span>
                </td>
                <td className="text-xs text-muted">{u.last_active}</td>
                <td><StatusBadge status={u.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
