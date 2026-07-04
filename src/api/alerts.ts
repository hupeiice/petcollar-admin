import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from './client';
import type { Alert } from '../types/alert';

export function useAlerts(deviceId: string, params: { offset: number; limit: number }) {
    return useQuery({
        queryKey: ['alerts', deviceId, params],
        queryFn: () =>
            request<Alert[]>('/devices/' + deviceId + '/alerts?' + new URLSearchParams({
                offset: String(params.offset),
                limit: String(params.limit),
            })),
        enabled: !!deviceId,
    });
}

export function useAckAlert() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (alertId: string) =>
            request(`/alerts/${alertId}/ack`, { method: 'POST' }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['alerts'] });
        },
    });
}

export function useResolveAlert() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (alertId: string) =>
            request(`/alerts/${alertId}/resolve`, { method: 'POST' }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['alerts'] });
        },
    });
}
