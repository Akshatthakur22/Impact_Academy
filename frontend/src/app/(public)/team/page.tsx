'use client';

import React from 'react';
import { motion } from 'framer-motion';
import api from '@/lib/api';
import { User, Award } from 'lucide-react';

type TeamMember = {
    name: string;
    specialization: string | null;
    branch_name: string | null;
};

const AVATAR_COLORS = ['bg-blue-100 text-blue-600', 'bg-purple-100 text-purple-600', 'bg-orange-100 text-orange-600', 'bg-green-100 text-green-600', 'bg-pink-100 text-pink-600'];

export default function TeamPage() {
    const [team, setTeam] = React.useState<TeamMember[]>([]);
    const [loading, setLoading] = React.useState(true);

    React.useEffect(() => {
        api.get('/public/team')
            .then((res) => setTeam(res.data))
            .catch(console.error)
            .finally(() => setLoading(false));
    }, []);

    return (
        <>
            {/* Hero */}
            <section className="relative py-32 px-6 bg-white overflow-hidden">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-purple-500/5 rounded-full blur-[120px] pointer-events-none" />
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] font-black uppercase tracking-[0.4em] text-[#0071E3] mb-4">
                        Meet Our Coaches
                    </motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-black tracking-tight mb-6">
                        The Team
                    </motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-lg text-neutral-500 font-medium max-w-2xl mx-auto">
                        Expert coaches who don&apos;t just teach — they inspire, mentor, and push you to become your best.
                    </motion.p>
                </div>
            </section>

            {/* Team Grid */}
            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto">
                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="w-8 h-8 border-2 border-[#0071E3] border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : team.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {team.map((member, idx) => (
                                <motion.div
                                    key={idx}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: idx * 0.08 }}
                                    className="bg-white rounded-[2rem] md:rounded-[2.5rem] border border-neutral-100 p-8 text-center hover:shadow-xl hover:shadow-black/[0.03] transition-all group shadow-sm"
                                >
                                    <div className={`w-20 h-20 rounded-3xl ${AVATAR_COLORS[idx % AVATAR_COLORS.length]} flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform`}>
                                        <User size={32} />
                                    </div>
                                    <h3 className="text-xl font-black tracking-tight">{member.name}</h3>
                                    {member.specialization && (
                                        <p className="text-[#0071E3] font-bold text-sm mt-1">{member.specialization}</p>
                                    )}
                                    {member.branch_name && (
                                        <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-500 mt-3">{member.branch_name}</p>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-20 bg-white rounded-[2rem] border border-neutral-100 shadow-sm">
                            <Award size={40} className="text-neutral-500 mx-auto mb-4" />
                            <p className="text-neutral-500 font-bold">Our team page is being updated. Check back soon!</p>
                        </div>
                    )}
                </div>
            </section>
        </>
    );
}
