'use client';

import React from 'react';
import Link from 'next/link';
import { Instagram, Youtube, Facebook, Phone, Mail, MapPin } from 'lucide-react';

const NAV_LINKS = [
    { label: 'About', href: '/about' },
    { label: 'Programs', href: '/programs' },
    { label: 'Team', href: '/team' },
    { label: 'Achievements', href: '/achievements' },
    { label: 'Branches', href: '/branches' },
    { label: 'Contact', href: '/contact' },
];

const PROGRAMS = ['Wushu', 'Gymnastics', 'Yoga', 'Self Defence', 'Fitness Training'];

export default function Footer() {
    return (
        <footer className="bg-[#1D1D1F] text-white">
            <div className="max-w-7xl mx-auto px-6 py-20">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="space-y-4">
                        <Link href="/" className="flex items-center gap-3">
                            <img src="/logo.png" alt="Impact Academy" className="w-8 h-8 object-contain brightness-200" />
                            <span className="font-black text-lg tracking-tighter">Impact Academy</span>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Building confident, disciplined, and strong individuals through martial arts, gymnastics, and fitness training.
                        </p>
                        <div className="flex gap-3 pt-2">
                            {[Instagram, Youtube, Facebook].map((Icon, i) => (
                                <a key={i} href="#" className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors">
                                    <Icon size={18} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Explore */}
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-6">Explore</h4>
                        <ul className="space-y-3">
                            {NAV_LINKS.map((l) => (
                                <li key={l.href}>
                                    <Link href={l.href} className="text-sm text-gray-400 hover:text-white transition-colors font-medium">{l.label}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Programs */}
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-6">Programs</h4>
                        <ul className="space-y-3">
                            {PROGRAMS.map((p) => (
                                <li key={p}>
                                    <Link href="/programs" className="text-sm text-gray-400 hover:text-white transition-colors font-medium">{p}</Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mb-6">Contact</h4>
                        <ul className="space-y-4">
                            <li className="flex items-center gap-3 text-sm text-gray-400">
                                <Phone size={16} className="text-[#0071E3]" /> +91 99999 99991
                            </li>
                            <li className="flex items-center gap-3 text-sm text-gray-400">
                                <Mail size={16} className="text-[#0071E3]" /> hello@impactacademy.in
                            </li>
                            <li className="flex items-start gap-3 text-sm text-gray-400">
                                <MapPin size={16} className="text-[#0071E3] mt-0.5" /> Indore, Madhya Pradesh
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
                    <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-gray-500">
                        © 2026 Impact Academy. All rights reserved.
                    </p>
                    <div className="flex gap-8">
                        {['Privacy Policy', 'Terms of Service'].map((link) => (
                            <Link key={link} href="#" className="text-[10px] font-bold uppercase tracking-widest text-gray-500 hover:text-white transition-colors">
                                {link}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
