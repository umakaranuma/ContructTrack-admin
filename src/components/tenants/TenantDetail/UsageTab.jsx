/**
 * UsageTab — visual progress bars for tenant resource consumption.
 * Shows sites, managers, storage, and API call usage vs. plan limits.
 */

function UsageBar({ label, used, max, unit = '', color = 'bg-gold' }) {
  const pct = max > 0 ? Math.min(100, (used / max) * 100) : 0
  const isWarning = pct >= 80
  const isDanger = pct >= 95

  return (
    <div className="space-y-1.5">
      <div className="flex items-center justify-between text-sm">
        <span className="text-offwhite font-medium">{label}</span>
        <span className={`tabular-nums text-xs ${isDanger ? 'text-danger' : isWarning ? 'text-warning' : 'text-muted'}`}>
          {used}{unit} / {max === 999 ? '∞' : `${max}${unit}`}
        </span>
      </div>
      <div className="h-2 bg-navy-primary rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all ${
            isDanger ? 'bg-danger' : isWarning ? 'bg-warning' : color
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>
      <div className="text-xs text-muted">{pct.toFixed(1)}% used</div>
    </div>
  )
}

export default function UsageTab({ tenant }) {
  // Use tenant data or fall back to mock values
  const t = tenant || {
    sites_used: 8, sites_max: 10,
    managers_used: 12, managers_max: 15,
    storage_used_gb: 18.4, storage_max_gb: 50,
    api_calls_month: 14220, api_calls_max: 50000,
  }

  return (
    <div className="space-y-4">
      <div className="ct-card p-5">
        <h4 className="text-sm font-semibold text-offwhite border-b border-navy-border pb-2 mb-5">Resource Usage</h4>
        <div className="space-y-6">
          <UsageBar label="Construction Sites" used={t.sites_used} max={t.sites_max} color="bg-blue-400" />
          <UsageBar label="Manager Accounts" used={t.managers_used} max={t.managers_max} color="bg-purple-400" />
          <UsageBar label="Storage" used={parseFloat(t.storage_used_gb.toFixed(1))} max={t.storage_max_gb} unit=" GB" color="bg-gold" />
          <UsageBar label="API Calls (this month)" used={t.api_calls_month} max={t.api_calls_max} color="bg-success" />
        </div>
      </div>

      {/* Summary table */}
      <div className="ct-card overflow-hidden">
        <table className="w-full ct-table">
          <thead>
            <tr>
              <th>Resource</th>
              <th>Used</th>
              <th>Limit</th>
              <th>Remaining</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sites</td>
              <td className="tabular-nums">{t.sites_used}</td>
              <td className="tabular-nums">{t.sites_max === 999 ? 'Unlimited' : t.sites_max}</td>
              <td className="tabular-nums text-success">{t.sites_max === 999 ? '∞' : t.sites_max - t.sites_used}</td>
            </tr>
            <tr>
              <td>Managers</td>
              <td className="tabular-nums">{t.managers_used}</td>
              <td className="tabular-nums">{t.managers_max === 999 ? 'Unlimited' : t.managers_max}</td>
              <td className="tabular-nums text-success">{t.managers_max === 999 ? '∞' : t.managers_max - t.managers_used}</td>
            </tr>
            <tr>
              <td>Storage</td>
              <td className="tabular-nums">{t.storage_used_gb} GB</td>
              <td className="tabular-nums">{t.storage_max_gb} GB</td>
              <td className="tabular-nums text-success">{(t.storage_max_gb - t.storage_used_gb).toFixed(1)} GB</td>
            </tr>
            <tr>
              <td>API Calls (month)</td>
              <td className="tabular-nums">{t.api_calls_month.toLocaleString()}</td>
              <td className="tabular-nums">{t.api_calls_max.toLocaleString()}</td>
              <td className="tabular-nums text-success">{(t.api_calls_max - t.api_calls_month).toLocaleString()}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
