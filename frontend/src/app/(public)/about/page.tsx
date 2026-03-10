'use client';

import React from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import {
  Zap, Trophy, Target, ShieldCheck,
  Medal, Users, Activity, MapPin, Smile, ArrowRight, Star, ChevronRight
} from 'lucide-react';
import FounderImage from '../../../../public/images/founder.png';

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function ImpactAcademyAbout() {
  return (
    <div className="bg-[#FAFAFC] text-neutral-800 selection:bg-blue-600/20 w-full overflow-x-hidden">

      {/* 1️⃣ HERO SECTION */}
      <section className="relative pt-16 pb-12 md:pt-28 md:pb-24 px-6 flex flex-col items-center text-center overflow-hidden">
        {/* Soft abstract background elements */}
        <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#0071E3]/10 rounded-full blur-[100px] animate-pulse" style={{ animationDuration: '5s' }} />
        <div className="absolute top-[20%] left-[-10%] w-[600px] h-[600px] bg-amber-400/10 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '7s' }} />

        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="relative z-10 max-w-5xl mx-auto flex flex-col items-center"
        >
          <motion.div variants={fadeUp} className="inline-flex items-center gap-1.5 md:gap-2 px-3 md:px-4 py-1.5 md:py-2 rounded-full bg-white shadow-sm border border-neutral-100 mb-4 md:mb-6">
            <Zap className="w-3 h-3 md:w-4 md:h-4 text-[#0071E3] fill-[#0071E3]" />
            <span className="text-[10px] md:text-sm font-semibold text-neutral-600 tracking-wider uppercase">The Impact Vision • Est. 2017</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl lg:text-8xl font-semibold tracking-tight leading-[1.1] mb-8 text-neutral-900"
          >
            Stronger Futures <br className="hidden md:block" />
            <span className="text-[#0071E3] relative whitespace-nowrap">
              Matter.
              {/* Playful curved underline */}
              <svg className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-3 md:h-4 text-[#0071E3]/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-neutral-500 max-w-2xl leading-relaxed mb-12"
          >
            In an era of digital dependence, Impact Academy was born from a singular mission: <strong className="text-neutral-900 font-semibold">To bring people back to movement.</strong><br /><br />
            Founded at Bangali Square, we’ve grown into a city-wide sanctuary where discipline is celebrated and mediocrity is challenged.
          </motion.p>

          {/* Hero Stats / Social Proof */}
          <motion.div variants={fadeUp} className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 bg-white p-6 sm:p-4 sm:pr-8 rounded-[2rem] sm:rounded-full shadow-sm border border-neutral-100">
            <div className="flex -space-x-4">
              {["/images/about.png", "/images/about2.png", "/images/about3.png", "/images/about1.png"].map((url, i) => (
                <div key={i} className="w-15 h-12 rounded-full border-2 border-white bg-slate-100 overflow-hidden shadow-sm relative" style={{ zIndex: 10 - i }}>
                  <img src={url} alt="Impact Academy Student" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <div className="text-center sm:text-left">
              <p className="text-xl font-semibold text-neutral-900 mb-1">150+ <span className="text-[#0071E3]">Students</span></p>
              <p className="text-xs font-semibold text-neutral-400 uppercase tracking-widest">Growing in Indore</p>
            </div>
          </motion.div>

        </motion.div>
      </section>

      {/* 2️⃣ Bento Grid Stats */}
      <section className="py-12 md:py-20 px-6 max-w-7xl mx-auto relative z-20 md:-mt-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6"
        >
          {/* Card 1 */}
          <motion.div variants={fadeUp} className="p-6 md:p-8 bg-white rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neutral-50 flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-300">
            <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-blue-50 flex items-center justify-center mb-4 md:mb-6 shrink-0">
              <Smile className="w-5 h-5 md:w-7 md:h-7 text-[#0071E3]" />
            </div>
            <div>
              <h3 className="text-xl md:text-2xl font-semibold text-neutral-900 tracking-tight mb-1 md:mb-2">Proven <br className="hidden sm:block" />Expertise</h3>
              <p className="text-xs md:text-sm font-medium text-neutral-500 leading-relaxed">
                Led by Mr. Joshi with 13+ Years of Excellence.
              </p>
            </div>
          </motion.div>

          {/* Card 2 - Accent Color */}
          <motion.div variants={fadeUp} className="p-6 md:p-8 bg-[#0071E3] rounded-[1.5rem] md:rounded-[2.5rem] shadow-lg shadow-blue-600/20 text-white flex flex-col justify-between relative overflow-hidden group hover:-translate-y-2 transition-transform duration-300">
            {/* Decorative element */}
            <div className="absolute -right-6 -top-6 w-24 h-24 md:w-32 md:h-32 bg-white/10 rounded-full blur-2xl flex-shrink-0" />

            <div className="w-10 h-10 md:w-14 md:h-14 rounded-full bg-white/20 flex items-center justify-center mb-4 md:mb-6 backdrop-blur-sm shrink-0">
              <Activity className="w-5 h-5 md:w-7 md:h-7 text-white" />
            </div>
            <div className="relative z-10">
              <p className="text-3xl md:text-5xl font-semibold tracking-tight mb-0 md:mb-2">15:1</p>
              <p className="text-[10px] md:text-sm font-medium text-blue-100 uppercase tracking-wide md:normal-case md:tracking-normal">Coach Ratio</p>
            </div>
          </motion.div>

          {/* Card 3 */}
          <motion.div variants={fadeUp} className="p-6 md:p-8 bg-white rounded-[1.5rem] md:rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neutral-50 flex flex-col justify-between group hover:-translate-y-2 transition-transform duration-300 col-span-2">
            <div className="flex items-center gap-3 md:gap-6 mb-4 md:mb-6 shrink-0">
              <div className="w-10 h-10 md:w-14 md:h-14 bg-amber-50 rounded-full flex items-center justify-center">
                <Trophy className="w-5 h-5 md:w-7 md:h-7 text-amber-500" />
              </div>
              <div className="w-10 h-10 md:w-14 md:h-14 bg-[#0071E3]/10 rounded-full flex items-center justify-center">
                <MapPin className="w-5 h-5 md:w-7 md:h-7 text-[#0071E3]" />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-3xl lg:text-5xl font-semibold tracking-tight text-neutral-900 mb-0 md:mb-2">200+</p>
                <p className="text-[10px] md:text-sm font-medium text-neutral-500 uppercase tracking-wide md:normal-case md:tracking-normal">National Titles</p>
              </div>
              <div>
                <p className="text-3xl lg:text-5xl font-semibold tracking-tight text-neutral-900 mb-0 md:mb-2">4</p>
                <p className="text-[10px] md:text-sm font-medium text-neutral-500 uppercase tracking-wide md:normal-case md:tracking-normal">Branches in Indore</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* 3️⃣ THE FOUNDER */}
      <section className="py-16 md:py-32 px-6 overflow-hidden relative">
        <div className="absolute top-[30%] left-[-20%] w-[800px] h-[800px] bg-indigo-100/40 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 lg:gap-24 items-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="w-full lg:w-1/2 order-2 lg:order-1 flex flex-col items-start"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 border border-indigo-100 mb-6">
              <Star className="w-4 h-4 text-indigo-500 fill-indigo-500" />
              <span className="text-sm font-semibold text-indigo-600 tracking-wider uppercase">The Founder</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-semibold mb-4 text-neutral-900 tracking-tight">Mr. Palash Joshi</h2>

            <div className="flex flex-wrap gap-2 mb-6 md:mb-8">
              {["B.P.Ed", "M.A. Yoga", "National Gold Medalist"].map((tag, idx) => (
                <span key={idx} className="px-4 py-1.5 bg-neutral-100 text-neutral-600 rounded-full text-[10px] sm:text-sm font-medium">
                  {tag}
                </span>
              ))}
            </div>

            <div className="relative mb-8 md:mb-10 pl-5 md:pl-6 border-l-4 border-[#0071E3] py-2">
              <p className="text-lg md:text-xl text-neutral-600 italic leading-relaxed font-medium">
                "Impact Academy was founded with a clear mission: to guide the next generation to grow not only as athletes, but as focused and responsible individuals... When we invest in physical health today, we create a more capable future for society."
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
              <div className="p-5 md:p-6 bg-white rounded-[1.5rem] md:rounded-[2rem] border border-neutral-100 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-emerald-50 rounded-full flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 md:w-6 md:h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="text-xl md:text-2xl font-semibold text-neutral-900 leading-none mb-1">10</p>
                  <p className="text-[10px] md:text-xs font-semibold text-neutral-500 uppercase tracking-wide">Expert Coaches</p>
                </div>
              </div>

              <div className="p-5 md:p-6 bg-white rounded-[1.5rem] md:rounded-[2rem] border border-neutral-100 shadow-sm flex items-center gap-4">
                <div className="w-10 h-10 md:w-12 md:h-12 bg-amber-50 rounded-full flex items-center justify-center shrink-0">
                  <Medal className="w-5 h-5 md:w-6 md:h-6 text-amber-500" />
                </div>
                <div>
                  <div className="flex items-center gap-0.5 text-amber-500 mb-1">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} className="w-3 h-3 fill-current" />)}
                  </div>
                  <p className="text-[10px] md:text-xs font-semibold text-neutral-500 uppercase tracking-wide">Top Rated</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Founder Image */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="w-full lg:w-1/2 order-1 lg:order-2 relative"
          >
            <div className="absolute -inset-4 md:-inset-8 bg-gradient-to-tr from-blue-100 to-indigo-50 rounded-[2.5rem] md:rounded-[3rem] -z-10 rotate-3" />
            <div className="relative w-full aspect-square sm:aspect-[3/4] md:aspect-[4/5] max-h-[600px] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl bg-neutral-100">
              <Image
                src={FounderImage}
                alt="Mr. Palash Joshi"
                fill
                className="object-cover hover:scale-105 transition-transform duration-700"
                placeholder="blur"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-900/60 via-transparent to-transparent opacity-60" />

              {/* Floating Tag */}
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-md border border-white/40 px-5 py-3 rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex items-center gap-3">
                <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
                  <Trophy className="w-5 h-5 text-amber-600" />
                </div>
                <div>
                  <span className="block text-sm font-bold text-neutral-900">Palash Joshi</span>
                  <span className="block text-xs font-semibold text-neutral-500 uppercase">Head Coach</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 4️⃣ SAFETY & VALUES */}
      <section className="py-16 md:py-24 px-6 relative overflow-hidden">
        {/* Soft blob */}
        <div className="absolute top-[10%] right-[-10%] w-[600px] h-[600px] bg-emerald-100/30 rounded-full blur-[100px] -z-10" />

        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer}
            className="md:w-1/2 space-y-8"
          >
            <motion.div variants={fadeUp} className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100">
              <ShieldCheck className="w-4 h-4 text-emerald-600" />
              <span className="text-sm font-semibold text-emerald-600 tracking-wider uppercase">Trust & Safety Standards</span>
            </motion.div>

            <motion.h2 variants={fadeUp} className="text-4xl md:text-5xl font-semibold tracking-tight text-neutral-900">
              Professional. <br />Safe. Trusted.
            </motion.h2>

            <motion.p variants={fadeUp} className="text-lg text-neutral-500 leading-relaxed">
              We understand parents' concerns. That’s why we maintain a strict <strong className="text-neutral-900 font-semibold">15:1 ratio</strong> to ensure every jump, kick, and roll is supervised by an expert.
            </motion.p>

            <motion.div variants={staggerContainer} className="space-y-4">
              {[
                'First Aid Kits Available at all 4 Branches',
                'Professional Grade Impact-Absorbing Mats',
                'International Safety Drills & Supervision'
              ].map((text, i) => (
                <motion.div variants={fadeUp} key={i} className="flex items-center gap-3 md:gap-4 p-4 md:p-5 bg-white rounded-2xl border border-neutral-100 shadow-sm hover:shadow-md transition-shadow">
                  <div className="w-8 h-8 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-4 h-4" />
                  </div>
                  <p className="text-sm md:text-base font-medium text-neutral-700">{text}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={fadeUp}
            className="md:w-1/2 w-full"
          >
            <div className="p-8 md:p-12 bg-white rounded-[2rem] md:rounded-[3rem] shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-neutral-100 relative overflow-hidden group">
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-blue-50 rounded-full blur-3xl group-hover:bg-blue-100 transition-colors" />
              <Activity className="w-10 h-10 md:w-12 md:h-12 text-[#0071E3] mb-6 md:mb-8" />
              <h4 className="text-2xl md:text-3xl font-semibold mb-3 md:mb-4 tracking-tight text-neutral-900 relative z-10">Holistic Growth</h4>
              <p className="text-base md:text-lg text-neutral-500 leading-relaxed relative z-10">We don't just teach sports; we teach life lessons in focus, respect, and physical resilience. Building champions on and off the mat.</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 5️⃣ CALL TO ACTION (Matches Programs Page) */}
      <section className="py-16 md:py-32 px-6 relative overflow-hidden">
        {/* Playful floating shapes */}
        <div className="absolute top-10 left-10 w-24 h-24 border-4 border-[#0071E3]/20 rounded-full animate-[spin_10s_linear_infinite]" />
        <div className="absolute top-1/2 right-20 w-8 h-8 border-4 border-amber-400/40 rotate-45 animate-bounce" style={{ animationDuration: '3s' }} />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="max-w-5xl mx-auto bg-[#0071E3] rounded-[2.5rem] md:rounded-[4rem] p-8 py-12 md:p-24 text-center text-white relative shadow-xl shadow-blue-500/10 border-4 border-blue-400/20 overflow-visible"
        >
          {/* Inner Glow */}
          <div className="absolute top-[0%] left-0 w-full max-w-lg h-full bg-blue-400 blur-[100px] opacity-30 rounded-full pointer-events-none" />

          <div className="relative z-10 flex flex-col items-center">
            <h2 className="text-3xl md:text-6xl font-semibold mb-4 md:mb-6 tracking-tight">
              Start Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 to-amber-100 italic font-serif">Impact</span> Story
            </h2>
            <p className="text-base md:text-xl text-blue-100 max-w-2xl mx-auto mb-10 md:mb-12 leading-relaxed">
              Join Indore's elite sports community today and see the transformation for yourself.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center w-full sm:w-auto">
              <Link
                href="/enroll"
                className="w-full sm:w-auto px-12 py-5 bg-white text-[#0071E3] rounded-full font-bold text-xl hover:bg-neutral-50 hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl flex items-center justify-center gap-2"
              >
                Enroll Now <ChevronRight className="w-6 h-6" />
              </Link>
              <Link
                href="/contact"
                className="w-full sm:w-auto px-12 py-5 bg-white/10 text-white border border-white/20 rounded-full font-bold text-xl hover:bg-white/20 hover:scale-105 active:scale-95 transition-all duration-300 flex items-center justify-center gap-2"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

    </div>
  );
}