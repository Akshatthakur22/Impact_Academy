'use client';

import React from 'react';
import { useCoaches } from '@/hooks/useData';
import { useBranch } from '@/context/BranchContext';
import Card from '@/components/ui/Card';
import Loader from '@/components/ui/Loader';
import { formatDate } from '@/lib/utils';
import { Coach } from '@/types';
import { HiOutlineMail, HiOutlineAcademicCap, HiOutlineUserGroup, HiOutlineCalendar } from 'react-icons/hi';

export default function CoachesPage() {
    const { selectedBranchId } = useBranch();
    const { coaches, total, loading } = useCoaches({ branch_id: selectedBranchId || undefined });

    return (
        <div className="space-y-8">
            {/* Liquid Header */}
            <div className="px-1">
                <h1 className="text-4xl font-black tracking-tight text-[#1D1D1F]">Coaches</h1>
                <p className="text-sm font-bold text-apple-secondary uppercase tracking-widest mt-1">
                    {total} Professional Mentors
                </p>
            </div>

            {loading ? (
                <div className="flex h-60 items-center justify-center">
                    <Loader size="lg" />
                </div>
            ) : coaches.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-apple-secondary font-bold text-sm tracking-widest uppercase">No mentors found</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {coaches.map((coach: Coach) => (
                        <Card key={coach.id} className="haptic-press">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-indigo-50 to-indigo-100 flex items-center justify-center text-indigo-600 text-xl font-black shadow-inner shadow-white/50">
                                        {coach.user_name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#1D1D1F] tracking-tight text-lg">{coach.user_name}</h3>
                                        <div className="flex items-center gap-1 text-[10px] font-extrabold text-apple-secondary uppercase tracking-wider">
                                            <HiOutlineMail className="text-apple-accent/60" />
                                            <span className="truncate max-w-[140px] lowercase">{coach.user_email}</span>
                                        </div>
                                    </div>
                                </div>
                                <div className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${coach.status === 'active'
                                    ? 'bg-green-100 text-green-700'
                                    : 'bg-red-100 text-red-700'
                                    }`}>
                                    {coach.status}
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-6">
                                <div className="p-3 bg-apple-canvas rounded-2xl border border-apple-divider">
                                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-apple-secondary uppercase tracking-tighter mb-1">
                                        <HiOutlineAcademicCap size={12} className="text-apple-accent" />
                                        <span>Specialty</span>
                                    </div>
                                    <p className="text-xs font-black text-[#1D1D1F] truncate italic capitalize">
                                        {coach.specialization || 'Generalist'}
                                    </p>
                                </div>
                                <div className="p-3 bg-apple-canvas rounded-2xl border border-apple-divider">
                                    <div className="flex items-center gap-1.5 text-[9px] font-bold text-apple-secondary uppercase tracking-tighter mb-1">
                                        <HiOutlineUserGroup size={12} className="text-apple-accent" />
                                        <span>Capacity</span>
                                    </div>
                                    <p className="text-xs font-black text-[#1D1D1F]">
                                        {coach.batch_count} Active {coach.batch_count === 1 ? 'Batch' : 'Batches'}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-2 pt-4 border-t border-apple-divider flex items-center justify-between">
                                <div className="flex items-center gap-1.5 text-[10px] font-bold text-apple-secondary uppercase tracking-wider">
                                    <HiOutlineCalendar className="text-apple-secondary/40" />
                                    <span>Tenure since {formatDate(coach.joining_date)}</span>
                                </div>
                                <button className="h-8 w-8 rounded-full bg-apple-canvas border border-apple-divider flex items-center justify-center text-apple-accent active:scale-90 transition-transform">
                                    →
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
