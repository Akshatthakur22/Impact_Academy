'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Instagram, Play, ArrowUpRight } from 'lucide-react';

const SOCIAL_POSTS = [
    {
        image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop',
        likes: '1.2k',
        type: 'photo'
    },
    {
        image: 'https://images.unsplash.com/photo-1525642468305-6490656641ab?q=80&w=800&auto=format&fit=crop',
        likes: '850',
        type: 'video'
    },
    {
        image: 'https://images.unsplash.com/photo-1517130038641-a774d04afb3c?q=80&w=800&auto=format&fit=crop',
        likes: '2.4k',
        type: 'photo'
    },
    {
        image: 'https://images.unsplash.com/photo-1555597673-b21d5c935865?q=80&w=800&auto=format&fit=crop',
        likes: '3.1k',
        type: 'video'
    }
];

export default function SocialMediaSection() {
    return (
        <section className="py-20 md:py-32 bg-white overflow-hidden relative">
            <div className="absolute top-10 left-10 w-72 h-72 bg-pink-100 rounded-full blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="flex flex-col md:flex-row md:items-end justify-between mb-12 md:mb-16 gap-6"
                >
                    <div className="max-w-xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pink-50 border border-pink-100 mb-6 group cursor-default">
                            <Instagram className="w-4 h-4 text-pink-500" />
                            <span className="text-[10px] md:text-xs font-bold text-pink-600 tracking-widest uppercase mb-0">
                                Join the Community
                            </span>
                        </div>
                        <h2 className="text-4xl md:text-5xl lg:text-5xl font-semibold tracking-tight text-neutral-900 leading-[1.1]">
                            Follow our daily <br className="hidden md:block" />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-orange-400 italic font-serif">action & vibes.</span>
                        </h2>
                    </div>

                    <a
                        href="https://www.instagram.com/impactacademy007?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-neutral-700 font-bold uppercase tracking-wider group bg-white shadow-sm border border-neutral-200 px-6 py-3 rounded-full hover:border-pink-300 hover:text-pink-600 transition-colors"
                    >
                        @ImpactAcademy
                        <ArrowUpRight size={16} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                    </a>
                </motion.div>

                {/* Instagram Posts Grid */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
                    {SOCIAL_POSTS.map((post, idx) => (
                        <motion.a
                            href="https://www.instagram.com/impactacademy007?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw=="
                            target="_blank"
                            rel="noreferrer"
                            key={idx}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            whileInView={{ opacity: 1, scale: 1, y: 0 }}
                            viewport={{ once: true, margin: "-50px" }}
                            transition={{ delay: idx * 0.1, duration: 0.5, ease: "easeOut" }}
                            className="group relative aspect-[4/5] rounded-[1.5rem] md:rounded-[2rem] overflow-hidden bg-neutral-100 shadow-sm border border-neutral-100 flex flex-col items-center justify-center p-4 hover:shadow-xl transition-all duration-300"
                        >
                            <img
                                src={post.image}
                                alt="Instagram Post"
                                className="absolute inset-0 w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-in-out"
                            />
                            <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/30 transition-colors duration-300 pointer-events-none" />

                            {/* Hover overlay stats */}
                            <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 gap-2">
                                <span className="text-white font-bold flex items-center gap-1 text-lg drop-shadow-md">
                                    ♥ {post.likes}
                                </span>
                            </div>

                            {/* Video Icon Indicator */}
                            {post.type === 'video' && (
                                <div className="absolute top-4 right-4 bg-black/40 backdrop-blur-md rounded-full p-2 z-10">
                                    <Play className="w-4 h-4 text-white fill-white" />
                                </div>
                            )}
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
