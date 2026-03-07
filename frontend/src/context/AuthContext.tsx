'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { User, AuthTokens } from '@/types';
import { saveAuth, getUser, clearAuth, isAuthenticated } from '@/lib/auth';
import api from '@/lib/api';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    login: (identifier: string, password: string) => Promise<void>;
    register: (name: string, email: string, password: string, role: string, specialization?: string) => Promise<void>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    useEffect(() => {
        const stored = getUser();
        if (stored && isAuthenticated()) {
            setUser(stored);
        }
        setIsLoading(false);
    }, []);

    const login = useCallback(async (identifier: string, password: string) => {
        const { data } = await api.post<AuthTokens>('/auth/login', { identifier, password });
        saveAuth(data);
        setUser(data.user);
        router.push(`/${data.user.role}`);
    }, [router]);

    const register = useCallback(async (
        name: string, email: string, password: string, role: string, specialization?: string
    ) => {
        const { data } = await api.post<AuthTokens>('/auth/register', {
            name, email, password, role, specialization,
        });
        saveAuth(data);
        setUser(data.user);
        router.push(`/${data.user.role}`);
    }, [router]);

    const logout = useCallback(() => {
        clearAuth();
        setUser(null);
        router.push('/login');
    }, [router]);

    return (
        <AuthContext.Provider value={{ user, isLoading, login, register, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
