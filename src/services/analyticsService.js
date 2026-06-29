import api from './api'

/**
 * Platform analytics API calls — dashboard KPIs, charts, cohort data.
 */

// 6 KPI cards for the dashboard
export const getDashboardKPIs = () =>
  api.get('/api/admin/analytics/kpis/').then((r) => r.data)

// MRR by month for the last 12 months
export const getMRRTrend = () =>
  api.get('/api/admin/analytics/mrr-trend/').then((r) => r.data)

// Package distribution (Lite / Pro / Enterprise counts)
export const getPackageDistribution = () =>
  api.get('/api/admin/analytics/package-distribution/').then((r) => r.data)

// Recent tenant signups (last 10)
export const getRecentSignups = () =>
  api.get('/api/admin/analytics/recent-signups/').then((r) => r.data)

// Tenants with subscriptions expiring in next 7 days
export const getExpiringSoon = () =>
  api.get('/api/admin/analytics/expiring-soon/').then((r) => r.data)

// System health indicators
export const getSystemHealth = () =>
  api.get('/api/admin/analytics/system-health/').then((r) => r.data)

// Daily active users (last 30 days)
export const getDailyActiveUsers = () =>
  api.get('/api/admin/analytics/daily-active-users/').then((r) => r.data)

// Daily log submissions
export const getDailyLogs = () =>
  api.get('/api/admin/analytics/daily-logs/').then((r) => r.data)

// Photos uploaded per day
export const getDailyPhotos = () =>
  api.get('/api/admin/analytics/daily-photos/').then((r) => r.data)

// Feature adoption rates per tenant
export const getFeatureAdoption = () =>
  api.get('/api/admin/analytics/feature-adoption/').then((r) => r.data)

// Retention cohort table data
export const getRetentionCohort = () =>
  api.get('/api/admin/analytics/retention-cohort/').then((r) => r.data)

// Churned tenants with reason
export const getChurnAnalysis = () =>
  api.get('/api/admin/analytics/churn/').then((r) => r.data)

// Active sites by district (for Sri Lanka map)
export const getDistrictSites = () =>
  api.get('/api/admin/analytics/district-sites/').then((r) => r.data)
