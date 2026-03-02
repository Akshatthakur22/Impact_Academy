'use client';

import React, { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Table from '@/components/ui/Table';
import Badge from '@/components/ui/Badge';
import Loader from '@/components/ui/Loader';
import { useStudents } from '@/hooks/useData';
import { formatCurrency, formatDate } from '@/lib/utils';
import api from '@/lib/api';
import { Student, Payment } from '@/types';

export default function ParentPaymentsPage() {
    const { students, loading: studentsLoading } = useStudents();
    const [selectedChild, setSelectedChild] = useState<number | null>(null);
    const [payments, setPayments] = useState<Payment[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (students.length > 0 && !selectedChild) {
            setSelectedChild(students[0].id);
        }
    }, [students, selectedChild]);

    useEffect(() => {
        if (!selectedChild) return;
        setLoading(true);
        api.get(`/payments/student/${selectedChild}`)
            .then((res) => setPayments(res.data))
            .catch(() => setPayments([]))
            .finally(() => setLoading(false));
    }, [selectedChild]);

    const columns = [
        { key: 'amount', label: 'Amount', render: (p: Payment) => <span className="font-bold text-green-600">{formatCurrency(p.amount)}</span> },
        { key: 'plan_duration_months', label: 'Plan', render: (p: Payment) => p.plan_duration_months ? `${p.plan_duration_months} months` : '—' },
        { key: 'status', label: 'Status', render: (p: Payment) => <Badge status={p.status} /> },
        { key: 'paid_at', label: 'Paid On', render: (p: Payment) => formatDate(p.paid_at) },
    ];

    if (studentsLoading) return <Loader />;

    return (
        <div className="space-y-6 animate-fade-in">
            <div>
                <h1 className="text-3xl font-black tracking-tight text-[#1D1D1F]">Payments</h1>
                <p className="text-sm font-bold text-apple-secondary uppercase tracking-widest mt-1">
                    Payment history for your children
                </p>
            </div>

            {students.length > 1 && (
                <div className="flex gap-2">
                    {students.map((s: Student) => (
                        <button
                            key={s.id}
                            onClick={() => setSelectedChild(s.id)}
                            className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-widest transition-all cursor-pointer haptic-press
                ${selectedChild === s.id
                                    ? 'bg-apple-accent text-white ring-4 ring-apple-accent/10'
                                    : 'bg-white text-apple-secondary border border-apple-divider'
                                }`}
                        >
                            {s.name}
                        </button>
                    ))}
                </div>
            )}

            {loading ? (
                <Loader />
            ) : (
                <Table columns={columns} data={payments} emptyMessage="No payment history found." />
            )}
        </div>
    );
}
