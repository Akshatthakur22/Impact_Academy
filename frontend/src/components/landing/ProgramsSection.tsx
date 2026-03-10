'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Activity, HandHeart, ShieldCheck } from 'lucide-react';
import api from '@/lib/api';

type Program = {
    id: number;
    name: string;
    slug: string;
    short_desc: string | null;
    icon_name: string | null;
    age_group: string | null;
};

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
        <section className="py-24 md:py-32 bg-white relative overflow-hidden">
            {/* Soft decorative background shapes */}
            <div className="absolute top-20 left-10 w-64 h-64 bg-blue-50 rounded-full blur-[80px] -z-10" />
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-amber-50 rounded-full blur-[100px] -z-10" />

            <div className="max-w-7xl mx-auto px-6">

                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 md:mb-20 space-y-4"
                >
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-900 tracking-tight">
                        Find the Perfect <span className="text-[#0071E3] relative whitespace-nowrap">
                            Program
                            <svg className="absolute -bottom-2 left-0 w-full h-3 text-amber-300" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" fill="transparent" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
                            </svg>
                        </span>
                    </h2>
                    <p className="text-lg md:text-xl text-neutral-500 font-medium max-w-2xl mx-auto">
                        Explore our engaging training programs designed specifically to help young athletes build strength and have fun!
                    </p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {programs.slice(0, 5).map((p, idx) => {
                        const bgImage = PROGRAM_IMAGES[p.name] || 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop';
                        // Alternate card layouts slightly
                        const isFeatured = idx === 0 || idx === 3;

                        return (
                            <motion.div
                                key={p.id}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, margin: "-50px" }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className={`group bg-white rounded-[2rem] overflow-hidden shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-neutral-100 flex flex-col hover:-translate-y-2 transition-transform duration-300 ${isFeatured ? 'md:col-span-2 lg:col-span-2 flex-row' : ''}`}
                            >
                                <div className={`relative ${isFeatured ? 'w-full md:w-1/2 h-64 md:h-auto' : 'w-full h-64'} overflow-hidden`}>
                                    <img
                                        src={bgImage}
                                        alt={p.name}
                                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                                    />
                                    {p.age_group && (
                                        <div className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm px-3 py-1.5 rounded-full shadow-sm border border-neutral-100">
                                            <span className="text-xs font-bold text-neutral-800 tracking-wide uppercase">
                                                {p.age_group}
                                            </span>
                                        </div>
                                    )}
                                </div>

                                <div className={`p-8 md:p-10 flex flex-col justify-between ${isFeatured ? 'w-full md:w-1/2' : 'w-full'}`}>
                                    <div>
                                        <div className="w-12 h-12 bg-blue-50 text-[#0071E3] rounded-2xl flex items-center justify-center mb-6">
                                            {idx % 2 === 0 ? <Activity size={24} /> : idx % 3 === 0 ? <HandHeart size={24} /> : <ShieldCheck size={24} />}
                                        </div>
                                        <h3 className="text-2xl md:text-3xl font-bold text-neutral-900 mb-3">
                                            {p.name}
                                        </h3>
                                        <p className="text-neutral-500 font-medium leading-relaxed mb-8">
                                            {p.short_desc || 'Building foundational skills, physical fitness, and mental confidence in a supportive environment.'}
                                        </p>
                                    </div>

                                    <Link
                                        href={`/enroll?program=${p.slug}`}
                                        className="inline-flex items-center gap-2 text-[#0071E3] font-bold text-lg group/link mt-auto w-max"
                                    >
                                        Learn More
                                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center group-hover/link:bg-[#0071E3] group-hover/link:text-white transition-colors">
                                            <ArrowRight size={16} />
                                        </div>
                                    </Link>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}