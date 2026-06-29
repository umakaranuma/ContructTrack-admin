/**
 * StatusBadge — colored pill for tenant/payment/user status.
 * Supports: active, trial, expired, suspended, pending, paid, failed, refunded
 */
const STATUS_STYLES = {
  active:    'bg-success/20 text-success border-success/30',
  trial:     'bg-warning/20 text-warning border-warning/30',
  expired:   'bg-muted/20 text-muted border-muted/30',
  suspended: 'bg-danger/20 text-danger border-danger/30',
  pending:   'bg-blue-500/20 text-blue-400 border-blue-500/30',
  paid:      'bg-success/20 text-success border-success/30',
  failed:    'bg-danger/20 text-danger border-danger/30',
  refunded:  'bg-purple-500/20 text-purple-400 border-purple-500/30',
  online:    'bg-success/20 text-success border-success/30',
  degraded:  'bg-warning/20 text-warning border-warning/30',
  offline:   'bg-danger/20 text-danger border-danger/30',
}

const STATUS_LABELS = {
  active:    'Active',
  trial:     'Trial',
  expired:   'Expired',
  suspended: 'Suspended',
  pending:   'Pending',
  paid:      'Paid',
  failed:    'Failed',
  refunded:  'Refunded',
  online:    'Online',
  degraded:  'Degraded',
  offline:   'Offline',
}

export default function StatusBadge({ status, label, size = 'sm' }) {
  const style = STATUS_STYLES[status] || 'bg-muted/20 text-muted border-muted/30'
  const text = label || STATUS_LABELS[status] || status

  const textSize = size === 'xs' ? 'text-xs px-1.5 py-0.5' : 'text-xs px-2.5 py-1'

  return (
    <span className={`inline-flex items-center font-medium rounded-full border ${textSize} ${style}`}>
      {text}
    </span>
  )
}
