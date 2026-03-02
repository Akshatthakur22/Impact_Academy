'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    onClick?: () => void;
    noPadding?: boolean;
}

export default function Card({ children, className = '', onClick, noPadding = false }: CardProps) {
    const Component = onClick ? motion.button : motion.div;

    return (
        <Component
            onClick={onClick}
            whileTap={onClick ? { scale: 0.98 } : undefined}
            className={`soft-platter overflow-hidden text-left w-full ${noPadding ? '' : 'p-6'} ${onClick ? 'cursor-pointer' : ''} ${className}`}
        >
            {children}
        </Component>
    );
}

export function StatCard({
    label,
    value,
    subtitle,
    icon: Icon,
    trend,
    trendValue,
    className = ''
}: {
    label: string;
    value: string | number;
    subtitle?: string;
    icon?: React.ElementType;
    trend?: 'up' | 'down' | 'neutral';
    trendValue?: string;
    className?: string;
}) {
    return (
        <Card className={className}>
            <div className="flex items-start justify-between">
                <div>
                    <p className="text-[11px] font-bold uppercase tracking-widest text-apple-secondary mb-1">
                        {label}
                    </p>
                    <h3 className="text-3xl font-black tracking-tight text-[#1D1D1F]">
                        {value}
                    </h3>
                    {subtitle && (
                        <p className="text-xs font-medium text-apple-secondary mt-1">
                            {subtitle}
                        </p>
                    )}
                </div>
                {Icon && (
                    <div className="p-3 bg-apple-canvas rounded-2xl">
                        <Icon size={20} className="text-apple-accent" strokeWidth={2.5} />
                    </div>
                )}
            </div>

            {trend && (
                <div className="mt-4 flex items-center gap-1.5">
                    <div className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${trend === 'up' ? 'bg-green-100 text-green-700' :
                            trend === 'down' ? 'bg-red-100 text-red-700' :
                                'bg-gray-100 text-gray-700'
                        }`}>
                        {trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'} {trendValue}
                    </div>
                    <span className="text-[10px] font-bold text-apple-secondary uppercase tracking-tighter">
                        vs last month
                    </span>
                </div>
            )}
        </Card>
    );
}
