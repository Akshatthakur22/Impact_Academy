'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Shield, Sparkles, Smile } from 'lucide-react';

const TRANSFORMATIONS = [
    {
        title: 'Growing Confidence',
        desc: 'Every new skill learned on the mat translates to confidence off the mat. Watch your child stand taller and speak clearer.',
        icon: <Sparkles className="w-8 h-8 text-amber-500" />,
        bg: 'bg-amber-50',
    },
    {
        title: 'Building Discipline',
        desc: 'Success requires consistency. We instill healthy habits and routines that shape strong character for years to come.',
        icon: <Shield className="w-8 h-8 text-blue-500" />,
        bg: 'bg-blue-50',
    },
    {
        title: 'Sharpening Focus',
        desc: 'Through structured play and martial arts, we train the mind to eliminate distraction, aiding academic success.',
        icon: <Brain className="w-8 h-8 text-purple-500" />,
        bg: 'bg-purple-50',
    },
    {
        title: 'Lifelong Friendships',
        desc: 'Our classes are designed to be highly social, teaching teamwork, respect, and helping kids form lasting bonds.',
        icon: <Heart className="w-8 h-8 text-pink-500" />,
        bg: 'bg-pink-50',
    },
    {
        title: 'Having Fun!',
        desc: 'Most importantly, we ensure every class is packed with energy, laughter, and a positive environment they love.',
        icon: <Smile className="w-8 h-8 text-emerald-500" />,
        bg: 'bg-emerald-50',
    }
];

export default function TransformationSection() {
    return (
        <section className="py-24 md:py-32 bg-[#F5F5F7] overflow-hidden relative">
            <div className="max-w-7xl mx-auto px-6">

                <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
                    <p className="text-[#0071E3] font-bold tracking-wide uppercase text-sm mb-4">Why parents love us</p>
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-neutral-900 tracking-tight leading-[1.1]">
                        More than sports.<br />
                        <span className="font-serif italic font-medium text-neutral-500">We grow amazing kids.</span>
                    </h2>

                    <div className="mt-8 transform -rotate-2">
                        <p className="font-serif italic text-2xl md:text-3xl text-[#0071E3] opacity-90">
                            &quot;Strength grows through discipline &amp; joy.&quot;
                        </p>
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

                    {/* Left: Interactive Grid */}
                    <div className="w-full lg:w-1/2 grid flex-col gap-6">
                        {TRANSFORMATIONS.map((t, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1, duration: 0.5 }}
                                className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow flex items-start gap-6 group"
                            >
                                <div className={`w-16 h-16 rounded-2xl ${t.bg} flex items-center justify-center shrink-0 group-hover:scale-110 transition-transform`}>
                                    {t.icon}
                                </div>
                                <div>
                                    <h3 className="text-xl md:text-2xl font-bold text-neutral-900 mb-2">
                                        {t.title}
                                    </h3>
                                    <p className="text-neutral-500 font-medium leading-relaxed">
                                        {t.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Right: Large Friendly Image */}
                    <div className="w-full lg:w-1/2">
                        <motion.div
                            initial={{ opacity: 0, scale: 0.95 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden shadow-2xl border-8 border-white">
                                <img
                                    src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=1200&auto=format&fit=crop"
                                    alt="Kids Training Happy"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            {/* Decorative playful elements */}
                            <div className="absolute -top-8 -right-8 w-24 h-24 bg-amber-200 rounded-full mix-blend-multiply opacity-70 animate-bounce" style={{ animationDuration: '3s' }} />
                            <div className="absolute -bottom-10 -left-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply opacity-70 animate-bounce" style={{ animationDuration: '4s' }} />
                        </motion.div>
                    </div>

                </div>
            </div>
        </section>
    );
}