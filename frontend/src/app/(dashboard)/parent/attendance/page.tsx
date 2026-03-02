'use client';

import React, { useState, useEffect } from 'react';
import Card from '@/components/ui/Card';
import Loader from '@/components/ui/Loader';
import { useStudents } from '@/hooks/useData';
import api from '@/lib/api';
import { Student } from '@/types';
import { AttendanceReport } from '@/types';
import { motion } from 'framer-motion';
import { HiOutlineCheckCircle, HiOutlineXCircle, HiOutlineChartPie } from 'react-icons/hi';

export default function ParentAttendancePage() {
    const { students, loading: studentsLoading } = useStudents();
    const [reports, setReports] = useState<Record<number, AttendanceReport>>({});
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (students.length === 0) return;
        setLoading(true);
        Promise.all(
            students.map((s: Student) =>
                api.get(`/attendance/student/${s.id}`).then((res) => ({ id: s.id, data: res.data }))
                    .catch(() => ({ id: s.id, data: null }))
            )
        ).then((results) => {
            const map: Record<number, AttendanceReport> = {};
            results.forEach((r) => {
                if (r.data) map[r.id] = r.data;
            });
            setReports(map);
        }).finally(() => setLoading(false));
    }, [students]);

    if (studentsLoading || loading) return (
        <div className="flex h-60 items-center justify-center">
            <Loader size="lg" />
        </div>
    );

    return (
        <div className="space-y-8">
            <div className="px-1">
                <h1 className="text-4xl font-black tracking-tight text-[#1D1D1F]">Attendance</h1>
                <p className="text-sm font-bold text-apple-secondary uppercase tracking-widest mt-1">
                    Participation Engagement
                </p>
            </div>

            {students.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {students.map((s: Student, idx: number) => {
                        const report = reports[s.id];
                        return (
                            <Card key={s.id} className="haptic-press">
                                <motion.div
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: idx * 0.1 }}
                                >
                                    <h3 className="text-xl font-bold text-[#1D1D1F] mb-6 tracking-tight flex items-center gap-2">
                                        <div className="w-1.5 h-6 bg-apple-accent rounded-full" />
                                        {s.name}
                                    </h3>

                                    {report ? (
                                        <div className="flex flex-col sm:flex-row items-center gap-8">
                                            {/* Minimalist Attendance Ring */}
                                            <div className="relative w-32 h-32 flex items-center justify-center">
                                                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                                                    <circle cx="18" cy="18" r="16" fill="none" stroke="rgba(0,0,0,0.03)" strokeWidth="3" />
                                                    <motion.circle
                                                        initial={{ strokeDasharray: "0 100" }}
                                                        animate={{ strokeDasharray: `${report.attendance_percentage} 100` }}
                                                        transition={{ duration: 1.5, ease: "easeOut" }}
                                                        cx="18" cy="18" r="16" fill="none"
                                                        stroke="var(--color-apple-accent)" strokeWidth="3"
                                                        strokeLinecap="round"
                                                    />
                                                </svg>
                                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                    <span className="text-2xl font-black text-[#1D1D1F]">
                                                        {Math.round(report.attendance_percentage)}%
                                                    </span>
                                                    <p className="text-[9px] font-black text-apple-secondary uppercase tracking-tighter">Engagement</p>
                                                </div>
                                            </div>

                                            <div className="flex-1 grid grid-cols-1 gap-3 w-full">
                                                <div className="flex items-center justify-between p-3 bg-apple-canvas rounded-2xl border border-apple-divider">
                                                    <div className="flex items-center gap-2 text-xs font-bold text-apple-secondary uppercase">
                                                        <HiOutlineCheckCircle className="text-green-500" size={16} />
                                                        <span>Present</span>
                                                    </div>
                                                    <span className="text-sm font-black text-[#1D1D1F]">{report.present_days} Sessions</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 bg-apple-canvas rounded-2xl border border-apple-divider">
                                                    <div className="flex items-center gap-2 text-xs font-bold text-apple-secondary uppercase">
                                                        <HiOutlineXCircle className="text-red-500" size={16} />
                                                        <span>Absent</span>
                                                    </div>
                                                    <span className="text-sm font-black text-[#1D1D1F]">{report.absent_days} Sessions</span>
                                                </div>
                                                <div className="flex items-center justify-between p-3 bg-apple-canvas/50 rounded-2xl border border-dashed border-apple-divider">
                                                    <div className="flex items-center gap-2 text-[10px] font-bold text-apple-secondary uppercase">
                                                        <HiOutlineChartPie className="text-apple-accent" size={14} />
                                                        <span>Total Schedule</span>
                                                    </div>
                                                    <span className="text-sm font-bold text-apple-secondary">{report.total_days}</span>
                                                </div>
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="py-10 text-center bg-apple-canvas rounded-2xl border border-dashed border-apple-divider">
                                            <p className="text-apple-secondary font-bold text-[10px] uppercase tracking-widest">Awaiting Participation Records</p>
                                        </div>
                                    )}
                                </motion.div>
                            </Card>
                        );
                    })}
                </div>
            ) : (
                <Card className="text-center py-20">
                    <p className="text-apple-secondary font-bold text-sm tracking-widest uppercase">No associated family identities</p>
                </Card>
            )}
        </div>
    );
}
