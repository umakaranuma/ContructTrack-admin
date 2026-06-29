import { useState } from 'react'
import { CheckCircle, ShieldOff, ShieldCheck, Clock } from 'lucide-react'
import ConfirmModal from '../../shared/ConfirmModal'
import StatusBadge from '../../shared/StatusBadge'
import { MOCK_PACKAGES } from '../../../lib/mockData'

const lkr = (n) => `LKR ${Number(n).toLocaleString('en-LK')}`

/**
 * PackageTab — displays current subscription details and provides all
 * admin actions: activate, change package, suspend, reactivate, extend trial.
 */
export default function PackageTab({ tenant, canEdit, isSuperAdmin }) {
  const [suspendModal, setSuspendModal] = useState(false)
  const [activateModal, setActivateModal] = useState(false)
  const [extendModal, setExtendModal] = useState(false)
  const [changeModal, setChangeModal] = useState(false)
  const [selectedPkg, setSelectedPkg] = useState('')
  const [extendDays, setExtendDays] = useState(14)
  const [loading, setLoading] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type })
    setTimeout(() => setToast(null), 3000)
  }

  const doAction = async (label, fn) => {
    setLoading(true)
    await new Promise((r) => setTimeout(r, 700))
    setLoading(false)
    showToast(`${label} completed successfully.`)
  }

  return (
    <div className="space-y-5">
      {/* Toast */}
      {toast && (
        <div className={`p-3 rounded-md text-sm font-medium ${
          toast.type === 'success' ? 'bg-success/10 border border-success/30 text-success' : 'bg-danger/10 border border-danger/30 text-danger'
        }`}>
          {toast.msg}
        </div>
      )}

      {/* Current subscription card */}
      <div className="ct-card p-5">
        <h4 className="text-sm font-semibold text-offwhite border-b border-navy-border pb-2 mb-4">Current Subscription</h4>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <span className="ct-label">Package</span>
            <div className="text-lg font-bold text-gold mt-0.5">{tenant?.package || '—'}</div>
          </div>
          <div>
            <span className="ct-label">Monthly Price</span>
            <div className="text-lg font-bold text-offwhite mt-0.5">{lkr(tenant?.mrr || 0)}</div>
          </div>
          <div>
            <span className="ct-label">Status</span>
            <div className="mt-1"><StatusBadge status={tenant?.status} /></div>
          </div>
          <div>
            <span className="ct-label">Subscription</span>
            <div className="text-sm text-offwhite mt-0.5">
              {tenant?.subscription_start} → {tenant?.subscription_end}
            </div>
          </div>
        </div>
        {tenant?.trial_end && (
          <div className="mt-4 p-3 rounded-md bg-warning/10 border border-warning/20 text-sm text-warning">
            Trial active — expires {tenant.trial_end}
          </div>
        )}
      </div>

      {/* Action buttons */}
      {canEdit && (
        <div className="ct-card p-5">
          <h4 className="text-sm font-semibold text-offwhite border-b border-navy-border pb-2 mb-4">Admin Actions</h4>
          <div className="flex flex-wrap gap-3">
            {/* Manually Activate */}
            <button
              onClick={() => setActivateModal(true)}
              className="flex items-center gap-2 ct-btn-primary text-xs"
            >
              <CheckCircle className="h-4 w-4" />
              Manually Activate Package
            </button>

            {/* Change Package */}
            <button
              onClick={() => setChangeModal(true)}
              className="flex items-center gap-2 ct-btn-secondary text-xs"
            >
              Change Package
            </button>

            {/* Extend Trial */}
            {(tenant?.status === 'trial' || true) && (
              <button
                onClick={() => setExtendModal(true)}
                className="flex items-center gap-2 ct-btn-secondary text-xs"
              >
                <Clock className="h-4 w-4" />
                Extend Trial
              </button>
            )}

            {/* Suspend */}
            {tenant?.status !== 'suspended' ? (
              <button
                onClick={() => setSuspendModal(true)}
                className="flex items-center gap-2 text-xs px-4 py-2 rounded-md bg-danger/10 border border-danger/30 text-danger hover:bg-danger/20 transition-colors"
              >
                <ShieldOff className="h-4 w-4" />
                Suspend Account
              </button>
            ) : (
              <button
                onClick={() => doAction('Reactivation', () => {})}
                className="flex items-center gap-2 text-xs px-4 py-2 rounded-md bg-success/10 border border-success/30 text-success hover:bg-success/20 transition-colors"
              >
                <ShieldCheck className="h-4 w-4" />
                Reactivate Account
              </button>
            )}
          </div>
        </div>
      )}

      {/* Suspend Modal */}
      <ConfirmModal
        isOpen={suspendModal}
        onClose={() => setSuspendModal(false)}
        onConfirm={() => doAction('Suspension', () => { setSuspendModal(false) })}
        title={`Suspend ${tenant?.company}?`}
        description="All users will lose access immediately. They will receive a suspension notification."
        confirmWord={tenant?.company || 'CONFIRM'}
        isDanger
        loading={loading}
      />

      {/* Activate Package Modal */}
      {activateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70" onClick={() => setActivateModal(false)} />
          <div className="relative ct-card p-6 w-full max-w-md space-y-4">
            <h3 className="text-sm font-semibold text-offwhite">Manually Activate Package</h3>
            <div>
              <label className="ct-label">Package</label>
              <select className="ct-input w-full mt-1" value={selectedPkg} onChange={(e) => setSelectedPkg(e.target.value)}>
                <option value="">Select package…</option>
                {MOCK_PACKAGES.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} — {lkr(p.price)}/mo</option>
                ))}
              </select>
            </div>
            <div>
              <label className="ct-label">Validity (months)</label>
              <input type="number" min={1} max={24} defaultValue={1} className="ct-input w-full mt-1" />
            </div>
            <div>
              <label className="ct-label">Internal Note</label>
              <textarea rows={2} className="ct-input w-full mt-1 resize-none" placeholder="Bank transfer confirmed, ref…" />
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setActivateModal(false)} className="ct-btn-secondary">Cancel</button>
              <button onClick={() => { doAction('Activation', () => {}); setActivateModal(false) }} className="ct-btn-primary">Activate</button>
            </div>
          </div>
        </div>
      )}

      {/* Change Package Modal */}
      {changeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70" onClick={() => setChangeModal(false)} />
          <div className="relative ct-card p-6 w-full max-w-sm space-y-4">
            <h3 className="text-sm font-semibold text-offwhite">Change Package</h3>
            <div>
              <label className="ct-label">New Package</label>
              <select className="ct-input w-full mt-1" value={selectedPkg} onChange={(e) => setSelectedPkg(e.target.value)}>
                <option value="">Select…</option>
                {MOCK_PACKAGES.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} — {lkr(p.price)}/mo</option>
                ))}
              </select>
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setChangeModal(false)} className="ct-btn-secondary">Cancel</button>
              <button onClick={() => { doAction('Package Change', () => {}); setChangeModal(false) }} className="ct-btn-primary">Confirm Change</button>
            </div>
          </div>
        </div>
      )}

      {/* Extend Trial Modal */}
      {extendModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/70" onClick={() => setExtendModal(false)} />
          <div className="relative ct-card p-6 w-full max-w-sm space-y-4">
            <h3 className="text-sm font-semibold text-offwhite">Extend Trial</h3>
            <div>
              <label className="ct-label">Additional Days</label>
              <input
                type="number"
                min={1}
                max={90}
                value={extendDays}
                onChange={(e) => setExtendDays(Number(e.target.value))}
                className="ct-input w-full mt-1"
              />
            </div>
            <div className="flex justify-end gap-3">
              <button onClick={() => setExtendModal(false)} className="ct-btn-secondary">Cancel</button>
              <button onClick={() => { doAction('Trial Extension', () => {}); setExtendModal(false) }} className="ct-btn-primary">Extend +{extendDays} days</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
