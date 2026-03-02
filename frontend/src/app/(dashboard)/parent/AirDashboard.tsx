'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useStudents } from '@/hooks/useData';
import { CheckCircle2, AlertCircle, Calendar, CreditCard, ChevronRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import Loader from '@/components/ui/Loader';
import { Student } from '@/types';

export default function AirParentDashboard() {
    const { user } = useAuth();
    const { students, loading } = useStudents();

    if (loading) return <div className="flex h-[60vh] items-center justify-center"><Loader /></div>;

    const activeStudent = students.find((s: Student) => s.status === 'active');
    const needsRenewal = students.find((s: Student) => s.status === 'pending_renewal' || s.status === 'expired');

    return (
        <div className="space-y-8 pb-10">
            {/* 1. Welcoming Header */}
            <section>
                <h1 className="text-3xl font-bold tracking-tight text-[var(--color-foreground)]">
                    Hello, {user?.name.split(' ')[0]}
                </h1>
                <p className="text-[var(--color-secondary)] font-medium mt-1">Here is your family overview</p>
            </section>

            {/* 2. Soft Status Bar (Dynamic Reassurance) */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className={`p-4 rounded-[22px] flex items-center gap-3 border ${activeStudent
                        ? 'bg-green-50/50 border-green-100 text-green-700'
                        : 'bg-orange-50/50 border-orange-100 text-orange-700'
                    }`}
            >
                {activeStudent ? <CheckCircle2 size={24} /> : <AlertCircle size={24} />}
                <span className="text-sm font-semibold tracking-wide">
                    {activeStudent
                        ? `All clear! Your children are active in their batches.`
                        : `Some memberships require your attention.`}
                </span>
            </motion.div>

            {/* 3. Child Identity Cards (Bento Style) */}
            <section className="space-y-4">
                <h2 className="text-xl font-semibold px-1">Your Children</h2>
                <div className="grid gap-4">
                    {students.map((student: Student, idx: number) => (
                        <motion.div
                            key={student.id}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            className="apple-card p-5 apple-card-interactive group relative"
                        >
                            <div className="flex items-start justify-between">
                                <div className="flex gap-4">
                                    <div className="w-14 h-14 rounded-2xl bg-[#F0F0F5] flex items-center justify-center text-[var(--color-accent)] font-bold text-xl">
                                        {student.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">{student.name}</h3>
                                        <p className="text-sm text-[var(--color-secondary)] font-medium">
                                            {student.age || '—'} years old · {student.gender || 'Active'}
                                        </p>
                                    </div>
                                </div>
                                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                    }`}>
                                    {student.status}
                                </div>
                            </div>

                            <div className="mt-6 pt-5 border-t border-[var(--color-divider)] flex items-center justify-between">
                                <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-secondary)]">
                                    <Calendar size={16} />
                                    <span>Valid until {formatDate(student.membership_end)}</span>
                                </div>
                                <ChevronRight size={18} className="text-[var(--color-divider)] group-hover:text-[var(--color-accent)] transition-colors" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* 4. Apple Pay-style Payment Card (Renewal Focus) */}
            {needsRenewal && (
                <section className="mt-8 animate-slide-up-soft">
                    <div className="bg-black text-white rounded-[28px] p-6 shadow-2xl relative overflow-hidden">
                        {/* Gradient Accent */}
                        <div className="absolute -top-10 -right-10 w-40 h-40 bg-[var(--color-accent)] opacity-20 blur-[60px]" />

                        <div className="relative z-10 space-y-4">
                            <div className="flex items-center gap-2 text-[var(--color-accent)]">
                                <CreditCard size={20} />
                                <span className="text-xs font-bold uppercase tracking-widest">Membership Renewal</span>
                            </div>

                            <div>
                                <h3 className="text-xl font-bold">Renew for {needsRenewal.name}</h3>
                                <p className="text-gray-400 text-sm mt-1">Keep the momentum going with a quick renewal.</p>
                            </div>

                            <button className="w-full h-14 bg-white text-black rounded-2xl font-bold text-sm tracking-tight active:scale-95 transition-transform">
                                Renew Membership — ₹2,499
                            </button>
                        </div>
                    </div>
                </section>
            )}

            {/* 5. Minimal Quick Links Section */}
            <section className="grid grid-cols-2 gap-3 mt-4">
                <div className="apple-card p-4 flex flex-col items-center justify-center gap-2 apple-card-interactive">
                    <Calendar className="text-[var(--color-accent)]" />
                    <span className="text-xs font-bold">Attendance</span>
                </div>
                <div className="apple-card p-4 flex flex-col items-center justify-center gap-2 apple-card-interactive">
                    <CreditCard className="text-[var(--color-info)]" />
                    <span className="text-xs font-bold">Payments</span>
                </div>
            </section>
        </div>
    );
}
