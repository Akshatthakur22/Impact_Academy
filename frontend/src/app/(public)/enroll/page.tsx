'use client';

import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import api from '@/lib/api';
import { CheckCircle, ArrowRight, Loader2, AlertCircle, Sparkles } from 'lucide-react';

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

type Program = { id: number; name: string; slug: string };
type Branch = { id: number; name: string; address: string | null };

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
    ])
      .then(([programsRes, branchesRes]) => {
        setPrograms(programsRes.data);
        setBranches(branchesRes.data);

        if (preselectedProgram) {
          const match = programsRes.data.find((p: Program) => p.slug === preselectedProgram);
          if (match) setForm(f => ({ ...f, program_id: String(match.id) }));
        }

        if (preselectedBranch) {
          setForm(f => ({ ...f, branch_id: preselectedBranch }));
        }
      })
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [preselectedProgram, preselectedBranch]);

  const updateField = (field: string, value: string) => {
    setForm(f => ({ ...f, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    console.log('🔍 DEBUG: Submitting form with data:', form);

    try {
      console.log('🔍 DEBUG: Making API call to /public/enroll');
      const response = await api.post('/public/enroll', {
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

      console.log('✅ DEBUG: API call successful:', response.data);
      setSubmitted(true);
    } catch (err: any) {
      console.log('❌ DEBUG: API call failed:', err);
      setError(err?.response?.data?.detail || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <section className="min-h-screen flex items-center justify-center px-6 bg-[#FAFAFC]">
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="max-w-lg w-full text-center bg-white rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-neutral-100 p-12 space-y-8"
        >
          <div className="w-24 h-24 rounded-full bg-emerald-50 relative flex items-center justify-center mx-auto">
            <div className="absolute inset-0 bg-emerald-100/50 rounded-full animate-ping" />
            <CheckCircle size={48} className="text-emerald-500 relative z-10" />
          </div>

          <div>
            <h1 className="text-4xl font-semibold tracking-tight text-neutral-900 mb-3">
              Application Received! 🎉
            </h1>
            <p className="text-lg text-neutral-500 leading-relaxed mb-4">
              Thank you for your interest in Impact Academy! We've received your application and sent a confirmation email to you.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-2xl p-4 mb-4">
              <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
              <ol className="text-sm text-blue-800 space-y-1">
                <li>1. Our team will review your application within 24 hours</li>
                <li>2. You'll receive an email notification about our decision</li>
                <li>3. If approved, you'll get login credentials to access your dashboard</li>
                <li>4. You can then track your child's progress and manage payments</li>
              </ol>
            </div>
          </div>

          <div className="flex flex-col gap-4 pt-6">
            <a
              href="/programs"
              className="w-full py-4 bg-[#0071E3] text-white rounded-full font-semibold text-lg hover:scale-[1.02] transition shadow-lg shadow-blue-500/20"
            >
              Explore Programs
            </a>
            <a
              href="/"
              className="w-full py-4 bg-neutral-100 text-neutral-700 rounded-full font-semibold text-lg hover:bg-neutral-200 transition"
            >
              Back to Home
            </a>
          </div>
        </motion.div>
      </section>
    );
  }

  return (
    <div className="bg-[#FAFAFC] text-neutral-800 selection:bg-blue-600/20 min-h-screen w-full overflow-x-hidden">

      {/* 1️⃣ HERO SECTION */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 px-6 flex flex-col items-center text-center overflow-hidden">
        {/* Soft abstract background elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#0071E3]/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-amber-400/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white shadow-sm border border-neutral-100 mb-4 md:mb-6">
            <Sparkles className="w-3 h-3 md:w-4 md:h-4 text-[#0071E3] fill-[#0071E3]" />
            <span className="text-[10px] md:text-sm font-semibold text-neutral-600 tracking-wider uppercase">Application Form</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-4xl md:text-6xl lg:text-7xl font-semibold tracking-tight leading-[1.1] mb-6 text-neutral-900"
          >
            Join <span className="text-[#0071E3] italic">Impact</span> Academy
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-neutral-500 max-w-2xl leading-relaxed mb-6"
          >
            Fill the quick form below. It takes less than 30 seconds to start your child&apos;s athletic journey.
          </motion.p>
        </motion.div>
      </section>

      {/* 2️⃣ FORM CONTAINER */}
      <section className="pb-24 px-4 sm:px-6 relative z-10 md:-mt-10">
        <div className="max-w-3xl mx-auto">
          {loading ? (
            <div className="flex justify-center py-20">
              <Loader2 size={40} className="animate-spin text-[#0071E3]" />
            </div>
          ) : (
            <motion.form
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              onSubmit={handleSubmit}
              className="bg-white rounded-[2rem] md:rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-neutral-100 p-8 sm:p-12 md:p-16 space-y-12"
            >

              {/* SECTION: STUDENT */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 border-b border-neutral-100 pb-4">
                  <span className="w-8 h-8 rounded-full bg-blue-50 text-[#0071E3] font-bold flex items-center justify-center shrink-0">1</span>
                  <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 tracking-tight">Student Details</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Student Name *</label>
                    <input
                      type="text" required placeholder="E.g. Arjun Sharma"
                      value={form.student_name} onChange={e => updateField('student_name', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 placeholder:text-neutral-400 font-medium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Age</label>
                    <input
                      type="number" placeholder="E.g. 12"
                      value={form.age} onChange={e => updateField('age', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 placeholder:text-neutral-400 font-medium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Gender</label>
                    <select
                      value={form.gender} onChange={e => updateField('gender', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 font-medium appearance-none"
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* SECTION: GUARDIAN */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 border-b border-neutral-100 pb-4">
                  <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 font-bold flex items-center justify-center shrink-0">2</span>
                  <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 tracking-tight">Guardian Information</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="md:col-span-2 space-y-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Parent/Guardian Name *</label>
                    <input
                      type="text" required placeholder="E.g. Mr. Sharma"
                      value={form.parent_name} onChange={e => updateField('parent_name', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 placeholder:text-neutral-400 font-medium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Phone Number *</label>
                    <input
                      type="tel" required placeholder="+91"
                      value={form.phone} onChange={e => updateField('phone', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 placeholder:text-neutral-400 font-medium"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Email (Optional)</label>
                    <input
                      type="email" placeholder="name@example.com"
                      value={form.email} onChange={e => updateField('email', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 placeholder:text-neutral-400 font-medium"
                    />
                  </div>
                </div>
              </div>

              {/* SECTION: PROGRAM */}
              <div className="space-y-6">
                <div className="flex items-center gap-4 border-b border-neutral-100 pb-4">
                  <span className="w-8 h-8 rounded-full bg-emerald-50 text-emerald-600 font-bold flex items-center justify-center shrink-0">3</span>
                  <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 tracking-tight">Program Selection</h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Desired Program *</label>
                    <select
                      required
                      value={form.program_id} onChange={e => updateField('program_id', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 font-medium appearance-none"
                    >
                      <option value="">Select Program</option>
                      {programs.map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Preferred Branch *</label>
                    <select
                      required
                      value={form.branch_id} onChange={e => updateField('branch_id', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 font-medium appearance-none"
                    >
                      <option value="">Select Branch</option>
                      {branches.map(b => (
                        <option key={b.id} value={b.id}>{b.name}</option>
                      ))}
                    </select>
                  </div>

                  <div className="md:col-span-2 space-y-2 pt-2">
                    <label className="text-sm font-medium text-neutral-600 ml-1">Message (Optional)</label>
                    <textarea
                      placeholder="Any specific questions or health notes?"
                      rows={4}
                      value={form.message} onChange={e => updateField('message', e.target.value)}
                      className="w-full p-4 bg-neutral-50/50 border border-neutral-200 rounded-2xl focus:bg-white focus:border-[#0071E3] focus:ring-4 focus:ring-blue-500/10 transition-all outline-none text-neutral-900 placeholder:text-neutral-400 font-medium resize-none"
                    />
                  </div>
                </div>
              </div>

              {error && (
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex items-center gap-3 p-4 bg-red-50 border border-red-100 text-red-600 rounded-2xl text-sm font-semibold">
                  <AlertCircle size={20} className="shrink-0" />
                  {error}
                </motion.div>
              )}

              <div className="pt-8">
                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-5 bg-[#0071E3] text-white rounded-2xl md:rounded-[1.5rem] font-semibold text-lg flex items-center justify-center gap-2 hover:bg-blue-600 active:scale-[0.98] transition-all disabled:opacity-60 shadow-[0_0_40px_rgb(0,113,227,0.3)]"
                >
                  {submitting
                    ? (<><Loader2 size={24} className="animate-spin" />Processing...</>)
                    : (<>Submit Application <ArrowRight size={24} /></>)
                  }
                </button>
                <p className="text-center text-xs text-neutral-400 font-medium mt-6">
                  By submitting this form you agree to be contacted by Impact Academy. We respect your privacy.
                </p>
              </div>

            </motion.form>
          )}
        </div>
      </section>
    </div>
  );
}

export default function EnrollPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center bg-[#FAFAFC]">
          <Loader2 size={40} className="animate-spin text-[#0071E3]" />
        </div>
      }
    >
      <EnrollFormContent />
    </Suspense>
  );
}