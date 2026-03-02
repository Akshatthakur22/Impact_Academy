'use client';

import React, { useState } from 'react';
import { useBatches } from '@/hooks/useData';
import { useBranch } from '@/context/BranchContext';
import Table from '@/components/ui/Table';
import Button from '@/components/ui/Button';
import Modal from '@/components/ui/Modal';
import Input from '@/components/ui/Input';
import api from '@/lib/api';
import toast from 'react-hot-toast';
import { HiOutlinePlus } from 'react-icons/hi';
import { Batch } from '@/types';

export default function BatchesPage() {
    const { selectedBranchId } = useBranch();
    const { batches, total, loading, refetch } = useBatches({ branch_id: selectedBranchId || undefined });
    const [showModal, setShowModal] = useState(false);
    const [form, setForm] = useState({ name: '', schedule: '', max_capacity: '30' });
    const [submitting, setSubmitting] = useState(false);

    const columns = [
        { key: 'name', label: 'Batch Name', render: (b: Batch) => <span className="font-medium text-white">{b.name}</span> },
        { key: 'coach_name', label: 'Coach', render: (b: Batch) => b.coach_name || <span className="text-gray-600 italic">Unassigned</span> },
        { key: 'schedule', label: 'Schedule', render: (b: Batch) => b.schedule || '—' },
        {
            key: 'strength', label: 'Strength', render: (b: Batch) => (
                <span>
                    <span className="text-[var(--color-neon-green)] font-semibold">{b.current_strength}</span>
                    <span className="text-gray-500">/{b.max_capacity}</span>
                </span>
            ),
        },
        {
            key: 'is_active', label: 'Status', render: (b: Batch) => (
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium ${b.is_active ? 'bg-[var(--color-success)]/15 text-[var(--color-success)]' : 'bg-[var(--color-danger)]/15 text-[var(--color-danger)]'}`}>
                    {b.is_active ? 'Active' : 'Inactive'}
                </span>
            ),
        },
    ];

    const handleCreate = async (e: React.FormEvent) => {
        e.preventDefault();
        setSubmitting(true);
        try {
            await api.post('/batches', {
                name: form.name,
                branch_id: selectedBranchId || 1,
                schedule: form.schedule || null,
                max_capacity: parseInt(form.max_capacity),
            });
            toast.success('Batch created!');
            setShowModal(false);
            setForm({ name: '', schedule: '', max_capacity: '30' });
            refetch();
        } catch {
            toast.error('Failed to create batch.');
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-white" style={{ fontFamily: 'var(--font-heading)' }}>Batches</h1>
                    <p className="text-sm text-gray-500">{total} batches</p>
                </div>
                <Button onClick={() => setShowModal(true)}><HiOutlinePlus /> New Batch</Button>
            </div>
            <Table columns={columns} data={batches} loading={loading} />

            <Modal isOpen={showModal} onClose={() => setShowModal(false)} title="Create Batch">
                <form onSubmit={handleCreate} className="space-y-4">
                    <Input label="Batch Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="e.g., Morning Cricket" />
                    <Input label="Schedule" value={form.schedule} onChange={(e) => setForm({ ...form, schedule: e.target.value })} placeholder="e.g., Mon/Wed/Fri 6:00-7:00 AM" />
                    <Input label="Max Capacity" type="number" value={form.max_capacity} onChange={(e) => setForm({ ...form, max_capacity: e.target.value })} />
                    <div className="flex justify-end gap-3 pt-2">
                        <Button variant="secondary" type="button" onClick={() => setShowModal(false)}>Cancel</Button>
                        <Button type="submit" isLoading={submitting}>Create Batch</Button>
                    </div>
                </form>
            </Modal>
        </div>
    );
}
