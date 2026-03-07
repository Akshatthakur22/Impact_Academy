'use client';

import React from 'react';
import { motion } from 'framer-motion';

const TRANSFORMATIONS = [
    {
        title: 'Focus',
        desc: 'Sharpened concentration that translates to better grades.',
        image: 'https://images.unsplash.com/photo-1522778526582-7cc817dbf4ac?q=80&w=800&auto=format&fit=crop',
    },
    {
        title: 'Discipline',
        desc: 'Building routines and resilience for lifelong success.',
        image: 'https://images.unsplash.com/photo-1574680096145-d05b474e2155?q=80&w=800&auto=format&fit=crop',
    },
    {
        title: 'Confidence',
        desc: 'Inner strength that empowers them to face any challenge.',
        image: 'https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=800&auto=format&fit=crop',
    }
];

export default function TransformationSection() {
    return (
        <section className="py-24 bg-[#F5F5F7]">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-3xl md:text-5xl font-black text-[#1D1D1F] tracking-tighter uppercase"
                    >
                        More Than Just Sport.
                    </motion.h2>
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.1 }}
                        className="mt-4 text-[#86868B] font-medium max-w-xl mx-auto"
                    >
                        We build character. Our training instills the essential soft skills parents want their children to develop.
                    </motion.p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {TRANSFORMATIONS.map((t, idx) => (
                        <motion.div
                            key={idx}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.5 }}
                            className="bg-white rounded-[2rem] overflow-hidden border border-black/5 flex flex-col"
                        >
                            <div className="aspect-[16/9] overflow-hidden">
                                <img src={t.image} alt={t.title} className="w-full h-full object-cover" />
                            </div>
                            <div className="p-8">
                                <h3 className="text-2xl font-black uppercase tracking-tight text-[#1D1D1F] mb-2">{t.title}</h3>
                                <p className="text-[#86868B] font-medium text-sm leading-relaxed">{t.desc}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
