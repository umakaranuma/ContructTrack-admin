import api from './api'

/**
 * Tenant management API calls.
 * All endpoints require admin JWT — role requirements noted per method.
 */

// Fetch paginated tenant list with search + filter params
export const getTenants = (params) =>
  api.get('/api/admin/tenants/', { params }).then((r) => r.data)

// Fetch all packages (for manual-payment package selection etc.)
export const getPackages = () =>
  api.get('/api/admin/packages/').then((r) => r.data)

// Single tenant full detail
export const getTenant = (tenantId) =>
  api.get(`/api/admin/tenants/${tenantId}/`).then((r) => r.data)

// Update tenant profile fields (support+ role)
export const updateTenant = (tenantId, data) =>
  api.patch(`/api/admin/tenants/${tenantId}/`, data).then((r) => r.data)

// Suspend tenant account (requires typed confirmation on frontend)
export const suspendTenant = (tenantId, reason) =>
  api.post(`/api/admin/tenants/${tenantId}/suspend/`, { reason }).then((r) => r.data)

// Reactivate suspended tenant
export const reactivateTenant = (tenantId) =>
  api.post(`/api/admin/tenants/${tenantId}/reactivate/`).then((r) => r.data)

// Manually activate a package for a tenant
export const activatePackage = (tenantId, data) =>
  api.post(`/api/admin/tenants/${tenantId}/activate-package/`, data).then((r) => r.data)

// Change tenant package tier
export const changePackage = (tenantId, packageId) =>
  api.post(`/api/admin/tenants/${tenantId}/change-package/`, { package_id: packageId }).then((r) => r.data)

// Extend trial by N days
export const extendTrial = (tenantId, days) =>
  api.post(`/api/admin/tenants/${tenantId}/extend-trial/`, { days }).then((r) => r.data)

// Bulk suspend selected tenants
export const bulkSuspend = (tenantIds) =>
  api.post('/api/admin/tenants/bulk-suspend/', { tenant_ids: tenantIds }).then((r) => r.data)

// Bulk send payment reminder emails
export const bulkSendReminder = (tenantIds) =>
  api.post('/api/admin/tenants/bulk-remind/', { tenant_ids: tenantIds }).then((r) => r.data)

// Tenant's sites list
export const getTenantSites = (tenantId) =>
  api.get(`/api/admin/tenants/${tenantId}/sites/`).then((r) => r.data)

// Tenant's user accounts (owner + managers)
export const getTenantUsers = (tenantId) =>
  api.get(`/api/admin/tenants/${tenantId}/users/`).then((r) => r.data)

// Tenant's payment history
export const getTenantPayments = (tenantId) =>
  api.get(`/api/admin/tenants/${tenantId}/payments/`).then((r) => r.data)

// Record a manual payment for a tenant
export const recordManualPayment = (tenantId, data) =>
  api.post(`/api/admin/tenants/${tenantId}/payments/manual/`, data).then((r) => r.data)

// Tenant usage stats (sites used, managers, storage, API calls)
export const getTenantUsage = (tenantId) =>
  api.get(`/api/admin/tenants/${tenantId}/usage/`).then((r) => r.data)

// Audit trail for a specific tenant
export const getTenantAudit = (tenantId, params) =>
  api.get(`/api/admin/tenants/${tenantId}/audit/`, { params }).then((r) => r.data)
