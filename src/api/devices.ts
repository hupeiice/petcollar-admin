import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from './client';
import type { Device, DeviceDetail } from '../types/device';

export function useDevices(params: { offset: number; limit: number }) {
    return useQuery({
        queryKey: ['devices', params],
        queryFn: () =>
            request<Device[]>('/admin/devices?' + new URLSearchParams({
                offset: String(params.offset),
                limit: String(params.limit),
            })),
    });
}

export function useDeviceDetail(deviceId: string) {
    return useQuery({
        queryKey: ['device', deviceId],
        queryFn: () => request<DeviceDetail>(`/devices/${deviceId}`),
        enabled: !!deviceId,
    });
}

export function useUnbindDevice() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (deviceId: string) =>
            request(`/devices/${deviceId}/unbind`, { method: 'POST' }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['devices'] });
        },
    });
}
