'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Sparkles, Star } from 'lucide-react';

export default function HeroSection() {
    return (
        <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden bg-[#F6F6F4] min-h-[90vh] flex items-center">
            {/* Playful background blobs */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#EEF4FF] rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3 pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-amber-50 rounded-full blur-[80px] translate-y-1/3 -translate-x-1/3 pointer-events-none" />

            {/* Decorative SVG Elements (Doodles) */}
            <svg className="absolute top-32 left-10 w-16 h-16 text-amber-300 opacity-60 animate-pulse hidden md:block" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
            </svg>
            <svg className="absolute bottom-40 right-20 w-12 h-12 text-[#0071E3] opacity-30 animate-bounce hidden md:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="10" />
                <path d="M8 14s1.5 2 4 2 4-2 4-2" />
                <line x1="9" y1="9" x2="9.01" y2="9" />
                <line x1="15" y1="9" x2="15.01" y2="9" />
            </svg>

            <div className="max-w-7xl mx-auto px-6 w-full relative z-10">
                <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">

                    {/* Left: Text Content */}
                    <motion.div
                        initial={{ opacity: 0, x: -40 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="flex-1 text-center lg:text-left"
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-[#0071E3]/20 mb-6 lg:mb-8 mx-auto lg:mx-0 shadow-sm">
                            <Sparkles className="w-4 h-4 text-[#0071E3]" />
                            <span className="text-sm font-bold text-[#0071E3] tracking-wide">
                                Every champion starts somewhere.
                            </span>
                        </div>

                        <h1 className="text-5xl sm:text-6xl lg:text-[4.5rem] font-extrabold tracking-tight text-neutral-900 leading-[1.1] mb-6">
                            Where Kids <br className="hidden lg:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#0071E3] to-blue-400">
                                Discover Greatness!
                            </span>
                        </h1>

                        <p className="text-lg sm:text-xl text-neutral-600 font-medium leading-relaxed mb-8 lg:mb-10 max-w-2xl mx-auto lg:mx-0">
                            Gymnastics, Martial Arts, and Fitness in a fun, safe, and high-energy environment. We build unshakeable confidence and discipline that lasts a lifetime.
                        </p>

                        <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <Link
                                href="/programs"
                                className="w-full sm:w-auto px-8 py-4 bg-[#0071E3] text-white rounded-full font-bold text-lg hover:bg-blue-600 active:scale-95 transition-all shadow-xl shadow-blue-500/20 flex items-center justify-center gap-2"
                            >
                                Explore Programs
                            </Link>
                            <Link
                                href="/enroll"
                                className="w-full sm:w-auto px-8 py-4 bg-white text-neutral-900 border-2 border-neutral-100 rounded-full font-bold text-lg hover:border-neutral-200 hover:bg-neutral-50 active:scale-95 transition-all shadow-sm flex items-center justify-center gap-2"
                            >
                                Enroll Now
                                <ArrowRight size={20} className="text-[#0071E3]" />
                            </Link>
                        </div>

                        <div className="mt-10 lg:mt-12 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
                            <div className="flex -space-x-4">
                                <img className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1517130038641-a774d04afb3c?auto=format&fit=crop&q=80&w=100&h=100" alt="Happy Student" />
                                <img className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?auto=format&fit=crop&q=80&w=100&h=100" alt="Happy Student" />
                                <img className="w-12 h-12 rounded-full border-4 border-white object-cover shadow-sm" src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=100&h=100" alt="Happy Student" />
                                <div className="w-12 h-12 rounded-full border-4 border-white bg-amber-100 flex items-center justify-center text-sm font-bold text-amber-600 shadow-sm z-10 relative">
                                    500+
                                </div>
                            </div>
                            <div className="text-sm font-medium text-neutral-600 text-center sm:text-left leading-tight">
                                Join our family of <br className="hidden sm:block" />happy parents & students
                            </div>
                        </div>
                    </motion.div>

                    {/* Right: Friendly Image Frame */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 30 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                        className="flex-1 w-full relative mt-8 lg:mt-0"
                    >
                        {/* Playful blob shape wrapper */}
                        <div className="relative w-full aspect-square md:aspect-[4/5] bg-white rounded-[3rem] md:rounded-[4rem] rounded-tl-[5rem] rounded-br-[5rem] overflow-hidden shadow-2xl border-[12px] border-white">
                            <img
                                src="/images/lan1.png"
                                alt="Kids Training Happy"
                                className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />

                            {/* Floating highlight card */}
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: 0.8 }}
                                className="absolute bottom-6 left-1/2 -translate-x-1/2 md:-translate-x-0 md:left-6 bg-white/95 backdrop-blur-md px-5 py-4 rounded-2xl shadow-xl flex items-center gap-4 border border-neutral-100 w-max"
                            >
                                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center shrink-0">
                                    <Star fill="currentColor" className="text-amber-500 w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm font-extrabold text-neutral-900">Top Rated Academy</p>
                                    <p className="text-xs font-medium text-neutral-500">Loved by kids & parents</p>
                                </div>
                            </motion.div>
                        </div>
                    </motion.div>

                </div>
            </div>
        </section>
    );
}