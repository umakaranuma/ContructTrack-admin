import { Search, X } from 'lucide-react'

/**
 * FilterBar — search input + filter dropdowns used on list pages.
 *
 * filters: [{ key, label, options: [{ value, label }] }]
 * values: { search: '', ...filterKeys }
 * onChange: (key, value) => void
 * onReset: () => void
 */
export default function FilterBar({ filters = [], values = {}, onChange, onReset }) {
  const hasActive = Object.values(values).some((v) => v !== '' && v != null)

  return (
    <div className="flex flex-wrap items-center gap-3">
      {/* Search input */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted pointer-events-none" />
        <input
          type="text"
          className="ct-input pl-9 w-64"
          placeholder="Search…"
          value={values.search || ''}
          onChange={(e) => onChange('search', e.target.value)}
        />
        {values.search && (
          <button
            onClick={() => onChange('search', '')}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-offwhite"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Dropdown filters */}
      {filters.map((f) => (
        <select
          key={f.key}
          className="ct-input pr-8"
          value={values[f.key] || ''}
          onChange={(e) => onChange(f.key, e.target.value)}
        >
          <option value="">{f.label}: All</option>
          {f.options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      ))}

      {/* Reset button — only visible when filters active */}
      {hasActive && (
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-xs text-muted hover:text-gold transition-colors"
        >
          <X className="h-3.5 w-3.5" />
          Clear filters
        </button>
      )}
    </div>
  )
}
