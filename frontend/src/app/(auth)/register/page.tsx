'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import Input from '@/components/ui/Input';
import { Select } from '@/components/ui/Input';
import Button from '@/components/ui/Button';
import toast from 'react-hot-toast';
import { HiOutlineUser, HiOutlineMail, HiOutlineLockClosed, HiOutlineIdentification } from 'react-icons/hi';
import { motion, AnimatePresence } from 'framer-motion';

export default function RegisterPage() {
    const { register } = useAuth();
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [role, setRole] = useState('parent');
    const [specialization, setSpecialization] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (password.length < 6) {
            toast.error('Access Key must be at least 6 characters.');
            return;
        }
        setLoading(true);
        try {
            await register(name, email, password, role, role === 'coach' ? specialization : undefined);
            toast.success('Account created!');
        } catch (err: unknown) {
            const message = (err as { response?: { data?: { detail?: string } } })?.response?.data?.detail || 'Registration failed';
            toast.error(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-[var(--color-apple-canvas)] flex items-center justify-center px-6 py-12 relative overflow-hidden">
            {/* Subtle Gradient Orbs */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-apple-accent/5 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[30%] h-[30%] bg-indigo-500/5 rounded-full blur-[100px]" />

            <div className="w-full max-w-md relative z-10">
                {/* Logo Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-center mb-10"
                >
                    <Link href="/">
                        <img src="/logo.png" alt="Impact Academy Logo" className="w-16 h-16 mx-auto mb-6 object-contain" />
                    </Link>
                    <h1 className="text-3xl font-black text-[#1D1D1F] tracking-tight">
                        Create Identity
                    </h1>
                    <p className="text-sm font-bold text-apple-secondary uppercase tracking-widest mt-2">
                        Join the Global Academy
                    </p>
                </motion.div>

                {/* Form Platter */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.1 }}
                    className="soft-platter p-8 md:p-10 space-y-6"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="space-y-4">
                            <Input
                                label="Full Legal Name"
                                placeholder="John Appleseed"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                icon={<HiOutlineUser size={20} />}
                                required
                            />
                            <Input
                                label="Email Address"
                                type="email"
                                placeholder="you@apple.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                icon={<HiOutlineMail size={20} />}
                                required
                            />
                            <Input
                                label="Access Key"
                                type="password"
                                placeholder="Min 6 characters"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                icon={<HiOutlineLockClosed size={20} />}
                                required
                            />

                            <Select
                                label="Member Role"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                            >
                                <option value="parent">Parent</option>
                                <option value="coach">Professional Coach</option>
                                <option value="admin">Administrator</option>
                            </Select>

                            <AnimatePresence>
                                {role === 'coach' && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                    >
                                        <Input
                                            label="Professional Specialty"
                                            placeholder="e.g., Cricket, Yoga, Strength"
                                            value={specialization}
                                            onChange={(e) => setSpecialization(e.target.value)}
                                            icon={<HiOutlineIdentification size={20} />}
                                            required
                                        />
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>

                        <Button type="submit" isLoading={loading} className="w-full h-14" size="lg">
                            Begin Journey
                        </Button>
                    </form>

                    <div className="pt-4 text-center">
                        <p className="text-sm font-medium text-apple-secondary">
                            Already a member?{' '}
                            <Link href="/login" className="text-apple-accent font-black hover:underline underline-offset-4">
                                Sign In
                            </Link>
                        </p>
                    </div>
                </motion.div>

                {/* Secure Notice */}
                <p className="mt-10 text-center text-[10px] font-bold text-apple-secondary uppercase tracking-widest opacity-40">
                    Secure identity verification by Impact Academy
                </p>
            </div>
        </div>
    );
}
