'use client';

import React from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { Award, Users, MapPin, Medal } from 'lucide-react';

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

    const statItems = stats
        ? [
            { val: `${stats.total_students}+`, label: 'Happy Students', icon: Users, color: 'text-[#0071E3]', bg: 'bg-blue-50' },
            { val: `${stats.total_coaches}`, label: 'Expert Trainers', icon: Award, color: 'text-amber-500', bg: 'bg-amber-50' },
            { val: `${stats.total_branches}`, label: 'City Branches', icon: MapPin, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { val: '200+', label: 'Medals Won', icon: Medal, color: 'text-purple-500', bg: 'bg-purple-50' },
        ]
        : [
            { val: '500+', label: 'Happy Students', icon: Users, color: 'text-[#0071E3]', bg: 'bg-blue-50' },
            { val: '10+', label: 'Expert Trainers', icon: Award, color: 'text-amber-500', bg: 'bg-amber-50' },
            { val: '4', label: 'City Branches', icon: MapPin, color: 'text-emerald-500', bg: 'bg-emerald-50' },
            { val: '20+', label: 'Competition Medals', icon: Medal, color: 'text-purple-500', bg: 'bg-purple-50' },
        ];

    return (
        <section className="py-24 md:py-32 bg-[#EEF4FF] relative overflow-hidden text-neutral-900 border-t border-b border-[#0071E3]/5">
            {/* Playful background blobs */}
            <div className="absolute top-0 right-10 w-[400px] h-[400px] bg-white rounded-full blur-[80px] pointer-events-none opacity-60" />

            <div className="max-w-7xl mx-auto px-6 relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 24 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="text-center mb-16 md:mb-20"
                >
                    <div className="inline-flex justify-center items-center gap-2 mb-4">
                        <Award className="w-5 h-5 text-amber-500" />
                        <span className="text-sm font-bold text-amber-600 uppercase tracking-widest">Proven Success</span>
                    </div>
                    <h2 className="text-4xl md:text-5xl lg:text-7xl font-extrabold tracking-tight text-[#0071E3] leading-[1.05] mb-6">
                        Amazing Milestones.
                    </h2>
                    <p className="text-lg md:text-xl text-neutral-600 font-medium max-w-2xl mx-auto">
                        See why hundreds of parents trust us to guide their children's athletic and personal growth.
                    </p>
                </motion.div>

                {/* Friendly Stats Grid */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                    className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-20 md:mb-32"
                >
                    {statItems.map((stat, i) => (
                        <div key={i} className="bg-white p-6 md:p-8 rounded-[2rem] shadow-sm flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300">
                            <div className={`w-16 h-16 rounded-full ${stat.bg} ${stat.color} flex items-center justify-center mb-6 shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                                <stat.icon size={32} />
                            </div>
                            <div className={`text-4xl md:text-5xl font-extrabold mb-2 ${stat.color}`}>
                                {stat.val}
                            </div>
                            <div className="text-sm md:text-base text-neutral-500 font-bold tracking-wide uppercase">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Friendly Hall of Fame List */}
                <div className="bg-white rounded-[3rem] p-8 md:p-16 shadow-xl border border-neutral-100 flex flex-col lg:flex-row gap-12 lg:gap-24 items-center relative overflow-hidden">
                    {/* Decorative star */}
                    <div className="absolute top-10 right-10 text-amber-200 opacity-50">
                        <svg width="100" height="100" viewBox="0 0 24 24" fill="currentColor">
                            <path d="M12 2l2.4 7.2h7.6l-6 4.8 2.4 7.2-6-4.8-6 4.8 2.4-7.2-6-4.8h7.6z" />
                        </svg>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.7 }}
                        className="w-full lg:w-1/2 aspect-square md:aspect-[4/3] rounded-[2rem] overflow-hidden shadow-md"
                    >
                        <img
                            src="https://images.unsplash.com/photo-1549476464-37392f717541?q=80&w=1200&auto=format&fit=crop"
                            alt="Happy students celebrating"
                            className="w-full h-full object-cover"
                        />
                    </motion.div>

                    <div className="w-full lg:w-1/2 space-y-8 z-10">
                        <div>
                            <h4 className="text-3xl font-extrabold text-neutral-900 mb-4 tracking-tight">Recent Star Performers</h4>
                            <p className="text-lg text-neutral-500 font-medium">Celebrate the incredible achievements of our young athletes!</p>
                        </div>
                        <div className="space-y-4">
                            {achievements.slice(0, 4).map((a, idx) => (
                                <motion.div
                                    key={a.id}
                                    initial={{ opacity: 0, x: 20 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.1, duration: 0.5 }}
                                    className="flex items-center gap-5 p-5 bg-neutral-50 rounded-2xl hover:bg-[#EEF4FF] transition-colors group"
                                >
                                    <div className="w-12 h-12 rounded-full bg-white shadow-sm flex items-center justify-center text-2xl shrink-0 group-hover:scale-110 transition-transform">
                                        {a.level === 'gold' ? '🥇' : a.level === 'silver' ? '🥈' : a.level === 'bronze' ? '🥉' : '🏆'}
                                    </div>
                                    <div>
                                        <h4 className="text-lg font-bold text-neutral-900 group-hover:text-[#0071E3] transition-colors">{a.title}</h4>
                                        <p className="text-sm font-medium text-neutral-500 mt-1">
                                            {a.student_first_name}{a.competition ? ` @ ${a.competition}` : ''}
                                        </p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}