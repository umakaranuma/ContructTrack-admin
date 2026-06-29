import { useState, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ExternalLink, Ban, Bell } from 'lucide-react'
import FilterBar from '../components/shared/FilterBar'
import StatusBadge from '../components/shared/StatusBadge'
import DataTable from '../components/shared/DataTable'
import ExportButton from '../components/shared/ExportButton'
import ConfirmModal from '../components/shared/ConfirmModal'
import { MOCK_TENANTS } from '../lib/mockData'

/** Package badge with tier-appropriate color */
function PackageBadge({ pkg }) {
  const colors = {
    Enterprise: 'text-gold border-gold/30 bg-gold/10',
    Pro:        'text-blue-400 border-blue-400/30 bg-blue-400/10',
    Lite:       'text-muted border-muted/30 bg-muted/10',
  }
  return (
    <span className={`text-xs font-semibold px-2 py-0.5 rounded border ${colors[pkg] || colors.Lite}`}>
      {pkg}
    </span>
  )
}

const PACKAGE_OPTIONS = [
  { value: 'Lite', label: 'Lite' },
  { value: 'Pro', label: 'Pro' },
  { value: 'Enterprise', label: 'Enterprise' },
]
const STATUS_OPTIONS = [
  { value: 'active', label: 'Active' },
  { value: 'trial', label: 'Trial' },
  { value: 'expired', label: 'Expired' },
  { value: 'suspended', label: 'Suspended' },
]

export default function Tenants() {
  const [filters, setFilters] = useState({ search: '', package: '', status: '' })
  const [selected, setSelected] = useState([])
  const [suspendModal, setSuspendModal] = useState(false)
  const [bulkLoading, setBulkLoading] = useState(false)

  const handleFilterChange = (key, value) => setFilters((f) => ({ ...f, [key]: value }))
  const handleReset = () => setFilters({ search: '', package: '', status: '' })

  // Client-side filtering against mock data
  const filtered = useMemo(() => {
    return MOCK_TENANTS.filter((t) => {
      const s = filters.search.toLowerCase()
      const matchSearch = !s || t.company.toLowerCase().includes(s) || t.owner.toLowerCase().includes(s) || t.email.toLowerCase().includes(s)
      const matchPkg = !filters.package || t.package === filters.package
      const matchStatus = !filters.status || t.status === filters.status
      return matchSearch && matchPkg && matchStatus
    })
  }, [filters])

  // Bulk suspend — in dev just shows confirm modal
  const handleBulkSuspend = async () => {
    setBulkLoading(true)
    await new Promise((r) => setTimeout(r, 800))
    setBulkLoading(false)
    setSuspendModal(false)
    setSelected([])
  }

  const handleBulkRemind = async () => {
    await new Promise((r) => setTimeout(r, 400))
    alert(`Reminder sent to ${selected.length} tenants.`)
    setSelected([])
  }

  const columns = [
    {
      key: 'company',
      header: 'Company',
      render: (val, row) => (
        <div>
          <Link to={`/admin/tenants/${row.id}`} className="font-medium text-offwhite hover:text-gold transition-colors flex items-center gap-1.5">
            {val}
            <ExternalLink className="h-3 w-3 opacity-50" />
          </Link>
          <div className="text-xs text-muted">{row.owner}</div>
        </div>
      ),
    },
    {
      key: 'email',
      header: 'Email',
      render: (val) => <span className="text-xs text-muted font-mono">{val}</span>,
    },
    {
      key: 'package',
      header: 'Package',
      render: (val) => <PackageBadge pkg={val} />,
    },
    {
      key: 'status',
      header: 'Status',
      render: (val) => <StatusBadge status={val} />,
    },
    {
      key: 'sites',
      header: 'Sites',
      render: (val) => <span className="text-sm tabular-nums">{val}</span>,
    },
    {
      key: 'managers',
      header: 'Mgrs',
      render: (val) => <span className="text-sm tabular-nums">{val}</span>,
    },
    {
      key: 'registered',
      header: 'Registered',
      render: (val) => <span className="text-xs text-muted">{val}</span>,
    },
    {
      key: 'last_active',
      header: 'Last Active',
      render: (val) => <span className="text-xs text-muted">{val}</span>,
    },
    {
      key: 'id',
      header: 'Actions',
      sortable: false,
      render: (val, row) => (
        <div className="flex items-center gap-2">
          <Link
            to={`/admin/tenants/${val}`}
            className="text-xs text-gold hover:text-gold-light transition-colors"
          >
            View
          </Link>
        </div>
      ),
    },
  ]

  const exportColumns = [
    { key: 'company', header: 'Company' },
    { key: 'owner', header: 'Owner' },
    { key: 'email', header: 'Email' },
    { key: 'package', header: 'Package' },
    { key: 'status', header: 'Status' },
    { key: 'sites', header: 'Sites' },
    { key: 'managers', header: 'Managers' },
    { key: 'registered', header: 'Registered' },
    { key: 'last_active', header: 'Last Active' },
  ]

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-offwhite">Tenants</h2>
          <p className="text-xs text-muted mt-0.5">{filtered.length} of {MOCK_TENANTS.length} companies</p>
        </div>
        <ExportButton columns={exportColumns} data={filtered} filename="tenants" />
      </div>

      {/* Filter bar + bulk actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <FilterBar
          filters={[
            { key: 'package', label: 'Package', options: PACKAGE_OPTIONS },
            { key: 'status', label: 'Status', options: STATUS_OPTIONS },
          ]}
          values={filters}
          onChange={handleFilterChange}
          onReset={handleReset}
        />

        {/* Bulk action buttons — only visible when rows selected */}
        {selected.length > 0 && (
          <div className="flex items-center gap-2">
            <span className="text-xs text-muted">{selected.length} selected</span>
            <button
              onClick={() => setSuspendModal(true)}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-danger/10 border border-danger/30 text-danger hover:bg-danger/20 transition-colors"
            >
              <Ban className="h-3.5 w-3.5" />
              Suspend Selected
            </button>
            <button
              onClick={handleBulkRemind}
              className="flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-md bg-navy-light border border-navy-border text-offwhite hover:border-gold transition-colors"
            >
              <Bell className="h-3.5 w-3.5" />
              Send Reminder
            </button>
          </div>
        )}
      </div>

      {/* Data table */}
      <DataTable
        columns={columns}
        data={filtered}
        selectable
        onSelectionChange={setSelected}
        pageSize={15}
        emptyMessage="No tenants match your filters."
      />

      {/* Bulk suspend confirm modal */}
      <ConfirmModal
        isOpen={suspendModal}
        onClose={() => setSuspendModal(false)}
        onConfirm={handleBulkSuspend}
        title={`Suspend ${selected.length} Tenant${selected.length !== 1 ? 's' : ''}?`}
        description="This will immediately revoke access for all selected tenants. They will receive a suspension notice."
        confirmWord="CONFIRM"
        isDanger
        loading={bulkLoading}
      />
    </div>
  )
}
