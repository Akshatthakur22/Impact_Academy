'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import api from '@/lib/api';

type TeamMember = {
    name: string;
    specialization: string | null;
    branch_name: string | null;
};

// Trustworthy, professional sports portraits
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
        <section className="py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col sm:flex-row justify-between items-end mb-12 gap-6">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-black text-[#1D1D1F] tracking-tighter uppercase"
                        >
                            Trusted By <br className="md:hidden" /> Parents.
                        </motion.h2>
                    </div>
                    <Link href="/team" className="hidden sm:inline-flex items-center gap-2 px-6 py-3 bg-[#F5F5F7] text-[#1D1D1F] rounded-full text-xs font-black uppercase tracking-widest hover:bg-gray-200 transition-colors">
                        View Full Team <ArrowRight size={14} />
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6">
                    {team.slice(0, 3).map((coach, idx) => {
                        const image = COACH_IMAGES[idx % COACH_IMAGES.length];
                        return (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className="group relative aspect-[3/4] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-black"
                            >
                                <img
                                    src={image}
                                    alt={coach.name}
                                    className="w-full h-full object-cover filter grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                                />
                                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black via-black/80 to-transparent p-4 md:p-6 pb-4 md:pb-6 pt-16">
                                    <h3 className="font-black text-lg md:text-2xl text-white uppercase tracking-tight">{coach.name}</h3>
                                    {coach.specialization && (
                                        <p className="text-[10px] md:text-xs font-medium text-gray-300 uppercase tracking-widest mt-1">{coach.specialization}</p>
                                    )}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                <div className="mt-8 text-center sm:hidden">
                    <Link href="/team" className="inline-flex items-center justify-center w-full gap-2 px-6 py-4 bg-[#F5F5F7] text-[#1D1D1F] rounded-full text-xs font-black uppercase tracking-widest active:scale-95 transition-transform">
                        View Full Team <ArrowRight size={14} />
                    </Link>
                </div>
            </div>
        </section>
    );
}
