import { useState } from 'react'
import { Download } from 'lucide-react'

/**
 * ExportButton — triggers a CSV download.
 * If onExport is provided, calls it (async) and waits.
 * Otherwise generates CSV from columns + data directly on the client.
 *
 * columns: [{ key, header }]
 * data: array of row objects
 * filename: downloaded file name (without .csv)
 */
export default function ExportButton({ onExport, columns, data, filename = 'export' }) {
  const [loading, setLoading] = useState(false)

  const handleClick = async () => {
    setLoading(true)
    try {
      if (onExport) {
        await onExport()
      } else if (columns && data) {
        // Client-side CSV generation
        const header = columns.map((c) => `"${c.header}"`).join(',')
        const rows = data.map((row) =>
          columns.map((c) => {
            const val = row[c.key] ?? ''
            return `"${String(val).replace(/"/g, '""')}"`
          }).join(',')
        )
        const csv = [header, ...rows].join('\n')
        const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `${filename}.csv`
        document.body.appendChild(a)
        a.click()
        document.body.removeChild(a)
        URL.revokeObjectURL(url)
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <button
      onClick={handleClick}
      disabled={loading}
      className="ct-btn-secondary flex items-center gap-2"
    >
      <Download className="h-4 w-4" />
      {loading ? 'Exporting…' : 'Export CSV'}
    </button>
  )
}
