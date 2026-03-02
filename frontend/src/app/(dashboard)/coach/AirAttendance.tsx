'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ClipboardCheck, Check, X, ChevronRight, Search, Users } from 'lucide-react';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import Loader from '@/components/ui/Loader';

interface StudentEntry {
    id: number;
    name: string;
    present: boolean;
}

export default function AirCoachAttendanceFlow() {
    const [batches, setBatches] = useState<{ id: number; name: string; current_strength: number }[]>([]);
    const [selectedBatch, setSelectedBatch] = useState<number | null>(null);
    const [students, setStudents] = useState<StudentEntry[]>([]);
    const [loading, setLoading] = useState(false);
    const [fetchingStudents, setFetchingStudents] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => {
        setLoading(true);
        api.get('/batches').then((res) => {
            setBatches(res.data.batches || []);
            setLoading(false);
        });
    }, []);

    const loadStudents = async (batchId: number) => {
        setSelectedBatch(batchId);
        setFetchingStudents(true);
        try {
            const res = await api.get(`/batches/${batchId}/students`);
            setStudents(res.data.map((s: { id: number; name: string }) => ({ ...s, present: true })));
        } catch {
            toast.error('Failed to load students.');
        } finally {
            setFetchingStudents(false);
        }
    };

    const togglePresent = (studentId: number) => {
        setStudents((prev) =>
            prev.map((s) => (s.id === studentId ? { ...s, present: !s.present } : s))
        );
    };

    const submitAttendance = async () => {
        setSubmitting(true);
        try {
            await api.post('/attendance/mark', {
                batch_id: selectedBatch,
                date: new Date().toISOString().split('T')[0],
                entries: students.map((s) => ({ student_id: s.id, present: s.present })),
            });
            toast.success('Attendance submitted successfully.');
            setSelectedBatch(null);
            setStudents([]);
        } catch (err: any) {
            const msg = err.response?.data?.detail || 'Failed to submit.';
            toast.error(msg);
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) return <div className="h-[60vh] flex items-center justify-center"><Loader /></div>;

    return (
        <div className="space-y-6">
            <section className="px-1">
                <h1 className="text-3xl font-bold tracking-tight">Attendance</h1>
                <p className="text-[var(--color-secondary)] font-medium mt-1">Mark daily participation</p>
            </section>

            <AnimatePresence mode="wait">
                {!selectedBatch ? (
                    <motion.section
                        key="batch-list"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className="grid gap-4"
                    >
                        <h2 className="text-sm font-bold uppercase tracking-[0.1em] text-[var(--color-secondary)] px-1">Select Batch</h2>
                        {batches.map((batch) => (
                            <button
                                key={batch.id}
                                onClick={() => loadStudents(batch.id)}
                                className="apple-card p-5 w-full flex items-center justify-between apple-card-interactive group text-left"
                            >
                                <div className="flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-xl bg-[var(--color-accent-soft)] flex items-center justify-center text-[var(--color-accent)]">
                                        <Users size={24} />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg">{batch.name}</h3>
                                        <p className="text-sm text-[var(--color-secondary)] font-medium">{batch.current_strength} students enrolled</p>
                                    </div>
                                </div>
                                <ChevronRight size={20} className="text-[var(--color-divider)] group-hover:text-[var(--color-accent)] transition-colors" />
                            </button>
                        ))}
                    </motion.section>
                ) : (
                    <motion.section
                        key="student-list"
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-6"
                    >
                        <div className="flex items-center justify-between px-1">
                            <button onClick={() => setSelectedBatch(null)} className="text-[var(--color-accent)] font-semibold flex items-center gap-1 active:scale-95 transition-transform">
                                <ChevronRight className="rotate-180" size={18} />
                                <span>Back to Batches</span>
                            </button>
                            <span className="text-xs font-bold text-[var(--color-secondary)] uppercase">
                                {batches.find(b => b.id === selectedBatch)?.name}
                            </span>
                        </div>

                        {/* Search Bar */}
                        <div className="relative">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-secondary)]" size={18} />
                            <input
                                type="text"
                                placeholder="Find a student..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                className="w-full h-12 bg-white border border-[var(--color-divider)] rounded-2xl pl-12 pr-4 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-[var(--color-accent-soft)]"
                            />
                        </div>

                        {fetchingStudents ? (
                            <div className="flex h-40 items-center justify-center"><Loader /></div>
                        ) : (
                            <div className="grid gap-3">
                                {students
                                    .filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase()))
                                    .map((student) => (
                                        <motion.button
                                            layout
                                            key={student.id}
                                            onClick={() => togglePresent(student.id)}
                                            className={`apple-card p-4 w-full flex items-center justify-between border transition-all ${student.present ? 'border-green-100 bg-white' : 'border-red-50 bg-red-50/20 shadow-none'
                                                }`}
                                        >
                                            <div className="flex items-center gap-4">
                                                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm ${student.present ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                                                    }`}>
                                                    {student.name.charAt(0)}
                                                </div>
                                                <span className={`font-bold ${student.present ? 'text-[var(--color-foreground)]' : 'text-red-700 opacity-70'}`}>
                                                    {student.name}
                                                </span>
                                            </div>
                                            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${student.present ? 'bg-green-500 text-white shadow-lg shadow-green-200' : 'bg-red-500 text-white shadow-lg shadow-red-100'
                                                }`}>
                                                {student.present ? <Check size={18} strokeWidth={3} /> : <X size={18} strokeWidth={3} />}
                                            </div>
                                        </motion.button>
                                    ))}
                            </div>
                        )}

                        {/* Action Bar */}
                        {!fetchingStudents && (
                            <div className="fixed bottom-24 left-6 right-6 z-40 bg-white border border-[var(--color-divider)] rounded-[32px] p-2 flex items-center justify-between shadow-2xl safe-area-bottom">
                                <div className="pl-6">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-[var(--color-secondary)]">Summary</p>
                                    <p className="font-bold text-[var(--color-foreground)]">{students.filter(s => s.present).length} / {students.length} Present</p>
                                </div>
                                <button
                                    onClick={submitAttendance}
                                    disabled={submitting}
                                    className="apple-button apple-button-primary h-14 min-w-[140px] shadow-xl disabled:opacity-50"
                                >
                                    {submitting ? 'Sending...' : 'Complete'}
                                </button>
                            </div>
                        )}
                    </motion.section>
                )}
            </AnimatePresence>
        </div>
    );
}
