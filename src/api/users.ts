import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { request } from './client';
import type { AdminUser } from '../types/user';
import type { PaginatedResponse } from '../types/common';

export function useUsers(params: { offset: number; limit: number }) {
    return useQuery({
        queryKey: ['users', params],
        queryFn: () =>
            request<PaginatedResponse<AdminUser>>('/admin/users?' + new URLSearchParams({
                offset: String(params.offset),
                limit: String(params.limit),
            })),
    });
}

export function useCreateUser() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data: Record<string, unknown>) =>
            request('/admin/users', { method: 'POST', body: JSON.stringify(data) }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['users'] });
        },
    });
}

export function useToggleUserStatus() {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (userId: string) =>
            request(`/admin/users/${userId}/toggle-status`, { method: 'POST' }),
        onSuccess: () => {
            qc.invalidateQueries({ queryKey: ['users'] });
        },
    });
}
