'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { sharedFetchWithCache } from '@/hooks/useData';

type Branch = {
    id: number;
    name: string;
};

type BranchContextType = {
    selectedBranchId: number | null;
    setSelectedBranchId: (id: number | null) => void;
    branches: Branch[];
};

export const BranchContext = createContext<BranchContextType>({
    selectedBranchId: null,
    setSelectedBranchId: () => { },
    branches: [],
});

export function BranchProvider({ children }: { children: React.ReactNode }) {
    const [selectedBranchId, setSelectedBranchId] = useState<number | null>(null);
    const [branches, setBranches] = useState<Branch[]>([]);

    useEffect(() => {
        // Fetch available branches on load seamlessly
        const fetchBranches = async () => {
            try {
                const { data } = await sharedFetchWithCache('/branches');
                setBranches(data);
            } catch (err) {
                console.error("Failed to load branches", err);
            }
        };
        fetchBranches();
    }, []);

    return (
        <BranchContext.Provider value={{ selectedBranchId, setSelectedBranchId, branches }}>
            {children}
        </BranchContext.Provider>
    );
}

export const useBranch = () => useContext(BranchContext);
