import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from './client';
import type { Geofence } from '../types/geofence';

export function useGeofences() {
    return useQuery({
        queryKey: ['geofences'],
        queryFn: () => request<Geofence[]>('/geofences'),
    });
}

export function useCreateGeofence() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Record<string, unknown>) =>
            request('/geofences', { method: 'POST', body: JSON.stringify(data) }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['geofences'] });
        },
    });
}

export function useUpdateGeofence() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, ...data }: { id: string } & Record<string, unknown>) =>
            request(`/geofences/${id}`, { method: 'PUT', body: JSON.stringify(data) }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['geofences'] });
        },
    });
}

export function useToggleGeofence() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id: string) =>
            request(`/geofences/${id}/toggle`, { method: 'POST' }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['geofences'] });
        },
    });
}
