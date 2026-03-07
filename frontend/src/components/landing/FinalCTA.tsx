'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function FinalCTA() {
    return (
        <section className="relative w-full py-32 px-6 overflow-hidden bg-[#0071E3]">
            {/* Minimal atmospheric pattern */}
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '30px 30px' }} />

            <div className="relative z-10 w-full max-w-4xl mx-auto text-center flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                >
                    <h2 className="text-[clamp(2.5rem,6vw,5rem)] font-black tracking-tighter text-white uppercase leading-[0.95] mb-6">
                        Start Your Child's <br className="hidden sm:block" /> Journey Today.
                    </h2>
                </motion.div>

                <motion.p
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-white/80 font-medium text-lg md:text-xl max-w-2xl mb-10"
                >
                    Join a community of parents who want the best for their children. Secure your spot in the upcoming batch.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
                >
                    <Link
                        href="/enroll"
                        className="w-full sm:w-auto px-10 py-5 bg-white text-[#0071E3] font-black text-sm uppercase tracking-widest rounded-full hover:scale-105 active:scale-95 transition-transform shadow-2xl"
                    >
                        Enroll Now
                    </Link>

                    <Link
                        href="/contact"
                        className="w-full sm:w-auto px-10 py-5 bg-black/20 text-white border border-white/20 font-black text-sm uppercase tracking-widest rounded-full hover:bg-black/30 active:scale-95 transition-transform text-center"
                    >
                        Contact Coach
                    </Link>
                </motion.div>
            </div>
        </section>
    );
}
