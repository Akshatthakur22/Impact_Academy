'use client';

import { useState, useEffect, useCallback } from 'react';
import api from '@/lib/api';
import {
    DashboardSummary, DailySnapshot, actionItems,
    Student, Batch, Coach, Payment, Notification
} from '@/types';

// ── Dashboard Summary ───────────────────────────────
export function useDashboard(branchId: number | null = null) {
    const [data, setData] = useState<DashboardSummary | null>(null);
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async () => {
        try {
            setLoading(true);
            const params = branchId ? { branch_id: branchId } : {};
            const res = await api.get('/analytics/dashboard', { params });
            setData(res.data);
        } catch (err) {
            console.error('Dashboard fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [branchId]);

    useEffect(() => { fetch(); }, [fetch]);
    return { data, loading, refetch: fetch };
}

// ── Daily Snapshot ──────────────────────────────────
export function useDailySnapshot(branchId: number | null = null) {
    const [data, setData] = useState<DailySnapshot | null>(null);
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async () => {
        try {
            setLoading(true);
            const params = branchId ? { branch_id: branchId } : {};
            const res = await api.get('/analytics/daily-snapshot', { params });
            setData(res.data);
        } catch (err) {
            console.error('Snapshot fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [branchId]);

    useEffect(() => { fetch(); }, [fetch]);
    return { data, loading, refetch: fetch };
}

// ── Action Items ────────────────────────────────────
export function useActionItems(branchId: number | null = null) {
    const [data, setData] = useState<actionItems | null>(null);
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async () => {
        try {
            setLoading(true);
            const params = branchId ? { branch_id: branchId } : {};
            const res = await api.get('/analytics/action-items', { params });
            setData(res.data);
        } catch (err) {
            console.error('Action items fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [branchId]);

    useEffect(() => { fetch(); }, [fetch]);
    return { data, loading, refetch: fetch };
}

// ── Students ────────────────────────────────────────
export function useStudents(params?: Record<string, string | number | undefined>) {
    const [data, setData] = useState<{ total: number; students: Student[] }>({ total: 0, students: [] });
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async () => {
        try {
            setLoading(true);
            const filtered = Object.fromEntries(
                Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== '')
            );
            const res = await api.get('/students', { params: filtered });
            setData(res.data);
        } catch (err) {
            console.error('Students fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [JSON.stringify(params)]);

    useEffect(() => { fetch(); }, [fetch]);
    return { ...data, loading, refetch: fetch };
}

// ── Batches ─────────────────────────────────────────
export function useBatches(params?: Record<string, string | number | undefined>) {
    const [data, setData] = useState<{ total: number; batches: Batch[] }>({ total: 0, batches: [] });
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async () => {
        try {
            setLoading(true);
            const filtered = Object.fromEntries(
                Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== '')
            );
            const res = await api.get('/batches', { params: filtered });
            setData(res.data);
        } catch (err) {
            console.error('Batches fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [JSON.stringify(params)]);

    useEffect(() => { fetch(); }, [fetch]);
    return { ...data, loading, refetch: fetch };
}

// ── Coaches ─────────────────────────────────────────
export function useCoaches(params?: Record<string, string | number | undefined>) {
    const [data, setData] = useState<{ total: number; coaches: Coach[] }>({ total: 0, coaches: [] });
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async () => {
        try {
            setLoading(true);
            const filtered = Object.fromEntries(
                Object.entries(params || {}).filter(([, v]) => v !== undefined && v !== '')
            );
            const res = await api.get('/coaches', { params: filtered });
            setData(res.data);
        } catch (err) {
            console.error('Coaches fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [JSON.stringify(params)]);

    useEffect(() => { fetch(); }, [fetch]);
    return { ...data, loading, refetch: fetch };
}

// ── Notifications ───────────────────────────────────
export function useNotifications() {
    const [data, setData] = useState<{ total: number; unread_count: number; notifications: Notification[] }>({
        total: 0, unread_count: 0, notifications: [],
    });
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async () => {
        try {
            setLoading(true);
            const res = await api.get('/notifications');
            setData(res.data);
        } catch (err) {
            console.error('Notifications fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetch(); }, [fetch]);
    return { ...data, loading, refetch: fetch };
}

// ── Payments ────────────────────────────────────────
export function usePayments(studentId?: number) {
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(true);

    const fetch = useCallback(async () => {
        if (!studentId) return;
        try {
            setLoading(true);
            const res = await api.get(`/payments/student/${studentId}`);
            setPayments(res.data);
        } catch (err) {
            console.error('Payments fetch error:', err);
        } finally {
            setLoading(false);
        }
    }, [studentId]);

    useEffect(() => { fetch(); }, [fetch]);
    return { payments, loading, refetch: fetch };
}
