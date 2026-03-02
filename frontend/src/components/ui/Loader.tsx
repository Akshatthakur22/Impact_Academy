'use client';

export default function Loader({ size = 'md' }: { size?: 'sm' | 'md' | 'lg' }) {
    const sizeClasses = { sm: 'h-5 w-5', md: 'h-8 w-8', lg: 'h-12 w-12' };

    return (
        <div className="flex items-center justify-center py-8">
            <div className={`animate-spin ${sizeClasses[size]} border-[3px] border-[var(--color-divider)] border-t-[var(--color-accent)] rounded-full`} />
        </div>
    );
}
