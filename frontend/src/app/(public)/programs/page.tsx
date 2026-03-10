'use client';

import React from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import api from "@/lib/api";
import { PROGRAMS } from "@/data/programs";
import { ArrowRight, ChevronRight, Activity, Shield, Zap, Sparkles, Star, Clock, User, Target } from "lucide-react";

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function ProgramsPage() {
  const [programs, setPrograms] = React.useState<any[]>([]);
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    api
      .get("/public/programs")
      .then((res) => setPrograms(res.data))
      .catch(() => { })
      .finally(() => setLoading(false));
  }, []);

  const data = programs.length ? programs : (PROGRAMS || []);

  return (
    <div className="bg-[#FAFAFC] text-neutral-800 overflow-x-hidden selection:bg-blue-600/20 w-full">

      {/* 1️⃣ HERO SECTION */}
      <section className="relative pt-20 pb-16 md:pt-28 md:pb-24 px-6 flex flex-col items-center text-center overflow-hidden">
        {/* Soft abstract background elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#0071E3]/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '4s' }} />
        <div className="absolute top-[20%] right-[-10%] w-[600px] h-[600px] bg-purple-500/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '6s' }} />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 max-w-4xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white shadow-sm border border-neutral-100 mb-4 md:mb-6">
            <Sparkles className="w-4 h-4 text-[#0071E3]" />
            <span className="text-sm font-semibold text-neutral-600 tracking-wider uppercase">Impact Academy</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] mb-6 text-neutral-900"
          >
            Train Like a <span className="text-[#0071E3] relative whitespace-nowrap">
              Champion
              {/* Playful curved underline */}
              <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#0071E3]/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-neutral-500 max-w-2xl leading-relaxed mb-10"
          >
            Discover our diverse range of training programs designed to build strength, foster discipline, and unlock your true potential in our modern facilities.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <Link
              href="#programs"
              className="px-8 py-4 bg-[#0071E3] text-white rounded-2xl font-semibold text-lg hover:bg-[#005bb5] hover:scale-105 active:scale-95 transition-all duration-300 shadow-lg shadow-blue-600/20 flex items-center justify-center gap-2"
            >
              Explore Programs <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              href="/contact"
              className="px-8 py-4 bg-white text-neutral-900 rounded-2xl font-semibold text-lg hover:bg-neutral-50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-sm border border-neutral-200 flex items-center justify-center gap-2"
            >
              Book a Trial
            </Link>
          </motion.div>
        </motion.div>
      </section>
      {/* 2️⃣ & 5️⃣ PROGRAM SHOWCASE & DETAILS */}
      <section id="programs" className="py-24 md:py-32 px-6 overflow-hidden relative">
        {/* Playful background blob */}
        <div className="absolute top-[30%] left-[-20%] w-[800px] h-[800px] bg-sky-100/30 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto">
          {loading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-[#0071E3] border-t-transparent rounded-full animate-spin" />
            </div>
          ) : (
            <div className="space-y-24 md:space-y-40">
              {data.map((p, i) => {
                const isEven = i % 2 === 0;
                return (
                  <motion.div
                    key={i}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: "-100px" }}
                    variants={fadeUp}
                    className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 lg:gap-24 items-center`}
                  >
                    {/* Image Column */}
                    <div className="w-full lg:w-1/2 relative">
                      <div className={`absolute -inset-4 md:-inset-8 bg-gradient-to-tr ${isEven ? 'from-blue-100 to-indigo-50' : 'from-purple-100 to-pink-50'} rounded-[3rem] -z-10 rotate-3`} />
                      <div className="relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden shadow-2xl bg-neutral-100">
                        {p.image_url || p.image ? (
                          <img
                            src={p.image_url || p.image}
                            alt={p.name}
                            className="w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center text-neutral-400 gap-4">
                            <Activity className="w-16 h-16" />
                            <span className="text-lg font-medium">Activity Image</span>
                          </div>
                        )}

                        {/* 4️⃣ VISUAL ELEMENTS - Floating Badge */}
                        <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md border border-white/40 px-5 py-2.5 rounded-full shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex items-center gap-2">
                          <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="text-sm font-semibold text-neutral-800 tracking-wide">{p.level || "All Levels"}</span>
                        </div>
                      </div>
                    </div>

                    {/* Content Column */}
                    <div className="w-full lg:w-1/2 flex flex-col items-start">
                      <h2 className="text-4xl md:text-5xl font-semibold mb-6 text-neutral-900 tracking-tight">{p.name}</h2>

                      <p className="text-lg text-neutral-500 mb-8 leading-relaxed">
                        Join our {p.name} program and develop essential physical skills in a supportive, modern environment. From mastering fundamental techniques to advanced conditioning, we tailor the path to your growth.
                      </p>

                      {/* 5️⃣ PROGRAM DETAILS IN CLEAN LAYOUT */}
                      <div className="grid grid-cols-2 gap-x-6 gap-y-6 mb-10 w-full bg-white p-6 rounded-[2rem] shadow-sm border border-neutral-100">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                            <User className="w-5 h-5 text-[#0071E3]" />
                          </div>
                          <div>
                            <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider mb-0.5">Suitable Age</p>
                            <p className="font-semibold text-neutral-900">{p.age || "6+ years"}</p>
                          </div>
                        </div>

                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center shrink-0">
                            <Clock className="w-5 h-5 text-purple-600" />
                          </div>
                          <div>
                            <p className="text-xs text-neutral-400 font-medium uppercase tracking-wider mb-0.5">Frequency</p>
                            <p className="font-semibold text-neutral-900">{p.classes || "3 classes/week"}</p>
                          </div>
                        </div>
                      </div>

                      {/* Benefits Pills */}
                      <div className="flex flex-wrap gap-3 mb-10">
                        {(p.benefits || ["Confidence", "Fitness", "Focus"]).slice(0, 4).map((benefit: string, idx: number) => (
                          <span key={idx} className="px-4 py-2 bg-neutral-100 text-neutral-700 rounded-full text-sm font-medium flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-[#0071E3]" />
                            {benefit}
                          </span>
                        ))}
                      </div>

                      <Link
                        href={`/contact`}
                        className="group inline-flex items-center gap-2 text-[#0071E3] font-semibold text-lg hover:text-[#005bb5] transition-colors"
                      >
                        Learn more about {p.name}
                        <div className="w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center group-hover:bg-[#0071E3] group-hover:text-white transition-colors">
                          <ArrowRight className="w-4 h-4" />
                        </div>
                      </Link>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* 6️⃣ CALL TO ACTION */}
      <section className="py-24 md:py-32 px-6 relative overflow-hidden">
        {/* 4️⃣ VISUAL ELEMENTS - Playful floating shapes */}
        <div className="absolute top-10 left-10 w-24 h-24 border-4 border-[#0071E3]/20 rounded-full animate-[spin_10s_linear_infinite]" />
        <div className="absolute top-1/2 right-20 w-8 h-8 border-4 border-amber-400/40 rotate-45 animate-bounce" style={{ animationDuration: '3s' }} />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-5xl mx-auto bg-[#0071E3] rounded-[3rem] md:rounded-[4rem] p-12 md:p-24 text-center text-white relative shadow-xl shadow-blue-500/10 border-4 border-blue-400/20 overflow-visible"
        >
          {/* Inner Glow */}
          <div className="absolute top-[0%] left-0 w-full max-w-lg h-full bg-blue-400 blur-[100px] opacity-30 rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-4xl md:text-6xl font-semibold mb-6 tracking-tight">
              Start Your Journey
            </h2>
            <p className="text-lg md:text-xl text-blue-100 max-w-2xl mx-auto mb-12 leading-relaxed">
              Step into a world of transformation. Whether you're an absolute beginner or looking to perfect your skills, there's a place for you at our academy.
            </p>
            <Link
              href="/enroll"
              className="px-12 py-5 bg-white text-[#0071E3] rounded-full font-bold text-xl hover:bg-neutral-50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl flex items-center gap-2"
            >
              Enroll Now <ChevronRight className="w-6 h-6" />
            </Link>
          </div>
        </motion.div>
      </section>

    </div>
  );
}