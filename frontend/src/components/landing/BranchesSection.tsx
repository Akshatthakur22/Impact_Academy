'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight } from 'lucide-react';
import api from '@/lib/api';

type Branch = {
    id: number;
    name: string;
    address: string | null;
};

export default function BranchesSection() {
    const [branches, setBranches] = React.useState<Branch[]>([]);

    React.useEffect(() => {
        api.get('/public/branches').then((r) => setBranches(r.data)).catch(console.error);
    }, []);

    if (!branches.length) return null;

    return (
        <section className="py-16 md:py-24 bg-white">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="bg-amber-50 rounded-[3rem] p-10 md:p-16 flex flex-col md:flex-row md:items-center justify-between gap-10 shadow-sm border border-amber-100/50 relative overflow-hidden"
                >
                    {/* Tiny doodle background */}
                    <div className="absolute top-0 right-0 p-8 opacity-20">
                        <MapPin size={100} className="text-amber-500" />
                    </div>

                    <div className="relative z-10 max-w-xl">
                        <div className="inline-flex items-center gap-2 mb-4">
                            <span className="text-xs font-bold text-amber-600 tracking-widest uppercase">Our Locations</span>
                        </div>
                        <h3 className="text-3xl md:text-4xl font-extrabold text-neutral-900 mb-4 tracking-tight">
                            Find a training center near you!
                        </h3>
                        <p className="text-neutral-600 font-medium text-lg">
                            We have multiple world-class facilities set up across the city for your convenience.
                        </p>
                    </div>

                    <div className="flex flex-col gap-3 relative z-10">
                        {branches.map((b) => (
                            <Link
                                key={b.id}
                                href={`/enroll?branch=${b.id}`}
                                className="group flex items-center justify-between gap-4 px-6 py-4 rounded-2xl bg-white border-2 border-transparent hover:border-amber-200 transition-all shadow-sm hover:shadow-md max-w-sm w-full"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-amber-100 flex items-center justify-center text-amber-500 shrink-0">
                                        <MapPin size={20} />
                                    </div>
                                    <span className="text-lg font-bold text-neutral-800">{b.name}</span>
                                </div>
                                <ArrowRight size={20} className="text-[#0071E3] group-hover:translate-x-1 transition-transform" />
                            </Link>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}