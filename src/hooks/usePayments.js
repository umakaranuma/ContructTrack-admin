import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as paymentService from '../services/paymentService'

export function usePayments(params) {
  return useQuery({
    queryKey: ['payments', params],
    queryFn: () => paymentService.getPayments(params),
  })
}

export function useFailedPayments() {
  return useQuery({
    queryKey: ['payments-failed'],
    queryFn: paymentService.getFailedPayments,
    refetchInterval: 60_000, // auto-refresh every 60s
  })
}

export function useRevenueSummary(params) {
  return useQuery({
    queryKey: ['revenue-summary', params],
    queryFn: () => paymentService.getRevenueSummary(params),
  })
}

export function useUpcomingRenewals(days) {
  return useQuery({
    queryKey: ['upcoming-renewals', days],
    queryFn: () => paymentService.getUpcomingRenewals(days),
  })
}

export function useRetryWebhook() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (paymentId) => paymentService.retryWebhook(paymentId),
    onSuccess: () => qc.invalidateQueries({ queryKey: ['payments-failed'] }),
  })
}

export function useResolvePayment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ paymentId, note }) => paymentService.resolvePayment(paymentId, note),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['payments-failed'] })
      qc.invalidateQueries({ queryKey: ['payments'] })
    },
  })
}

export function useRecordManualPayment() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data) => paymentService.recordManualPayment(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: ['payments'] })
      qc.invalidateQueries({ queryKey: ['tenants'] })
    },
  })
}

export function useSendRenewalReminder() {
  return useMutation({
    mutationFn: (tenantId) => paymentService.sendRenewalReminder(tenantId),
  })
}
