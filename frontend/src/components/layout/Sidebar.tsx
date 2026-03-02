'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import {
    HiOutlineHome, HiOutlineUsers, HiOutlineUserGroup, HiOutlineClipboardList,
    HiOutlineCurrencyRupee, HiOutlineChartBar, HiOutlineAcademicCap,
    HiOutlineCalendar, HiOutlineLogout, HiOutlineMenu, HiOutlineX,
} from 'react-icons/hi';

interface NavItem {
    label: string;
    href: string;
    icon: React.ReactNode;
}

const NAV_ITEMS: Record<string, NavItem[]> = {
    admin: [
        { label: 'Dashboard', href: '/admin', icon: <HiOutlineHome /> },
        { label: 'Students', href: '/admin/students', icon: <HiOutlineUsers /> },
        { label: 'Coaches', href: '/admin/coaches', icon: <HiOutlineAcademicCap /> },
        { label: 'Batches', href: '/admin/batches', icon: <HiOutlineUserGroup /> },
        { label: 'Attendance', href: '/admin/attendance', icon: <HiOutlineClipboardList /> },
        { label: 'Payments', href: '/admin/payments', icon: <HiOutlineCurrencyRupee /> },
        { label: 'Analytics', href: '/admin/analytics', icon: <HiOutlineChartBar /> },
    ],
    coach: [
        { label: 'Dashboard', href: '/coach', icon: <HiOutlineHome /> },
        { label: 'Attendance', href: '/coach/attendance', icon: <HiOutlineClipboardList /> },
        { label: 'My Batches', href: '/coach/batches', icon: <HiOutlineUserGroup /> },
    ],
    parent: [
        { label: 'Dashboard', href: '/parent', icon: <HiOutlineHome /> },
        { label: 'Attendance', href: '/parent/attendance', icon: <HiOutlineCalendar /> },
        { label: 'Payments', href: '/parent/payments', icon: <HiOutlineCurrencyRupee /> },
    ],
};

export default function Sidebar() {
    const { user, logout } = useAuth();
    const pathname = usePathname();
    const [isCollapsed, setIsCollapsed] = useState(false);

    if (!user) return null;

    const items = NAV_ITEMS[user.role] || [];

    return (
        <>
            {/* Mobile toggle */}
            <button
                onClick={() => setIsCollapsed(!isCollapsed)}
                className="fixed top-4 left-4 z-50 lg:hidden bg-[var(--color-dark-800)] border border-[var(--color-dark-600)] p-2 rounded-lg text-gray-400 hover:text-white cursor-pointer"
            >
                {isCollapsed ? <HiOutlineX size={20} /> : <HiOutlineMenu size={20} />}
            </button>

            {/* Sidebar */}
            <aside
                className={`
          fixed left-0 top-0 h-screen bg-[var(--color-dark-800)] border-r border-[var(--color-dark-600)]
          flex flex-col z-40 transition-all duration-300
          ${isCollapsed ? 'w-64 translate-x-0' : '-translate-x-full lg:translate-x-0 lg:w-64'}
        `}
            >
                <Link href="/" className="flex items-center gap-3 px-6 py-5 border-b border-[var(--color-dark-600)]">
                    <img src="/logo.png" alt="Impact Academy Logo" className="w-10 h-10 object-contain" />
                    <div>
                        <h1 className="text-sm font-bold text-white">Impact Academy</h1>
                        <p className="text-[10px] text-gray-500 uppercase tracking-widest">{user.role} panel</p>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
                    {items.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                onClick={() => setIsCollapsed(false)}
                                className={`
                  flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all duration-200
                  ${isActive
                                        ? 'bg-[var(--color-neon-green)]/10 text-[var(--color-neon-green)] border border-[var(--color-neon-green)]/20'
                                        : 'text-gray-400 hover:text-white hover:bg-[var(--color-dark-700)]'
                                    }
                `}
                            >
                                <span className="text-lg">{item.icon}</span>
                                {item.label}
                            </Link>
                        );
                    })}
                </nav>

                {/* User Info & Logout */}
                <div className="px-4 py-4 border-t border-[var(--color-dark-600)]">
                    <div className="flex items-center gap-3 px-2 mb-3">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--color-neon-green)] to-[var(--color-neon-cyan)] flex items-center justify-center">
                            <span className="text-xs font-bold text-[var(--color-dark-900)]">{user.name.charAt(0).toUpperCase()}</span>
                        </div>
                        <div className="min-w-0">
                            <p className="text-sm font-medium text-white truncate">{user.name}</p>
                            <p className="text-[10px] text-gray-500 truncate">{user.email}</p>
                        </div>
                    </div>
                    <button
                        onClick={logout}
                        className="flex items-center gap-2 w-full px-4 py-2 rounded-lg text-sm text-gray-400 hover:text-[var(--color-danger)] hover:bg-[var(--color-danger)]/10 transition-all cursor-pointer"
                    >
                        <HiOutlineLogout size={18} />
                        Sign Out
                    </button>
                </div>
            </aside>
        </>
    );
}
