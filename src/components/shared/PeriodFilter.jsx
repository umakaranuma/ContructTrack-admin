import { PERIOD_TYPES, getRecentMonths, getRecentYears, getPeriodRange } from '../../lib/periods'

const MONTHS = getRecentMonths(12)
const YEARS = getRecentYears(6)

/**
 * PeriodFilter — day / week / month / year selector.
 *
 * value:  { type, month, year, date }
 * onChange: (next) => void   // pass the whole updated object
 */
export default function PeriodFilter({ value, onChange }) {
  const { type = 'month', month = MONTHS[0].value, year = YEARS[0], date } = value || {}
  const set = (patch) => onChange({ type, month, year, date, ...patch })

  return (
    <div className="flex items-center gap-2">
      <select
        className="ct-input pr-8"
        value={type}
        onChange={(e) => set({ type: e.target.value })}
      >
        {PERIOD_TYPES.map((p) => (
          <option key={p.id} value={p.id}>{p.label}</option>
        ))}
      </select>

      {type === 'month' && (
        <select className="ct-input pr-8" value={month} onChange={(e) => set({ month: e.target.value })}>
          {MONTHS.map((m) => (
            <option key={m.value} value={m.value}>{m.label}</option>
          ))}
        </select>
      )}

      {type === 'year' && (
        <select className="ct-input pr-8" value={year} onChange={(e) => set({ year: e.target.value })}>
          {YEARS.map((y) => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
      )}

      {(type === 'day' || type === 'week') && (
        <input
          type="date"
          className="ct-input"
          value={date || new Date().toISOString().split('T')[0]}
          onChange={(e) => set({ date: e.target.value })}
        />
      )}
    </div>
  )
}

/** Resolve a PeriodFilter value into { date_from, date_to } query params. */
export function periodToRange(value) {
  const { type = 'month', month, year, date } = value || {}
  const ref = type === 'month' ? month
            : type === 'year' ? year
            : (date || new Date().toISOString().split('T')[0])
  return getPeriodRange(type, ref)
}
