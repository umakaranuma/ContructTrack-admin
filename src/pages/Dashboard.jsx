import { useMemo } from 'react'
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import { Building2, TrendingUp, UserPlus, Clock, UserX, Smartphone } from 'lucide-react'
import StatusBadge from '../components/shared/StatusBadge'
import {
  MOCK_KPIs, MOCK_MRR_TREND, MOCK_PKG_DIST,
  MOCK_TENANTS, MOCK_EXPIRING, MOCK_HEALTH,
} from '../lib/mockData'

/** Format number as LKR with thousand separators */
const lkr = (n) => `LKR ${Number(n).toLocaleString('en-LK')}`

/** KPI card with icon + value + sub-label */
function KpiCard({ icon: Icon, label, value, sub, color = 'text-gold' }) {
  return (
    <div className="ct-card p-4 flex items-start gap-4">
      <div className={`rounded-lg p-2.5 bg-navy-primary flex-shrink-0 ${color}`}>
        <Icon className="h-5 w-5" />
      </div>
      <div className="min-w-0">
        <div className="text-xl font-bold text-offwhite leading-none">{value}</div>
        <div className="text-xs font-medium text-offwhite mt-1">{label}</div>
        {sub && <div className="text-xs text-muted mt-0.5">{sub}</div>}
      </div>
    </div>
  )
}

/** Health status pill */
function HealthPill({ label, status, detail }) {
  const colors = {
    online:   'text-success border-success/30 bg-success/10',
    degraded: 'text-warning border-warning/30 bg-warning/10',
    offline:  'text-danger border-danger/30 bg-danger/10',
  }
  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-medium ${colors[status] || colors.online}`}>
      <span className={`h-1.5 w-1.5 rounded-full flex-shrink-0 ${
        status === 'online' ? 'bg-success' : status === 'degraded' ? 'bg-warning' : 'bg-danger'
      }`} />
      {label}
      {detail && <span className="opacity-70 ml-1">{detail}</span>}
    </div>
  )
}

export default function Dashboard() {
  const kpis = MOCK_KPIs
  const mrrTrend = MOCK_MRR_TREND
  const pkgDist = MOCK_PKG_DIST
  const recentSignups = useMemo(() => MOCK_TENANTS.slice(0, 10), [])
  const expiring = MOCK_EXPIRING
  const health = MOCK_HEALTH

  // Custom tooltip for MRR chart
  const MRRTooltip = ({ active, payload, label }) => {
    if (!active || !payload?.length) return null
    return (
      <div className="ct-card px-3 py-2 text-xs shadow-lg">
        <div className="text-muted mb-1">{label}</div>
        <div className="text-gold font-semibold">{lkr(payload[0].value)}</div>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Page title */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-offwhite">Platform Overview</h2>
        <span className="text-xs text-muted">Last updated: just now</span>
      </div>

      {/* ── KPI Cards ─────────────────────────────────────────── */}
      <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-4">
        <KpiCard icon={Building2}  label="Active Tenants"      value={kpis.active_tenants} sub="companies" color="text-gold" />
        <KpiCard icon={TrendingUp} label="MRR"                 value={lkr(kpis.mrr)}       sub="this month" color="text-success" />
        <KpiCard icon={UserPlus}   label="New Signups"         value={kpis.new_signups_month} sub="this month" color="text-blue-400" />
        <KpiCard icon={Clock}      label="Trial Accounts"      value={kpis.trial_accounts} sub="active trials" color="text-warning" />
        <KpiCard icon={UserX}      label="Churned"             value={kpis.churned_month}  sub="this month" color="text-danger" />
        <KpiCard icon={Smartphone} label="Mobile Users"        value={kpis.total_mobile_users.toLocaleString()} sub="total" color="text-purple-400" />
      </div>

      {/* ── Charts row ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* MRR Trend — spans 2 cols */}
        <div className="ct-card p-4 xl:col-span-2">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-offwhite">MRR Trend — Last 12 Months</h3>
            <span className="text-xs text-muted">LKR</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={mrrTrend} margin={{ top: 4, right: 8, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="#1E3A5F" strokeDasharray="3 3" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#7A8BA0' }} tickLine={false} axisLine={false} />
              <YAxis
                tick={{ fontSize: 11, fill: '#7A8BA0' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${(v / 1_000_000).toFixed(1)}M`}
              />
              <Tooltip content={<MRRTooltip />} />
              <Line
                type="monotone"
                dataKey="mrr"
                stroke="#C9A84C"
                strokeWidth={2}
                dot={{ fill: '#C9A84C', r: 3 }}
                activeDot={{ r: 5 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Package Distribution Pie */}
        <div className="ct-card p-4">
          <h3 className="text-sm font-semibold text-offwhite mb-4">Package Distribution</h3>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie
                data={pkgDist}
                cx="50%"
                cy="45%"
                innerRadius={55}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {pkgDist.map((entry, i) => (
                  <Cell key={i} fill={entry.color} />
                ))}
              </Pie>
              <Legend
                iconType="circle"
                iconSize={8}
                formatter={(val, entry) => (
                  <span style={{ color: '#F4F2ED', fontSize: 12 }}>{val} ({entry.payload.value})</span>
                )}
              />
              <Tooltip
                formatter={(val, name) => [val + ' tenants', name]}
                contentStyle={{ background: '#112240', border: '1px solid #1E3A5F', borderRadius: 6, fontSize: 12 }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* ── Tables row ─────────────────────────────────────────── */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
        {/* Recent Signups */}
        <div className="ct-card xl:col-span-2 overflow-hidden">
          <div className="px-4 py-3 border-b border-navy-border flex items-center justify-between">
            <h3 className="text-sm font-semibold text-offwhite">Recent Signups</h3>
            <a href="/admin/tenants" className="text-xs text-gold hover:text-gold-light transition-colors">View all →</a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full ct-table">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Package</th>
                  <th>Registered</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {recentSignups.map((t) => (
                  <tr key={t.id}>
                    <td>
                      <div className="font-medium text-offwhite">{t.company}</div>
                      <div className="text-xs text-muted">{t.email}</div>
                    </td>
                    <td>
                      <span className={`text-xs font-semibold ${
                        t.package === 'Enterprise' ? 'text-gold' :
                        t.package === 'Pro' ? 'text-blue-400' : 'text-muted'
                      }`}>
                        {t.package}
                      </span>
                    </td>
                    <td className="text-muted text-xs">{t.registered}</td>
                    <td><StatusBadge status={t.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Expiring Soon */}
        <div className="ct-card overflow-hidden">
          <div className="px-4 py-3 border-b border-navy-border">
            <h3 className="text-sm font-semibold text-offwhite">Expiring in 7 Days</h3>
            <p className="text-xs text-muted mt-0.5">{expiring.length} subscriptions</p>
          </div>
          <div className="divide-y divide-navy-border">
            {expiring.map((e) => (
              <div key={e.id} className="px-4 py-3 flex items-center gap-3 bg-warning/5 hover:bg-warning/10 transition-colors">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-offwhite truncate">{e.company}</div>
                  <div className="text-xs text-warning mt-0.5">Expires {e.expires}</div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-medium text-offwhite">{e.package}</div>
                  <div className="text-xs text-muted">{lkr(e.mrr)}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── System Health ─────────────────────────────────────── */}
      <div className="ct-card p-4">
        <h3 className="text-sm font-semibold text-offwhite mb-3">System Health</h3>
        <div className="flex flex-wrap gap-3">
          {health.map((h) => (
            <HealthPill key={h.label} {...h} />
          ))}
        </div>
      </div>
    </div>
  )
}
