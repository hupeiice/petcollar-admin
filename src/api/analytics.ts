import { useQuery } from '@tanstack/react-query';
import { request } from './client';
import type { AnalyticsSummary, OnlineRate, BindFunnel, ErrorCode } from '../types/analytics';

export function useAnalyticsSummary() {
    return useQuery({
        queryKey: ['analytics-summary'],
        queryFn: () => request<AnalyticsSummary>('/analytics/summary'),
    });
}

export function useOnlineRate(params?: { start?: string; end?: string }) {
    const search = params ? '?' + new URLSearchParams(params as Record<string, string>) : '';
    return useQuery({
        queryKey: ['analytics-online-rate', params],
        queryFn: () => request<OnlineRate[]>(`/analytics/online-rate${search}`),
    });
}

export function useBindFunnel(params?: { start?: string; end?: string }) {
    const search = params ? '?' + new URLSearchParams(params as Record<string, string>) : '';
    return useQuery({
        queryKey: ['analytics-bind-funnel', params],
        queryFn: () => request<BindFunnel[]>(`/analytics/bind-funnel${search}`),
    });
}

export function useTopErrorCodes(params?: { limit?: number }) {
    const search = params ? '?' + new URLSearchParams({ limit: String(params.limit ?? 10) }) : '';
    return useQuery({
        queryKey: ['analytics-error-codes', params],
        queryFn: () => request<ErrorCode[]>(`/analytics/top-error-codes${search}`),
    });
}
