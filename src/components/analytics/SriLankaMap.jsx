import { useState } from 'react'
import { MOCK_DISTRICTS } from '../../lib/mockData'

/**
 * SriLankaMap — SVG outline of Sri Lanka with district dots sized by active site count.
 * Uses a simplified path approximation at 300×440 viewBox.
 * Hover shows district name + site count tooltip.
 */

// Simplified Sri Lanka outline path (approximate, hand-crafted for visual accuracy)
const SL_PATH = `
  M 150,10
  C 165,12 175,20 182,35
  C 188,48 192,60 195,75
  C 200,95 198,115 200,135
  C 202,155 205,170 202,190
  C 200,205 195,215 195,225
  C 196,240 200,255 198,270
  C 196,285 190,300 185,315
  C 178,328 168,338 158,345
  C 145,352 130,355 118,350
  C 105,344 95,332 88,318
  C 80,303 76,287 74,270
  C 72,253 74,235 73,218
  C 71,200 66,185 65,168
  C 63,150 65,132 68,115
  C 71,98 76,82 78,65
  C 80,50 80,38 88,26
  C 95,15 108,8 122,7
  C 133,6 142,8 150,10 Z
`

export default function SriLankaMap() {
  const [tooltip, setTooltip] = useState(null) // { x, y, name, sites }

  // Scale dot radius by site count (min 4, max 18)
  const maxSites = Math.max(...MOCK_DISTRICTS.map((d) => d.sites))
  const dotRadius = (sites) => 4 + (sites / maxSites) * 14

  // Dot color by site density
  const dotColor = (sites) => {
    if (sites >= 30) return '#F0C96B'
    if (sites >= 15) return '#C9A84C'
    if (sites >= 8)  return '#22C55E'
    return '#7A8BA0'
  }

  return (
    <div className="ct-card p-4">
      <div className="mb-3">
        <h3 className="text-sm font-semibold text-offwhite">Active Sites by District</h3>
        <p className="text-xs text-muted mt-0.5">Circle size = number of active construction sites</p>
      </div>

      {/* Legend */}
      <div className="flex items-center gap-4 mb-3 flex-wrap">
        {[
          { label: '1–7 sites', color: '#7A8BA0' },
          { label: '8–14 sites', color: '#22C55E' },
          { label: '15–29 sites', color: '#C9A84C' },
          { label: '30+ sites', color: '#F0C96B' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1.5">
            <span className="h-3 w-3 rounded-full flex-shrink-0" style={{ backgroundColor: l.color }} />
            <span className="text-xs text-muted">{l.label}</span>
          </div>
        ))}
      </div>

      <div className="relative flex justify-center">
        <svg
          viewBox="0 0 270 440"
          width="220"
          height="360"
          xmlns="http://www.w3.org/2000/svg"
          style={{ overflow: 'visible' }}
        >
          {/* Island outline */}
          <path
            d={SL_PATH}
            fill="#1A3356"
            stroke="#1E3A5F"
            strokeWidth="1.5"
          />

          {/* District dots */}
          {MOCK_DISTRICTS.map((d) => (
            <g key={d.name}>
              <circle
                cx={d.cx}
                cy={d.cy}
                r={dotRadius(d.sites)}
                fill={dotColor(d.sites)}
                opacity={0.85}
                style={{ cursor: 'pointer', transition: 'r 0.15s' }}
                onMouseEnter={(e) => {
                  const rect = e.currentTarget.ownerSVGElement.getBoundingClientRect()
                  setTooltip({ x: d.cx, y: d.cy, name: d.name, sites: d.sites })
                }}
                onMouseLeave={() => setTooltip(null)}
              />
              {/* District label for larger dots */}
              {d.sites >= 15 && (
                <text
                  x={d.cx}
                  y={d.cy + dotRadius(d.sites) + 10}
                  textAnchor="middle"
                  fontSize="7"
                  fill="#F4F2ED"
                  opacity={0.7}
                >
                  {d.name}
                </text>
              )}
            </g>
          ))}

          {/* Inline tooltip inside SVG */}
          {tooltip && (
            <g>
              <rect
                x={tooltip.x + 8}
                y={tooltip.y - 20}
                width={100}
                height={32}
                rx={4}
                fill="#112240"
                stroke="#1E3A5F"
              />
              <text x={tooltip.x + 14} y={tooltip.y - 7} fontSize="9" fill="#F4F2ED" fontWeight="600">
                {tooltip.name}
              </text>
              <text x={tooltip.x + 14} y={tooltip.y + 6} fontSize="8" fill="#C9A84C">
                {tooltip.sites} active sites
              </text>
            </g>
          )}
        </svg>
      </div>

      {/* District table */}
      <div className="mt-4 max-h-48 overflow-y-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="text-muted border-b border-navy-border">
              <th className="text-left py-1 px-2">District</th>
              <th className="text-right py-1 px-2">Sites</th>
            </tr>
          </thead>
          <tbody>
            {[...MOCK_DISTRICTS].sort((a, b) => b.sites - a.sites).map((d) => (
              <tr key={d.name} className="border-b border-navy-border/50 hover:bg-navy-light">
                <td className="py-1 px-2 text-offwhite">{d.name}</td>
                <td className="py-1 px-2 text-right tabular-nums" style={{ color: dotColor(d.sites) }}>{d.sites}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
