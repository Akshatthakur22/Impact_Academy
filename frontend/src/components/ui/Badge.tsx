'use client';

import React from 'react';
import { statusBadgeClass } from '@/lib/utils';

interface BadgeProps {
    status: string;
    className?: string;
}

export default function Badge({ status, className = '' }: BadgeProps) {
    return (
        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${statusBadgeClass(status)} ${className}`}>
            {status.replace(/_/g, ' ')}
        </span>
    );
}
