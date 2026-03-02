'use client';

import React from 'react';
import { useDailySnapshot, useActionItems } from '@/hooks/useData';
import { useBranch } from '@/context/BranchContext';
import Card from '@/components/ui/Card';
import Loader from '@/components/ui/Loader';
import { formatCurrency, formatDate } from '@/lib/utils';
import { HiOutlineLocationMarker, HiOutlineCash, HiOutlineUsers, HiOutlineCheckCircle } from 'react-icons/hi';
import Table from '@/components/ui/Table';

export default function AdminDashboard() {
    const { selectedBranchId, setSelectedBranchId, branches } = useBranch();
    const { data: snapshot, loading: loadingSnapshot } = useDailySnapshot(selectedBranchId);
    const { data: actionItems, loading: loadingActionItems } = useActionItems(selectedBranchId);

    const loading = loadingSnapshot || loadingActionItems;

    if (loading || !snapshot || !actionItems) return (
        <div className="flex h-60 items-center justify-center">
            <Loader size="lg" />
        </div>
    );

    return (
        <div className="space-y-6 pb-10">
            {/* Section 1: Sticky Branch Selector */}
            <div className="sticky top-0 z-50 bg-[#F5F5F7]/80 backdrop-blur-md pb-4 pt-2 -mx-4 px-4 sm:mx-0 sm:px-0">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">
                            Daily Operations
                        </h1>
                        <p className="text-sm font-medium text-apple-secondary mt-1">
                            Command Center Overview
                        </p>
                    </div>

                    <div className="flex items-center gap-2 bg-white rounded-xl border border-[var(--color-divider)] p-1 shadow-sm">
                        <div className="pl-3 text-apple-secondary">
                            <HiOutlineLocationMarker size={18} />
                        </div>
                        <select
                            className="bg-transparent border-none outline-none py-2 pr-4 pl-1 text-sm font-semibold text-[#1D1D1F] cursor-pointer"
                            value={selectedBranchId || ""}
                            onChange={(e) => {
                                const val = e.target.value;
                                setSelectedBranchId(val ? parseInt(val) : null);
                            }}
                        >
                            <option value="">All Branches</option>
                            {branches.map(b => (
                                <option key={b.id} value={b.id}>{b.name}</option>
                            ))}
                        </select>
                    </div>
                </div>
            </div>

            {/* Section 2: Daily Snapshot (Compact metric cards) */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                <Card className="p-4 apple-card-interactive flex flex-col justify-between h-28">
                    <div className="flex items-center gap-2 text-green-600">
                        <HiOutlineCash size={20} />
                        <span className="text-xs font-bold uppercase tracking-widest">Cash Today</span>
                    </div>
                    <p className="text-2xl font-black">{formatCurrency(snapshot.cash_collected_today)}</p>
                </Card>

                <Card className="p-4 apple-card-interactive flex flex-col justify-between h-28">
                    <div className="flex items-center gap-2 text-blue-600">
                        <HiOutlineUsers size={20} />
                        <span className="text-xs font-bold uppercase tracking-widest">Active Total</span>
                    </div>
                    <p className="text-2xl font-black">{snapshot.active_strength}</p>
                </Card>

                <Card className="p-4 apple-card-interactive flex flex-col justify-between h-28">
                    <div className="flex items-center gap-2 text-purple-600">
                        <HiOutlineCheckCircle size={20} />
                        <span className="text-xs font-bold uppercase tracking-widest">Batches Marked</span>
                    </div>
                    <p className="text-2xl font-black">
                        {snapshot.batches_marked_today} <span className="text-sm text-gray-400 font-medium">/ {snapshot.total_active_batches}</span>
                    </p>
                </Card>
            </div>

            {/* Section 3 & 4: Risk Alerts Tables (High Density) */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-4">

                {/* Expiring Students Table */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1">
                        <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                        <h2 className="text-lg font-bold">Requires Action: Expiring Members</h2>
                    </div>
                    <Card className="overflow-hidden p-0 border border-red-100">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="bg-red-50/50 border-b border-red-100 text-red-800">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold">Student Name</th>
                                        <th className="px-4 py-3 font-semibold">Expiry Date</th>
                                        <th className="px-4 py-3 font-semibold">Parent Contact</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[var(--color-divider)]">
                                    {actionItems.expiring_students.length === 0 ? (
                                        <tr><td colSpan={3} className="px-4 py-8 text-center text-gray-400">All clear! No pending renewals.</td></tr>
                                    ) : (
                                        actionItems.expiring_students.map(student => (
                                            <tr key={student.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-4 py-3 font-semibold">{student.name}</td>
                                                <td className="px-4 py-3 text-red-600 font-medium font-mono text-xs">
                                                    {student.membership_end ? formatDate(student.membership_end) : '—'}
                                                </td>
                                                <td className="px-4 py-3 text-gray-600">{student.parent_phone || 'N/A'}</td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

                {/* Unmarked Batches Table */}
                <div className="space-y-3">
                    <div className="flex items-center gap-2 px-1">
                        <div className="w-2 h-2 rounded-full bg-orange-500" />
                        <h2 className="text-lg font-bold">Pending Attendance Today</h2>
                    </div>
                    <Card className="overflow-hidden p-0 border border-orange-100">
                        <div className="overflow-x-auto">
                            <table className="w-full text-left text-sm whitespace-nowrap">
                                <thead className="bg-orange-50/50 border-b border-orange-100 text-orange-800">
                                    <tr>
                                        <th className="px-4 py-3 font-semibold">Batch</th>
                                        <th className="px-4 py-3 font-semibold">Time</th>
                                        <th className="px-4 py-3 font-semibold">Coach Assigned</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-[var(--color-divider)]">
                                    {actionItems.unmarked_batches.length === 0 ? (
                                        <tr><td colSpan={3} className="px-4 py-8 text-center text-gray-400">All batches marked for today!</td></tr>
                                    ) : (
                                        actionItems.unmarked_batches.map(batch => (
                                            <tr key={batch.id} className="hover:bg-gray-50/50 transition-colors">
                                                <td className="px-4 py-3 font-semibold">{batch.name}</td>
                                                <td className="px-4 py-3 text-gray-600 text-xs font-mono">{batch.schedule}</td>
                                                <td className="px-4 py-3">
                                                    <span className="font-medium">{batch.coach_name}</span>
                                                    {batch.coach_phone && <span className="text-xs text-gray-500 ml-2">({batch.coach_phone})</span>}
                                                </td>
                                            </tr>
                                        ))
                                    )}
                                </tbody>
                            </table>
                        </div>
                    </Card>
                </div>

            </div>
        </div>
    );
}
