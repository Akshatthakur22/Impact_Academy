'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { Heart, Target, Users, Award, Shield, Sparkles } from 'lucide-react';

const TIMELINE = [
    { year: '2019', event: 'Impact Academy founded in Indore with Wushu training.' },
    { year: '2020', event: 'Expanded to Gymnastics and Yoga programs.' },
    { year: '2021', event: 'First batch of students compete at state level.' },
    { year: '2022', event: 'Opened second branch — Indore South.' },
    { year: '2023', event: 'Self Defence and Fitness Training programs launched.' },
    { year: '2024', event: 'Students win national-level Wushu medals.' },
    { year: '2025', event: 'Third branch opens. 500+ active students.' },
];

const VALUES = [
    { icon: Heart, title: 'Community', desc: 'A family where every student is supported, celebrated, and never alone in their journey.' },
    { icon: Target, title: 'Discipline', desc: 'Consistent effort, respect for the process, and the courage to show up every single day.' },
    { icon: Shield, title: 'Safety', desc: 'Every session is supervised. Every space is designed for safe, progressive training.' },
    { icon: Award, title: 'Excellence', desc: 'We prepare students not just for fitness — but for competitions, belts, and real achievements.' },
    { icon: Users, title: 'Inclusivity', desc: 'Programs for children, teenagers, women, and adults of all fitness levels.' },
    { icon: Sparkles, title: 'Joy', desc: 'Fitness should be fun. Our sessions leave students energized, not exhausted.' },
];

export default function AboutPage() {
    return (
        <>
            {/* Hero */}
            <section className="relative py-32 px-6 bg-gradient-to-b from-[#F5F5F7] to-white overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#0071E3]/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="text-[11px] font-black uppercase tracking-[0.4em] text-[#0071E3] mb-4"
                    >
                        Our Story
                    </motion.p>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-7xl font-black tracking-tight mb-6"
                    >
                        About Impact Academy
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.1 }}
                        className="text-lg text-[#86868B] font-medium max-w-2xl mx-auto leading-relaxed"
                    >
                        Building a generation of confident, disciplined, and physically empowered individuals through world-class sports training.
                    </motion.p>
                </div>
            </section>

            {/* Mission */}
            <section className="py-24 px-6">
                <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="md:w-1/2">
                        <div className="aspect-[4/3] rounded-[32px] overflow-hidden">
                            <img
                                src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop"
                                alt="Training at Impact Academy"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    </div>
                    <div className="md:w-1/2 space-y-6">
                        <p className="text-[11px] font-black uppercase tracking-[0.3em] text-[#0071E3]">Our Mission</p>
                        <h2 className="text-3xl md:text-4xl font-black tracking-tight leading-tight">
                            To create a world where every child discovers their inner strength.
                        </h2>
                        <p className="text-[#86868B] font-medium leading-relaxed text-lg">
                            Impact Academy was founded with a simple belief: fitness transforms lives. We train children, teenagers, and women in martial arts, gymnastics, yoga, and more — building not just physical strength, but confidence, discipline, and resilience that lasts a lifetime.
                        </p>
                        <p className="text-[#86868B] font-medium leading-relaxed">
                            Our students don&apos;t just train — they compete, they win, and they grow into leaders. With expert coaches, multiple branches, and a community-first approach, Impact Academy is where champions are made.
                        </p>
                    </div>
                </div>
            </section>

            {/* Values Grid */}
            <section className="py-24 px-6 bg-[#FAFAFA]">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[#86868B] mb-3">What Drives Us</p>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight">Our Values</h2>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {VALUES.map((v, idx) => (
                            <motion.div
                                key={v.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08 }}
                                className="bg-white p-8 rounded-[28px] border border-black/[0.06] hover:shadow-xl hover:shadow-black/[0.03] transition-all group"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-[#0071E3] mb-6 group-hover:scale-110 transition-transform">
                                    <v.icon size={22} />
                                </div>
                                <h3 className="text-lg font-black tracking-tight mb-2">{v.title}</h3>
                                <p className="text-sm text-[#86868B] font-medium leading-relaxed">{v.desc}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="py-24 px-6">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[#86868B] mb-3">Our Journey</p>
                        <h2 className="text-4xl md:text-5xl font-black tracking-tight">Growing Stronger</h2>
                    </div>
                    <div className="space-y-0">
                        {TIMELINE.map((t, idx) => (
                            <motion.div
                                key={t.year}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.05 }}
                                className="flex gap-6 py-6 border-b border-black/[0.06] last:border-none group"
                            >
                                <span className="text-2xl font-black text-[#0071E3] w-16 flex-shrink-0">{t.year}</span>
                                <p className="text-[#1D1D1F] font-medium pt-1">{t.event}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Big Numbers */}
            <section className="py-24 px-6 bg-[#1D1D1F] text-white">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                        {[
                            { number: '500+', label: 'Active Students' },
                            { number: '5', label: 'Programs' },
                            { number: '3', label: 'Branches' },
                            { number: '50+', label: 'Medals Won' },
                        ].map((stat, idx) => (
                            <motion.div
                                key={stat.label}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <p className="text-5xl md:text-6xl font-black text-[#0071E3]">{stat.number}</p>
                                <p className="text-[10px] font-black uppercase tracking-[0.3em] text-gray-500 mt-2">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 px-6 text-center">
                <div className="max-w-3xl mx-auto space-y-8">
                    <h2 className="text-4xl md:text-6xl font-black tracking-tight">
                        Be part of the <span className="text-[#0071E3]">Impact</span> family.
                    </h2>
                    <Link
                        href="/enroll"
                        className="inline-block px-12 py-5 bg-[#1D1D1F] text-white rounded-2xl font-black text-sm active:scale-95 transition-transform shadow-2xl"
                    >
                        Start Your Journey
                    </Link>
                </div>
            </section>
        </>
    );
}
