'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { usePathname } from 'next/navigation';
import { LucideIcon, Home, Users, CreditCard, User, LayoutGrid, LogOut, Bell } from 'lucide-react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { useNotifications } from '@/hooks/useData';

interface NavItem {
    icon: LucideIcon;
    label: string;
    href: string;
}

// Create a context for mobile navigation visibility
const MobileNavContext = React.createContext<{
    hideMobileNav: boolean;
    setHideMobileNav: (hide: boolean) => void;
}>({
    hideMobileNav: false,
    setHideMobileNav: () => {},
});

export const useMobileNav = () => React.useContext(MobileNavContext);

const NAVIGATION_MAP: Record<string, NavItem[]> = {
    admin: [
        { icon: LayoutGrid, label: 'Dash', href: '/admin' },
        { icon: Users, label: 'Academy', href: '/admin/students' },
        { icon: CreditCard, label: 'Finance', href: '/admin/payments' },
        { icon: Bell, label: 'Enrollments', href: '/admin/enrollments' },
        { icon: User, label: 'Account', href: '/profile' },
    ],
    coach: [
        { icon: Home, label: 'Home', href: '/coach' },
        { icon: Users, label: 'Batches', href: '/coach/batches' },
        { icon: LayoutGrid, label: 'Roster', href: '/coach/attendance' },
        { icon: User, label: 'Me', href: '/profile' },
    ],
    parent: [
        { icon: Home, label: 'Home', href: '/parent' },
        { icon: LayoutGrid, label: 'Status', href: '/parent/attendance' },
        { icon: CreditCard, label: 'Pay', href: '/parent/payments' },
        { icon: User, label: 'Setup', href: '/profile' },
    ],
};

export default function MobileLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const { user, logout } = useAuth();
    const [showProfileMenu, setShowProfileMenu] = React.useState(false);
    const [hideMobileNav, setHideMobileNav] = React.useState(false);
    const navItems = user ? NAVIGATION_MAP[user.role] || [] : [];
    const { unread_count } = useNotifications();
    const menuRef = React.useRef<HTMLDivElement>(null);

    React.useEffect(() => {
        function handleClickOutside(event: MouseEvent | TouchEvent) {
            if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
                setShowProfileMenu(false);
            }
        }
        if (showProfileMenu) {
            document.addEventListener('mousedown', handleClickOutside);
            document.addEventListener('touchstart', handleClickOutside);
        }
        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('touchstart', handleClickOutside);
        };
    }, [showProfileMenu]);

    return (
        <MobileNavContext.Provider value={{ hideMobileNav, setHideMobileNav }}>
            <div className="apple-canvas flex flex-col transition-colors duration-500">
                {/* Header: Translucent Blur */}
                <header className="fixed top-0 left-0 right-0 z-50 bg-white/70 backdrop-blur-3xl border-b border-black/[0.05] safe-area-top">
                    <div className="flex h-16 items-center justify-between px-6">
                        <Link href="/" className="flex items-center gap-2">
                            <img src="/logo.png" alt="Impact Academy Logo" className="h-8 w-8 object-contain" />
                            <span className="text-lg font-bold tracking-tight text-[#1D1D1F]">Impact Academy</span>
                        </Link>
                        <div className="flex items-center gap-4">
                            {user?.role === 'parent' && (
                                <Link href="/parent/notifications" className="relative p-2 active:scale-95 transition-transform">
                                    <Bell size={20} className="text-[#1D1D1F]" />
                                    {unread_count > 0 && (
                                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-white" />
                                    )}
                                </Link>
                            )}
                            <div className="relative" ref={menuRef}>
                                <button
                                    onClick={() => setShowProfileMenu(!showProfileMenu)}
                                    className="h-9 w-9 rounded-full bg-apple-canvas flex items-center justify-center border border-apple-divider active:scale-90 transition-transform cursor-pointer"
                                >
                                    <User size={18} className="text-apple-secondary" />
                                </button>

                                <AnimatePresence>
                                    {showProfileMenu && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                                            className="absolute right-0 mt-3 w-48 py-2 bg-white/90 backdrop-blur-2xl rounded-[20px] border border-black/[0.05] shadow-liquid overflow-hidden origin-top-right z-50"
                                        >
                                            <div className="px-4 py-2 border-b border-apple-divider mb-1">
                                                <p className="text-[10px] font-black uppercase tracking-widest text-apple-secondary">Signed in as</p>
                                                <p className="text-xs font-bold text-[#1D1D1F] truncate">{user?.name}</p>
                                            </div>

                                            <button
                                                onClick={() => logout()}
                                                className="w-full flex items-center gap-3 px-4 py-2.5 text-sm font-bold text-red-500 hover:bg-red-50 transition-colors text-left"
                                            >
                                                <LogOut size={16} />
                                                Logout
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </div>
                </header>

                {/* Main Surface: Soft Transitions */}
                <main className="flex-1 px-4 py-20 pb-28 min-h-screen">
                    <AnimatePresence mode="wait" initial={false}>
                        <motion.div
                            key={pathname}
                            initial={{ opacity: 0, y: 15, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.02, filter: 'blur(10px)' }}
                            transition={{
                                type: 'spring',
                                stiffness: 260,
                                damping: 20,
                            }}
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </main>

                {/* Navigation: The Liquid Glass Bar */}
                <AnimatePresence>
                    {!hideMobileNav && (
                        <motion.nav
                            initial={{ y: 0 }}
                            exit={{ y: 100 }}
                            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                            className="fixed bottom-0 left-0 right-0 z-50 px-4 pb-[env(safe-area-inset-bottom,16px)]"
                        >
                            <div className="mx-auto max-w-lg mb-4 h-16 rounded-[28px] bg-white/80 backdrop-blur-2xl border border-black/[0.03] shadow-liquid flex items-center justify-around px-2">
                                {navItems.map((item) => {
                                    const isActive = pathname === item.href;
                                    const Icon = item.icon;

                                    return (
                                        <Link
                                            key={item.href}
                                            href={item.href}
                                            className="relative flex h-full items-center justify-center px-4"
                                        >
                                            <div className={`flex flex-col items-center gap-1 transition-all duration-300 ${isActive ? 'scale-110' : 'opacity-40 hover:opacity-100'
                                                }`}>
                                                <Icon
                                                    size={22}
                                                    strokeWidth={isActive ? 2.5 : 2}
                                                    className={isActive ? 'text-apple-accent' : 'text-apple-secondary'}
                                                />
                                                <span className={`text-[9px] font-bold uppercase tracking-wider ${isActive ? 'text-apple-accent' : 'text-apple-secondary'
                                                    }`}>
                                                    {item.label}
                                                </span>
                                            </div>
                                            {isActive && (
                                                <motion.div
                                                    layoutId="current-nav-indicator"
                                                    className="absolute -top-1 h-1 w-6 bg-apple-accent rounded-full"
                                                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                                                />
                                            )}
                                        </Link>
                                    );
                                })}
                            </div>
                        </motion.nav>
                    )}
                </AnimatePresence>
            </div>
        </MobileNavContext.Provider>
    );
}
