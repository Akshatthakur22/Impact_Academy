'use client';

import React from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  HiOutlineChevronRight,
  HiOutlineSparkles,
  HiOutlineHeart,
  HiOutlineLightningBolt,
  HiOutlineUserGroup,
  HiOutlineGlobeAlt,
  HiOutlineLocationMarker
} from 'react-icons/hi';
import api from '@/lib/api';

type Branch = {
  id: number;
  name: string;
  address: string;
  contact_number: string;
};

const VALUES = [
  {
    icon: <HiOutlineHeart size={20} />,
    title: 'Community First',
    desc: 'A supportive environment where every member is family.',
  },
  {
    icon: <HiOutlineLightningBolt size={20} />,
    title: 'Energy & Spirit',
    desc: 'High-vibe sessions designed to leave you feeling recharged.',
  },
  {
    icon: <HiOutlineUserGroup size={20} />,
    title: 'Expert Coaching',
    desc: 'Professional mentorship that respects your unique journey.',
  },
  {
    icon: <HiOutlineGlobeAlt size={20} />,
    title: 'Holistic Health',
    desc: 'Balance between physical strength and mental clarity.',
  },
];

export default function LandingPage() {
  const [branches, setBranches] = React.useState<Branch[]>([]);

  React.useEffect(() => {
    const fetchBranches = async () => {
      try {
        const { data } = await api.get('/branches');
        setBranches(data);
      } catch (e) {
        console.error("Failed to load branches");
      }
    };
    fetchBranches();
  }, []);

  return (
    <div className="min-h-screen bg-[var(--color-apple-canvas)] text-[#1D1D1F] overflow-x-hidden selection:bg-apple-accent selection:text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 backdrop-blur-3xl border-b border-black/[0.05]">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 active:scale-95 transition-transform">
            <img src="/logo.png" alt="Impact Academy Logo" className="w-9 h-9 object-contain" />
            <span className="font-black text-lg tracking-tighter">Impact <span className="text-apple-accent">Academy</span></span>
          </Link>

          <div className="flex items-center gap-4">
            <Link
              href="/login"
              className="hidden sm:block text-xs font-black uppercase tracking-widest text-apple-secondary hover:text-apple-accent transition-colors"
            >
              Log In
            </Link>
            <Link
              href="/register"
              className="px-6 py-2.5 text-xs font-black uppercase tracking-widest bg-apple-accent text-white rounded-full hover:shadow-xl hover:shadow-apple-accent/20 active:scale-95 transition-all"
            >
              Join Now
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section: The Soul of the Academy */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
          <div className="flex-1 space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white border border-apple-divider shadow-sm text-apple-accent text-[10px] font-black uppercase tracking-widest"
            >
              <HiOutlineSparkles size={14} />
              Empowering Movement
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-[0.95]"
            >
              Movement <br />
              <span className="text-apple-accent">that inspires.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg md:text-xl font-medium text-apple-secondary max-w-xl leading-relaxed"
            >
              At Impact Academy, we believe fitness is the foundation of a happy life. Join a community that moves together, grows together, and celebrates every win.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex items-center gap-6"
            >
              <Link
                href="/register"
                className="group flex items-center gap-3 px-8 py-5 text-sm font-black bg-[#1D1D1F] text-white rounded-[24px] shadow-2xl hover:bg-black active:scale-95 transition-all"
              >
                Get Started
                <HiOutlineChevronRight className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <div className="hidden sm:block">
                <p className="text-[10px] font-black uppercase tracking-widest text-apple-secondary mb-1">Happy Members</p>
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-apple-canvas" />
                  ))}
                  <div className="w-8 h-8 rounded-full border-2 border-white bg-apple-canvas flex items-center justify-center text-[10px] font-bold">+500</div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9, rotate: 2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 w-full aspect-[4/5] sm:aspect-square bg-white rounded-[40px] shadow-shadow-liquid border border-apple-divider overflow-hidden relative"
          >
            {/* Hero Image Placeholder */}
            <div className="absolute inset-0 bg-[#F2F2F7] flex items-center justify-center group cursor-pointer">
              <img src="https://images.unsplash.com/photo-1541534741688-6078c6bfb5c5?q=80&w=2069&auto=format&fit=crop" alt="Workout Together" className="w-full h-full object-cover opacity-90 group-hover:scale-105 transition-transform duration-1000" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              <div className="absolute bottom-10 left-10 right-10 p-6 bg-white/20 backdrop-blur-xl rounded-3xl border border-white/20 text-white">
                <p className="text-xl font-bold italic">"Energy is contagious. Surround yourself with people who lift you higher."</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Motivational Quote Reveal */}
      <section className="py-20 px-6 bg-white">
        <div className="max-w-4xl mx-auto text-center">
          <span className="text-apple-accent text-3xl">“</span>
          <h2 className="text-3xl md:text-5xl font-black tracking-tight leading-[1.1] mb-8">
            Your body can stand almost anything. It’s your mind that you have to convince.
          </h2>
          <div className="w-12 h-1 bg-apple-divider mx-auto rounded-full" />
        </div>
      </section>

      {/* Side-by-Side: Mentorship & Growth */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto space-y-32">
          {/* Block 1 */}
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 order-2 md:order-1">
              <div className="soft-platter aspect-[4/3] overflow-hidden flex items-center justify-center bg-[#f2f2f7]">
                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=2070&auto=format&fit=crop" alt="Coaching" className="w-full h-full object-cover" />
              </div>
            </div>
            <div className="flex-1 order-1 md:order-2 space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-apple-accent">Expert Guidance</h3>
              <h4 className="text-4xl md:text-5xl font-black tracking-tight">Mentorship that matters.</h4>
              <p className="text-lg font-medium text-apple-secondary leading-relaxed">
                Our coaches don't just instruct; they inspire. Every program is tailored to your pace, ensuring steady progress and zero burnout.
              </p>
              <ul className="space-y-3 pt-4">
                {['Personalized Growth Plans', 'Data-Driven Feedback', 'Direct Coach Access'].map(p => (
                  <li key={p} className="flex items-center gap-3 text-sm font-bold text-[#1D1D1F]">
                    <div className="w-5 h-5 rounded-full bg-apple-accent/10 flex items-center justify-center text-apple-accent">
                      <HiOutlineSparkles size={12} />
                    </div>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Block 2 */}
          <div className="flex flex-col md:flex-row items-center gap-16 lg:gap-24">
            <div className="flex-1 space-y-6">
              <h3 className="text-[11px] font-black uppercase tracking-[0.3em] text-apple-accent">Our Space</h3>
              <h4 className="text-4xl md:text-5xl font-black tracking-tight">Focus in stillness.</h4>
              <p className="text-lg font-medium text-apple-secondary leading-relaxed">
                We've designed a sanctuary for focus. Minimalist interiors, natural light, and premium equipment create an atmosphere where your goals become reality.
              </p>
              <div className="grid grid-cols-2 gap-4 mt-8">
                <div className="p-6 bg-white rounded-3xl border border-apple-divider">
                  <p className="text-3xl font-black text-[#1D1D1F]">24/7</p>
                  <p className="text-[10px] font-bold text-apple-secondary uppercase tracking-widest mt-1">Access</p>
                </div>
                <div className="p-6 bg-white rounded-3xl border border-apple-divider">
                  <p className="text-3xl font-black text-[#1D1D1F]">10k+</p>
                  <p className="text-[10px] font-bold text-apple-secondary uppercase tracking-widest mt-1">Sq Feet</p>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full">
              <div className="soft-platter aspect-[4/3] overflow-hidden flex items-center justify-center bg-[#f2f2f7]">
                <img src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=2070&auto=format&fit=crop" alt="Gym Space" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brief About Section: Bento Values */}
      <section className="py-32 px-6 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-apple-secondary">Briefly About Us</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tight">The Impact Standard.</h3>
            <p className="text-apple-secondary font-medium max-w-xl mx-auto italic">
              Building a healthier generation through community, discipline, and modern management.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-[32px] border border-apple-divider hover:shadow-xl hover:shadow-black/[0.02] transition-all group"
              >
                <div className="w-10 h-10 rounded-2xl bg-apple-canvas flex items-center justify-center text-apple-accent mb-6 group-hover:scale-110 transition-transform">
                  {v.icon}
                </div>
                <h4 className="text-lg font-black tracking-tight mb-2">{v.title}</h4>
                <p className="text-sm font-medium text-apple-secondary leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Branch Locations Section */}
      <section className="py-20 px-6 bg-white border-t border-apple-divider">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-[11px] font-black uppercase tracking-[0.4em] text-apple-secondary">Our Locations</h2>
            <h3 className="text-4xl md:text-5xl font-black tracking-tight">Find us near you.</h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {branches.map(branch => (
              <div key={branch.id} className="p-8 rounded-[32px] bg-[#f2f2f7] border border-apple-divider">
                <div className="w-10 h-10 rounded-2xl bg-white flex items-center justify-center text-black mb-6 shadow-sm">
                  <HiOutlineLocationMarker size={20} />
                </div>
                <h4 className="text-xl font-black tracking-tight mb-2">{branch.name}</h4>
                <p className="text-sm font-medium text-apple-secondary mb-4">{branch.address || "Address coming soon"}</p>
                <a href={`tel:${branch.contact_number}`} className="inline-flex items-center text-xs font-bold text-apple-accent hover:underline">
                  Call: {branch.contact_number}
                </a>
              </div>
            ))}
          </div>

          <div className="mt-16 bg-[#f2f2f7] p-8 rounded-[32px] border border-apple-divider max-w-2xl mx-auto">
            <h4 className="text-2xl font-black mb-6 text-center tracking-tight">Send an Inquiry</h4>
            <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Inquiry Sent! We will contact you shortly.') }}>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" className="w-full p-3 bg-white rounded-xl border border-gray-200 outline-none focus:border-apple-accent transition-colors" required />
                <input type="tel" placeholder="Your Phone" className="w-full p-3 bg-white rounded-xl border border-gray-200 outline-none focus:border-apple-accent transition-colors" required />
              </div>
              <select className="w-full p-3 bg-white rounded-xl border border-gray-200 outline-none focus:border-apple-accent transition-colors" required>
                <option value="">Which branch are you interested in?</option>
                {branches.map(b => (
                  <option key={b.id} value={b.id}>{b.name}</option>
                ))}
              </select>
              <textarea placeholder="How can we help you?" rows={3} className="w-full p-3 bg-white rounded-xl border border-gray-200 outline-none focus:border-apple-accent transition-colors resize-none" required></textarea>
              <button type="submit" className="w-full py-4 text-sm font-black bg-[#1D1D1F] text-white rounded-xl hover:bg-black active:scale-95 transition-all">
                Submit Inquiry
              </button>
            </form>
          </div>

        </div>
      </section>

      {/* Final Call to Action */}
      <section className="py-40 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] bg-apple-accent/5 rounded-full blur-[140px] pointer-events-none" />
        <div className="max-w-4xl mx-auto text-center relative z-10 space-y-10">
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter leading-none">
            Ready to make <br /> an <span className="text-apple-accent">Impact?</span>
          </h2>
          <Link
            href="/register"
            className="inline-block px-12 py-6 text-sm font-black bg-[#1D1D1F] text-white rounded-[24px] shadow-2xl hover:scale-105 active:scale-95 transition-all"
          >
            Start Your Journey
          </Link>
        </div>
      </section>

      {/* Simple Footer */}
      <footer className="py-20 px-6 border-t border-black/[0.05]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-12">
          <div className="space-y-4 text-center md:text-left">
            <Link href="/" className="flex items-center gap-3 justify-center md:justify-start">
              <img src="/logo.png" alt="Impact Academy" className="w-8 h-8 object-contain" />
              <span className="font-black text-lg">Impact Academy</span>
            </Link>
            <p className="text-[10px] font-black text-apple-secondary uppercase tracking-[0.2em]">Designed for high performance. © 2026</p>
          </div>

          <div className="flex gap-10">
            {['Privacy', 'Policies', 'Contact'].map(link => (
              <Link key={link} href="#" className="text-[10px] font-black uppercase tracking-widest text-apple-secondary hover:text-[#1D1D1F] transition-colors">{link}</Link>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
