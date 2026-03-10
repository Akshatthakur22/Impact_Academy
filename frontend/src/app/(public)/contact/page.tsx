'use client';

import React from "react";
import { motion } from "framer-motion";
import { Phone, Mail, Clock, MapPin, MessageSquare, ArrowRight } from "lucide-react";
import Link from "next/link";

const fadeUp: any = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" } }
};

const staggerContainer: any = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

export default function ContactPage() {
  const contactItems = [
    {
      icon: Phone,
      label: "Call Us",
      value: "+91 99999 99991",
      subtext: "Mon-Sat, 6am to 9pm",
      href: "tel:+919999999991",
      color: "text-blue-600",
      bg: "bg-blue-50"
    },
    {
      icon: Mail,
      label: "Email Us",
      value: "hello@impactacademy.in",
      subtext: "Online support",
      href: "mailto:hello@impactacademy.in",
      color: "text-indigo-600",
      bg: "bg-indigo-50"
    },
    {
      icon: MapPin,
      label: "Visit Us",
      value: "Bangali Square, Indore",
      subtext: "Madhya Pradesh 452016",
      href: "#map",
      color: "text-emerald-600",
      bg: "bg-emerald-50"
    }
  ];

  return (
    <div className="bg-[#FAFAFC] text-neutral-800 selection:bg-blue-600/20 w-full overflow-x-hidden min-h-screen">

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
            <MessageSquare className="w-3 h-3 md:w-4 md:h-4 text-[#0071E3]" />
            <span className="text-[10px] md:text-sm font-semibold text-neutral-600 tracking-wider uppercase">Here to Help</span>
          </motion.div>

          <motion.h1
            variants={fadeUp}
            className="text-5xl md:text-7xl font-semibold tracking-tight leading-[1.1] mb-6 text-neutral-900"
          >
            Get in <span className="text-[#0071E3] relative whitespace-nowrap">
              Touch
              {/* Playful curved underline */}
              <svg className="absolute -bottom-2 md:-bottom-4 left-0 w-full h-3 md:h-4 text-[#0071E3]/20" viewBox="0 0 100 10" preserveAspectRatio="none">
                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="4" fill="none" />
              </svg>
            </span>
          </motion.h1>

          <motion.p
            variants={fadeUp}
            className="text-lg md:text-xl text-neutral-500 max-w-2xl leading-relaxed mb-6"
          >
            Have questions about our programs or schedules? Reach out anytime. Great conversations start with a simple hello.
          </motion.p>
        </motion.div>
      </section>

      {/* 2️⃣ CONTACT CARDS (Bento Style) */}
      <section className="py-12 md:py-20 px-6 max-w-7xl mx-auto relative z-20 md:-mt-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          {contactItems.map((item, i) => (
            <motion.a
              key={i}
              variants={fadeUp}
              href={item.href}
              className="p-8 bg-white rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-neutral-50 flex flex-col items-center text-center group hover:-translate-y-2 transition-transform duration-300"
            >
              <div className={`w-16 h-16 rounded-full ${item.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <item.icon className={`w-8 h-8 ${item.color}`} />
              </div>
              <h3 className="text-xl font-semibold text-neutral-900 mb-2">{item.label}</h3>
              <p className="text-lg font-medium text-[#0071E3] mb-1">{item.value}</p>
              <p className="text-sm font-medium text-neutral-400">{item.subtext}</p>
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* 3️⃣ MAP & LOCATION */}
      <section id="map" className="py-16 md:py-24 px-6 overflow-hidden relative">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="w-full lg:w-1/3 flex flex-col items-start"
          >
            <h2 className="text-3xl md:text-5xl font-semibold mb-4 text-neutral-900 tracking-tight">Visit Our Main Center</h2>
            <p className="text-lg text-neutral-500 leading-relaxed mb-8">
              We&apos;re located in the heart of Indore. Drop by to see our facilities, meet the coaches, and start your journey.
            </p>

            <div className="space-y-6 w-full mb-8">
              <div className="flex items-start gap-4 p-5 bg-white rounded-2xl border border-neutral-100 shadow-sm">
                <div className="w-12 h-12 bg-amber-50 rounded-full flex items-center justify-center shrink-0">
                  <Clock className="w-6 h-6 text-amber-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-neutral-400 uppercase tracking-widest mb-1">Operating Hours</p>
                  <p className="font-semibold text-neutral-900">Mon – Sat: 6:00 AM – 9:00 PM</p>
                </div>
              </div>
            </div>

            <a
              href="https://www.google.com/maps/dir//IMPACT+ACADEMY,+bangali+square,+26,+near+Jain+Mandir+Road,+Shukh+Shanti+Nagar,+Indore,+Madhya+Pradesh+452016"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-neutral-900 text-white rounded-full font-semibold text-lg hover:bg-[#0071E3] hover:scale-105 active:scale-95 transition-all duration-300 shadow-xl shadow-neutral-900/10"
            >
              Get Directions <ArrowRight className="w-5 h-5" />
            </a>
          </motion.div>

          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={fadeUp}
            className="w-full lg:w-2/3 relative"
          >
            <div className="absolute -inset-4 md:-inset-8 bg-gradient-to-tr from-sky-100 to-blue-50 rounded-[3rem] -z-10 rotate-2" />
            <div className="relative w-full aspect-video md:aspect-[21/9] rounded-[2rem] md:rounded-[2.5rem] overflow-hidden shadow-2xl bg-neutral-100 border border-white/50">
              <iframe
                src="https://www.google.com/maps?q=IMPACT%20ACADEMY%20Bangali%20Square%20Indore&output=embed"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                loading="lazy"
                className="absolute inset-0 w-full h-full"
              />
            </div>
          </motion.div>
        </div>
      </section>

    </div>
  );
}