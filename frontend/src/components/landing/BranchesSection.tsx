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

// Compact branches section acting as a pre-footer wrapper
export default function BranchesSection() {
    const [branches, setBranches] = React.useState<Branch[]>([]);

    React.useEffect(() => {
        api.get('/public/branches').then((r) => setBranches(r.data)).catch(console.error);
    }, []);

    if (!branches.length) return null;

    return (
        <section className="py-16 px-6 bg-[#FAFAFA]">
            <div className="max-w-7xl mx-auto">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="text-center md:text-left">
                        <h3 className="text-2xl font-black uppercase tracking-tight text-[#1D1D1F]">Find A Branch</h3>
                        <p className="text-[#86868B] text-sm font-medium mt-1">Convenient locations across the city.</p>
                    </div>

                    <div className="flex gap-4 overflow-x-auto snap-x hide-scrollbar pb-4 md:pb-0 w-full md:w-auto">
                        {branches.map(b => (
                            <Link
                                key={b.id}
                                href={`/enroll?branch=${b.id}`}
                                className="snap-start flex-shrink-0 flex items-center gap-4 bg-white px-6 py-4 rounded-2xl border border-black/5 hover:border-[#0071E3]/30 transition-colors group"
                            >
                                <div className="w-10 h-10 rounded-full bg-[#F5F5F7] flex items-center justify-center group-hover:bg-[#0071E3] group-hover:text-white transition-colors">
                                    <MapPin size={18} />
                                </div>
                                <div>
                                    <h4 className="font-black text-sm uppercase tracking-tight">{b.name}</h4>
                                    <span className="text-[10px] font-bold text-[#0071E3] uppercase tracking-widest flex items-center gap-1 mt-0.5">
                                        Select <ArrowRight size={10} />
                                    </span>
                                </div>
                            </Link>
                        ))}
                    </div>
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
