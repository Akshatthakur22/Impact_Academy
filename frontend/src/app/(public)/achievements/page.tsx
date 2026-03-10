'use client';

import React from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { Trophy, Medal, Award, Star } from 'lucide-react';

type Achievement = {
    id: number;
    student_first_name: string;
    title: string;
    competition: string | null;
    achievement_type: string;
    level: string | null;
    date: string | null;
    image_url: string | null;
};

const TYPE_ICONS: Record<string, React.ReactNode> = {
    medal: <Medal size={20} />,
    trophy: <Trophy size={20} />,
    certificate: <Award size={20} />,
    belt: <Star size={20} />,
};

const LEVEL_COLORS: Record<string, string> = {
    gold: 'bg-yellow-100 text-yellow-700 border-yellow-200',
    silver: 'bg-gray-100 text-gray-600 border-gray-200',
    bronze: 'bg-orange-100 text-orange-700 border-orange-200',
};

export default function AchievementsPage() {
    const [achievements, setAchievements] = React.useState<Achievement[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        api.get('/public/achievements')
            .then((res) => setAchievements(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <>
            {/* Hero */}
            <section className="relative py-32 px-6 bg-white overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-yellow-500/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] font-black uppercase tracking-[0.4em] text-[#0071E3] mb-4">
                        Hall of Fame
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-black tracking-tight mb-6">
                        Achievements
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-lg text-neutral-500 font-medium max-w-2xl mx-auto">
                        Our students don&apos;t just train — they compete, they win, and they make us proud.
                    </motion.p>
                </div>
            </section>

            {/* Achievements Grid */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="w-8 h-8 border-2 border-[#0071E3] border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : achievements.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {achievements.map((a, idx) => (
                                <motion.div
                                    key={a.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.05 }}
                                    className="bg-white rounded-[2rem] border border-neutral-100 shadow-sm overflow-hidden hover:shadow-xl hover:shadow-black/[0.03] transition-all"
                                >
                                    {a.image_url && (
                                        <div className="aspect-video overflow-hidden">
                                            <img src={a.image_url} alt={a.title} className="w-full h-full object-cover" />
                                        </div>
                                    )}
                                    <div className="p-6 space-y-3">
                                        <div className="flex items-center gap-2">
                                            <div className="w-8 h-8 rounded-xl bg-[#F5F5F7] flex items-center justify-center text-[#0071E3]">
                                                {TYPE_ICONS[a.achievement_type] || <Award size={20} />}
                                            </div>
                                            {a.level && (
                                                <span className={`text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border ${LEVEL_COLORS[a.level] || 'bg-blue-100 text-blue-600 border-blue-200'}`}>
                                                    {a.level}
                                                </span>
                                            )}
                                        </div>
                                        <h3 className="text-lg font-black tracking-tight">{a.title}</h3>
                                        {a.competition && (
                                            <p className="text-sm text-neutral-500 font-medium">{a.competition}</p>
                                        )}
                                        <div className="flex items-center justify-between pt-2">
                                            <p className="text-xs font-bold text-[#0071E3]">{a.student_first_name}</p>
                                            {a.date && (
                                                <p className="text-[10px] font-bold text-neutral-500 uppercase tracking-widest">
                                                    {new Date(a.date).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}
                                                </p>
                                            )}
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-[2rem] border border-neutral-100 shadow-sm">
                            <Trophy size={48} className="text-yellow-500 mx-auto mb-4" />
                            <h3 className="text-xl font-black mb-2 text-neutral-900">More achievements coming soon!</h3>
                            <p className="text-neutral-500 font-medium">Our students are training hard. Check back for their latest wins.</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
