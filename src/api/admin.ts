import { useQuery } from '@tanstack/react-query';
import { request } from './client';
import type { DeviceBindSession } from '../types/device';
import type { Alert } from '../types/alert';

export function useBindSessions(params: { offset: number; limit: number }) {
    return useQuery({
        queryKey: ['bind-sessions', params],
        queryFn: () =>
            request<DeviceBindSession[]>('/admin/device-bind-sessions?' + new URLSearchParams({
                offset: String(params.offset),
                limit: String(params.limit),
            })),
    });
}

export function useAuditLogs(params: { offset: number; limit: number }) {
    return useQuery({
        queryKey: ['audit-logs', params],
        queryFn: () =>
            request<Alert[]>('/admin/audit-logs?' + new URLSearchParams({
                offset: String(params.offset),
                limit: String(params.limit),
            })),
    });
}
