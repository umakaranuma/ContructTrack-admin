import { useState, useMemo } from 'react'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { AlertTriangle, RefreshCw, CheckCircle, Bell, Plus } from 'lucide-react'
import StatusBadge from '../components/shared/StatusBadge'
import FilterBar from '../components/shared/FilterBar'
import ExportButton from '../components/shared/ExportButton'
import { MOCK_PAYMENTS, MOCK_TENANTS, MOCK_PACKAGES } from '../lib/mockData'

const lkr = (n) => `LKR ${Number(n).toLocaleString('en-LK')}`

// Failed payments (subset of mock)
const FAILED_PAYMENTS = MOCK_PAYMENTS.filter((p) => p.status === 'failed')

// Upcoming renewals (30 days)
const UPCOMING_RENEWALS = [
  { id: 'r1', company: 'Akura Constructions',  package: 'Pro',        amount: 14900, due: '2025-07-01' },
  { id: 'r2', company: 'Colombo Roads Ltd',    package: 'Enterprise', amount: 49900, due: '2025-07-01' },
  { id: 'r3', company: 'SL Infrastructure',    package: 'Enterprise', amount: 49900, due: '2025-07-05' },
  { id: 'r4', company: 'Nuwara Eliya Dev',     package: 'Pro',        amount: 14900, due: '2025-07-10' },
  { id: 'r5', company: 'Kandy Homes',          package: 'Pro',        amount: 14900, due: '2025-07-14' },
]

// Revenue by package tier (monthly)
const REVENUE_DATA = [
  { month: 'Apr', Lite: 284200, Pro: 940700, Enterprise: 998000 },
  { month: 'May', Lite: 294100, Pro: 969350, Enterprise: 1048000 },
  { month: 'Jun', Lite: 284200, Pro: 939700, Enterprise: 1198000 },
]

const STATUS_OPTIONS = [
  { value: 'paid', label: 'Paid' },
  { value: 'pending', label: 'Pending' },
  { value: 'failed', label: 'Failed' },
  { value: 'refunded', label: 'Refunded' },
]
const METHOD_OPTIONS = [
  { value: 'PayHere', label: 'PayHere' },
  { value: 'Webxpay', label: 'Webxpay' },
  { value: 'Bank Transfer', label: 'Bank Transfer' },
]

