import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from './client';
import type { Command } from '../types/command';

export function useCommands(params: { offset: number; limit: number }) {
    return useQuery({
        queryKey: ['commands', params],
        queryFn: () =>
            request<Command[]>('/commands?' + new URLSearchParams({
                offset: String(params.offset),
                limit: String(params.limit),
            })),
    });
}

export function useSendCommand() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Record<string, unknown>) =>
            request('/commands', { method: 'POST', body: JSON.stringify(data) }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['commands'] });
        },
    });
}
