'use client';

import React from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { MapPin, Phone, Navigation } from 'lucide-react';
import Link from 'next/link';

type Branch = { id: number; name: string; address: string | null; contact_number: string | null; };

export default function BranchesPage() {
    const [branches, setBranches] = React.useState<Branch[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        api.get('/public/branches').then(r => setBranches(r.data)).catch(console.error).finally(() => setLoading(false));
    }, []);

    return (
        <>
            <section className="relative py-32 px-6 bg-gradient-to-b from-[#F5F5F7] to-white overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-green-500/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] font-black uppercase tracking-[0.4em] text-[#0071E3] mb-4">Our Locations</motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-black tracking-tight mb-6">Find Us Near You</motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-lg text-[#86868B] font-medium max-w-2xl mx-auto">
                        Multiple branches across the city, so you&apos;re never far from your training ground.
                    </motion.p>
                </div>
            </section>

            <section className="py-20 px-6">
                <div className="max-w-5xl mx-auto">
                    {loading ? (
                        <div className="flex justify-center py-20"><div className="w-8 h-8 border-2 border-[#0071E3] border-t-transparent rounded-full animate-spin" /></div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {branches.map((b, idx) => (
                                <motion.div
                                    key={b.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1 }}
                                    className="bg-white rounded-[28px] border border-black/[0.06] p-8 hover:shadow-xl hover:shadow-black/[0.03] transition-all space-y-6"
                                >
                                    <div className="w-14 h-14 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-[#0071E3]">
                                        <MapPin size={24} />
                                    </div>
                                    <div>
                                        <h3 className="text-xl font-black tracking-tight mb-2">{b.name}</h3>
                                        <p className="text-sm text-[#86868B] font-medium">{b.address || 'Address coming soon'}</p>
                                    </div>
                                    <div className="flex flex-col gap-3">
                                        {b.contact_number && (
                                            <a href={`tel:${b.contact_number}`} className="flex items-center gap-2 text-sm font-bold text-[#0071E3] hover:underline">
                                                <Phone size={14} /> {b.contact_number}
                                            </a>
                                        )}
                                        <Link href={`/enroll?branch=${b.id}`} className="flex items-center gap-2 text-sm font-bold text-[#1D1D1F] hover:text-[#0071E3] transition-colors">
                                            <Navigation size={14} /> Enroll at this branch
                                        </Link>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
