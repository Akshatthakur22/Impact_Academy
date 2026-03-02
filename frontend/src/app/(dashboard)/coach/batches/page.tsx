'use client';

import React, { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Loader from '@/components/ui/Loader';
import api from '@/lib/api';
import { motion } from 'framer-motion';
import { HiOutlineUserGroup, HiOutlineCalendar } from 'react-icons/hi';

export default function CoachBatchesPage() {
    const [batches, setBatches] = useState<{ id: number; name: string; schedule: string; current_strength: number; max_capacity: number }[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        api.get('/batches')
            .then((res) => setBatches(res.data.batches || []))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="flex h-60 items-center justify-center">
            <Loader size="lg" />
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="px-1">
                <h1 className="text-4xl font-black tracking-tight text-[#1D1D1F]">My Roster</h1>
                <p className="text-sm font-bold text-apple-secondary uppercase tracking-widest mt-1">Assigned Training Sessions</p>
            </div>

            {batches.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {batches.map((b) => (
                        <Card key={b.id} className="haptic-press">
                            <h3 className="text-xl font-bold text-[#1D1D1F] mb-1 tracking-tight">{b.name}</h3>
                            <div className="flex items-center gap-2 mb-6">
                                <HiOutlineCalendar className="text-apple-accent" size={14} />
                                <p className="text-[10px] font-black text-apple-secondary uppercase tracking-widest">{b.schedule || 'Regular Schedule'}</p>
                            </div>

                            <div className="space-y-4">
                                <div className="flex justify-between items-end">
                                    <div className="flex items-center gap-2 text-[10px] font-bold text-apple-secondary uppercase">
                                        <HiOutlineUserGroup size={14} />
                                        <span>Capacity Utilization</span>
                                    </div>
                                    <span className="text-lg font-black text-[#1D1D1F]">{b.current_strength} / {b.max_capacity}</span>
                                </div>
                                <div className="h-3 bg-apple-canvas border border-apple-divider rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(b.current_strength / b.max_capacity) * 100}%` }}
                                        transition={{ duration: 1, ease: "easeOut" }}
                                        className="h-full bg-apple-accent rounded-full"
                                    />
                                </div>
                            </div>
                        </Card>
                    ))}
                </div>
            ) : (
                <Card className="text-center py-20">
                    <p className="text-apple-secondary font-bold text-sm tracking-widest uppercase mb-4">No sessions found</p>
                    <button className="text-apple-accent font-black text-xs uppercase tracking-widest">Inquire with Administration</button>
                </Card>
            )}
        </div>
    );
}
