'use client';

import React, { useState, useEffect } from 'react';
import Card, { StatCard } from '@/components/ui/Card';
import Loader from '@/components/ui/Loader';
import { formatCurrency } from '@/lib/utils';
import api from '@/lib/api';
import { HiOutlineTrendingUp, HiOutlineCalendar, HiOutlineAcademicCap, HiOutlinePresentationChartBar } from 'react-icons/hi';
import { motion } from 'framer-motion';

interface RevenueData {
    monthly_breakdown: { year: number; month: number; total: number; count: number }[];
    plan_distribution: { plan_months: number; count: number; total_revenue: number }[];
}

interface AttendanceData {
    period_days: number;
    daily_trend: { date: string; total: number; present: number; rate: number }[];
    batch_wise: { batch_name: string; total_sessions: number; present: number; rate: number }[];
}

interface CoachPerf {
    coach_id: number;
    coach_name: string;
    total_batches: number;
    total_students: number;
    average_attendance_rate: number;
}

export default function AnalyticsPage() {
    const [revenue, setRevenue] = useState<RevenueData | null>(null);
    const [attendance, setAttendance] = useState<AttendanceData | null>(null);
    const [coachPerf, setCoachPerf] = useState<CoachPerf[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        Promise.all([
            api.get('/analytics/revenue'),
            api.get('/analytics/attendance'),
            api.get('/analytics/coach-performance'),
        ])
            .then(([rev, att, cp]) => {
                setRevenue(rev.data);
                setAttendance(att.data);
                setCoachPerf(cp.data);
            })
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="flex h-60 items-center justify-center">
            <Loader size="lg" />
        </div>
    );

    return (
        <div className="space-y-10 pb-10">
            {/* Liquid Header */}
            <div className="px-1">
                <h1 className="text-4xl font-black tracking-tight text-[#1D1D1F]">Insights</h1>
                <p className="text-sm font-bold text-apple-secondary uppercase tracking-widest mt-1">
                    Global Academy Performance
                </p>
            </div>

            {/* Revenue Metrics Section */}
            <section className="space-y-6">
                <div className="flex items-center gap-2 px-1">
                    <HiOutlineTrendingUp className="text-apple-accent" size={20} />
                    <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#86868B]">Revenue Trajectories</h2>
                </div>

                {revenue?.plan_distribution && revenue.plan_distribution.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                        {revenue.plan_distribution.map((plan) => (
                            <StatCard
                                key={plan.plan_months}
                                label={`${plan.plan_months} Month Yield`}
                                value={formatCurrency(plan.total_revenue)}
                                subtitle={`${plan.count} Active Sessions`}
                                icon={HiOutlinePresentationChartBar}
                                className="haptic-press"
                            />
                        ))}
                    </div>
                )}

                {revenue?.monthly_breakdown && revenue.monthly_breakdown.length > 0 && (
                    <Card className="p-8">
                        <h3 className="text-[11px] font-black text-apple-secondary uppercase tracking-widest mb-8">Fiscal Velocity (Last 6 Months)</h3>
                        <div className="space-y-5">
                            {revenue.monthly_breakdown.slice(-6).map((m) => {
                                const maxRevenue = Math.max(...revenue.monthly_breakdown.map((x) => x.total));
                                const width = maxRevenue > 0 ? (m.total / maxRevenue) * 100 : 0;
                                return (
                                    <div key={`${m.year}-${m.month}`} className="group">
                                        <div className="flex items-center justify-between mb-2">
                                            <span className="text-[10px] font-black text-apple-secondary uppercase tracking-tighter w-20">{`${m.month}/${m.year}`}</span>
                                            <span className="text-sm font-black text-[#1D1D1F]">{formatCurrency(m.total)}</span>
                                        </div>
                                        <div className="h-2.5 bg-apple-canvas rounded-full overflow-hidden border border-apple-divider p-[1px]">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${width}%` }}
                                                transition={{ duration: 1, ease: "easeOut" }}
                                                className="h-full bg-apple-accent rounded-full"
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </Card>
                )}
            </section>

            {/* Attendance Engagement Section */}
            <section className="space-y-6">
                <div className="flex items-center gap-2 px-1">
                    <HiOutlineCalendar className="text-indigo-600" size={20} />
                    <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#86868B]">Attendance Saturation</h2>
                </div>
                {attendance?.batch_wise && attendance.batch_wise.length > 0 && (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-4">
                        {attendance.batch_wise.map((b) => (
                            <Card key={b.batch_name} className="haptic-press overflow-hidden">
                                <div className="flex items-center justify-between mb-4">
                                    <h4 className="font-bold text-[#1D1D1F] tracking-tight text-lg">{b.batch_name}</h4>
                                    <span className="text-2xl font-black text-apple-accent">{b.rate}%</span>
                                </div>
                                <div className="h-3 bg-apple-canvas border border-apple-divider rounded-full overflow-hidden mb-3">
                                    <motion.div
                                        initial={{ x: '-100%' }}
                                        animate={{ x: `${b.rate - 100}%` }}
                                        transition={{ duration: 1.2, ease: "circOut" }}
                                        className="h-full bg-gradient-to-r from-indigo-500 to-apple-accent rounded-full"
                                    />
                                </div>
                                <p className="text-[10px] font-black text-apple-secondary uppercase tracking-widest">{b.total_sessions} Professional Sessions</p>
                            </Card>
                        ))}
                    </div>
                )}
            </section>

            {/* Coach Performance Bento */}
            <section className="space-y-6">
                <div className="flex items-center gap-2 px-1">
                    <HiOutlineAcademicCap className="text-green-600" size={20} />
                    <h2 className="text-xs font-black uppercase tracking-[0.2em] text-[#86868B]">Mentor Productivity</h2>
                </div>
                {coachPerf.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {coachPerf.map((c) => (
                            <Card key={c.coach_id} className="haptic-press">
                                <div className="flex items-start justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="h-12 w-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 font-black">
                                            {c.coach_name.charAt(0)}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-[#1D1D1F] tracking-tight">{c.coach_name}</h4>
                                            <p className="text-[10px] font-bold text-apple-secondary uppercase tracking-widest pt-0.5">
                                                {c.total_batches} BATCHES · {c.total_students} MEMBERS
                                            </p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-2xl font-black text-green-600 leading-none">{c.average_attendance_rate}%</p>
                                        <p className="text-[9px] font-bold text-apple-secondary uppercase">Retention</p>
                                    </div>
                                </div>
                            </Card>
                        ))}
                    </div>
                ) : (
                    <Card className="text-center py-16">
                        <p className="text-apple-secondary font-bold text-xs uppercase tracking-widest">Awaiting Productivity Records</p>
                    </Card>
                )}
            </section>
        </div>
    );
}