export default function Payments() {
  const [filters, setFilters] = useState({ search: '', status: '', method: '' })
  const [showManualForm, setShowManualForm] = useState(false)
  const [resolveNote, setResolveNote] = useState({})

  const handleFilter = (k, v) => setFilters((f) => ({ ...f, [k]: v }))

  const filtered = useMemo(() => MOCK_PAYMENTS.filter((p) => {
    const s = filters.search.toLowerCase()
    const matchS = !s || p.tenant.toLowerCase().includes(s) || p.ref.toLowerCase().includes(s)
    const matchSt = !filters.status || p.status === filters.status
    const matchM  = !filters.method || p.method === filters.method
    return matchS && matchSt && matchM
  }), [filters])

  const totals = useMemo(() => ({
    gross: MOCK_PAYMENTS.filter((p) => p.status === 'paid').reduce((a, p) => a + p.amount, 0),
    failed: FAILED_PAYMENTS.length,
  }), [])

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-offwhite">Payments</h2>
          <p className="text-xs text-muted mt-0.5">Gross this month: <span className="text-success font-semibold">{lkr(totals.gross)}</span></p>
        </div>
        <div className="flex items-center gap-3">
          <ExportButton columns={[
            { key: 'tenant', header: 'Tenant' },
            { key: 'amount', header: 'Amount' },
            { key: 'method', header: 'Method' },
            { key: 'status', header: 'Status' },
            { key: 'date', header: 'Date' },
            { key: 'ref', header: 'Reference' },
          ]} data={filtered} filename="payments" />
          <button onClick={() => setShowManualForm((v) => !v)} className="ct-btn-primary flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Manual Payment
          </button>
        </div>
      </div>

      {/* ── Failed Payments Queue ─────────────────────────── */}
      {FAILED_PAYMENTS.length > 0 && (
        <div className="ct-card border-danger/30 overflow-hidden">
          <div className="px-4 py-3 border-b border-danger/20 bg-danger/5 flex items-center gap-2">
            <AlertTriangle className="h-4 w-4 text-danger flex-shrink-0" />
            <h3 className="text-sm font-semibold text-danger">Failed Payments Queue ({FAILED_PAYMENTS.length})</h3>
          </div>
          <table className="w-full ct-table">
            <thead>
              <tr>
                <th>Tenant</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
                <th>Reference</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {FAILED_PAYMENTS.map((p) => (
                <tr key={p.id} className="bg-danger/5">
                  <td className="font-medium text-offwhite">{p.tenant}</td>
                  <td className="tabular-nums font-semibold">{lkr(p.amount)}</td>
                  <td className="text-xs text-muted">{p.method}</td>
                  <td className="text-xs text-muted">{p.date}</td>
                  <td className="font-mono text-xs text-muted">{p.ref}</td>
                  <td>
                    <div className="flex items-center gap-2">
                      <button className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 transition-colors">
                        <RefreshCw className="h-3.5 w-3.5" />
                        Retry Webhook
                      </button>
                      <button className="flex items-center gap-1 text-xs text-success hover:text-green-400 transition-colors">
                        <CheckCircle className="h-3.5 w-3.5" />
                        Mark Resolved
                      </button>
                    </div>
                  </td>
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
              <select className="ct-input w-full mt-1">
                <option value="">Select tenant…</option>
                {MOCK_TENANTS.map((t) => <option key={t.id} value={t.id}>{t.company}</option>)}
              </select>
            </div>
            <div>
              <label className="ct-label">Package to Activate</label>
              <select className="ct-input w-full mt-1">
                <option value="">Select package…</option>
                {MOCK_PACKAGES.map((p) => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>
            </div>
            <div>
              <label className="ct-label">Amount (LKR)</label>
              <input type="number" className="ct-input w-full mt-1" />
            </div>
            <div>
              <label className="ct-label">Payment Date</label>
              <input type="date" className="ct-input w-full mt-1" />
            </div>
            <div>
              <label className="ct-label">Bank Reference</label>
              <input className="ct-input w-full mt-1 font-mono" placeholder="BT-2025-XXXX" />
            </div>
            <div>
              <label className="ct-label">Validity (months)</label>
              <input type="number" min={1} max={24} defaultValue={1} className="ct-input w-full mt-1" />
            </div>
            <div className="md:col-span-3">
              <label className="ct-label">Internal Note</label>
              <input className="ct-input w-full mt-1" placeholder="e.g. Bank transfer confirmed by finance team" />
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button onClick={() => setShowManualForm(false)} className="ct-btn-secondary">Cancel</button>
            <button className="ct-btn-primary">Record Payment</button>
          </div>
        </div>
      )}

      {/* ── Revenue Summary ─────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        <div className="ct-card p-4 xl:col-span-2">
          <h3 className="text-sm font-semibold text-offwhite mb-4">Revenue by Package Tier (Last 3 Months)</h3>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={REVENUE_DATA} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#1E3A5F" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#7A8BA0' }} tickLine={false} axisLine={false} />
              <YAxis tick={{ fontSize: 11, fill: '#7A8BA0' }} tickLine={false} axisLine={false} tickFormatter={(v) => `${(v/1000).toFixed(0)}K`} />
              <Tooltip contentStyle={{ background: '#112240', border: '1px solid #1E3A5F', borderRadius: 6, fontSize: 12 }} formatter={(v) => lkr(v)} />
              <Legend iconSize={10} formatter={(v) => <span style={{ color: '#F4F2ED', fontSize: 12 }}>{v}</span>} />
              <Bar dataKey="Lite" fill="#7A8BA0" radius={[2,2,0,0]} />
              <Bar dataKey="Pro" fill="#C9A84C" radius={[2,2,0,0]} />
              <Bar dataKey="Enterprise" fill="#F0C96B" radius={[2,2,0,0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Revenue summary table */}
        <div className="ct-card overflow-hidden">
          <div className="px-4 py-3 border-b border-navy-border">
            <h3 className="text-sm font-semibold text-offwhite">Jun 2025 Summary</h3>
          </div>
          <table className="w-full ct-table">
            <thead><tr><th>Tier</th><th>Gross</th><th>Tenants</th></tr></thead>
            <tbody>
              <tr><td className="text-muted font-semibold">Lite</td><td className="tabular-nums">{lkr(REVENUE_DATA[2].Lite)}</td><td>58</td></tr>
              <tr><td className="text-blue-400 font-semibold">Pro</td><td className="tabular-nums">{lkr(REVENUE_DATA[2].Pro)}</td><td>63</td></tr>
              <tr><td className="text-gold font-semibold">Enterprise</td><td className="tabular-nums">{lkr(REVENUE_DATA[2].Enterprise)}</td><td>21</td></tr>
              <tr className="border-t-2 border-gold/30">
                <td className="font-bold text-offwhite">Total</td>
                <td className="tabular-nums font-bold text-success">
                  {lkr(REVENUE_DATA[2].Lite + REVENUE_DATA[2].Pro + REVENUE_DATA[2].Enterprise)}
                </td>
                <td>142</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* ── Upcoming Renewals ─────────────────────────── */}
      <div className="ct-card overflow-hidden">
        <div className="px-4 py-3 border-b border-navy-border">
          <h3 className="text-sm font-semibold text-offwhite">Upcoming Renewals (Next 30 Days)</h3>
        </div>
        <table className="w-full ct-table">
          <thead>
            <tr>
              <th>Company</th>
              <th>Package</th>
              <th>Amount</th>
              <th>Due Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {UPCOMING_RENEWALS.map((r) => (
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
                  <button className="flex items-center gap-1.5 text-xs text-muted hover:text-gold transition-colors">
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
              <tr>
                <th>Tenant</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Date</th>
                <th>Reference</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((p) => (
                <tr key={p.id}>
                  <td className="font-medium text-offwhite">{p.tenant}</td>
                  <td className="tabular-nums font-semibold">{lkr(p.amount)}</td>
                  <td className="text-xs text-muted">{p.method}</td>
                  <td className="text-xs text-muted">{p.date}</td>
                  <td className="font-mono text-xs text-muted">{p.ref}</td>
                  <td><StatusBadge status={p.status} /></td>
                </tr>
              ))}
              {filtered.length === 0 && (
                <tr><td colSpan={6} className="text-center py-8 text-muted">No payments match your filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
