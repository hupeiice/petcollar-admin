import { message } from 'antd';

const BASE = import.meta.env.VITE_API_BASE ?? '';

export interface ApiResponse<T> {
    code: string;
    data: T;
    message: string;
    traceId: string;
    requestId: string;
}

async function refreshToken(): Promise<boolean> {
    const rt = localStorage.getItem('admin_refresh_token');
    if (!rt) return false;
    try {
        const res = await fetch(`${BASE}/api/v1/auth/refresh`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ refreshToken: rt }),
        });
        if (!res.ok) return false;
        const body: ApiResponse<{ token: string }> = await res.json();
        if (body.code !== 'SUCCESS') return false;
        localStorage.setItem('admin_token', body.data.token);
        return true;
    } catch {
        return false;
    }
}

function clearAuth() {
    localStorage.removeItem('admin_token');
    localStorage.removeItem('admin_refresh_token');
    window.location.href = '/login';
}

export async function request<T>(
    path: string,
    options?: RequestInit,
): Promise<T> {
    const token = localStorage.getItem('admin_token');
    const url = `${BASE}/api/v1${path}`;
    const res = await fetch(url, {
        ...options,
        headers: {
            'Content-Type': 'application/json',
            ...(token ? { Authorization: `Bearer ${token}` } : {}),
            ...options?.headers,
        },
    });

    if (!res.ok) {
        if (res.status === 401) {
            const refreshed = await refreshToken();
            if (refreshed) {
                return request<T>(path, options);
            }
            clearAuth();
            throw new Error('认证已过期，请重新登录');
        }
        try {
            const body = await res.json();
            message.error(body.message ?? `请求失败 (${res.status})`);
            throw new Error(body.message ?? `HTTP ${res.status}`);
        } catch {
            message.error(`网络错误 (${res.status})`);
            throw new Error(`HTTP ${res.status}`);
        }
    }

    const body: ApiResponse<T> = await res.json();

    if (body.code !== 'SUCCESS') {
        message.error(body.message ?? '操作失败');
        throw new Error(body.message);
    }

    return body.data;
}
