'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, PartyPopper } from 'lucide-react';

export default function FinalCTA() {
    return (
        <section className="bg-white">
            <div className="max-w-7xl mx-auto px-6 py-24 md:py-32">
                <motion.div
                    initial={{ opacity: 0, scale: 0.98, y: 30 }}
                    whileInView={{ opacity: 1, scale: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="relative bg-[#0071E3] rounded-[3rem] md:rounded-[4rem] overflow-hidden px-6 md:px-16 py-20 md:py-28 text-center flex flex-col items-center shadow-xl shadow-blue-500/10 border-4 border-blue-400/20"
                >

                    {/* Friendly Soft Glowing Accents */}
                    <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-blue-400/30 rounded-full blur-[100px] pointer-events-none translate-x-1/3 -translate-y-1/3" />
                    <div className="absolute bottom-0 left-0 w-[300px] h-[300px] bg-cyan-300/20 rounded-full blur-[80px] pointer-events-none -translate-x-1/3 translate-y-1/3" />

                    {/* Decorative Doodle SVG */}
                    <svg className="absolute top-10 right-10 w-24 h-24 text-amber-300 opacity-80" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>

                    <div className="relative z-10 max-w-3xl flex flex-col items-center">

                        <div className="inline-flex items-center justify-center w-20 h-20 bg-white/20 backdrop-blur-md rounded-full mb-10 shadow-sm border border-white/30">
                            <PartyPopper className="text-white w-10 h-10" />
                        </div>

                        <h2 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.1] mb-8 drop-shadow-sm">
                            Start Your Training <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 italic font-serif">
                                Journey!
                            </span>
                        </h2>

                        <p className="text-blue-100 text-lg md:text-2xl leading-relaxed mb-12 font-medium max-w-2xl">
                            Join hundreds of families already experiencing the fun, confidence, and physical benefits of our elite programs.
                        </p>

                        <div className="flex flex-col sm:flex-row justify-center gap-4 w-full sm:w-auto">
                            <Link
                                href="/enroll"
                                className="group w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-5 bg-white text-[#0071E3] rounded-full font-bold text-xl hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-black/10"
                            >
                                Enroll Now
                                <ArrowRight size={24} className="group-hover:translate-x-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}