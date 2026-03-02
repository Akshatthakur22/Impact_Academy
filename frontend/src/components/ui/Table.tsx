'use client';

import React from 'react';

/* eslint-disable @typescript-eslint/no-explicit-any */

interface Column {
    key: string;
    label: string;
    render?: (item: any) => React.ReactNode;
    className?: string;
}

interface TableProps {
    columns: Column[];
    data: any[];
    loading?: boolean;
    emptyMessage?: string;
    onRowClick?: (item: any) => void;
}

export default function Table({
    columns,
    data,
    loading = false,
    emptyMessage = 'No data found.',
    onRowClick,
}: TableProps) {
    if (loading) {
        return (
            <div className="soft-platter overflow-hidden">
                <div className="p-12 text-center">
                    <div className="animate-spin h-8 w-8 border-2 border-apple-accent border-t-transparent rounded-full mx-auto" />
                    <p className="text-apple-secondary mt-3 text-xs font-bold uppercase tracking-widest">Loading Records...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="soft-platter overflow-hidden">
            <div className="overflow-x-auto">
                <table className="w-full">
                    <thead>
                        <tr className="border-b border-apple-divider">
                            {columns.map((col) => (
                                <th
                                    key={col.key}
                                    className={`px-6 py-4 text-left text-[10px] font-black text-apple-secondary uppercase tracking-[0.1em] ${col.className || ''}`}
                                >
                                    {col.label}
                                </th>
                            ))}
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-apple-divider">
                        {data.length === 0 ? (
                            <tr>
                                <td colSpan={columns.length} className="px-6 py-16 text-center">
                                    <p className="text-apple-secondary font-bold text-sm tracking-tight opacity-60">
                                        {emptyMessage}
                                    </p>
                                </td>
                            </tr>
                        ) : (
                            data.map((item, idx) => (
                                <tr
                                    key={idx}
                                    className={`hover:bg-apple-canvas/50 transition-colors group ${onRowClick ? 'cursor-pointer active:scale-[0.99] transition-transform' : ''}`}
                                    onClick={() => onRowClick?.(item)}
                                >
                                    {columns.map((col) => (
                                        <td key={col.key} className={`px-6 py-4.5 text-[13px] font-medium text-[#1D1D1F] ${col.className || ''}`}>
                                            {col.render ? col.render(item) : String(item[col.key] ?? '—')}
                                        </td>
                                    ))}
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
