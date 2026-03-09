'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { apiClient } from '@/lib/api/client';
import { setToken } from '@/lib/auth/token';
import type { LoginCredentials, RegisterData, AuthResponse } from '../types';

export function useAuthActions() {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const router = useRouter();

    const login = async (credentials: LoginCredentials) => {
        setIsLoading(true);
        setError(null);
        
        try {
            const response = await apiClient.post<AuthResponse>('/auth/login', credentials);
            setToken(response.token);
            router.push('/dashboard');
            return response;
        } catch (err: any) {
            const message = err?.message || 'Login failed';
            setError(message);
            throw new Error(message);
        } finally {
            setIsLoading(false);
        }
    };

    const register = async (data: RegisterData) => {
        setIsLoading(true);
        setError(null);
        
        try {
            const response = await apiClient.post<AuthResponse>('/auth/register', data);
            setToken(response.token);
            router.push('/dashboard');
            return response;
        } catch (err: any) {
            const message = err?.message || 'Registration failed';
            setError(message);
            throw new Error(message);
        } finally {
            setIsLoading(false);
        }
    };

    const logout = () => {
        setToken('');
        router.push('/login');
    };

    return {
        login,
        register,
        logout,
        isLoading,
        error
    };
}
