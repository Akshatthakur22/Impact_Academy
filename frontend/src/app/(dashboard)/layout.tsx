'use client';

import React from 'react';
import MobileLayout from '@/components/layout/MobileLayout';
import { useAuth } from '@/context/AuthContext';
import { BranchProvider } from '@/context/BranchContext';
import { useRouter } from 'next/navigation';
import Loader from '@/components/ui/Loader';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { user, isLoading } = useAuth();
    const router = useRouter();

    if (isLoading) {
        return (
            <div className="min-h-screen bg-[var(--color-background)] flex items-center justify-center">
                <Loader size="lg" />
            </div>
        );
    }

    if (!user) {
        router.push('/login');
        return null;
    }

    return (
        <BranchProvider>
            <MobileLayout>{children}</MobileLayout>
        </BranchProvider>
    );
}

