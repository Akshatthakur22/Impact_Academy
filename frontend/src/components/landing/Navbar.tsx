'use client';

import React from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronRight } from 'lucide-react';

const NAV_LINKS = [
    { label: 'About', href: '/about' },
    { label: 'Programs', href: '/programs' },
    { label: 'Team', href: '/team' },
    { label: 'Achievements', href: '/achievements' },
    { label: 'Branches', href: '/branches' },
    { label: 'Contact', href: '/contact' },
];

export default function Navbar() {
    const [menuOpen, setMenuOpen] = React.useState(false);
    const [scrolled, setScrolled] = React.useState(false);

    React.useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled
                    ? 'bg-white/80 backdrop-blur-2xl border-b border-black/[0.06] shadow-sm'
                    : 'bg-transparent'
                }`}
        >
            <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform">
                    <img src="/logo.png" alt="Impact Academy" className="w-9 h-9 object-contain" />
                    <span className="font-black text-lg tracking-tighter">
                        Impact <span className="text-[#0071E3]">Academy</span>
                    </span>
                </Link>

                {/* Desktop */}
                <div className="hidden lg:flex items-center gap-8">
                    {NAV_LINKS.map((l) => (
                        <Link
                            key={l.href}
                            href={l.href}
                            className="text-[11px] font-black uppercase tracking-[0.15em] text-[#86868B] hover:text-[#1D1D1F] transition-colors"
                        >
                            {l.label}
                        </Link>
                    ))}
                </div>

                <div className="flex items-center gap-4">
                    <Link
                        href="/login"
                        className="hidden sm:block text-[11px] font-black uppercase tracking-widest text-[#86868B] hover:text-[#0071E3] transition-colors"
                    >
                        Login
                    </Link>
                    <Link
                        href="/enroll"
                        className="hidden sm:inline-flex px-6 py-2.5 text-[11px] font-black uppercase tracking-widest bg-[#0071E3] text-white rounded-full hover:shadow-xl hover:shadow-[#0071E3]/20 active:scale-95 transition-all"
                    >
                        Enroll Now
                    </Link>
                    <button
                        onClick={() => setMenuOpen(!menuOpen)}
                        className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/5 transition-colors"
                        aria-label="Menu"
                    >
                        {menuOpen ? <X size={20} /> : <Menu size={20} />}
                    </button>
                </div>
            </div>

            {/* Mobile */}
            <AnimatePresence>
                {menuOpen && (
                    <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
                        className="lg:hidden overflow-hidden bg-white/95 backdrop-blur-2xl border-t border-black/[0.06]"
                    >
                        <div className="px-6 py-6 space-y-1">
                            {NAV_LINKS.map((l) => (
                                <Link
                                    key={l.href}
                                    href={l.href}
                                    onClick={() => setMenuOpen(false)}
                                    className="flex items-center justify-between py-3 px-4 rounded-2xl font-bold text-sm text-[#1D1D1F] hover:bg-black/[0.03]"
                                >
                                    {l.label}
                                    <ChevronRight size={14} className="text-[#86868B]" />
                                </Link>
                            ))}
                            <div className="pt-4 grid grid-cols-2 gap-3">
                                <Link href="/enroll" onClick={() => setMenuOpen(false)} className="py-3 text-center text-xs font-black uppercase tracking-widest bg-[#0071E3] text-white rounded-2xl">
                                    Enroll Now
                                </Link>
                                <Link href="/login" onClick={() => setMenuOpen(false)} className="py-3 text-center text-xs font-black uppercase tracking-widest bg-black/5 text-[#1D1D1F] rounded-2xl">
                                    Login
                                </Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
}
