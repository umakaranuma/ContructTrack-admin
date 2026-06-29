import { useState, useMemo } from 'react'
import { ChevronUp, ChevronDown, ChevronsUpDown, ChevronLeft, ChevronRight } from 'lucide-react'

/**
 * DataTable — reusable sortable, paginated table with row selection.
 *
 * columns: [{ key, header, render?, sortable?, width? }]
 * data: array of row objects
 * selectable: show checkboxes (default false)
 * onSelectionChange: (selectedIds[]) => void
 * pageSize: rows per page (default 20)
 * rowKey: key to use as unique ID (default 'id')
 * emptyMessage: string shown when no data
 */
export default function DataTable({
  columns = [],
  data = [],
  selectable = false,
  onSelectionChange,
  pageSize = 20,
  rowKey = 'id',
  emptyMessage = 'No records found.',
  isLoading = false,
}) {
  const [sortKey, setSortKey] = useState(null)
  const [sortDir, setSortDir] = useState('asc') // 'asc' | 'desc'
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState(new Set())
  const [hiddenCols, setHiddenCols] = useState(new Set())

  // Sort data
  const sorted = useMemo(() => {
    if (!sortKey) return data
    return [...data].sort((a, b) => {
      const av = a[sortKey]
      const bv = b[sortKey]
      if (av == null) return 1
      if (bv == null) return -1
      const cmp = String(av).localeCompare(String(bv), undefined, { numeric: true })
      return sortDir === 'asc' ? cmp : -cmp
    })
  }, [data, sortKey, sortDir])

  // Paginate
  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize))
  const pageData = sorted.slice((page - 1) * pageSize, page * pageSize)

  const handleSort = (key) => {
    if (sortKey === key) {
      setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))
    } else {
      setSortKey(key)
      setSortDir('asc')
    }
    setPage(1)
  }

  const toggleRow = (id) => {
    const next = new Set(selected)
    next.has(id) ? next.delete(id) : next.add(id)
    setSelected(next)
    onSelectionChange?.([...next])
  }

  const toggleAll = () => {
    if (selected.size === pageData.length) {
      setSelected(new Set())
      onSelectionChange?.([])
    } else {
      const ids = new Set(pageData.map((r) => r[rowKey]))
      setSelected(ids)
      onSelectionChange?.([...ids])
    }
  }

  const SortIcon = ({ col }) => {
    if (sortKey !== col) return <ChevronsUpDown className="h-3.5 w-3.5 text-muted" />
    return sortDir === 'asc'
      ? <ChevronUp className="h-3.5 w-3.5 text-gold" />
      : <ChevronDown className="h-3.5 w-3.5 text-gold" />
  }

  const visibleColumns = columns.filter((c) => !hiddenCols.has(c.key))

  return (
    <div className="ct-card overflow-hidden">
      {/* Column visibility toggle */}
      {columns.length > 3 && (
        <div className="flex items-center gap-2 px-4 py-2 border-b border-navy-border flex-wrap">
          <span className="text-xs text-muted mr-1">Columns:</span>
          {columns.map((col) => (
            <button
              key={col.key}
              onClick={() => {
                const next = new Set(hiddenCols)
                next.has(col.key) ? next.delete(col.key) : next.add(col.key)
                setHiddenCols(next)
              }}
              className={`text-xs px-2 py-0.5 rounded border transition-colors ${
                hiddenCols.has(col.key)
                  ? 'border-navy-border text-muted'
                  : 'border-gold/40 text-gold bg-gold/10'
              }`}
            >
              {col.header}
            </button>
          ))}
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="w-full ct-table">
          <thead>
            <tr>
              {selectable && (
                <th className="w-10">
                  <input
                    type="checkbox"
                    checked={selected.size === pageData.length && pageData.length > 0}
                    onChange={toggleAll}
                    className="rounded border-navy-border bg-navy-primary accent-gold"
                  />
                </th>
              )}
              {visibleColumns.map((col) => (
                <th
                  key={col.key}
                  style={col.width ? { width: col.width } : {}}
                  className={col.sortable !== false ? 'cursor-pointer select-none' : ''}
                  onClick={() => col.sortable !== false && handleSort(col.key)}
                >
                  <div className="flex items-center gap-1.5">
                    {col.header}
                    {col.sortable !== false && <SortIcon col={col.key} />}
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {isLoading ? (
              <tr>
                <td colSpan={visibleColumns.length + (selectable ? 1 : 0)} className="text-center py-12 text-muted">
                  <div className="flex justify-center">
                    <svg className="animate-spin h-6 w-6 text-gold" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                    </svg>
                  </div>
                </td>
              </tr>
            ) : pageData.length === 0 ? (
              <tr>
                <td
                  colSpan={visibleColumns.length + (selectable ? 1 : 0)}
                  className="text-center py-12 text-muted"
                >
                  {emptyMessage}
                </td>
              </tr>
            ) : (
              pageData.map((row) => {
                const id = row[rowKey]
                const isSelected = selected.has(id)
                return (
                  <tr
                    key={id}
                    className={isSelected ? 'bg-navy-light' : ''}
                  >
                    {selectable && (
                      <td className="w-10">
                        <input
                          type="checkbox"
                          checked={isSelected}
                          onChange={() => toggleRow(id)}
                          className="rounded border-navy-border bg-navy-primary accent-gold"
                        />
                      </td>
                    )}
                    {visibleColumns.map((col) => (
                      <td key={col.key}>
                        {col.render ? col.render(row[col.key], row) : row[col.key] ?? '—'}
                      </td>
                    ))}
                  </tr>
                )
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 border-t border-navy-border">
          <span className="text-xs text-muted">
            {sorted.length} records — page {page} of {totalPages}
          </span>
          <div className="flex items-center gap-1">
            <button
              onClick={() => setPage((p) => Math.max(1, p - 1))}
              disabled={page === 1}
              className="p-1.5 rounded text-muted hover:text-offwhite disabled:opacity-30 transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {/* Page number pills — show up to 5 around current */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => Math.abs(p - page) <= 2)
              .map((p) => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-7 h-7 text-xs rounded transition-colors ${
                    p === page
                      ? 'bg-gold text-navy-primary font-semibold'
                      : 'text-muted hover:text-offwhite'
                  }`}
                >
                  {p}
                </button>
              ))}
            <button
              onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
              className="p-1.5 rounded text-muted hover:text-offwhite disabled:opacity-30 transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
