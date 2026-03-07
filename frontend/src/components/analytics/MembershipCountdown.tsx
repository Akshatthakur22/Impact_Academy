'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

interface MembershipCountdownProps {
    membershipEnd: string;
    status: string;
}

export const MembershipCountdown = React.memo(({ membershipEnd, status }: MembershipCountdownProps) => {
    const { daysRemaining, percentage, colorClass } = useMemo(() => {
        if (!membershipEnd) return { daysRemaining: 0, percentage: 0, colorClass: 'bg-red-500 text-red-700' };
        const today = new Date();
        const end = new Date(membershipEnd);
        const timeDiff = end.getTime() - today.getTime();
        const days = Math.ceil(timeDiff / (1000 * 3600 * 24));

        const daysRemaining = Math.max(0, days);
        const percentage = Math.min(100, Math.max(0, (daysRemaining / 30) * 100));

        let colorClass = 'bg-green-500 text-green-700'; // success
        if (status === 'expired' || daysRemaining === 0) {
            colorClass = 'bg-red-500 text-red-700'; // danger
        } else if (daysRemaining <= 15) {
            colorClass = 'bg-orange-500 text-orange-700'; // warning
        }

        return { daysRemaining, percentage, colorClass };
    }, [membershipEnd, status]);

    const isExpired = status === 'expired' || daysRemaining === 0;

    if (!membershipEnd) return null;

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="apple-card p-5 mt-4"
        >
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-sm font-bold text-apple-secondary uppercase tracking-widest">Membership Status</h3>
                <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-widest ${isExpired ? 'bg-red-100 text-red-700' :
                    daysRemaining <= 15 ? 'bg-orange-100 text-orange-700' : 'bg-green-100 text-green-700'
                    }`}>
                    {isExpired ? 'Expired' : 'Active'}
                </span>
            </div>

            <div className="mb-4">
                <div className="text-3xl font-black tracking-tight text-[#1D1D1F]">
                    {isExpired ? 'Expired' : `${daysRemaining} Days Left`}
                </div>
                <div className="text-xs font-medium text-apple-secondary mt-1">
                    Expires on {new Date(membershipEnd).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' })}
                </div>
            </div>

            <div className="relative h-2 w-full bg-apple-divider rounded-full overflow-hidden">
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${percentage}%` }}
                    transition={{ duration: 1, ease: 'easeOut' }}
                    className={`absolute top-0 left-0 h-full rounded-full ${isExpired ? 'bg-red-500' :
                        daysRemaining <= 15 ? 'bg-orange-500' : 'bg-green-500' // using var(--color-apple-accent) normally, but specific requested semantic colors
                        }`}
                />
            </div>
        </motion.div>
    );
});

MembershipCountdown.displayName = 'MembershipCountdown';
export default MembershipCountdown;
