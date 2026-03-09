'use client';

import { useState, useEffect } from 'react';
import { apiClient } from '@/lib/api/client';

export function useDashboardData() {
    const [data, setData] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                setIsLoading(true);
                const response = await apiClient.get<any>('/dashboard');
                setData(response);
            } catch (err: any) {
                setError(err?.message || 'Failed to fetch dashboard data');
            } finally {
                setIsLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    return { data, isLoading, error };
}
