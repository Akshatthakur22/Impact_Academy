'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, ChevronRight } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { Student } from '@/types';

interface ChildIdentityCardProps {
    student: Student;
    onSelect?: () => void;
    idx?: number;
}

export const ChildIdentityCard = React.memo(({ student, onSelect, idx = 0 }: ChildIdentityCardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            className="apple-card p-5 apple-card-interactive group relative"
            onClick={onSelect}
        >
            <div className="flex items-start justify-between">
                <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-[#F0F0F5] flex items-center justify-center text-[var(--color-accent)] font-bold text-xl">
                        {student.name.charAt(0)}
                    </div>
                    <div>
                        <h3 className="font-bold text-lg">{student.name}</h3>
                        <p className="text-sm text-[var(--color-secondary)] font-medium">
                            {student.age || '—'} years old · {student.gender || 'Active'}
                        </p>
                    </div>
                </div>
                <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${student.status === 'active' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
                    }`}>
                    {student.status}
                </div>
            </div>

            <div className="mt-6 pt-5 border-t border-[var(--color-divider)] flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-medium text-[var(--color-secondary)]">
                    <Calendar size={16} />
                    <span>Valid until {formatDate(student.membership_end)}</span>
                </div>
                <ChevronRight size={18} className="text-[var(--color-divider)] group-hover:text-[var(--color-accent)] transition-colors" />
            </div>
        </motion.div>
    );
});

ChildIdentityCard.displayName = 'ChildIdentityCard';
export default ChildIdentityCard;
