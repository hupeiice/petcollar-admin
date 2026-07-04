import { createContext, useState, useEffect, ReactNode } from 'react';
import { request } from '../api/client';

interface LoginResponse {
    token: string;
    expiresAt: string;
}

interface AuthContextType {
    token: string | null;
    isAuthenticated: boolean;
    login: (username: string, password: string) => Promise<void>;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
    token: null,
    isAuthenticated: false,
    login: async () => {},
    logout: () => {},
});

export function AuthProvider({ children }: { children: ReactNode }) {
    const [token, setToken] = useState<string | null>(() =>
        localStorage.getItem('admin_token')
    );

    useEffect(() => {
        if (token) {
            localStorage.setItem('admin_token', token);
        } else {
            localStorage.removeItem('admin_token');
        }
    }, [token]);

    const login = async (username: string, password: string) => {
        const data = await request<LoginResponse>('/admin/login', {
            method: 'POST',
            body: JSON.stringify({ username, password }),
        });
        setToken(data.token);
    };

    const logout = () => {
        setToken(null);
        localStorage.removeItem('admin_token');
        localStorage.removeItem('admin_refresh_token');
    };

    return (
        <AuthContext.Provider value={{ token, isAuthenticated: !!token, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
}
