'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import { useStudents } from '@/hooks/useData';
import { CheckCircle2, AlertCircle, Calendar, CreditCard, ChevronRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import Loader from '@/components/ui/Loader';
import { Student } from '@/types';
import ChildIdentityCard from '@/components/analytics/ChildIdentityCard';
import MembershipCountdown from '@/components/analytics/MembershipCountdown';

export default function AirParentDashboard() {
    const { user } = useAuth();
    const { students, loading } = useStudents();
    const [selectedStudentId, setSelectedStudentId] = React.useState<number | null>(null);

    const activeStudent = students.find((s: Student) => s.status === 'active');
    const needsRenewal = students.find((s: Student) => s.status === 'pending_renewal' || s.status === 'expired');

    React.useEffect(() => {
        if (students.length > 0 && !selectedStudentId) {
            setSelectedStudentId(activeStudent ? activeStudent.id : students[0].id);
        }
    }, [students, activeStudent, selectedStudentId]);

    const selectedStudent = React.useMemo(() =>
        students.find(s => s.id === selectedStudentId),
        [students, selectedStudentId]);

    if (loading) return <div className="flex h-[60vh] items-center justify-center"><Loader /></div>;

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
                        <div key={student.id} className={`${selectedStudentId === student.id ? 'ring-2 ring-[var(--color-accent)] rounded-[22px]' : ''}`}>
                            <ChildIdentityCard
                                student={student}
                                idx={idx}
                                onSelect={() => setSelectedStudentId(student.id)}
                            />
                        </div>
                    ))}
                </div>
            </section>

            {/* Selected Student Widgets */}
            {selectedStudent && (
                <section className="animate-slide-up-soft">
                    <MembershipCountdown
                        membershipEnd={selectedStudent.membership_end || ''}
                        status={selectedStudent.status}
                    />
                </section>
            )}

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
