'use client';

import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function DashboardShell({ children }: { children: React.ReactNode }) {
    return (
        <div className="min-h-screen bg-[var(--color-dark-900)]">
            <Sidebar />
            <div className="lg:ml-64 flex flex-col min-h-screen">
                <Topbar />
                <main className="flex-1 p-6">
                    {children}
                </main>
            </div>
        </div>
    );
}
