import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from './client';
import type { OTATask, OTATaskDetail } from '../types/ota';

export function useOTATasks(params: { offset: number; limit: number }) {
    return useQuery({
        queryKey: ['ota-tasks', params],
        queryFn: () =>
            request<OTATask[]>('/ota/tasks?' + new URLSearchParams({
                offset: String(params.offset),
                limit: String(params.limit),
            })),
    });
}

export function useCreateOTATask() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Record<string, unknown>) =>
            request('/ota/tasks', { method: 'POST', body: JSON.stringify(data) }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['ota-tasks'] });
        },
    });
}

export function useOTATaskDetail(taskId: string) {
    return useQuery({
        queryKey: ['ota-task', taskId],
        queryFn: () => request<OTATaskDetail>(`/ota/tasks/${taskId}`),
        enabled: !!taskId,
    });
}
