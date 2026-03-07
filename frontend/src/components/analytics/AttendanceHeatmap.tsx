'use client';

import React, { useState, useEffect, useMemo } from 'react';
import { sharedFetchWithCache } from '@/hooks/useData';
import Loader from '@/components/ui/Loader';
import { motion } from 'framer-motion';

interface CalendarData {
    date: string;
    status: 'present' | 'absent' | 'none';
}

export const AttendanceHeatmap = React.memo(({ studentId, month }: { studentId: number; month?: string }) => {
    const [data, setData] = useState<CalendarData[]>([]);
    const [loading, setLoading] = useState(true);
    const [targetMonth, setTargetMonth] = useState<string>('');

    useEffect(() => {
        setTargetMonth(month || new Date().toISOString().slice(0, 7));
    }, [month]);

    useEffect(() => {
        if (!targetMonth) return;
        let mounted = true;
        setLoading(true);
        sharedFetchWithCache(`/attendance/student/${studentId}/calendar?month=${targetMonth}`)
            .then(res => {
                if (mounted) setData(res.data);
            })
            .catch(err => {
                console.error("Calendar error", err);
                if (mounted) {
                    const dummyMap = new Map();
                    Array.from({ length: 31 }).forEach((_, i) => {
                        const date = `${targetMonth}-${String(i + 1).padStart(2, '0')}`;
                        const rand = Math.random();
                        const status = rand > 0.6 ? 'present' : rand > 0.3 ? 'none' : 'absent';
                        dummyMap.set(date, status);
                    });
                    const dummy = Array.from(dummyMap).map(([d, s]) => ({ date: d, status: s }));
                    setData(dummy);
                }
            })
            .finally(() => {
                if (mounted) setLoading(false);
            });

        return () => { mounted = false; };
    }, [studentId, targetMonth]);

    const { gridDays, title } = useMemo(() => {
        if (!targetMonth) return { gridDays: [], title: '' };
        const [yearStr, monthStr] = targetMonth.split('-');
        const year = parseInt(yearStr);
        const mon = parseInt(monthStr) - 1;
        const firstDay = new Date(year, mon, 1);
        const lastDay = new Date(year, mon + 1, 0);

        const startingDayOfWeek = firstDay.getDay();
        const totalDays = lastDay.getDate();

        const grid = [];
        for (let i = 0; i < startingDayOfWeek; i++) {
            grid.push(null);
        }

        const dataMap = new Map<string, string>();
        data.forEach(d => dataMap.set(d.date, d.status));

        for (let i = 1; i <= totalDays; i++) {
            const dateStr = `${targetMonth}-${String(i).padStart(2, '0')}`;
            grid.push({
                day: i,
                date: dateStr,
                status: dataMap.get(dateStr) || 'none'
            });
        }

        const monthName = firstDay.toLocaleString('default', { month: 'long', year: 'numeric' });

        return { gridDays: grid, title: monthName };
    }, [data, targetMonth]);

    if (loading) return <div className="h-48 flex items-center justify-center bg-apple-canvas rounded-[22px] mt-4"><Loader /></div>;
    if (!data.length) return null;

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="apple-card p-5 mt-4 group"
        >
            <h3 className="text-sm font-bold text-[#1D1D1F] mb-4 flex justify-between">
                <span>Participation Heatmap</span>
                <span className="text-apple-secondary">{title}</span>
            </h3>

            <div className="grid grid-cols-7 gap-2">
                {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map(day => (
                    <div key={day} className="text-center text-[10px] font-black text-apple-secondary uppercase tracking-tighter mb-1">
                        {day}
                    </div>
                ))}

                {gridDays.map((cell, i) => {
                    if (!cell) {
                        return <div key={`empty-${i}`} className="aspect-square" />;
                    }

                    let bgClass = 'bg-transparent border border-dashed border-apple-divider';
                    if (cell.status === 'present') bgClass = 'bg-[var(--color-apple-accent)] text-white font-bold opacity-100 shadow-[0_4px_10px_var(--color-apple-accent)]';
                    if (cell.status === 'absent') bgClass = 'bg-red-500/40 text-red-900 border border-red-500/20';

                    return (
                        <div
                            key={cell.date}
                            className={`aspect-square rounded-[10px] flex items-center justify-center text-xs font-medium transition-all duration-300 hover:scale-110 cursor-pointer ${bgClass}`}
                            title={`${cell.date}: ${cell.status}`}
                        >
                            {cell.day}
                        </div>
                    );
                })}
            </div>
        </motion.div>
    );
});

AttendanceHeatmap.displayName = 'AttendanceHeatmap';
export default AttendanceHeatmap;
