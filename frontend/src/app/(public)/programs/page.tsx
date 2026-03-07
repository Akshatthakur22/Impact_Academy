'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import api from '@/lib/api';
import { Swords, Dumbbell, Flower2, Shield, Flame, ChevronRight, ArrowRight } from 'lucide-react';

type Program = {
    id: number;
    name: string;
    slug: string;
    description: string | null;
    short_desc: string | null;
    age_group: string | null;
    difficulty: string | null;
    duration: string | null;
    image_url: string | null;
    icon_name: string | null;
};

const ICON_MAP: Record<string, React.ReactNode> = {
    Swords: <Swords size={28} />,
    Dumbbell: <Dumbbell size={28} />,
    Flower2: <Flower2 size={28} />,
    Shield: <Shield size={28} />,
    Flame: <Flame size={28} />,
};

const PROGRAM_IMAGES: Record<string, string> = {
    wushu: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
    gymnastics: 'https://images.unsplash.com/photo-1566241134883-13eb2393a3cc?q=80&w=800&auto=format&fit=crop',
    yoga: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
    'self-defence': 'https://images.unsplash.com/photo-1555597408-26bc8e548a46?q=80&w=800&auto=format&fit=crop',
    'fitness-training': 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop',
};

const DIFFICULTY_COLORS: Record<string, string> = {
    beginner: 'bg-green-100 text-green-700',
    intermediate: 'bg-orange-100 text-orange-700',
    advanced: 'bg-red-100 text-red-700',
};

export default function ProgramsPage() {
    const [programs, setPrograms] = React.useState<Program[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        api.get('/public/programs')
            .then((res) => setPrograms(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <>
            {/* Hero */}
            <section className="relative py-32 px-6 bg-gradient-to-b from-[#F5F5F7] to-white overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] bg-[#0071E3]/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[11px] font-black uppercase tracking-[0.4em] text-[#0071E3] mb-4"
                    >
                        What We Offer
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black tracking-tight mb-6"
                    >
                        Our Programs
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-[#86868B] font-medium max-w-2xl mx-auto"
                    >
                        From martial arts to mindfulness — discover the program that fits your child&apos;s journey.
                    </motion.p>
                </div>
            </section>

            {/* Programs Grid */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="w-8 h-8 border-2 border-[#0071E3] border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : (
                        <div className="space-y-8">
                            {programs.map((p, idx) => (
                                <motion.div
                                    key={p.id}
                                    initial={{ opacity: 0, y: 30 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="group"
                                >
                                    <div className={`flex flex-col ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} bg-white rounded-[32px] border border-black/[0.06] overflow-hidden hover:shadow-2xl hover:shadow-black/[0.04] transition-all duration-500`}>
                                        {/* Image */}
                                        <div className="md:w-2/5 aspect-[4/3] md:aspect-auto overflow-hidden">
                                            <img
                                                src={PROGRAM_IMAGES[p.slug] || 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=800'}
                                                alt={p.name}
                                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                                            />
                                        </div>

                                        {/* Content */}
                                        <div className="md:w-3/5 p-8 md:p-12 flex flex-col justify-center space-y-6">
                                            <div className="flex items-center gap-4">
                                                <div className="w-14 h-14 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-[#0071E3]">
                                                    {ICON_MAP[p.icon_name || ''] || <Flame size={28} />}
                                                </div>
                                                <div>
                                                    <h2 className="text-2xl md:text-3xl font-black tracking-tight">{p.name}</h2>
                                                    <div className="flex items-center gap-2 mt-1">
                                                        {p.difficulty && (
                                                            <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full ${DIFFICULTY_COLORS[p.difficulty] || 'bg-gray-100 text-gray-600'}`}>
                                                                {p.difficulty}
                                                            </span>
                                                        )}
                                                        {p.age_group && (
                                                            <span className="text-[10px] font-bold uppercase tracking-widest text-[#86868B]">
                                                                {p.age_group}
                                                            </span>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>

                                            <p className="text-[#86868B] font-medium leading-relaxed">
                                                {p.description}
                                            </p>

                                            <div className="flex items-center gap-6">
                                                {p.duration && (
                                                    <div>
                                                        <p className="text-[9px] font-black uppercase tracking-widest text-[#86868B]">Duration</p>
                                                        <p className="text-sm font-bold">{p.duration}</p>
                                                    </div>
                                                )}
                                            </div>

                                            <Link
                                                href={`/enroll?program=${p.slug}`}
                                                className="inline-flex items-center gap-2 text-[#0071E3] font-bold text-sm group/link"
                                            >
                                                Enroll in {p.name}
                                                <ArrowRight size={16} className="group-hover/link:translate-x-1 transition-transform" />
                                            </Link>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 px-6 bg-[#1D1D1F] text-white text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight">
                        Can&apos;t decide? <br />
                        <span className="text-[#0071E3]">Talk to us.</span>
                    </h2>
                    <p className="text-gray-400 font-medium text-lg">
                        Our coaches will help you find the perfect program based on your child&apos;s age, interests, and goals.
                    </p>
                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <Link
                            href="/enroll"
                            className="px-10 py-4 bg-[#0071E3] text-white rounded-2xl font-black text-sm active:scale-95 transition-transform"
                        >
                            Start Enrollment
                        </Link>
                        <Link
                            href="/contact"
                            className="px-10 py-4 bg-white/10 text-white rounded-2xl font-black text-sm hover:bg-white/15 transition-colors"
                        >
                            Get in Touch
                        </Link>
                    </div>
                </div>
            </section>
        </>
    );
}
