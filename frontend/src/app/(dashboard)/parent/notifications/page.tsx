'use client';

import React, { useState, useEffect } from 'react';
import { useNotifications } from '@/hooks/useData';
import Loader from '@/components/ui/Loader';
import NotificationItem from '@/components/notifications/NotificationItem';
import api from '@/lib/api';
import { Notification } from '@/types';

export default function NotificationsPage() {
    const { notifications, loading, refetch } = useNotifications();
    const [localNotifs, setLocalNotifs] = useState<Notification[]>([]);

    useEffect(() => {
        setLocalNotifs(notifications || []);
    }, [notifications]);

    const handleMarkRead = async (id: number) => {
        setLocalNotifs(prev => prev.map(n => n.id === id ? { ...n, is_read: true } : n));
        try {
            await api.patch(`/notifications/${id}/read`);
            // Optimistic update assumes success, but we can refetch just to sync
            refetch();
        } catch (error) {
            console.error('Failed to mark as read', error);
            // Revert state
            setLocalNotifs(notifications || []);
        }
    };

    if (loading) return (
        <div className="flex h-[60vh] items-center justify-center">
            <Loader size="lg" />
        </div>
    );

    return (
        <div className="space-y-6 pb-20">
            <div className="px-1">
                <h1 className="text-3xl font-black tracking-tight text-[#1D1D1F]">Inbox</h1>
                <p className="text-sm font-bold text-apple-secondary uppercase tracking-widest mt-1">Updates & Alerts</p>
            </div>

            <div className="space-y-3">
                {localNotifs.length > 0 ? (
                    localNotifs.map((n, idx) => (
                        <NotificationItem
                            key={n.id}
                            notification={n}
                            onMarkRead={handleMarkRead}
                            idx={idx}
                        />
                    ))
                ) : (
                    <div className="text-center py-20 bg-apple-canvas rounded-2xl border border-dashed border-apple-divider">
                        <p className="text-apple-secondary font-bold text-[10px] uppercase tracking-widest">No notifications just yet</p>
                    </div>
                )}
            </div>
        </div>
    );
}
