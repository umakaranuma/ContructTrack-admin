import { useQuery } from '@tanstack/react-query'
import * as analyticsService from '../services/analyticsService'

export const useDashboardKPIs = () =>
  useQuery({ queryKey: ['kpis'], queryFn: analyticsService.getDashboardKPIs })

export const useMRRTrend = () =>
  useQuery({ queryKey: ['mrr-trend'], queryFn: analyticsService.getMRRTrend })

export const usePackageDistribution = () =>
  useQuery({ queryKey: ['pkg-distribution'], queryFn: analyticsService.getPackageDistribution })

export const useRecentSignups = () =>
  useQuery({ queryKey: ['recent-signups'], queryFn: analyticsService.getRecentSignups })

export const useExpiringSoon = () =>
  useQuery({ queryKey: ['expiring-soon'], queryFn: analyticsService.getExpiringSoon })

export const useSystemHealth = () =>
  useQuery({
    queryKey: ['system-health'],
    queryFn: analyticsService.getSystemHealth,
    refetchInterval: 30_000, // poll every 30s
  })

export const useDailyActiveUsers = () =>
  useQuery({ queryKey: ['daily-au'], queryFn: analyticsService.getDailyActiveUsers })

export const useDailyLogs = () =>
  useQuery({ queryKey: ['daily-logs'], queryFn: analyticsService.getDailyLogs })

export const useDailyPhotos = () =>
  useQuery({ queryKey: ['daily-photos'], queryFn: analyticsService.getDailyPhotos })

export const useFeatureAdoption = () =>
  useQuery({ queryKey: ['feature-adoption'], queryFn: analyticsService.getFeatureAdoption })

export const useRetentionCohort = () =>
  useQuery({ queryKey: ['retention-cohort'], queryFn: analyticsService.getRetentionCohort })

export const useChurnAnalysis = () =>
  useQuery({ queryKey: ['churn'], queryFn: analyticsService.getChurnAnalysis })

export const useDistrictSites = () =>
  useQuery({ queryKey: ['district-sites'], queryFn: analyticsService.getDistrictSites })
