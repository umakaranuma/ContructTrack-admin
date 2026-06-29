/**
 * Admin Users — /admin/admins
 * Super Admin only. Manage ConstructTrack internal staff accounts.
 * Create, edit, deactivate admin users with role-based access.
 */
import { useState } from 'react'
import useAuthStore from '../store/authStore'
import StatusBadge from '../components/shared/StatusBadge'
import ConfirmModal from '../components/shared/ConfirmModal'
import api from '../services/api'

// Dummy admin users — replaced when API returns real data
const DUMMY_ADMINS = [
  { id: '1', full_name: 'Rajan Perera',   email: 'superadmin@constructtrack.lk', admin_role: 'super_admin', last_login: '2026-06-29 08:22', is_active: true },
  { id: '2', full_name: 'Amali Fernando', email: 'support@constructtrack.lk',    admin_role: 'support',     last_login: '2026-06-28 14:45', is_active: true },
  { id: '3', full_name: 'Lakshan Bandara',email: 'finance@constructtrack.lk',    admin_role: 'finance',     last_login: '2026-06-27 09:10', is_active: true },
]

const ROLE_LABELS = {
  super_admin: { label: 'Super Admin', color: 'bg-gold/20 text-gold' },
  support:     { label: 'Support',     color: 'bg-blue-500/20 text-blue-400' },
  finance:     { label: 'Finance',     color: 'bg-green-500/20 text-green-400' },
}

