import { useState, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { AlertTriangle, Bell, Plus, Loader2 } from 'lucide-react'
import StatusBadge from '../components/shared/StatusBadge'
import FilterBar from '../components/shared/FilterBar'
import ExportButton from '../components/shared/ExportButton'
import PeriodFilter, { periodToRange } from '../components/shared/PeriodFilter'
import {
  usePayments, useFailedPayments, useRevenueSummary,
  useUpcomingRenewals, useRecordManualPayment, useSendRenewalReminder,
} from '../hooks/usePayments'
import { useTenants, usePackages } from '../hooks/useTenants'

const lkr = (n) => `LKR ${Number(n || 0).toLocaleString('en-LK')}`

const TIER_COLORS = { Lite: '#7A8BA0', Pro: '#C9A84C', Enterprise: '#F0C96B' }

const STATUS_OPTIONS = [
  { value: 'success', label: 'Success' },
  { value: 'pending', label: 'Pending' },
  { value: 'failed', label: 'Failed' },
  { value: 'refunded', label: 'Refunded' },
]
const METHOD_OPTIONS = [
  { value: 'payhere', label: 'PayHere' },
  { value: 'webxpay', label: 'Webxpay' },
  { value: 'bank_transfer', label: 'Bank Transfer' },
  { value: 'manual', label: 'Manual' },
]

const METHOD_LABELS = {
  payhere: 'PayHere', webxpay: 'Webxpay', bank_transfer: 'Bank Transfer', manual: 'Manual',
}

/** Normalise a backend payment record into the shape the table renders. */
function normalisePayment(p) {
  return {
    id: p.id,
    tenant: p.tenant_name ?? '—',
    amount: Number(p.amount_lkr ?? 0),
    method: METHOD_LABELS[p.method] ?? p.method,
    status: p.status,
    date: p.payment_date ?? (p.created_at ?? '').split('T')[0],
    ref: p.gateway_ref ?? '—',
  }
}

export default function Payments() {
  const [period, setPeriod] = useState({ type: 'month' })
  const [filters, setFilters] = useState({ search: '', status: '', method: '' })
  const [showManualForm, setShowManualForm] = useState(false)
  const [manualForm, setManualForm] = useState({
    tenant_id: '', package_id: '', amount_lkr: '', payment_date: '',
    gateway_ref: '', validity_months: 1, internal_note: '',
  })

  const range = useMemo(() => periodToRange(period), [period])

  const queryParams = useMemo(() => ({
    ...range,
    ...(filters.status ? { status: filters.status } : {}),
    ...(filters.method ? { method: filters.method } : {}),
    ...(filters.search ? { search: filters.search } : {}),
    limit: 100,
  }), [range, filters])

  const { data: paymentsRes, isLoading: paymentsLoading } = usePayments(queryParams)
  const { data: failedRes } = useFailedPayments()
  const { data: revenueRes, isLoading: revenueLoading } = useRevenueSummary(range)
  const { data: renewalsRes } = useUpcomingRenewals(30)
  const recordManual = useRecordManualPayment()
  const sendReminder = useSendRenewalReminder()

  const { data: tenantsRes } = useTenants({ limit: 200 })
  const { data: packagesRes } = usePackages()

  const payments = useMemo(
    () => (paymentsRes?.result?.results ?? []).map(normalisePayment),
    [paymentsRes],
  )
  const failed = useMemo(
    () => (failedRes?.result?.results ?? []).map(normalisePayment),
    [failedRes],
  )

  const revenue = revenueRes?.result ?? {}
  const trend = revenue.trend ?? []
  const tiers = revenue.tiers ?? []
  const byTier = revenue.by_tier ?? []
  const renewals = renewalsRes?.result ?? []

  const tenants = tenantsRes?.result?.results ?? (Array.isArray(tenantsRes?.result) ? tenantsRes.result : [])
  const packages = packagesRes?.result ?? (Array.isArray(packagesRes) ? packagesRes : [])

  const handleFilter = (k, v) => setFilters((f) => ({ ...f, [k]: v }))
  const setManual = (k, v) => setManualForm((f) => ({ ...f, [k]: v }))

  const submitManual = () => {
    recordManual.mutate(
      {
        tenant_id: manualForm.tenant_id,
        package_id: manualForm.package_id,
        amount_lkr: Number(manualForm.amount_lkr),
        validity_months: Number(manualForm.validity_months) || 1,
        internal_note: manualForm.internal_note,
      },
      {
        onSuccess: () => {
          setShowManualForm(false)
          setManualForm({
            tenant_id: '', package_id: '', amount_lkr: '', payment_date: '',
            gateway_ref: '', validity_months: 1, internal_note: '',
          })
        },
      },
    )
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h2 className="text-lg font-bold text-offwhite">Payments</h2>
          <p className="text-xs text-muted mt-0.5">
            Gross for period:{' '}
            <span className="text-success font-semibold">{lkr(revenue.total_revenue_lkr)}</span>
            {' · '}{revenue.payment_count ?? 0} payments
          </p>
        </div>
        <div className="flex items-center gap-3">
          <PeriodFilter value={period} onChange={setPeriod} />
          <ExportButton columns={[
            { key: 'tenant', header: 'Tenant' },
            { key: 'amount', header: 'Amount' },
            { key: 'method', header: 'Method' },
            { key: 'status', header: 'Status' },
            { key: 'date', header: 'Date' },
            { key: 'ref', header: 'Reference' },
          ]} data={payments} filename="payments" />
          <button onClick={() => setShowManualForm((v) => !v)} className="ct-btn-primary flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Manual Payment
          </button>
        </div>
      </div>

      {/* ── Failed Payments Queue ─────────────────────────── */}
      {failed.length > 0 && (
        <div className="ct-card border-danger/30 overflow-hidden">
          <div className="px-4 py-3 border-b border-danger/20 bg-danger/5 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-danger flex-shrink-0" />
            <h3 className="text-sm font-semibold text-danger">Failed Payments Queue ({failed.length})</h3>
          </div>
          <table className="w-full ct-table">
            <thead>
              <tr><th>Tenant</th><th>Amount</th><th>Method</th><th>Date</th><th>Reference</th></tr>
            </thead>
            <tbody>
              {failed.map((p) => (
                <tr key={p.id} className="bg-danger/5">
                  <td className="font-medium text-offwhite">{p.tenant}</td>
                  <td className="tabular-nums font-semibold">{lkr(p.amount)}</td>
                  <td className="text-xs text-muted">{p.method}</td>
                  <td className="text-xs text-muted">{p.date}</td>
                  <td className="font-mono text-xs text-muted">{p.ref}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ── Manual Payment Form ─────────────────────────── */}
      {showManualForm && (
        <div className="ct-card p-5 space-y-4">
          <h3 className="text-sm font-semibold text-offwhite">Record Manual Payment</h3>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div>
              <label className="ct-label">Tenant</label>
              <select className="ct-input w-full mt-1" value={manualForm.tenant_id} onChange={(e) => setManual('tenant_id', e.target.value)}>
                <option value="">Select tenant…</option>
                {tenants.map((t) => <option key={t.id} value={t.id}>{t.company_name ?? t.company}</option>)}
              </select>
            </div>
            <div>
              <label className="ct-label">Package to Activate</label>
              <select className="ct-input w-full mt-1" value={manualForm.package_id} onChange={(e) => setManual('package_id', e.target.value)}>
                <option value="">Select package…</option>
                {packages.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="ct-label">Amount (LKR)</label>
              <input type="number" className="ct-input w-full mt-1" value={manualForm.amount_lkr} onChange={(e) => setManual('amount_lkr', e.target.value)} />
            </div>
            <div>
              <label className="ct-label">Validity (months)</label>
              <input type="number" min={1} max={24} className="ct-input w-full mt-1" value={manualForm.validity_months} onChange={(e) => setManual('validity_months', e.target.value)} />
            </div>
            <div className="md:col-span-2">
              <label className="ct-label">Internal Note</label>
              <input className="ct-input w-full mt-1" placeholder="e.g. Bank transfer confirmed by finance team" value={manualForm.internal_note} onChange={(e) => setManual('internal_note', e.target.value)} />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setShowManualForm(false)} className="ct-btn-secondary">Cancel</button>
            <button
              onClick={submitManual}
              disabled={!manualForm.tenant_id || !manualForm.package_id || !manualForm.amount_lkr || recordManual.isPending}
              className="ct-btn-primary flex items-center gap-2"
            >
              {recordManual.isPending && <Loader2 className="h-4 w-4 animate-spin" />}
              Record Payment
            </button>
          </div>
          {recordManual.isError && (
            <p className="text-xs text-danger">Could not record payment. Check the fields and try again.</p>
          )}
        </div>
      )}

      {/* ── Revenue Summary ─────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="ct-card p-4 xl:col-span-2">
          <h3 className="text-sm font-semibold text-offwhite mb-4">Revenue by Package Tier (Last 6 Months)</h3>
          {trend.length === 0 ? (
            <p className="text-center text-muted text-sm py-16">No revenue recorded yet.</p>
          ) : (
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={trend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="#1E3A5F" strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#7A8BA0' }} tickLine={false} axisLine={false} />
                <YAxis tick={{ fontSize: 11, fill: '#7A8BA0' }} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v / 1000).toFixed(0)}K`} />
                <Tooltip contentStyle={{ background: '#112240', border: '1px solid #1E3A5F', borderRadius: 6, fontSize: 12 }} formatter={(v) => lkr(v)} />
                <Legend iconSize={10} formatter={(v) => <span style={{ color: '#F4F2ED', fontSize: 12 }}>{v}</span>} />
                {tiers.map((tier) => (
                  <Bar key={tier} dataKey={tier} fill={TIER_COLORS[tier] ?? '#7A8BA0'} radius={[2, 2, 0, 0]} />
                ))}
              </BarChart>
            </ResponsiveContainer>
          )}
        </div>

        {/* Revenue-by-tier table for the selected period */}
        <div className="ct-card overflow-hidden">
          <div className="px-4 py-3 border-b border-navy-border">
            <h3 className="text-sm font-semibold text-offwhite">Period Summary</h3>
          </div>
          {revenueLoading ? (
            <p className="text-center text-muted text-sm py-8">Loading…</p>
          ) : (
            <table className="w-full ct-table">
              <thead><tr><th>Tier</th><th>Gross</th><th>Tenants</th></tr></thead>
              <tbody>
                {byTier.length === 0 ? (
                  <tr><td colSpan={3} className="text-center py-6 text-muted">No revenue in this period.</td></tr>
                ) : (
                  <>
                    {byTier.map((row) => (
                      <tr key={row.tier}>
                        <td className="font-semibold" style={{ color: TIER_COLORS[row.tier] ?? '#7A8BA0' }}>{row.tier}</td>
                        <td className="tabular-nums">{lkr(row.gross_lkr)}</td>
                        <td>{row.tenants}</td>
                      </tr>
                    ))}
                    <tr className="border-t-2 border-gold/30">
                      <td className="font-bold text-offwhite">Total</td>
                      <td className="tabular-nums font-bold text-success">{lkr(revenue.total_revenue_lkr)}</td>
                      <td>{byTier.reduce((a, r) => a + r.tenants, 0)}</td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          )}
        </div>
      </div>

      {/* ── Upcoming Renewals ─────────────────────────── */}
      <div className="ct-card overflow-hidden">
        <div className="px-4 py-3 border-b border-navy-border">
          <h3 className="text-sm font-semibold text-offwhite">Upcoming Renewals (Next 30 Days)</h3>
        </div>
        <table className="w-full ct-table">
          <thead>
            <tr><th>Company</th><th>Package</th><th>Amount</th><th>Due Date</th><th>Actions</th></tr>
          </thead>
          <tbody>
            {renewals.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-6 text-muted">No renewals due in the next 30 days.</td></tr>
            ) : renewals.map((r) => (
              <tr key={r.id}>
                <td className="font-medium text-offwhite">{r.company}</td>
                <td>
                  <span className={`text-xs font-semibold ${r.package === 'Enterprise' ? 'text-gold' : r.package === 'Pro' ? 'text-blue-400' : 'text-muted'}`}>
                    {r.package}
                  </span>
                </td>
                <td className="tabular-nums font-semibold">{lkr(r.amount)}</td>
                <td className="text-xs text-warning">{r.due}</td>
                <td>
                  <button
                    onClick={() => sendReminder.mutate(r.id)}
                    className="flex items-center gap-1.5 text-xs text-muted hover:text-gold transition-colors"
                  >
                    <Bell className="h-3.5 w-3.5" />
                    Send Reminder
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ── All Payments Table ────────────────────────── */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-semibold text-offwhite">All Payments</h3>
        </div>
        <FilterBar
          filters={[
            { key: 'status', label: 'Status', options: STATUS_OPTIONS },
            { key: 'method', label: 'Method', options: METHOD_OPTIONS },
          ]}
          values={filters}
          onChange={handleFilter}
          onReset={() => setFilters({ search: '', status: '', method: '' })}
        />
        <div className="ct-card overflow-hidden">
          <table className="w-full ct-table">
            <thead>
              <tr><th>Tenant</th><th>Amount</th><th>Method</th><th>Date</th><th>Reference</th><th>Status</th></tr>
            </thead>
            <tbody>
              {paymentsLoading ? (
                <tr><td colSpan={6} className="text-center py-8 text-muted">Loading payments…</td></tr>
              ) : payments.length === 0 ? (
                <tr><td colSpan={6} className="text-center py-8 text-muted">No payments match your filters.</td></tr>
              ) : payments.map((p) => (
                <tr key={p.id}>
                  <td className="font-medium text-offwhite">{p.tenant}</td>
                  <td className="tabular-nums font-semibold">{lkr(p.amount)}</td>
                  <td className="text-xs text-muted">{p.method}</td>
                  <td className="text-xs text-muted">{p.date}</td>
                  <td className="font-mono text-xs text-muted">{p.ref}</td>
                  <td><StatusBadge status={p.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
