'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Notification } from '@/types';
import { Bell } from 'lucide-react';

interface NotificationItemProps {
    notification: Notification;
    onMarkRead: (id: number) => void;
    idx?: number;
}

export const NotificationItem = React.memo(({ notification, onMarkRead, idx = 0 }: NotificationItemProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            onClick={() => !notification.is_read && onMarkRead(notification.id)}
            className={`apple-card p-4 flex gap-4 items-start ${!notification.is_read ? 'cursor-pointer transition-transform active:scale-95 ring-1 ring-[var(--color-apple-accent)] shadow-[0_4px_12px_rgba(0,122,255,0.1)]' : 'opacity-70 border border-apple-divider'}`}
        >
            <div className={`mt-1 flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${!notification.is_read ? 'bg-[var(--color-apple-accent)] text-white shadow-md' : 'bg-gray-100 text-apple-secondary'}`}>
                <Bell size={18} />
            </div>
            <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                    <h4 className="font-bold text-[#1D1D1F] text-sm truncate">{notification.title}</h4>
                    {!notification.is_read && (
                        <span className="w-2 h-2 rounded-full bg-[var(--color-apple-accent)] flex-shrink-0" />
                    )}
                </div>
                <p className="text-xs text-apple-secondary leading-relaxed">{notification.message}</p>
                <div className="text-[9px] font-black text-apple-secondary uppercase tracking-widest mt-2 opacity-60">
                    {new Date(notification.created_at || Date.now()).toLocaleDateString(undefined, {
                        month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit'
                    })}
                </div>
            </div>
        </motion.div>
    );
});

NotificationItem.displayName = 'NotificationItem';
export default NotificationItem;
