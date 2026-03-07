'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, Clock, MapPin } from 'lucide-react';

export default function ContactPage() {
    const [submitted, setSubmitted] = React.useState(false);

    return (
        <>
            <section className="relative py-32 px-6 bg-gradient-to-b from-[#F5F5F7] to-white overflow-hidden">
                <div className="max-w-4xl mx-auto text-center relative z-10">
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-[11px] font-black uppercase tracking-[0.4em] text-[#0071E3] mb-4">Get in Touch</motion.p>
                    <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-5xl md:text-7xl font-black tracking-tight mb-6">Contact Us</motion.h1>
                    <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }} className="text-lg text-[#86868B] font-medium max-w-2xl mx-auto">
                        Have questions? We&apos;d love to hear from you. Reach out and we&apos;ll respond within 24 hours.
                    </motion.p>
                </div>
            </section>

            <section className="py-20 px-6">
                <div className="max-w-6xl mx-auto flex flex-col lg:flex-row gap-12">
                    {/* Contact Info */}
                    <div className="lg:w-2/5 space-y-6">
                        {[
                            { icon: Phone, label: 'Phone', value: '+91 99999 99991', href: 'tel:+919999999991' },
                            { icon: Mail, label: 'Email', value: 'hello@impactacademy.in', href: 'mailto:hello@impactacademy.in' },
                            { icon: MapPin, label: 'Main Center', value: 'Indore, Madhya Pradesh, India', href: '#' },
                            { icon: Clock, label: 'Hours', value: 'Mon–Sat: 6 AM – 9 PM', href: '#' },
                        ].map((item, idx) => (
                            <motion.a
                                key={item.label}
                                href={item.href}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08 }}
                                className="flex items-start gap-4 p-6 bg-white rounded-[24px] border border-black/[0.06] hover:shadow-xl hover:shadow-black/[0.03] transition-all group"
                            >
                                <div className="w-12 h-12 rounded-2xl bg-[#F5F5F7] flex items-center justify-center text-[#0071E3] group-hover:scale-110 transition-transform">
                                    <item.icon size={20} />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black uppercase tracking-widest text-[#86868B]">{item.label}</p>
                                    <p className="font-bold text-[#1D1D1F] mt-1">{item.value}</p>
                                </div>
                            </motion.a>
                        ))}
                    </div>

                    {/* Contact Form */}
                    <div className="lg:w-3/5">
                        <div className="bg-white rounded-[32px] border border-black/[0.06] p-8 md:p-12">
                            {submitted ? (
                                <div className="text-center py-12 space-y-4">
                                    <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto">
                                        <Mail size={28} className="text-green-600" />
                                    </div>
                                    <h3 className="text-2xl font-black">Message Sent!</h3>
                                    <p className="text-[#86868B] font-medium">We&apos;ll get back to you within 24 hours.</p>
                                </div>
                            ) : (
                                <form
                                    onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}
                                    className="space-y-6"
                                >
                                    <h3 className="text-2xl font-black tracking-tight mb-2">Send a Message</h3>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                        <input type="text" placeholder="Your Name" required className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all" />
                                        <input type="email" placeholder="Email Address" required className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all" />
                                    </div>
                                    <input type="tel" placeholder="Phone Number" className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all" />
                                    <input type="text" placeholder="Subject" required className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm transition-all" />
                                    <textarea placeholder="Your Message" rows={5} required className="w-full p-4 bg-[#F5F5F7] rounded-2xl border-none outline-none focus:ring-2 focus:ring-[#0071E3] font-medium text-sm resize-none transition-all" />
                                    <button type="submit" className="w-full py-4 bg-[#1D1D1F] text-white rounded-2xl font-black text-sm active:scale-[0.98] transition-transform">
                                        Send Message
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </>
    );
}