export default function AdminUsers() {
  const { user } = useAuthStore()
  const isSuperAdmin = user?.admin_role === 'super_admin'

  const [admins, setAdmins]   = useState(DUMMY_ADMINS)
  const [showCreate, setShowCreate] = useState(false)
  const [deactivateTarget, setDeactivateTarget] = useState(null)
  const [editTarget, setEditTarget] = useState(null)

  if (!isSuperAdmin) {
    return (
      <div className="flex flex-col items-center justify-center h-96 text-center">
        <div className="text-5xl mb-4">🔒</div>
        <h2 className="text-xl font-semibold text-off-white mb-2">Super Admin Only</h2>
        <p className="text-muted">Admin user management is restricted to Super Admins.</p>
      </div>
    )
  }

  async function handleDeactivate() {
    try {
      await api.delete(`/api/admin/admins/${deactivateTarget.id}/`)
      setAdmins(a => a.map(u => u.id === deactivateTarget.id ? { ...u, is_active: false } : u))
    } catch { /* show toast */ }
    setDeactivateTarget(null)
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="page-title">Admin Users</h1>
          <p className="text-muted text-sm mt-1">ConstructTrack internal staff accounts</p>
        </div>
        <button onClick={() => setShowCreate(true)} className="btn-primary">
          + Create Admin User
        </button>
      </div>

      {/* Admin user table */}
      <div className="card overflow-hidden p-0">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 bg-white/2 text-muted text-xs uppercase">
              <th className="text-left px-5 py-3">Name</th>
              <th className="text-left px-5 py-3">Email</th>
              <th className="text-left px-5 py-3">Role</th>
              <th className="text-left px-5 py-3">Last Login</th>
              <th className="text-left px-5 py-3">Status</th>
              <th className="text-right px-5 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {admins.map(a => (
              <tr key={a.id} className="border-b border-white/5 hover:bg-white/2 transition-colors">
                <td className="px-5 py-3 text-off-white font-medium">{a.full_name}</td>
                <td className="px-5 py-3 text-muted text-xs font-mono">{a.email}</td>
                <td className="px-5 py-3">
                  <span className={`text-xs px-2.5 py-1 rounded-full font-medium ${ROLE_LABELS[a.admin_role]?.color}`}>
                    {ROLE_LABELS[a.admin_role]?.label}
                  </span>
                </td>
                <td className="px-5 py-3 text-muted text-xs font-mono">{a.last_login}</td>
                <td className="px-5 py-3">
                  <StatusBadge status={a.is_active ? 'active' : 'suspended'} />
                </td>
                <td className="px-5 py-3 text-right space-x-3">
                  {/* Don't allow self-deactivation */}
                  {a.email !== user?.email && a.is_active && (
                    <>
                      <button
                        onClick={() => setEditTarget(a)}
                        className="text-xs text-muted hover:text-gold transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => setDeactivateTarget(a)}
                        className="text-xs text-red-400 hover:text-red-300 transition-colors"
                      >
                        Deactivate
                      </button>
                    </>
                  )}
                  {a.email === user?.email && (
                    <span className="text-xs text-muted italic">You</span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Create admin modal */}
      {showCreate && (
        <CreateAdminModal
          onClose={() => setShowCreate(false)}
          onCreate={newAdmin => setAdmins(a => [...a, newAdmin])}
        />
      )}

      {/* Edit admin modal */}
      {editTarget && (
        <EditAdminModal
          admin={editTarget}
          onClose={() => setEditTarget(null)}
          onSave={updated => {
            setAdmins(a => a.map(u => u.id === updated.id ? updated : u))
            setEditTarget(null)
          }}
        />
      )}

      {/* Deactivate confirm modal */}
      {deactivateTarget && (
        <ConfirmModal
          title={`Deactivate ${deactivateTarget.full_name}?`}
          description="This will revoke their admin panel access immediately. They can be reactivated later."
          confirmText="DEACTIVATE"
          confirmLabel="Deactivate"
          variant="danger"
          onConfirm={handleDeactivate}
          onCancel={() => setDeactivateTarget(null)}
        />
      )}
    </div>
  )
}

// ─── Create Admin Modal ────────────────────────────────────────────────────────
function CreateAdminModal({ onClose, onCreate }) {
  const [form, setForm] = useState({ full_name: '', email: '', admin_role: 'support' })
  const [saving, setSaving] = useState(false)
  const [error, setError]   = useState('')
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    setError('')
    try {
      const { data } = await api.post('/api/admin/admins/', { ...form, user_type: 'admin' })
      onCreate(data)
      onClose()
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Failed to create admin user.')
    } finally { setSaving(false) }
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-off-white">Create Admin User</h2>
          <button onClick={onClose} className="text-muted hover:text-off-white text-2xl leading-none">×</button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="form-label">Full Name *</label>
            <input className="input-field w-full" value={form.full_name} onChange={set('full_name')} required />
          </div>
          <div>
            <label className="form-label">Email Address *</label>
            <input type="email" className="input-field w-full" value={form.email} onChange={set('email')} required />
          </div>
          <div>
            <label className="form-label">Role *</label>
            <select className="input-field w-full" value={form.admin_role} onChange={set('admin_role')}>
              <option value="super_admin">Super Admin</option>
              <option value="support">Support</option>
              <option value="finance">Finance</option>
            </select>
          </div>
          <p className="text-muted text-xs">
            A temporary password will be emailed to the user automatically.
          </p>
          {error && <p className="text-red-400 text-sm">{error}</p>}
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? 'Creating…' : 'Create User'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

// ─── Edit Admin Modal ──────────────────────────────────────────────────────────
function EditAdminModal({ admin, onClose, onSave }) {
  const [form, setForm] = useState({ full_name: admin.full_name, admin_role: admin.admin_role })
  const [saving, setSaving] = useState(false)
  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    setSaving(true)
    try {
      const { data } = await api.patch(`/api/admin/admins/${admin.id}/`, form)
      onSave({ ...admin, ...data })
    } catch { /* show error */ }
    setSaving(false)
  }

  return (
    <div className="modal-overlay">
      <div className="modal-box w-full max-w-md">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-bold text-off-white">Edit Admin User</h2>
          <button onClick={onClose} className="text-muted hover:text-off-white text-2xl leading-none">×</button>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <div>
            <label className="form-label">Full Name</label>
            <input className="input-field w-full" value={form.full_name} onChange={set('full_name')} />
          </div>
          <div>
            <label className="form-label">Role</label>
            <select className="input-field w-full" value={form.admin_role} onChange={set('admin_role')}>
              <option value="super_admin">Super Admin</option>
              <option value="support">Support</option>
              <option value="finance">Finance</option>
            </select>
          </div>
          <div className="flex gap-3 pt-2">
            <button type="button" onClick={onClose} className="btn-outline flex-1">Cancel</button>
            <button type="submit" disabled={saving} className="btn-primary flex-1">
              {saving ? 'Saving…' : 'Save Changes'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
