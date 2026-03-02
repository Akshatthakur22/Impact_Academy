'use client';

import React, { useState, useEffect } from 'react';
import { StatCard } from '@/components/ui/Card';
import Card from '@/components/ui/Card';
import Loader from '@/components/ui/Loader';
import { useAuth } from '@/context/AuthContext';
import api from '@/lib/api';
import { HiOutlineUserGroup, HiOutlineClipboardList, HiOutlineChevronRight } from 'react-icons/hi';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function CoachDashboard() {
    const { user } = useAuth();
    const [batches, setBatches] = useState<{ id: number; name: string; current_strength: number; schedule: string }[]>([]);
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
            {/* Liquid Header */}
            <div className="px-1">
                <h1 className="text-4xl font-black tracking-tight text-[#1D1D1F]">
                    Session Hub
                </h1>
                <p className="text-sm font-bold text-apple-secondary uppercase tracking-widest mt-1">
                    Morning, {user?.name.split(' ')[0]}
                </p>
            </div>

            {/* Coach Quick Stats Bento */}
            <div className="grid grid-cols-2 gap-4">
                <StatCard
                    label="My Roster"
                    value={batches.length}
                    icon={HiOutlineUserGroup}
                    className="haptic-press"
                />
                <StatCard
                    label="Student Reach"
                    value={batches.reduce((sum, b) => sum + b.current_strength, 0)}
                    icon={HiOutlineClipboardList}
                    className="haptic-press"
                />
            </div>

            {/* Session Cards */}
            <div className="space-y-4">
                <div className="flex items-center justify-between px-1">
                    <h2 className="text-[11px] font-black uppercase tracking-widest text-[#86868B]">Enrolled Sessions</h2>
                    <Link href="/coach/batches" className="text-[11px] font-black text-apple-accent uppercase tracking-widest">See All</Link>
                </div>

                {batches.length > 0 ? (
                    <div className="grid grid-cols-1 gap-4">
                        {batches.map((b, idx) => (
                            <Link key={b.id} href="/coach/attendance">
                                <Card className="haptic-press group">
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-4">
                                            <div className="h-12 w-12 rounded-2xl bg-apple-canvas flex items-center justify-center text-apple-accent font-black">
                                                {idx + 1}
                                            </div>
                                            <div>
                                                <h3 className="font-bold text-[#1D1D1F] tracking-tight text-lg">{b.name}</h3>
                                                <p className="text-[10px] font-bold text-apple-secondary uppercase tracking-widest">
                                                    {b.schedule || 'Regular Schedule'}
                                                </p>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <div className="text-right">
                                                <p className="text-xl font-black text-[#1D1D1F] leading-none">{b.current_strength}</p>
                                                <p className="text-[9px] font-black text-apple-secondary uppercase">Students</p>
                                            </div>
                                            <HiOutlineChevronRight className="text-apple-divider group-hover:text-apple-accent transition-colors" size={20} />
                                        </div>
                                    </div>
                                </Card>
                            </Link>
                        ))}
                    </div>
                ) : (
                    <Card className="text-center py-16">
                        <p className="text-apple-secondary font-bold text-xs uppercase tracking-widest">No active sessions assigned</p>
                    </Card>
                )}
            </div>

            {/* Quick Action Button for Coach */}
            <div className="fixed bottom-28 left-6 right-6 z-40">
                <Link href="/coach/attendance">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.96 }}
                        className="w-full h-14 bg-apple-accent text-white rounded-[20px] font-black shadow-xl shadow-apple-accent/20 flex items-center justify-center gap-2"
                    >
                        <HiOutlineClipboardList size={20} strokeWidth={2.5} />
                        Mark Daily Attendance
                    </motion.button>
                </Link>
            </div>
        </div>
    );
}
