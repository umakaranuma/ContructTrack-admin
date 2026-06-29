import api from './api'

/**
 * Platform-wide payment API calls (Finance + Super Admin roles).
 */

// All payments across tenants with filters
export const getPayments = (params) =>
  api.get('/api/admin/payments/', { params }).then((r) => r.data)

// Failed payments queue
export const getFailedPayments = () =>
  api.get('/api/admin/payments/failed/').then((r) => r.data)

// Retry webhook for a failed payment
export const retryWebhook = (paymentId) =>
  api.post(`/api/admin/payments/${paymentId}/retry-webhook/`).then((r) => r.data)

// Mark a failed payment as resolved
export const resolvePayment = (paymentId, note) =>
  api.post(`/api/admin/payments/${paymentId}/resolve/`, { note }).then((r) => r.data)

// Record a manual payment (bank transfer) across any tenant
export const recordManualPayment = (data) =>
  api.post('/api/admin/payments/manual/', data).then((r) => r.data)

// Monthly revenue summary broken down by package tier
export const getRevenueSummary = (params) =>
  api.get('/api/admin/payments/revenue-summary/', { params }).then((r) => r.data)

// Upcoming renewals in the next N days
export const getUpcomingRenewals = (days = 30) =>
  api.get('/api/admin/payments/upcoming-renewals/', { params: { days } }).then((r) => r.data)

// Send payment reminder for a specific renewal
export const sendRenewalReminder = (tenantId) =>
  api.post(`/api/admin/tenants/${tenantId}/send-reminder/`).then((r) => r.data)
