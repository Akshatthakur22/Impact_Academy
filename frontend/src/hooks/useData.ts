'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import {
    DashboardSummary, DailySnapshot, actionItems,
    Student, Batch, Coach, Payment, Notification
} from '@/types';

const memoryCache = new Map<string, { data: any; timestamp: number }>();
const promiseCache = new Map<string, Promise<any>>();
const CACHE_TTL = 60 * 1000; // 60 seconds

export async function sharedFetchWithCache(endpoint: string, params?: any, force = false) {
    const key = endpoint + JSON.stringify(params || {});
    const currentCached = memoryCache.get(key);
    const isCurrentCacheValid = currentCached !== undefined && (Date.now() - currentCached.timestamp < CACHE_TTL);

    if (!force && isCurrentCacheValid) {
        return { data: currentCached.data };
    }

    let requestPromise = promiseCache.get(key);
    if (!requestPromise || force) {
        requestPromise = api.get(endpoint, { params });
        promiseCache.set(key, requestPromise);
        requestPromise.finally(() => {
            if (promiseCache.get(key) === requestPromise) {
                promiseCache.delete(key);
            }
        });
    }

    const res = await requestPromise;
    memoryCache.set(key, { data: res.data, timestamp: Date.now() });
    return res;
}

function useApiData<T>(endpoint: string, params?: any, defaultData: any = null) {
    // Generate cache key
    const key = endpoint + JSON.stringify(params || {});

    // Try to get valid cache immediately (render time) // Phase 1
    const cached = memoryCache.get(key);
    const hasValidCache = cached !== undefined && (Date.now() - cached.timestamp < CACHE_TTL);

    // If cache valid, initialize data directly so no skeleton loading flash occurs.
    const [data, setData] = useState<T>(hasValidCache ? cached.data : defaultData);
    const [loading, setLoading] = useState(!hasValidCache);

    const fetch = useCallback(async (force = false) => {
        const currentCached = memoryCache.get(key);
        const isCurrentCacheValid = currentCached !== undefined && (Date.now() - currentCached.timestamp < CACHE_TTL);

        // Standard fetch skip logic if cache hit and not forcefully refetching.
        if (!force && isCurrentCacheValid) {
            setData(currentCached.data);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);

            // Phase 2: Deduplicate requests if one is currently inflight
            let requestPromise = promiseCache.get(key);

            if (!requestPromise || force) {
                requestPromise = api.get(endpoint, { params });
                promiseCache.set(key, requestPromise);
                requestPromise.finally(() => {
                    // Only remove if this exact promise is still the one in cache
                    if (promiseCache.get(key) === requestPromise) {
                        promiseCache.delete(key);
                    }
                });
            }

            const res = await requestPromise;
            // Ensure memoryCache is populated only once it successfully resolves
            memoryCache.set(key, { data: res.data, timestamp: Date.now() });
            setData(res.data);
        } catch (err) {
            console.error(`${endpoint} fetch error:`, err);
        } finally {
            setLoading(false);
        }
    }, [key, endpoint, JSON.stringify(params)]);

    useEffect(() => {
        fetch();
    }, [fetch]);

    return { data, loading, refetch: () => fetch(true) };
}

// ── Dashboard Summary ───────────────────────────────
export function useDashboard(branchId: number | null = null) {
    const params = branchId ? { branch_id: branchId } : {};
    const { data, loading, refetch } = useApiData<DashboardSummary | null>('/analytics/dashboard', params, null);
    return { data, loading, refetch };
}

// ── Daily Snapshot ──────────────────────────────────
export function useDailySnapshot(branchId: number | null = null) {
    const params = branchId ? { branch_id: branchId } : {};
    const { data, loading, refetch } = useApiData<DailySnapshot | null>('/analytics/daily-snapshot', params, null);
    return { data, loading, refetch };
}

// ── Action Items ────────────────────────────────────
export function useActionItems(branchId: number | null = null) {
    const params = branchId ? { branch_id: branchId } : {};
    const { data, loading, refetch } = useApiData<actionItems | null>('/analytics/action-items', params, null);
    return { data, loading, refetch };
}

// ── Students ────────────────────────────────────────
export function useStudents(params?: Record<string, string | number | undefined>) {
    const filtered = Object.fromEntries(
        Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== '')
    );
    const { data, loading, refetch } = useApiData<{ total: number; students: Student[] }>(
        '/students', filtered, { total: 0, students: [] }
    );
    return { ...data, loading, refetch };
}

// ── Batches ─────────────────────────────────────────
export function useBatches(params?: Record<string, string | number | undefined>) {
    const filtered = Object.fromEntries(
        Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== '')
    );
    const { data, loading, refetch } = useApiData<{ total: number; batches: Batch[] }>(
        '/batches', filtered, { total: 0, batches: [] }
    );
    return { ...data, loading, refetch };
}

// ── Coaches ─────────────────────────────────────────
export function useCoaches(params?: Record<string, string | number | undefined>) {
    const filtered = Object.fromEntries(
        Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== '')
    );
    const { data, loading, refetch } = useApiData<{ total: number; coaches: Coach[] }>(
        '/coaches', filtered, { total: 0, coaches: [] }
    );
    return { ...data, loading, refetch };
}

// ── Notifications ───────────────────────────────────
export function useNotifications() {
    const { data, loading, refetch } = useApiData<{ total: number; unread_count: number; notifications: Notification[] }>(
        '/notifications', {}, { total: 0, unread_count: 0, notifications: [] }
    );
    return { ...data, loading, refetch };
}

// ── Payments ────────────────────────────────────────
export function usePayments(studentId?: number) {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async (force = false) => {
        if (!studentId) return;
        const key = `/payments/student/${studentId}`;
        const currentCached = memoryCache.get(key);
        const isCurrentCacheValid = currentCached !== undefined && (Date.now() - currentCached.timestamp < CACHE_TTL);

        if (!force && isCurrentCacheValid) {
            setPayments(currentCached.data);
            setLoading(false);
            return;
        }

        try {
            setLoading(true);

            let requestPromise = promiseCache.get(key);

            if (!requestPromise || force) {
                requestPromise = api.get(key);
                promiseCache.set(key, requestPromise);
                requestPromise.finally(() => {
                    if (promiseCache.get(key) === requestPromise) {
                        promiseCache.delete(key);
                    }
                });
            }

            const res = await requestPromise;
            memoryCache.set(key, { data: res.data, timestamp: Date.now() });
            setPayments(res.data);
        } catch (err) {
            console.error('Payments fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [studentId]);

    useEffect(() => { fetch(); }, [fetch]);
    return { payments, loading, refetch: () => fetch(true) };
}

