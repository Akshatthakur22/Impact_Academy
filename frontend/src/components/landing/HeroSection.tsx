'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative h-[80vh] min-h-[550px] w-full flex flex-col justify-center overflow-hidden bg-[#F5F5F7]">
            {/* Immersive Background */}
            <div className="absolute inset-0 z-0">
                <img
                    src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2669&auto=format&fit=crop"
                    alt="A young student focused and confident"
                    className="w-full h-full object-cover object-top opacity-90 scale-105 animate-slow-zoom"
                />
                {/* Clean, gradient overlay that isn't too dark, keeping it Apple-clean but preserving text visibility */}
                <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/70" />
            </div>

            <div className="max-w-7xl mx-auto px-6 relative z-10 w-full flex flex-col items-center text-center mt-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    className="mb-6"
                >
                    <span className="px-4 py-1.5 rounded-full border border-white/30 bg-white/20 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-[0.2em] shadow-sm">
                        Indore's Premium Sports Academy
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
                    className="text-[clamp(2.5rem,7vw,6.5rem)] font-black text-white tracking-tighter leading-[1.05]"
                >
                    Build Confidence <br className="hidden md:block" /> That Lasts a Lifetime.
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-6 text-base sm:text-lg md:text-xl text-gray-200 max-w-2xl font-medium leading-relaxed"
                >
                    Give your child the gift of discipline, strength, and focus.
                    World-class coaching in a supportive, high-energy environment.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
                    className="mt-10 flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                >
                    <Link
                        href="/enroll"
                        className="w-full sm:w-auto flex items-center justify-center gap-3 px-10 py-4 lg:py-5 bg-white text-[#1D1D1F] rounded-full font-black text-sm uppercase tracking-widest hover:scale-105 active:scale-95 transition-transform duration-300 shadow-xl"
                    >
                        Enroll Now <ArrowRight size={18} />
                    </Link>

                    <button className="w-full sm:w-auto group flex items-center justify-center gap-4 px-8 py-4 lg:py-5 text-white bg-black/20 backdrop-blur-md rounded-full border border-white/20 hover:bg-white/30 active:scale-95 transition-all duration-300">
                        <Play size={18} className="fill-white" />
                        <span className="text-sm font-black uppercase tracking-widest">Watch Video</span>
                    </button>
                </motion.div>
            </div>

            {/* Social Proof Row - Mobile Optimized */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6, duration: 0.8 }}
                className="absolute bottom-0 inset-x-0 w-full bg-black/40 backdrop-blur-md border-t border-white/10 py-4"
            >
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between sm:justify-center sm:gap-16">
                    <div className="flex flex-col items-center">
                        <span className="text-white font-black text-lg md:text-2xl">500+</span>
                        <span className="text-white/70 text-[10px] uppercase tracking-widest font-bold mt-1">Students</span>
                    </div>
                    <div className="w-px h-8 bg-white/20"></div>
                    <div className="flex flex-col items-center">
                        <span className="text-white font-black text-lg md:text-2xl">50+</span>
                        <span className="text-white/70 text-[10px] uppercase tracking-widest font-bold mt-1">Medals</span>
                    </div>
                    <div className="w-px h-8 bg-white/20 hidden sm:block"></div>
                    <div className="flex flex-col items-center hidden sm:flex">
                        <span className="text-white font-black text-lg md:text-2xl">4</span>
                        <span className="text-white/70 text-[10px] uppercase tracking-widest font-bold mt-1">Branches</span>
                    </div>
                </div>
            </motion.div>
        </section>
    );
}
