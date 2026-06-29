import { MOCK_COHORT } from '../../lib/mockData'

/**
 * RetentionCohort — color-coded month × retention-period table.
 * Green = high retention, red = low, gray = no data yet.
 */
function CohortCell({ value }) {
  if (value == null) {
    return <td className="text-center text-xs text-muted/40 px-4 py-2.5">—</td>
  }
  // Color scale: green ≥ 80, yellow ≥ 60, red < 60
  const bg =
    value >= 80 ? 'bg-success/20 text-success' :
    value >= 60 ? 'bg-warning/20 text-warning' :
    'bg-danger/20 text-danger'

  return (
    <td className="px-4 py-2.5 text-center">
      <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold tabular-nums ${bg}`}>
        {value}%
      </span>
    </td>
  )
}

export default function RetentionCohort() {
  return (
    <div className="ct-card overflow-hidden">
      <div className="px-4 py-3 border-b border-navy-border">
        <h3 className="text-sm font-semibold text-offwhite">Retention Cohort</h3>
        <p className="text-xs text-muted mt-0.5">% of tenants still active at 30/60/90 days after signup month</p>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full ct-table">
          <thead>
            <tr>
              <th>Signup Month</th>
              <th className="text-center">Day 30</th>
              <th className="text-center">Day 60</th>
              <th className="text-center">Day 90</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_COHORT.map((row) => (
              <tr key={row.month}>
                <td className="font-medium text-offwhite">{row.month}</td>
                <CohortCell value={row.d30} />
                <CohortCell value={row.d60} />
                <CohortCell value={row.d90} />
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
