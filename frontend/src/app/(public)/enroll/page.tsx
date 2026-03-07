'use client';

import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import api from '@/lib/api';
import { CheckCircle, ArrowRight, Loader2, AlertCircle } from 'lucide-react';

type Program = { id: number; name: string; slug: string; };
type Branch = { id: number; name: string; address: string | null; };

function EnrollFormContent() {
    const searchParams = useSearchParams();
    const preselectedProgram = searchParams.get('program');
    const preselectedBranch = searchParams.get('branch');

    const [programs, setPrograms] = React.useState<Program[]>([]);
    const [branches, setBranches] = React.useState<Branch[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [submitting, setSubmitting] = React.useState(false);
    const [submitted, setSubmitted] = React.useState(false);
    const [error, setError] = React.useState<string | null>(null);

    const [form, setForm] = React.useState({
        student_name: '',
        age: '',
        gender: '',
        parent_name: '',
        phone: '',
        email: '',
        branch_id: preselectedBranch || '',
        program_id: '',
        message: '',
    });

    React.useEffect(() => {
        Promise.all([
            api.get('/public/programs'),
            api.get('/public/branches'),
        ]).then(([programsRes, branchesRes]) => {
            setPrograms(programsRes.data);
            setBranches(branchesRes.data);

            // Preselect program by slug
            if (preselectedProgram) {
                const match = programsRes.data.find((p: Program) => p.slug === preselectedProgram);
                if (match) setForm(f => ({ ...f, program_id: String(match.id) }));
            }
            if (preselectedBranch) {
                setForm(f => ({ ...f, branch_id: preselectedBranch }));
            }
        }).catch(console.error).finally(() => setLoading(false));
    }, [preselectedProgram, preselectedBranch]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setSubmitting(true);

        try {
            await api.post('/public/enroll', {
                student_name: form.student_name,
                age: form.age ? parseInt(form.age) : null,
                gender: form.gender || null,
                parent_name: form.parent_name,
                phone: form.phone,
                email: form.email || null,
                branch_id: form.branch_id ? parseInt(form.branch_id) : null,
                program_id: form.program_id ? parseInt(form.program_id) : null,
                message: form.message || null,
            });
            setSubmitted(true);
        } catch (err: any) {
            setError(err?.response?.data?.detail || 'Something went wrong. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    const updateField = (field: string, value: string) => {
        setForm(f => ({ ...f, [field]: value }));
    };

    if (submitted) {
        return (
            <section className="min-h-[80vh] flex items-center justify-center px-6">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="max-w-lg w-full text-center space-y-6 bg-white rounded-[32px] border border-black/[0.06] p-12"
                >
                    <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                        <CheckCircle size={40} className="text-green-600" />
                    </div>
                    <h1 className="text-3xl font-black tracking-tight">Enrollment Submitted!</h1>
                    <p className="text-[#86868B] font-medium text-lg leading-relaxed">
                        Thank you for your interest in Impact Academy. Our team will review your application and <strong className="text-[#1D1D1F]">contact you within 24 hours</strong>.
                    </p>
                    <div className="pt-4 space-y-3">
                        <a href="/programs" className="block py-3 px-6 bg-[#0071E3] text-white rounded-2xl font-black text-sm">
                            Explore More Programs
                        </a>
                        <a href="/" className="block py-3 px-6 bg-black/5 text-[#1D1D1F] rounded-2xl font-bold text-sm">
                            Back to Home
                        </a>
                    </div>
                </motion.div>
            </section>
        );
    }

    return (
        <>
            {/* Hero */}
            <section className="relative py-24 px-6 bg-gradient-to-b from-[#F5F5F7] to-white overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-[#0071E3]/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] font-black uppercase tracking-[0.4em] text-[#0071E3] mb-4">
                        Start Your Journey
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-black tracking-tight mb-6">
                        Enroll Now
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-lg text-[#86868B] font-medium max-w-2xl mx-auto">
                        Fill out the form below and our team will reach out to help you get started.
                    </motion.p>
                </div>
            </section>

            {/* Form */}
            <section className="py-12 px-6 pb-32">
                <div className="max-w-2xl mx-auto">
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="w-8 h-8 border-2 border-[#0071E3] border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : (
                        <motion.form
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            onSubmit={handleSubmit}
                            className="bg-white rounded-[32px] border border-black/[0.06] p-8 md:p-12 space-y-8"
                        >
                            {/* Student Info */}
                            <div>
                                <h3 className="text-lg font-black tracking-tight mb-4">Student Information</h3>
                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Student&apos;s Full Name *"
                                        required
                                        value={form.student_name}
                                        onChange={e => updateField('student_name', e.target.value)}
                                        className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all"
                                    />
                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="number"
                                            placeholder="Age"
                                            min={1}
                                            max={99}
                                            value={form.age}
                                            onChange={e => updateField('age', e.target.value)}
                                            className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all"
                                        />
                                        <select
                                            value={form.gender}
                                            onChange={e => updateField('gender', e.target.value)}
                                            className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all text-[#86868B]"
                                        >
                                            <option value="">Gender</option>
                                            <option value="male">Male</option>
                                            <option value="female">Female</option>
                                            <option value="other">Other</option>
                                        </select>
                                    </div>
                                </div>
                            </div>

                            {/* Parent Info */}
                            <div>
                                <h3 className="text-lg font-black tracking-tight mb-4">Parent / Guardian</h3>
                                <div className="space-y-4">
                                    <input
                                        type="text"
                                        placeholder="Parent / Guardian Name *"
                                        required
                                        value={form.parent_name}
                                        onChange={e => updateField('parent_name', e.target.value)}
                                        className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all"
                                    />
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <input
                                            type="tel"
                                            placeholder="Phone Number *"
                                            required
                                            value={form.phone}
                                            onChange={e => updateField('phone', e.target.value)}
                                            className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all"
                                        />
                                        <input
                                            type="email"
                                            placeholder="Email Address"
                                            value={form.email}
                                            onChange={e => updateField('email', e.target.value)}
                                            className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Program & Branch */}
                            <div>
                                <h3 className="text-lg font-black tracking-tight mb-4">Program & Branch</h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <select
                                        value={form.program_id}
                                        onChange={e => updateField('program_id', e.target.value)}
                                        className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all text-[#86868B]"
                                    >
                                        <option value="">Select Program</option>
                                        {programs.map(p => (
                                            <option key={p.id} value={p.id}>{p.name}</option>
                                        ))}
                                    </select>
                                    <select
                                        value={form.branch_id}
                                        onChange={e => updateField('branch_id', e.target.value)}
                                        className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all text-[#86868B]"
                                    >
                                        <option value="">Select Branch</option>
                                        {branches.map(b => (
                                            <option key={b.id} value={b.id}>{b.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Message */}
                            <div>
                                <textarea
                                    placeholder="Any specific requirements or questions? (optional)"
                                    rows={4}
                                    value={form.message}
                                    onChange={e => updateField('message', e.target.value)}
                                    className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm resize-none transition-all"
                                />
                            </div>

                            {/* Error */}
                            {error && (
                                <div className="flex items-center gap-3 p-4 bg-red-50 rounded-2xl text-red-600 text-sm font-medium">
                                    <AlertCircle size={18} />
                                    {error}
                                </div>
                            )}

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={submitting}
                                className="w-full py-5 bg-[#0071E3] text-white rounded-2xl font-black text-sm flex items-center justify-center gap-2 active:scale-[0.98] transition-transform disabled:opacity-60 disabled:cursor-not-allowed shadow-xl shadow-[#0071E3]/20"
                            >
                                {submitting ? (
                                    <><Loader2 size={18} className="animate-spin" /> Submitting...</>
                                ) : (
                                    <>Submit Enrollment <ArrowRight size={18} /></>
                                )}
                            </button>

                            <p className="text-center text-[11px] text-[#86868B] font-medium">
                                By submitting, you agree to be contacted by Impact Academy regarding enrollment.
                            </p>
                        </motion.form>
                    )}
                </div>
            </section>
        </>
    );
}

export default function EnrollPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-[80vh] flex items-center justify-center">
                    <Loader2 size={32} className="animate-spin text-[#0071E3]" />
                </div>
            }
        >
            <EnrollFormContent />
        </Suspense>
    );
}
