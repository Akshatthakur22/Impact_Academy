'use client';

import React, { useState } from 'react';
import { useStudents } from '@/hooks/useData';
import { useBranch } from '@/context/BranchContext';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import { Select } from '@/components/ui/Input';
import { formatDate } from '@/lib/utils';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { HiOutlinePlus, HiOutlineSearch, HiOutlineCake, HiOutlineCalendar, HiOutlineUser, HiOutlineUpload, HiOutlinePhone, HiOutlineLocationMarker, HiOutlineCreditCard } from 'react-icons/hi';
import { Student } from '@/types';
import Loader from '@/components/ui/Loader';

export default function StudentsPage() {
    const [search, setSearch] = useState('');
    const [statusFilter, setStatusFilter] = useState('');
    const { selectedBranchId } = useBranch();
    const { students, total, loading, refetch } = useStudents({ status: statusFilter || undefined, branch_id: selectedBranchId || undefined });
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: '', email: '', age: '', gender: '', membership_start: '', membership_end: '' });
    const [submitting, setSubmitting] = useState(false);

    // Detail Modal States
    const [selectedStudentId, setSelectedStudentId] = useState<number | null>(null);
    const [studentDetails, setStudentDetails] = useState<any>(null);
    const [loadingDetails, setLoadingDetails] = useState(false);

    // Bulk Import States
    const fileInputRef = React.useRef<HTMLInputElement>(null);
    const [uploading, setUploading] = useState(false);
    const [uploadStats, setUploadStats] = useState<any>(null);

    const filtered = students.filter((s: Student) =>
        s.name.toLowerCase().includes(search.toLowerCase())
    );

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/students', {
                name: form.name,
                email: form.email || null,
                home_branch_id: selectedBranchId || 1,
                age: form.age ? parseInt(form.age) : null,
                gender: form.gender || null,
                membership_start: form.membership_start || null,
                membership_end: form.membership_end || null,
            });
            toast.success('Student created!');
            setShowModal(false);
            setForm({ name: '', email: '', age: '', gender: '', membership_start: '', membership_end: '' });
            refetch();
        } catch {
            toast.error('Failed to create student.');
        } finally {
            setSubmitting(false);
        }
    };

    const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (!file) return;

        const formData = new FormData();
        formData.append('file', file);

        setUploading(true);
        toast.loading('Analyzing and processing CSV...', { id: 'import' });
        try {
            const res = await api.post('/students/bulk-import', formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            toast.success('Bulk Import Completed!', { id: 'import' });
            setUploadStats(res.data);
            refetch();
        } catch (err) {
            toast.error('Failed to import CSV.', { id: 'import' });
        } finally {
            setUploading(false);
            if (fileInputRef.current) fileInputRef.current.value = '';
        }
    };

    const handleViewDetails = async (id: number) => {
        setSelectedStudentId(id);
        setLoadingDetails(true);
        try {
            const res = await api.get(`/students/${id}`);
            setStudentDetails(res.data);
        } catch (err) {
            toast.error('Failed to load student details.');
            setSelectedStudentId(null);
        } finally {
            setLoadingDetails(false);
        }
    };

    return (
        <div className="space-y-6 md:space-y-8">
            {/* Liquid Header */}
            <div className="flex flex-col md:flex-row md:items-end justify-between px-1 gap-4">
                <div>
                    <h1 className="text-3xl md:text-4xl font-black tracking-tight text-[#1D1D1F]">Students</h1>
                    <p className="text-xs md:text-sm font-bold text-apple-secondary uppercase tracking-widest mt-1">
                        {total} Academy Members
                    </p>
                </div>
                <div className="flex items-center gap-2 md:gap-3 w-full md:w-auto">
                    <input
                        type="file"
                        accept=".csv"
                        ref={fileInputRef}
                        onChange={handleFileUpload}
                        className="hidden"
                    />
                    <button
                        onClick={() => fileInputRef.current?.click()}
                        disabled={uploading}
                        className="h-12 flex-1 md:flex-none justify-center px-4 md:px-6 rounded-full bg-apple-canvas border border-apple-divider text-apple-secondary font-bold text-sm tracking-wide flex items-center gap-2 hover:bg-white active:scale-95 transition-all disabled:opacity-50"
                    >
                        <HiOutlineUpload size={18} />
                        <span className="md:inline">{uploading ? 'Processing...' : 'Import CSV'}</span>
                    </button>
                    <button
                        onClick={() => setShowModal(true)}
                        className="h-12 w-12 shrink-0 rounded-full bg-apple-accent text-white flex items-center justify-center shadow-lg shadow-apple-accent/20 active:scale-90 transition-transform"
                    >
                        <HiOutlinePlus size={24} strokeWidth={2.5} />
                    </button>
                </div>
            </div>

            {/* Subtle Filter Bar */}
            <div className="flex flex-col gap-3">
                <div className="relative group">
                    <HiOutlineSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-apple-secondary transition-colors group-focus-within:text-apple-accent" size={18} />
                    <input
                        className="w-full bg-white/50 backdrop-blur-sm border border-apple-divider rounded-2xl pl-12 pr-4 py-3.5 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-apple-accent/10 transition-all"
                        placeholder="Search student identity..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>
                <div className="flex gap-2 overflow-x-auto pb-2 -mx-1 px-1 scrollbar-hide">
                    {['', 'active', 'pending_renewal', 'expired'].map((status) => (
                        <button
                            key={status}
                            onClick={() => setStatusFilter(status)}
                            className={`whitespace-nowrap px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all ${statusFilter === status
                                ? 'bg-apple-accent text-white ring-4 ring-apple-accent/10'
                                : 'bg-white text-apple-secondary border border-apple-divider'
                                }`}
                        >
                            {status || 'All Identity'}
                        </button>
                    ))}
                </div>
            </div>

            {/* Identity Grid */}
            {loading ? (
                <div className="flex h-60 items-center justify-center">
                    <Loader size="lg" />
                </div>
            ) : filtered.length === 0 ? (
                <div className="text-center py-20">
                    <p className="text-apple-secondary font-bold text-sm tracking-widest uppercase">No identities found</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {filtered.map((student: Student) => (
                        <Card key={student.id} className="haptic-press">
                            <div className="flex items-start justify-between mb-6">
                                <div className="flex items-center gap-4">
                                    <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-apple-accent/5 to-apple-accent/15 flex items-center justify-center text-apple-accent text-xl font-black">
                                        {student.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-[#1D1D1F] tracking-tight">{student.name}</h3>
                                        <div className="flex items-center gap-1 text-[10px] font-bold text-apple-secondary uppercase tracking-wider">
                                            <HiOutlineUser size={12} />
                                            <span>{student.gender || 'Person'}</span>
                                        </div>
                                    </div>
                                </div>
                                <Badge status={student.status} />
                            </div>

                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-sm font-medium text-apple-secondary">
                                    <HiOutlineCake className="text-apple-accent/40" />
                                    <span>{student.age || '—'} years of age</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm font-medium text-apple-secondary">
                                    <HiOutlineCalendar className="text-apple-accent/40" />
                                    <span>Term ends {formatDate(student.membership_end)}</span>
                                </div>
                            </div>

                            <div className="mt-6 pt-5 border-t border-apple-divider flex items-center justify-between">
                                <span className="text-[10px] font-bold text-apple-secondary uppercase tracking-widest">Enrollment #00{student.id}</span>
                                <button
                                    onClick={() => handleViewDetails(student.id)}
                                    className="text-[10px] font-black text-apple-accent uppercase tracking-widest hover:underline"
                                >
                                    Details →
                                </button>
                            </div>
                        </Card>
                    ))}
                </div>
            )}

            {/* Liquid Modal for Identity Creation */}
            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="New Identity">
                <form onSubmit={handleCreate} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Identity Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="John Appleseed" />
                        <Input label="Email (for Portal Access)" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="student@example.com" />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Age" type="number" value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} placeholder="18" />
                        <Select label="Gender" value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })}>
                            <option value="">Select</option>
                            <option value="male">Male</option>
                            <option value="female">Female</option>
                            <option value="other">Other</option>
                        </Select>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <Input label="Membership Start" type="date" value={form.membership_start} onChange={(e) => setForm({ ...form, membership_start: e.target.value })} />
                        <Input label="Membership End" type="date" value={form.membership_end} onChange={(e) => setForm({ ...form, membership_end: e.target.value })} />
                    </div>

                    <div className="flex flex-col gap-3 pt-4">
                        <Button type="submit" isLoading={submitting} className="w-full h-14 rounded-2xl bg-apple-accent text-white font-bold">
                            Create Identity
                        </Button>
                        <button
                            type="button"
                            onClick={() => setShowModal(false)}
                            className="w-full text-sm font-bold text-apple-secondary py-2"
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </Modal>

            {/* Import Summary Modal */}
            <Modal isOpen={!!uploadStats} onClose={() => setUploadStats(null)} title="Import Summary">
                {uploadStats && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-3 gap-4 text-center">
                            <div className="p-4 bg-green-50 rounded-2xl border border-green-100">
                                <p className="text-2xl font-black text-green-600">{uploadStats.created}</p>
                                <p className="text-[10px] uppercase font-bold text-green-800 tracking-widest mt-1">Created</p>
                            </div>
                            <div className="p-4 bg-blue-50 rounded-2xl border border-blue-100">
                                <p className="text-2xl font-black text-blue-600">{uploadStats.updated}</p>
                                <p className="text-[10px] uppercase font-bold text-blue-800 tracking-widest mt-1">Updated</p>
                            </div>
                            <div className="p-4 bg-orange-50 rounded-2xl border border-orange-100">
                                <p className="text-2xl font-black text-orange-600">{uploadStats.skipped}</p>
                                <p className="text-[10px] uppercase font-bold text-orange-800 tracking-widest mt-1">Skipped</p>
                            </div>
                        </div>

                        {uploadStats.errors?.length > 0 && (
                            <div className="mt-6">
                                <p className="text-xs font-black uppercase tracking-widest text-apple-secondary mb-3">Row Errors ({uploadStats.errors.length})</p>
                                <div className="max-h-48 overflow-y-auto space-y-2 pr-2 scrollbar-thin">
                                    {uploadStats.errors.map((err: any, i: number) => (
                                        <div key={i} className="p-3 bg-red-50 border border-red-100 rounded-xl text-xs">
                                            <span className="font-bold text-red-800">Row {err.row} ({err.name || 'Unknown'}):</span>
                                            <span className="text-red-600 ml-1">{err.message}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        <button
                            onClick={() => setUploadStats(null)}
                            className="w-full py-4 text-sm font-bold bg-[#1D1D1F] text-white rounded-2xl"
                        >
                            Done
                        </button>
                    </div>
                )}
            </Modal>

            {/* Student Details Modal */}
            <Modal isOpen={!!selectedStudentId} onClose={() => { setSelectedStudentId(null); setStudentDetails(null); }} title="Identity Complete Profile">
                {loadingDetails ? (
                    <div className="flex justify-center items-center py-20">
                        <Loader size="lg" />
                    </div>
                ) : studentDetails ? (
                    <div className="space-y-8">
                        {/* Personal Overview block */}
                        <div className="flex items-start gap-4 p-5 bg-apple-canvas rounded-2xl border border-apple-divider">
                            <div className="h-16 w-16 shrink-0 rounded-full bg-gradient-to-br from-apple-accent/10 to-apple-accent/20 flex items-center justify-center text-apple-accent text-2xl font-black">
                                {studentDetails.name.charAt(0)}
                            </div>
                            <div className="flex-1 min-w-0">
                                <h3 className="text-xl font-black text-[#1D1D1F] truncate">{studentDetails.name}</h3>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 mt-2">
                                    <Badge status={studentDetails.status} />
                                    <span className="text-[11px] font-bold text-apple-secondary uppercase tracking-widest">Enrollment #00{studentDetails.id}</span>
                                </div>
                            </div>
                        </div>

                        {/* Metadata Grid */}
                        <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-apple-secondary flex items-center gap-1"><HiOutlineUser /> Gender</p>
                                <p className="text-sm font-semibold capitalize text-[#1D1D1F]">{studentDetails.gender || 'Unknown'}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-apple-secondary flex items-center gap-1"><HiOutlineCake /> Age</p>
                                <p className="text-sm font-semibold text-[#1D1D1F]">{studentDetails.age ? `${studentDetails.age} years` : '—'}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-apple-secondary flex items-center gap-1"><HiOutlineLocationMarker /> Assigned Branch</p>
                                <p className="text-sm font-semibold capitalize text-[#1D1D1F]">{studentDetails.branch_name || 'Global HQ'}</p>
                            </div>
                            <div className="space-y-1">
                                <p className="text-[10px] font-black uppercase tracking-widest text-apple-secondary flex items-center gap-1"><HiOutlineCalendar /> Membership End</p>
                                <p className="text-sm font-semibold text-[#1D1D1F]">{formatDate(studentDetails.membership_end)}</p>
                            </div>
                        </div>

                        {/* Guardian / Contact Context */}
                        <div className="pt-4 border-t border-apple-divider">
                            <h4 className="text-xs font-black uppercase tracking-widest text-apple-secondary mb-4">Emergency Contact / Guardian</h4>
                            <div className="bg-white border text-left border-apple-divider rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                                <div>
                                    <p className="text-sm font-bold text-[#1D1D1F]">{studentDetails.parent_name || 'Guardian Not Set'}</p>
                                    <p className="text-xs font-semibold text-apple-secondary flex items-center gap-1 mt-1">
                                        <HiOutlinePhone className="opacity-50" /> {studentDetails.parent_phone || 'No Phone on Record'}
                                    </p>
                                </div>
                                {studentDetails.parent_phone && (
                                    <a
                                        href={`tel:${studentDetails.parent_phone}`}
                                        className="inline-flex shrink-0 items-center justify-center h-10 px-4 rounded-full bg-apple-accent/10 border border-apple-accent/20 text-apple-accent text-xs font-bold tracking-wide active:scale-95 transition-all"
                                    >
                                        Call / WhatsApp
                                    </a>
                                )}
                            </div>
                        </div>

                        {/* Batches & Coach Assignment */}
                        <div className="pt-4 border-t border-apple-divider">
                            <h4 className="text-xs font-black uppercase tracking-widest text-apple-secondary mb-4">Batch Enrollments</h4>
                            {studentDetails.current_batches?.length > 0 ? (
                                <div className="space-y-2">
                                    {studentDetails.current_batches.map((b: any, i: number) => (
                                        <div key={i} className="flex items-center justify-between p-3.5 bg-apple-canvas rounded-2xl border border-apple-divider">
                                            <span className="font-semibold text-sm capitalize">{b.batch_name}</span>
                                            <span className="text-[10px] font-bold text-apple-secondary bg-white px-2 py-1 rounded-full uppercase tracking-widest border border-apple-divider">Active</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <p className="text-sm font-medium text-apple-secondary italic">Not currently assigned to any batch.</p>
                            )}
                        </div>

                        {/* Payment Ledger History */}
                        <div className="pt-4 border-t border-apple-divider">
                            <h4 className="text-xs font-black uppercase tracking-widest text-apple-secondary mb-4 flex items-center gap-1">
                                <HiOutlineCreditCard /> Payment History
                            </h4>
                            {studentDetails.payments?.length > 0 ? (
                                <div className="space-y-3">
                                    {studentDetails.payments.map((p: any) => (
                                        <div key={p.id} className="bg-white border border-apple-divider rounded-xl p-4 flex items-center justify-between">
                                            <div>
                                                <p className="text-sm font-black text-[#1D1D1F]">₹{p.amount.toLocaleString()}</p>
                                                <p className="text-xs text-apple-secondary font-medium mt-0.5">{formatDate(p.paid_at)} • {p.mode.toUpperCase()}</p>
                                            </div>
                                            <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-widest rounded-full ${p.status === 'completed' ? 'bg-green-100 text-green-700' :
                                                p.status === 'pending' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'
                                                }`}>
                                                {p.status}
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="p-6 bg-apple-canvas rounded-2xl text-center border border-apple-divider/50 border-dashed">
                                    <p className="text-sm font-bold text-apple-secondary">No recorded payments</p>
                                </div>
                            )}
                        </div>
                    </div>
                ) : null}
            </Modal>
        </div>
    );
}
