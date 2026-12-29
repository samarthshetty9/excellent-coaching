'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export default function HomePopup() {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        setIsOpen(true);
    }, []);

    const closePopup = () => setIsOpen(false);

    return (
        <AnimatePresence>
            {isOpen && (
                <div className="fixed inset-x-3 top-3 z-50 sm:inset-0 sm:flex sm:items-center sm:justify-center sm:bg-black/50 sm:px-4 sm:py-6">
                    <motion.div
                        initial={{ opacity: 0, y: -12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -12, scale: 0.98 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        role="dialog"
                        aria-modal="true"
                        aria-label="Admissions open"
                        className="relative w-full overflow-hidden rounded-2xl border border-[#f0e6d2] bg-white shadow-2xl sm:max-w-lg"
                    >
                        <div className="flex items-start gap-4 p-5 sm:p-6">
                            <div className="hidden shrink-0 overflow-hidden rounded-xl border-2 border-[#c8a24a]/60 sm:block">
                                <img
                                    src="/assets/img35.ec86f164241358127498.png"
                                    alt="A class in progress at Excellent Coaching Classes, Dharwad"
                                    className="h-20 w-20 object-cover"
                                />
                            </div>

                            <div className="min-w-0 flex-1 pr-9">
                                <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#941932]">
                                    Admissions open
                                </p>
                                <h2 className="mt-1 text-lg font-bold leading-snug tracking-tight text-[#0d1b2a] sm:text-xl">
                                    Class 4 and Class 5 entrance coaching in Dharwad
                                </h2>
                                <p className="mt-2 text-sm leading-relaxed text-gray-700">
                                    Preparation for Sainik School (AISSEE), Navodaya (JNVST),
                                    Morarji Desai and Muddenahalli entrance exams, in 12-month
                                    and 2-month batches at Bharati Nagar.
                                </p>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2 border-t border-[#f0e6d2] bg-[#fbf7f0] px-5 py-4 sm:px-6">
                            <Link
                                href="/contact"
                                className="inline-flex items-center justify-center rounded-full bg-[#c8a24a] px-5 py-2.5 text-sm font-bold text-[#3d0a13] transition hover:bg-[#dcb968]"
                            >
                                Enquire now
                            </Link>
                            <a
                                href="tel:+919538001300"
                                className="inline-flex items-center justify-center rounded-full border border-[#941932]/30 px-5 py-2.5 text-sm font-semibold text-[#941932] transition hover:border-[#941932]"
                            >
                                Call +91 95380 01300
                            </a>
                        </div>

                        <button
                            onClick={closePopup}
                            aria-label="Close"
                            className="absolute right-2 top-2 flex h-11 w-11 items-center justify-center rounded-full text-[#941932] transition hover:bg-[#941932]/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#941932]"
                        >
                            <svg
                                aria-hidden="true"
                                className="h-5 w-5"
                                viewBox="0 0 20 20"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.2"
                                strokeLinecap="round"
                            >
                                <path d="M5 5l10 10M15 5L5 15" />
                            </svg>
                        </button>
                    </motion.div>
                </div>
            )}
        </AnimatePresence>
    );
}
