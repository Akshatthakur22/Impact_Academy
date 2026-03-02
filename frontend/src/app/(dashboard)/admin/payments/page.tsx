'use client';

import React, { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import Loader from '@/components/ui/Loader';
import Badge from '@/components/ui/Badge';
import { formatCurrency, formatDate } from '@/lib/utils';
import api from '@/lib/api';
import { Payment } from '@/types';

export default function AdminPaymentsPage() {
    const [students, setStudents] = useState<{ id: number; name: string }[]>([]);
    const [selectedStudent, setSelectedStudent] = useState<number | null>(null);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        api.get('/students').then((res) => setStudents(res.data.students || []));
    }, []);

    useEffect(() => {
        if (!selectedStudent) return;
        setLoading(true);
        api.get(`/payments/student/${selectedStudent}`)
            .then((res) => setPayments(res.data))
            .finally(() => setLoading(false));
    }, [selectedStudent]);

    const columns = [
        { key: 'amount', label: 'Amount', render: (p: Payment) => <span className="font-semibold text-[var(--color-neon-green)]">{formatCurrency(p.amount)}</span> },
        { key: 'mode', label: 'Mode', render: (p: Payment) => <span className="uppercase text-xs">{p.mode || '—'}</span> },
        { key: 'plan_duration_months', label: 'Plan', render: (p: Payment) => p.plan_duration_months ? `${p.plan_duration_months} mo` : '—' },
        { key: 'status', label: 'Status', render: (p: Payment) => <Badge status={p.status} /> },
        { key: 'paid_at', label: 'Paid', render: (p: Payment) => formatDate(p.paid_at) },
        { key: 'created_at', label: 'Created', render: (p: Payment) => formatDate(p.created_at) },
    ];

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>Payments</h1>
                <p className="text-sm text-gray-500">View payment history by student</p>
            </div>

            <Card>
                <label className="block text-sm font-medium text-gray-300 mb-1.5">Select Student</label>
                <select
                    className="w-full sm:w-80 bg-[var(--color-dark-700)] border border-[var(--color-dark-600)] rounded-lg px-4 py-2.5 text-sm text-white"
                    value={selectedStudent || ''}
                    onChange={(e) => setSelectedStudent(Number(e.target.value))}
                >
                    <option value="">Choose a student</option>
                    {students.map((s) => (
                        <option key={s.id} value={s.id}>{s.name}</option>
                    ))}
                </select>
            </Card>

            {loading ? (
                <Loader />
            ) : selectedStudent ? (
                <Table columns={columns} data={payments} emptyMessage="No payments found for this student." />
            ) : null}
        </div>
    );
}
