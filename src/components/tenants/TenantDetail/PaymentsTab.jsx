import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus } from 'lucide-react'
import StatusBadge from '../../shared/StatusBadge'
import { MOCK_PACKAGES } from '../../../lib/mockData'

const lkr = (n) => `LKR ${Number(n).toLocaleString('en-LK')}`

const MOCK_PAYMENTS = [
  { id: 'p1', date: '2025-06-01', amount: 14900, method: 'PayHere', ref: 'PH-2025-0601', package: 'Pro', status: 'paid', validity: '1 month' },
  { id: 'p2', date: '2025-05-01', amount: 14900, method: 'PayHere', ref: 'PH-2025-0501', package: 'Pro', status: 'paid', validity: '1 month' },
  { id: 'p3', date: '2025-04-01', amount: 14900, method: 'Bank Transfer', ref: 'BT-2025-0401', package: 'Pro', status: 'paid', validity: '1 month' },
  { id: 'p4', date: '2025-03-01', amount: 14900, method: 'PayHere', ref: 'PH-2025-0301', package: 'Pro', status: 'paid', validity: '1 month' },
]

const manualSchema = z.object({
  package_id: z.string().min(1, 'Select a package'),
  amount: z.coerce.number().min(1),
  date: z.string().min(1),
  bank_ref: z.string().min(3),
  validity_months: z.coerce.number().min(1).max(24),
  note: z.string().optional(),
})

/**
 * PaymentsTab — full payment history for the tenant + manual payment entry form.
 */
export default function PaymentsTab({ tenantId, canEdit }) {
  const [showForm, setShowForm] = useState(false)
  const [submitting, setSubmitting] = useState(false)

  const { register, handleSubmit, reset, formState: { errors } } = useForm({
    resolver: zodResolver(manualSchema),
    defaultValues: { validity_months: 1 },
  })

  const onSubmit = async (data) => {
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 700))
    setSubmitting(false)
    setShowForm(false)
    reset()
  }

  return (
    <div className="space-y-5">
      {/* Add manual payment */}
      {canEdit && (
        <div className="flex justify-end">
          <button
            onClick={() => setShowForm((v) => !v)}
            className="ct-btn-secondary flex items-center gap-2 text-xs"
          >
            <Plus className="h-4 w-4" />
            Record Manual Payment
          </button>
        </div>
      )}

      {/* Manual payment form (inline, collapsible) */}
      {showForm && (
        <form onSubmit={handleSubmit(onSubmit)} className="ct-card p-5 space-y-4">
          <h4 className="text-sm font-semibold text-offwhite">Manual Payment Entry</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="ct-label">Package</label>
              <select className={`ct-input w-full mt-1 ${errors.package_id ? 'border-danger' : ''}`} {...register('package_id')}>
                <option value="">Select package…</option>
                {MOCK_PACKAGES.map((p) => (
                  <option key={p.id} value={p.id}>{p.name} — {lkr(p.price)}</option>
                ))}
              </select>
              {errors.package_id && <p className="text-xs text-danger mt-1">{errors.package_id.message}</p>}
            </div>
            <div>
              <label className="ct-label">Amount (LKR)</label>
              <input type="number" className={`ct-input w-full mt-1 ${errors.amount ? 'border-danger' : ''}`} {...register('amount')} />
              {errors.amount && <p className="text-xs text-danger mt-1">{errors.amount.message}</p>}
            </div>
            <div>
              <label className="ct-label">Payment Date</label>
              <input type="date" className={`ct-input w-full mt-1 ${errors.date ? 'border-danger' : ''}`} {...register('date')} />
            </div>
            <div>
              <label className="ct-label">Bank Reference</label>
              <input className={`ct-input w-full mt-1 font-mono ${errors.bank_ref ? 'border-danger' : ''}`} placeholder="BT-2025-XXXX" {...register('bank_ref')} />
              {errors.bank_ref && <p className="text-xs text-danger mt-1">{errors.bank_ref.message}</p>}
            </div>
            <div>
              <label className="ct-label">Validity (months)</label>
              <input type="number" min={1} max={24} className="ct-input w-full mt-1" {...register('validity_months')} />
            </div>
            <div>
              <label className="ct-label">Internal Note</label>
              <input className="ct-input w-full mt-1" placeholder="Optional note…" {...register('note')} />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button type="button" onClick={() => setShowForm(false)} className="ct-btn-secondary">Cancel</button>
            <button type="submit" disabled={submitting} className="ct-btn-primary">
              {submitting ? 'Saving…' : 'Record Payment'}
            </button>
          </div>
        </form>
      )}

      {/* Payment history table */}
      <div className="ct-card overflow-hidden">
        <div className="px-4 py-3 border-b border-navy-border">
          <h4 className="text-sm font-semibold text-offwhite">Payment History</h4>
        </div>
        <table className="w-full ct-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Amount</th>
              <th>Method</th>
              <th>Reference</th>
              <th>Package</th>
              <th>Validity</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_PAYMENTS.map((p) => (
              <tr key={p.id}>
                <td className="text-xs text-muted">{p.date}</td>
                <td className="font-semibold tabular-nums">{lkr(p.amount)}</td>
                <td className="text-xs text-muted">{p.method}</td>
                <td className="font-mono text-xs text-muted">{p.ref}</td>
                <td className="text-xs">{p.package}</td>
                <td className="text-xs text-muted">{p.validity}</td>
                <td><StatusBadge status={p.status} /></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
