'use client';

import React, { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Loader from '@/components/ui/Loader';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { HiOutlineCheck, HiOutlineX } from 'react-icons/hi';

interface AttendanceEntry {
    id: number;
    student_id: number;
    student_name: string;
    present: boolean;
    status: string;
}

export default function AdminAttendancePage() {
    const [batches, setBatches] = useState<{ id: number; name: string }[]>([]);
    const [selectedBatch, setSelectedBatch] = useState<number | null>(null);
    const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
    const [records, setRecords] = useState<AttendanceEntry[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/batches').then((res) => setBatches(res.data.batches || []));
    }, []);

    const fetchRecords = async () => {
        if (!selectedBatch) return;
        setLoading(true);
        try {
            const res = await api.get(`/attendance/batch/${selectedBatch}/date/${selectedDate}`);
            setRecords(res.data);
        } catch {
            setRecords([]);
        } finally {
            setLoading(false);
        }
    };

    const handleApprove = async (approved: boolean) => {
        try {
            await api.post('/attendance/approve', {
                batch_id: selectedBatch,
                date: selectedDate,
                approved,
            });
            toast.success(approved ? 'Attendance approved!' : 'Attendance rejected.');
            fetchRecords();
        } catch {
            toast.error('Failed to update approval.');
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>Attendance Management</h1>
                <p className="text-sm text-gray-500">View and approve batch attendance records</p>
            </div>

            {/* Filters */}
            <Card className="flex flex-col sm:flex-row gap-4 items-end">
                <div className="flex-1 min-w-0">
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Batch</label>
                    <select
                        className="w-full bg-[var(--color-dark-700)] border border-[var(--color-dark-600)] rounded-lg px-4 py-2.5 text-sm text-white"
                        value={selectedBatch || ''}
                        onChange={(e) => setSelectedBatch(Number(e.target.value))}
                    >
                        <option value="">Select Batch</option>
                        {batches.map((b) => (
                            <option key={b.id} value={b.id}>{b.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-300 mb-1.5">Date</label>
                    <input
                        type="date"
                        className="bg-[var(--color-dark-700)] border border-[var(--color-dark-600)] rounded-lg px-4 py-2.5 text-sm text-white"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                    />
                </div>
                <Button onClick={fetchRecords} disabled={!selectedBatch}>Load Records</Button>
            </Card>

            {/* Records */}
            {loading ? (
                <Loader />
            ) : records.length > 0 ? (
                <div>
                    <div className="flex items-center justify-between mb-4">
                        <p className="text-sm text-gray-400">{records.length} records found</p>
                        {records.some((r) => r.status === 'submitted') && (
                            <div className="flex gap-2">
                                <Button variant="primary" size="sm" onClick={() => handleApprove(true)}>
                                    <HiOutlineCheck /> Approve All
                                </Button>
                                <Button variant="danger" size="sm" onClick={() => handleApprove(false)}>
                                    <HiOutlineX /> Reject All
                                </Button>
                            </div>
                        )}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                        {records.map((r) => (
                            <div
                                key={r.id}
                                className={`flex items-center justify-between p-4 rounded-xl border transition-all
                  ${r.present
                                        ? 'bg-[var(--color-success)]/5 border-[var(--color-success)]/20'
                                        : 'bg-[var(--color-danger)]/5 border-[var(--color-danger)]/20'
                                    }`}
                            >
                                <div>
                                    <p className="text-sm font-medium text-white">{r.student_name}</p>
                                    <Badge status={r.status} />
                                </div>
                                <div className={`text-2xl ${r.present ? 'text-[var(--color-success)]' : 'text-[var(--color-danger)]'}`}>
                                    {r.present ? '✓' : '✗'}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            ) : selectedBatch ? (
                <Card className="text-center py-12">
                    <p className="text-gray-500">No attendance records for this date.</p>
                </Card>
            ) : null}
        </div>
    );
}
