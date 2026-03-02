'use client';

import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    icon?: React.ReactNode;
}

export default function Input({ label, error, icon, className = '', ...props }: InputProps) {
    return (
        <div className="space-y-1.5 w-full">
            {label && (
                <label className="block text-[11px] font-black uppercase tracking-widest text-[var(--color-apple-secondary)] px-1">
                    {label}
                </label>
            )}
            <div className="relative group">
                {icon && (
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--color-apple-secondary)] transition-colors group-focus-within:text-[var(--color-apple-accent)]">
                        {icon}
                    </span>
                )}
                <input
                    className={`
            w-full bg-white border border-[var(--color-apple-divider)]
            rounded-[18px] px-4 py-3.5 text-sm font-medium text-[#1D1D1F] placeholder-gray-400
            transition-all duration-300
            focus:outline-none focus:ring-4 focus:ring-[var(--color-apple-accent)]/10 focus:border-[var(--color-apple-accent)]/30
            ${icon ? 'pl-11' : ''}
            ${error ? 'border-[var(--color-danger)] ring-4 ring-[var(--color-danger)]/5' : ''}
            ${className}
          `}
                    {...props}
                />
            </div>
            {error && <p className="text-[10px] font-bold text-[var(--color-danger)] px-1">{error}</p>}
        </div>
    );
}

export function Select({
    label,
    error,
    children,
    className = '',
    ...props
}: React.SelectHTMLAttributes<HTMLSelectElement> & { label?: string; error?: string }) {
    return (
        <div className="space-y-1.5 w-full">
            {label && (
                <label className="block text-[11px] font-black uppercase tracking-widest text-[var(--color-apple-secondary)] px-1">
                    {label}
                </label>
            )}
            <select
                className={`
          w-full bg-white border border-[var(--color-apple-divider)]
          rounded-[18px] px-4 py-3.5 text-sm font-medium text-[#1D1D1F]
          transition-all duration-300 cursor-pointer
          focus:outline-none focus:ring-4 focus:ring-[var(--color-apple-accent)]/10 focus:border-[var(--color-apple-accent)]/30
          ${error ? 'border-[var(--color-danger)] ring-4 ring-[var(--color-danger)]/5' : ''}
          ${className}
        `}
                {...props}
            >
                {children}
            </select>
            {error && <p className="text-[10px] font-bold text-[var(--color-danger)] px-1">{error}</p>}
        </div>
    );
}
