import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as tenantService from '../services/tenantService'

/**
 * React Query hooks for tenant data — used across Tenants, TenantDetail pages.
 */

// Paginated tenant list with search/filter params
export function useTenants(params) {
  return useQuery({
    queryKey: ['tenants', params],
    queryFn: () => tenantService.getTenants(params),
  })
}

// All packages (used by manual-payment package picker)
export function usePackages() {
  return useQuery({
    queryKey: ['packages'],
    queryFn: () => tenantService.getPackages(),
  })
}

// Single tenant detail
export function useTenant(tenantId) {
  return useQuery({
    queryKey: ['tenant', tenantId],
    queryFn: () => tenantService.getTenant(tenantId),
    enabled: Boolean(tenantId),
  })
}

// Tenant sites
export function useTenantSites(tenantId) {
  return useQuery({
    queryKey: ['tenant-sites', tenantId],
    queryFn: () => tenantService.getTenantSites(tenantId),
    enabled: Boolean(tenantId),
  })
}

// Tenant users (owner + managers)
export function useTenantUsers(tenantId) {
  return useQuery({
    queryKey: ['tenant-users', tenantId],
    queryFn: () => tenantService.getTenantUsers(tenantId),
    enabled: Boolean(tenantId),
  })
}

// Tenant payment history
export function useTenantPayments(tenantId) {
  return useQuery({
    queryKey: ['tenant-payments', tenantId],
    queryFn: () => tenantService.getTenantPayments(tenantId),
    enabled: Boolean(tenantId),
  })
}

// Tenant usage stats
export function useTenantUsage(tenantId) {
  return useQuery({
    queryKey: ['tenant-usage', tenantId],
    queryFn: () => tenantService.getTenantUsage(tenantId),
    enabled: Boolean(tenantId),
  })
}

// Tenant audit trail
export function useTenantAudit(tenantId, params) {
  return useQuery({
    queryKey: ['tenant-audit', tenantId, params],
    queryFn: () => tenantService.getTenantAudit(tenantId, params),
    enabled: Boolean(tenantId),
  })
}

// Mutation: suspend tenant
export function useSuspendTenant() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ tenantId, reason }) => tenantService.suspendTenant(tenantId, reason),
    onSuccess: (_, { tenantId }) => {
      qc.invalidateQueries({ queryKey: ['tenant', tenantId] })
      qc.invalidateQueries({ queryKey: ['tenants'] })
    },
  })
}

// Mutation: reactivate tenant
export function useReactivateTenant() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (tenantId) => tenantService.reactivateTenant(tenantId),
    onSuccess: (_, tenantId) => {
      qc.invalidateQueries({ queryKey: ['tenant', tenantId] })
      qc.invalidateQueries({ queryKey: ['tenants'] })
    },
  })
}

// Mutation: activate package manually
export function useActivatePackage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ tenantId, data }) => tenantService.activatePackage(tenantId, data),
    onSuccess: (_, { tenantId }) => {
      qc.invalidateQueries({ queryKey: ['tenant', tenantId] })
    },
  })
}

// Mutation: change package tier
export function useChangePackage() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ tenantId, packageId }) => tenantService.changePackage(tenantId, packageId),
    onSuccess: (_, { tenantId }) => {
      qc.invalidateQueries({ queryKey: ['tenant', tenantId] })
    },
  })
}

// Mutation: extend trial
export function useExtendTrial() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ tenantId, days }) => tenantService.extendTrial(tenantId, days),
    onSuccess: (_, { tenantId }) => {
      qc.invalidateQueries({ queryKey: ['tenant', tenantId] })
    },
  })
}

// Mutation: record manual payment on a tenant
export function useRecordManualPayment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ tenantId, data }) => tenantService.recordManualPayment(tenantId, data),
    onSuccess: (_, { tenantId }) => {
      qc.invalidateQueries({ queryKey: ['tenant-payments', tenantId] })
      qc.invalidateQueries({ queryKey: ['tenant', tenantId] })
    },
  })
}

// Mutation: update tenant profile
export function useUpdateTenant() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ tenantId, data }) => tenantService.updateTenant(tenantId, data),
    onSuccess: (_, { tenantId }) => {
      qc.invalidateQueries({ queryKey: ['tenant', tenantId] })
    },
  })
}
