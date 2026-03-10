'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu,
    X,
    ChevronRight,
    Phone,
    Mail,
    MapPin,
    Instagram,
    Youtube,
    Facebook,
} from 'lucide-react';

const NAV_LINKS = [
    { label: 'About', href: '/about' },
    { label: 'Programs', href: '/programs' },
    { label: 'Team', href: '/team' },
    { label: 'Achievements', href: '/achievements' },
    { label: 'Branches', href: '/branches' },
    { label: 'Contact', href: '/contact' },
];

export default function PublicLayout({ children }: { children: React.ReactNode }) {
    const pathname = usePathname();
    const [menuOpen, setMenuOpen] = React.useState(false);

    return (
        <div className="min-h-screen bg-white text-[#1D1D1F] overflow-x-hidden selection:bg-[#0071E3] selection:text-white">
            {/* ═══ NAVBAR ═══ */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-2xl border-b border-black/[0.06]">
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform">
                        <img src="/logo.png" alt="Impact Academy" className="w-9 h-9 object-contain" />
                        <span className="font-black text-lg tracking-tighter">
                            Impact <span className="text-[#0071E3]">Academy</span>
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <div className="hidden lg:flex items-center gap-8">
                        {NAV_LINKS.map((l) => (
                            <Link
                                key={l.href}
                                href={l.href}
                                className={`text-[11px] font-black uppercase tracking-[0.15em] transition-colors ${pathname === l.href
                                    ? 'text-[#0071E3]'
                                    : 'text-[#86868B] hover:text-[#1D1D1F]'
                                    }`}
                            >
                                {l.label}
                            </Link>
                        ))}
                    </div>

                    <div className="flex items-center gap-4">
                        <Link
                            href="/enroll"
                            className="hidden sm:inline-flex px-6 py-2.5 text-xs font-black uppercase tracking-widest bg-[#0071E3] text-white rounded-full hover:shadow-xl hover:shadow-[#0071E3]/20 active:scale-95 transition-all"
                        >
                            Enroll Now
                        </Link>
                        <Link
                            href="/login"
                            className="hidden sm:inline-flex text-xs font-black uppercase tracking-widest text-[#86868B] hover:text-[#0071E3] transition-colors"
                        >
                            Login
                        </Link>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setMenuOpen(!menuOpen)}
                            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl hover:bg-black/5 transition-colors"
                            aria-label="Toggle menu"
                        >
                            {menuOpen ? <X size={20} /> : <Menu size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {menuOpen && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
                            className="lg:hidden overflow-hidden border-t border-black/[0.06] bg-white/95 backdrop-blur-2xl"
                        >
                            <div className="px-6 py-6 space-y-1">
                                {NAV_LINKS.map((l) => (
                                    <Link
                                        key={l.href}
                                        href={l.href}
                                        onClick={() => setMenuOpen(false)}
                                        className={`flex items-center justify-between py-3 px-4 rounded-2xl font-bold text-sm ${pathname === l.href
                                            ? 'bg-[#0071E3]/5 text-[#0071E3]'
                                            : 'text-[#1D1D1F] hover:bg-black/[0.03]'
                                            }`}
                                    >
                                        {l.label}
                                        <ChevronRight size={14} className="text-[#86868B]" />
                                    </Link>
                                ))}
                                <div className="pt-4 flex gap-3">
                                    <Link
                                        href="/enroll"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex-1 py-3 text-center text-xs font-black uppercase tracking-widest bg-[#0071E3] text-white rounded-2xl"
                                    >
                                        Enroll Now
                                    </Link>
                                    <Link
                                        href="/login"
                                        onClick={() => setMenuOpen(false)}
                                        className="flex-1 py-3 text-center text-xs font-black uppercase tracking-widest bg-black/5 text-[#1D1D1F] rounded-2xl"
                                    >
                                        Login
                                    </Link>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </nav>

            {/* ═══ PAGE CONTENT ═══ */}
            <main className="pt-16">{children}</main>

            {/* ═══ FOOTER ═══ */}
           <footer className="bg-[#1D1D1F] text-white">

  <div className="max-w-6xl mx-auto px-6 py-16">

    {/* Top Section */}
    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">

      {/* Brand */}
      <div className="max-w-sm space-y-4">
        <Link href="/" className="flex items-center gap-3">

          <img
            src="/logo.png"
            alt="Impact Academy"
            className="w-8 h-8 object-contain brightness-200"
          />

          <span className="font-semibold text-lg tracking-tight">
            Impact Academy
          </span>

        </Link>

        <p className="text-sm text-gray-400 leading-relaxed">
          Building confident, disciplined, and strong individuals through
          martial arts, gymnastics, yoga, and fitness training.
        </p>
      </div>

      {/* Important Links */}
      <div className="flex flex-col sm:flex-row gap-6 text-sm">

        <Link
          href="/privacy"
          className="text-gray-400 hover:text-white transition-colors"
        >
          Privacy Policy
        </Link>

        <Link
          href="/terms"
          className="text-gray-400 hover:text-white transition-colors"
        >
          Terms of Service
        </Link>

        <Link
          href="/contact"
          className="text-gray-400 hover:text-white transition-colors"
        >
          Contact
        </Link>

      </div>

    </div>

    {/* Bottom Bar */}
    <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">

      <p>
        © {new Date().getFullYear()} Impact Academy. All rights reserved.
      </p>

      <a
        href="https://github.com/Akshatthakur22"
        target="_blank"
        className="hover:text-white transition-colors"
      >
        Developed by Akshat
      </a>

    </div>

  </div>

</footer>
        </div>
    );
}
