/**
 * ManualPaymentForm — used in Tenant Detail > Payments tab and /admin/payments.
 * Records a bank transfer or cash payment for a tenant and immediately activates
 * the selected package.
 */
import { useState } from 'react'
import api from '../../services/api'

const PACKAGES = ['Lite', 'Pro', 'Enterprise']

export default function ManualPaymentForm({ tenantId, onSuccess, onCancel }) {
  const [form, setForm] = useState({
    tenant:          tenantId ?? '',
    amount_lkr:      '',
    payment_date:    new Date().toISOString().slice(0, 10),
    gateway_ref:     '',
    package_name:    'Pro',
    validity_months: 1,
    internal_note:   '',
  })
  const [saving, setSaving] = useState(false)
  const [error,  setError]  = useState('')

  const set = k => e => setForm(p => ({ ...p, [k]: e.target.value }))

  async function submit(e) {
    e.preventDefault()
    if (!form.amount_lkr || !form.payment_date || !form.gateway_ref) {
      setError('Amount, date, and bank reference are required.')
      return
    }
    setSaving(true)
    setError('')
    try {
      const payload = {
        ...form,
        amount_lkr:      Number(form.amount_lkr),
        validity_months: Number(form.validity_months),
        method:          'manual',
        status:          'success',
      }
      await api.post('/api/admin/payments/manual/', payload)
      onSuccess?.()
    } catch (err) {
      setError(err.response?.data?.detail ?? 'Failed to record payment.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <h3 className="text-base font-semibold text-off-white">Manual Payment Entry</h3>
      <p className="text-muted text-xs">
        For bank transfers paid outside the payment gateway. This activates the package immediately.
      </p>

      {/* Tenant selector — only shown when not pre-set */}
      {!tenantId && (
        <div>
          <label className="form-label">Tenant ID</label>
          <input
            className="input-field w-full"
            value={form.tenant}
            onChange={set('tenant')}
            placeholder="Paste tenant UUID"
          />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Amount (LKR) *</label>
          <input
            type="number"
            className="input-field w-full"
            value={form.amount_lkr}
            onChange={set('amount_lkr')}
            placeholder="50000"
            min="0"
            required
          />
        </div>
        <div>
          <label className="form-label">Payment Date *</label>
          <input
            type="date"
            className="input-field w-full"
            value={form.payment_date}
            onChange={set('payment_date')}
            required
          />
        </div>
      </div>

      <div>
        <label className="form-label">Bank Slip / Reference Number *</label>
        <input
          className="input-field w-full"
          value={form.gateway_ref}
          onChange={set('gateway_ref')}
          placeholder="e.g. BOC-2025-TRF-8871"
          required
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="form-label">Package to Activate *</label>
          <select className="input-field w-full" value={form.package_name} onChange={set('package_name')}>
            {PACKAGES.map(p => <option key={p} value={p}>{p}</option>)}
          </select>
        </div>
        <div>
          <label className="form-label">Validity (months) *</label>
          <input
            type="number"
            className="input-field w-full"
            value={form.validity_months}
            onChange={set('validity_months')}
            min="1"
            max="24"
          />
        </div>
      </div>

      <div>
        <label className="form-label">Internal Note</label>
        <textarea
          className="input-field w-full h-16 resize-none text-sm"
          value={form.internal_note}
          onChange={set('internal_note')}
          placeholder="e.g. Customer emailed slip; approved by Finance Manager"
        />
      </div>

      {error && <p className="text-red-400 text-sm">{error}</p>}

      <div className="flex gap-3 pt-1">
        {onCancel && (
          <button type="button" onClick={onCancel} className="btn-outline flex-1">
            Cancel
          </button>
        )}
        <button type="submit" disabled={saving} className="btn-primary flex-1">
          {saving ? 'Recording…' : 'Record Payment & Activate'}
        </button>
      </div>
    </form>
  )
}
