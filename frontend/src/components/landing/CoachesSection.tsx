'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Star, Heart } from 'lucide-react';
import api from '@/lib/api';

type TeamMember = {
    name: string;
    specialization: string | null;
    branch_name: string | null;
};

const COACH_IMAGES = [
    'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800&auto=format&fit=crop',
    'https://images.unsplash.com/photo-1583465584501-1e96e62ddc6f?q=80&w=800&auto=format&fit=crop',
];

export default function CoachesSection() {
    const [team, setTeam] = React.useState<TeamMember[]>([]);

    React.useEffect(() => {
        api.get('/public/team').then((r) => setTeam(r.data)).catch(console.error);
    }, []);

    if (!team.length) return null;

    return (
        <section className="py-20 md:py-32 bg-[#FAFAFC] relative overflow-hidden text-neutral-900 border-t border-b border-neutral-100">
            <div className="absolute top-0 left-0 w-96 h-96 bg-blue-50 rounded-full blur-[100px] pointer-events-none -z-10" />
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-pink-50 rounded-full blur-[100px] pointer-events-none -z-10" />

            {/* Doodle */}
            <svg className="absolute top-40 right-10 w-16 h-16 text-pink-300 opacity-60 animate-pulse hidden md:block" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col sm:flex-row sm:items-end justify-between mb-16 md:mb-20 gap-6"
                >
                    <div className="max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-pink-100 mb-6 shadow-sm">
                            <Heart className="w-4 h-4 text-pink-500 fill-pink-500" />
                            <span className="text-sm font-bold text-pink-500 tracking-wide">
                                Meet the Mentors
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-900 tracking-tight leading-[1.05]">
                            Friendly coaches who <br className="hidden sm:block" />
                            <span className="text-[#0071E3] relative whitespace-nowrap">
                                truly care.
                                <svg className="absolute -bottom-2 left-0 w-full h-3 text-amber-300" viewBox="0 0 100 10" preserveAspectRatio="none">
                                    <path d="M0 5 Q 50 10 100 5" fill="transparent" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                                </svg>
                            </span>
                        </h2>
                    </div>
                    <Link
                        href="/team"
                        className="inline-flex items-center justify-center gap-2 text-[#0071E3] font-bold text-lg group bg-blue-50 px-8 py-4 rounded-full hover:bg-[#0071E3] hover:text-white transition-colors shadow-sm"
                    >
                        View All Coaches
                        <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12">
                    {team.slice(0, 3).map((coach, idx) => {
                        const image = COACH_IMAGES[idx % COACH_IMAGES.length];
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.6, ease: "easeOut" }}
                                className="group relative flex flex-col items-center sm:items-start"
                            >
                                <div className="aspect-[4/5] w-full rounded-[3rem] overflow-hidden bg-white shadow-md border-4 border-white mb-6 relative z-10">
                                    <img
                                        src={image}
                                        alt={coach.name}
                                        className="w-full h-full object-cover group-hover:scale-105 transition-all duration-700 ease-out"
                                    />
                                    {coach.specialization && (
                                        <div className="absolute top-4 right-4 z-20">
                                            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/95 backdrop-blur-md text-amber-600 text-xs font-bold uppercase rounded-full shadow-sm">
                                                <Star className="w-3 h-3 fill-amber-500" />
                                                {coach.specialization}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className="px-2 text-center sm:text-left w-full">
                                    <h3 className="font-extrabold text-2xl md:text-3xl text-neutral-900 mb-1">{coach.name}</h3>
                                    <p className="text-neutral-500 font-medium text-sm md:text-base">
                                        Mentoring kids at <span className="text-[#0071E3] font-bold">{coach.branch_name || 'Impact Academy'}</span>
                                    </p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}