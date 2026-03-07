'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import api from '@/lib/api';

type Program = {
    id: number;
    name: string;
    slug: string;
    short_desc: string | null;
    icon_name: string | null;
    age_group: string | null;
};

// Map programs to high-energy unsplash images
const PROGRAM_IMAGES: Record<string, string> = {
    'Wushu': 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    'Gymnastics': 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?q=80&w=800&auto=format&fit=crop',
    'Yoga': 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    'Self Defence': 'https://images.unsplash.com/photo-1525642468305-6490656641ab?q=80&w=800&auto=format&fit=crop',
    'Fitness Training': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
};

export default function ProgramsSection() {
    const [programs, setPrograms] = React.useState<Program[]>([]);

    React.useEffect(() => {
        api.get('/public/programs').then((r) => setPrograms(r.data)).catch(console.error);
    }, []);

    if (!programs.length) return null;

    return (
        <section className="py-16 md:py-24 bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                    <div>
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-5xl font-black text-[#1D1D1F] tracking-tighter uppercase"
                        >
                            Programs For <br className="hidden md:block" /> Every Age.
                        </motion.h2>
                        <div className="md:hidden text-xs font-bold uppercase tracking-widest text-gray-500 mt-4 mb-2">
                            Swipe to explore →
                        </div>
                    </div>
                </div>
            </div>

            {/* Swipeable container for mobile, Grid for desktop */}
            <div className="w-full pl-6 md:px-6 max-w-7xl mx-auto">
                <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth hide-scrollbar pb-8 pr-6 md:pr-0">
                    {programs.map((p, idx) => {
                        const bgImage = PROGRAM_IMAGES[p.name] || 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop';

                        return (
                            <motion.div
                                key={p.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className="group relative min-w-[240px] sm:min-w-[260px] md:min-w-0 flex-shrink-0 snap-start rounded-[2rem] overflow-hidden bg-[#1D1D1F] aspect-[3/4] md:aspect-[4/5] shadow-sm hover:shadow-2xl transition-all duration-300"
                            >
                                <img
                                    src={bgImage}
                                    alt={p.name}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 ease-[cubic-bezier(0.25,1,0.5,1)]"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                                <div className="absolute inset-x-0 bottom-0 p-6 md:p-8 flex flex-col justify-end">
                                    {p.age_group && (
                                        <span className="inline-block w-max px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase tracking-widest text-white mb-3">
                                            {p.age_group}
                                        </span>
                                    )}
                                    <h3 className="text-2xl md:text-3xl font-black text-white uppercase tracking-tight mb-2">
                                        {p.name}
                                    </h3>

                                    <div className="h-0 opacity-0 group-hover:h-auto group-hover:opacity-100 group-hover:mt-4 transition-all duration-300 overflow-hidden hidden md:block">
                                        <Link
                                            href={`/enroll?program=${p.slug}`}
                                            className="inline-flex items-center gap-2 w-full py-4 justify-center bg-[#0071E3] text-white font-black text-xs uppercase tracking-widest rounded-xl hover:bg-[#005bb5] transition-colors"
                                        >
                                            Enroll Now <ArrowRight size={14} />
                                        </Link>
                                    </div>

                                    {/* Mobile always visible CTA */}
                                    <div className="md:hidden mt-4">
                                        <Link
                                            href={`/enroll?program=${p.slug}`}
                                            className="inline-flex items-center gap-2 text-white text-sm font-black uppercase tracking-widest"
                                        >
                                            Enroll Now <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>

            <style jsx global>{`
                .hide-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .hide-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
            `}</style>
        </section>
    );
}
