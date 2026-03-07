'use client';

import React from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';

type Achievement = {
    id: number;
    student_first_name: string;
    title: string;
    competition: string | null;
    achievement_type: string;
    level: string | null;
};

type Stats = {
    total_students: number;
    total_coaches: number;
    total_branches: number;
    total_achievements: number;
};

export default function AchievementsSection() {
    const [stats, setStats] = React.useState<Stats | null>(null);
    const [achievements, setAchievements] = React.useState<Achievement[]>([]);

    React.useEffect(() => {
        api.get('/public/stats').then((r) => setStats(r.data)).catch(console.error);
        api.get('/public/achievements').then((r) => setAchievements(r.data)).catch(console.error);
    }, []);

    return (
        <section className="py-24 bg-[#111111] text-white">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-6xl font-black tracking-tighter uppercase"
                    >
                        Track Record of <br className="md:hidden" /> <span className="text-[#0071E3]">Success.</span>
                    </motion.h2>
                </div>

                {/* Animated Stats */}
                {stats && (
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 mb-16"
                    >
                        {[
                            { val: `${stats.total_students}+`, label: "Students" },
                            { val: `${stats.total_coaches}`, label: "Coaches" },
                            { val: `${stats.total_branches}`, label: "Branches" },
                            { val: "50+", label: "Medals" }
                        ].map((stat, i) => (
                            <div key={i} className="text-center p-6 bg-white/5 rounded-[2rem] border border-white/10">
                                <div className="text-4xl md:text-5xl font-black text-white">{stat.val}</div>
                                <div className="text-[10px] md:text-xs font-bold uppercase tracking-widest text-[#86868B] mt-2">{stat.label}</div>
                            </div>
                        ))}
                    </motion.div>
                )}

                {/* Photo Grid / Medals */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="aspect-video md:aspect-[4/3] rounded-[2rem] overflow-hidden"
                    >
                        <img src="https://images.unsplash.com/photo-1565992441121-4367c2967103?q=80&w=1200&auto=format&fit=crop" alt="Championship Victory" className="w-full h-full object-cover" />
                    </motion.div>

                    <div className="space-y-4">
                        <h3 className="text-2xl font-black uppercase text-white mb-6">Recent Gold Medals</h3>
                        {achievements.slice(0, 4).map((a, idx) => (
                            <motion.div
                                key={a.id}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-2xl"
                            >
                                <div>
                                    <h4 className="text-lg font-black uppercase tracking-tight">{a.title}</h4>
                                    <p className="text-xs font-bold text-[#86868B] uppercase tracking-widest mt-1">
                                        {a.student_first_name} • {a.competition}
                                    </p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-yellow-500/20 flex items-center justify-center border border-yellow-500/30">
                                    <span className="text-lg">🥇</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
