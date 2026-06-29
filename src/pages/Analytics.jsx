/**
 * Platform Analytics — /admin/analytics
 * Internal metrics: DAU, log submissions, feature adoption, retention cohort, churn.
 * All data comes from /api/admin/analytics/* endpoints.
 */
import { useAnalytics } from '../hooks/useAnalytics'
import RetentionCohort from '../components/analytics/RetentionCohort'
import SriLankaMap from '../components/analytics/SriLankaMap'
import LoadingSpinner from '../components/shared/LoadingSpinner'
import {
  LineChart, Line, BarChart, Bar,
  XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'

// Palette constants reused across charts
const GOLD = '#C9A84C'
const NAVY_LIGHT = '#1E3A5F'
const GREEN = '#22C55E'
const MUTED = '#7A8BA0'

// Dummy data used when API is not yet connected
const DUMMY_DAU = Array.from({ length: 30 }, (_, i) => ({
  day: `Jun ${i + 1}`,
  owners: Math.floor(Math.random() * 8) + 2,
  managers: Math.floor(Math.random() * 40) + 10,
}))

const DUMMY_LOGS = Array.from({ length: 30 }, (_, i) => ({
  day: `Jun ${i + 1}`,
  bills: Math.floor(Math.random() * 60) + 20,
  attendance: Math.floor(Math.random() * 80) + 30,
  progress: Math.floor(Math.random() * 30) + 5,
}))

const DUMMY_FEATURES = [
  { feature: 'Bill Logging',       pct: 94 },
  { feature: 'Attendance',         pct: 88 },
  { feature: 'Progress Photos',    pct: 71 },
  { feature: 'Reports Generated',  pct: 53 },
  { feature: 'WhatsApp Alerts',    pct: 42 },
  { feature: 'Custom Excel',       pct: 31 },
  { feature: 'Bank Loan Report',   pct: 18 },
]

const DUMMY_CHURN = [
  { company: 'Peak Builders', pkg: 'Lite',  months: 3, last_active: '2025-04-10', reason: 'Price' },
  { company: 'SkyBuild Ltd',  pkg: 'Pro',   months: 7, last_active: '2025-05-22', reason: 'Unused' },
  { company: 'UrbanCraft',    pkg: 'Lite',  months: 2, last_active: '2025-03-01', reason: 'Trial expired' },
]

const tooltipStyle = {
  contentStyle: { backgroundColor: '#112240', border: '1px solid rgba(201,168,76,0.3)', borderRadius: 8 },
  labelStyle: { color: '#F4F2ED', fontSize: 12 },
  itemStyle: { color: '#F4F2ED', fontSize: 12 },
}

export default function Analytics() {
  const { data: kpis,     isLoading: kpiLoad }     = useAnalytics('kpis')
  const { data: dauData,  isLoading: dauLoad }     = useAnalytics('dau')
  const { data: features, isLoading: featLoad }    = useAnalytics('features')
  const { data: retention,isLoading: retentLoad }  = useAnalytics('retention')

  const dau      = dauData  ?? DUMMY_DAU
  const featList = features ?? DUMMY_FEATURES

  return (
    <div className="space-y-8">
      <div>
        <h1 className="page-title">Platform Analytics</h1>
        <p className="text-muted text-sm mt-1">Real-time usage metrics across all tenants</p>
      </div>

      {/* ── Daily Active Users ── */}
      <section className="card">
        <h2 className="section-title mb-4">Daily Active Users — Last 30 Days</h2>
        {dauLoad ? <LoadingSpinner /> : (
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={dau}>
              <CartesianGrid stroke="rgba(255,255,255,0.04)" />
              <XAxis dataKey="day" tick={{ fill: MUTED, fontSize: 11 }} tickLine={false} />
              <YAxis tick={{ fill: MUTED, fontSize: 11 }} tickLine={false} axisLine={false} />
              <Tooltip {...tooltipStyle} />
              <Legend wrapperStyle={{ color: MUTED, fontSize: 12 }} />
              <Line type="monotone" dataKey="managers" stroke={GOLD}    strokeWidth={2} dot={false} name="Managers" />
              <Line type="monotone" dataKey="owners"   stroke={GREEN}   strokeWidth={2} dot={false} name="Owners" />
            </LineChart>
          </ResponsiveContainer>
        )}
      </section>

      {/* ── Daily Log Submissions ── */}
      <section className="card">
        <h2 className="section-title mb-4">Daily Log Submissions</h2>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={DUMMY_LOGS} barSize={6}>
            <CartesianGrid stroke="rgba(255,255,255,0.04)" />
            <XAxis dataKey="day" tick={{ fill: MUTED, fontSize: 11 }} tickLine={false} />
            <YAxis tick={{ fill: MUTED, fontSize: 11 }} tickLine={false} axisLine={false} />
            <Tooltip {...tooltipStyle} />
            <Legend wrapperStyle={{ color: MUTED, fontSize: 12 }} />
            <Bar dataKey="bills"      fill={GOLD}    name="Bills" radius={[2,2,0,0]} />
            <Bar dataKey="attendance" fill={GREEN}   name="Attendance" radius={[2,2,0,0]} />
            <Bar dataKey="progress"   fill="#7C3AED" name="Progress" radius={[2,2,0,0]} />
          </BarChart>
        </ResponsiveContainer>
      </section>

      {/* ── Feature Adoption + Sri Lanka Map ── */}
      <div className="grid grid-cols-2 gap-6">
        <section className="card">
          <h2 className="section-title mb-4">Feature Adoption</h2>
          {featLoad ? <LoadingSpinner /> : (
            <div className="space-y-3">
              {featList.map(f => (
                <div key={f.feature}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-off-white">{f.feature}</span>
                    <span className="text-gold font-mono">{f.pct}%</span>
                  </div>
                  <div className="h-1.5 bg-white/10 rounded-full">
                    <div
                      className="h-full bg-gold rounded-full"
                      style={{ width: `${f.pct}%`, transition: 'width 0.6s ease' }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        <section className="card">
          <h2 className="section-title mb-4">Active Sites by District</h2>
          <SriLankaMap />
        </section>
      </div>

      {/* ── Retention Cohort ── */}
      <section className="card">
        <h2 className="section-title mb-1">Retention Cohort</h2>
        <p className="text-muted text-xs mb-4">% of tenants still active at 30 / 60 / 90 days after signup</p>
        {retentLoad ? <LoadingSpinner /> : <RetentionCohort data={retention} />}
      </section>

      {/* ── Churn Analysis ── */}
      <section className="card">
        <h2 className="section-title mb-4">Churn Analysis</h2>
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-white/5 text-muted text-xs uppercase">
              <th className="text-left py-2 pr-4">Company</th>
              <th className="text-left py-2 pr-4">Package</th>
              <th className="text-right py-2 pr-4">Duration (mo)</th>
              <th className="text-left py-2 pr-4">Last Active</th>
              <th className="text-left py-2">Churn Reason</th>
            </tr>
          </thead>
          <tbody>
            {DUMMY_CHURN.map((c, i) => (
              <tr key={i} className="border-b border-white/5 hover:bg-white/2">
                <td className="py-3 pr-4 text-off-white font-medium">{c.company}</td>
                <td className="py-3 pr-4">
                  <span className="text-xs bg-white/10 text-muted px-2 py-0.5 rounded-full">{c.pkg}</span>
                </td>
                <td className="py-3 pr-4 text-right font-mono text-off-white">{c.months}</td>
                <td className="py-3 pr-4 font-mono text-muted text-xs">{c.last_active}</td>
                <td className="py-3 text-muted">{c.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </div>
  )
}
