'use client';

import React from 'react';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/hooks/useData';
import { getGreeting } from '@/lib/utils';
import { HiOutlineBell } from 'react-icons/hi';

export default function Topbar() {
    const { user } = useAuth();
    const { unread_count } = useNotifications();

    if (!user) return null;

    return (
        <header className="h-16 bg-[var(--color-dark-800)]/80 backdrop-blur-md border-b border-[var(--color-dark-600)] flex items-center justify-between px-6 sticky top-0 z-30">
            <div>
                <h2 className="text-lg font-semibold text-white">{getGreeting()}, <span className="text-[var(--color-neon-green)]">{user.name.split(' ')[0]}</span></h2>
                <p className="text-xs text-gray-500">Welcome to your dashboard</p>
            </div>

            <div className="flex items-center gap-4">
                {/* Notifications Bell */}
                <button className="relative p-2 rounded-lg hover:bg-[var(--color-dark-700)] transition-colors cursor-pointer">
                    <HiOutlineBell size={20} className="text-gray-400" />
                    {unread_count > 0 && (
                        <span className="absolute top-1 right-1 w-4 h-4 bg-[var(--color-neon-green)] text-[var(--color-dark-900)] text-[10px] font-bold rounded-full flex items-center justify-center">
                            {unread_count > 9 ? '9+' : unread_count}
                        </span>
                    )}
                </button>

                {/* Role Badge */}
                <span className="hidden sm:inline-flex items-center px-3 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-[var(--color-neon-green)]/10 text-[var(--color-neon-green)] border border-[var(--color-neon-green)]/20">
                    {user.role}
                </span>
            </div>
        </header>
    );
}
