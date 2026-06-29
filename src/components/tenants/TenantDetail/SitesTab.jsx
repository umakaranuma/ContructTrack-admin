import { MapPin } from 'lucide-react'

// Mock sites for a tenant
const MOCK_SITES = [
  { id: 's1', name: 'Rajagiriya Tower Project', stage: 'Foundation', managers: 3, workers: 24, last_log: '2025-06-28', district: 'Colombo' },
  { id: 's2', name: 'Kotte Commercial Complex', stage: 'Structural', managers: 2, workers: 18, last_log: '2025-06-27', district: 'Colombo' },
  { id: 's3', name: 'Battaramulla Residencies', stage: 'Finishing', managers: 2, workers: 14, last_log: '2025-06-29', district: 'Colombo' },
  { id: 's4', name: 'Malabe Road Expansion', stage: 'Earthworks', managers: 1, workers: 30, last_log: '2025-06-25', district: 'Gampaha' },
]

const STAGE_COLORS = {
  Foundation: 'text-blue-400 bg-blue-400/10 border-blue-400/20',
  Structural:  'text-warning bg-warning/10 border-warning/20',
  Finishing:   'text-success bg-success/10 border-success/20',
  Earthworks:  'text-orange-400 bg-orange-400/10 border-orange-400/20',
}

/**
 * SitesTab — read-only list of all construction sites belonging to this tenant.
 */
export default function SitesTab({ tenantId }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <h4 className="text-sm font-semibold text-offwhite">Construction Sites</h4>
        <span className="text-xs text-muted">{MOCK_SITES.length} sites</span>
      </div>
      <div className="ct-card overflow-hidden">
        <table className="w-full ct-table">
          <thead>
            <tr>
              <th>Site Name</th>
              <th>Stage</th>
              <th>District</th>
              <th>Managers</th>
              <th>Workers</th>
              <th>Last Log</th>
            </tr>
          </thead>
          <tbody>
            {MOCK_SITES.map((site) => (
              <tr key={site.id}>
                <td>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-3.5 w-3.5 text-muted flex-shrink-0" />
                    <span className="font-medium text-offwhite">{site.name}</span>
                  </div>
                </td>
                <td>
                  <span className={`text-xs font-medium px-2 py-0.5 rounded border ${STAGE_COLORS[site.stage] || 'text-muted bg-muted/10 border-muted/20'}`}>
                    {site.stage}
                  </span>
                </td>
                <td className="text-muted text-xs">{site.district}</td>
                <td className="tabular-nums">{site.managers}</td>
                <td className="tabular-nums">{site.workers}</td>
                <td className="text-muted text-xs">{site.last_log}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
