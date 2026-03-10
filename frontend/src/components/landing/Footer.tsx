'use client';

import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="bg-[#1D1D1F] text-white">

            <div className="max-w-6xl mx-auto px-6 py-16">

                {/* Top Section */}
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">

                    {/* Brand */}
                    <div className="max-w-sm space-y-4">
                        <Link href="/" className="flex items-center gap-3">

                            <img
                                src="/logo.png"
                                alt="Impact Academy"
                                className="w-8 h-8 object-contain brightness-200"
                            />

                            <span className="font-semibold text-lg tracking-tight">
                                Impact Academy
                            </span>

                        </Link>

                        <p className="text-sm text-gray-400 leading-relaxed">
                            Building confident, disciplined, and strong individuals through
                            martial arts, gymnastics, yoga, and fitness training.
                        </p>
                    </div>

                    {/* Important Links */}
                    <div className="flex flex-col sm:flex-row gap-6 text-sm">

                        <Link
                            href="/privacy"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            Privacy Policy
                        </Link>

                        <Link
                            href="/terms"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            Terms of Service
                        </Link>

                        <Link
                            href="/contact"
                            className="text-gray-400 hover:text-white transition-colors"
                        >
                            Contact
                        </Link>

                    </div>

                </div>

                {/* Bottom Bar */}
                <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-gray-500">

                    <p>
                        © {new Date().getFullYear()} Impact Academy. All rights reserved.
                    </p>

                    <a
                        href="https://github.com/Akshatthakur22"
                        target="_blank"
                        rel="noreferrer"
                        className="hover:text-white transition-colors"
                    >
                        Developed by Akshat
                    </a>

                </div>

            </div>

        </footer>
    );
}