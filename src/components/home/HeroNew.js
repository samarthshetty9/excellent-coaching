'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HeroNew() {
  return (
    <section className="relative overflow-hidden bg-[#941932] text-white">
      {/* gold doodles */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 600"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-70"
        preserveAspectRatio="xMidYMid slice"
      >
        <path
          d="M-40 120 C 120 40, 260 180, 420 90"
          fill="none"
          stroke="#c8a24a"
          strokeWidth="3"
          className="doodle-line"
        />
        <path
          d="M900 40 C 1010 120, 1080 60, 1180 150"
          fill="none"
          stroke="#c8a24a"
          strokeWidth="3"
          className="doodle-line"
        />
        <circle cx="1120" cy="470" r="60" fill="none" stroke="#c8a24a" strokeWidth="3" />
        <circle cx="80" cy="500" r="34" fill="none" stroke="#c8a24a" strokeWidth="3" />
        <path d="M960 520 q 30 -26 60 0 t 60 0" fill="none" stroke="#c8a24a" strokeWidth="3" />
      </svg>

      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-6 py-14 lg:grid-cols-2 lg:gap-14 lg:py-20 lg:px-8">
        <motion.div
          initial={{ y: 18 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <p className="inline-flex items-center gap-2 rounded-full border border-[#c8a24a]/60 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-wider text-[#f6ecd6]">
            <span className="h-1.5 w-1.5 rounded-full bg-[#c8a24a]" />
            Dharwad · Since 1996
          </p>

          <h1 className="mt-5 text-4xl font-bold leading-[1.08] tracking-tight sm:text-5xl lg:text-[3.4rem]">
            Sainik School and Navodaya coaching in Dharwad, for Class 4 and Class 5
          </h1>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-[#f6ecd6]">
            Weekly examinations, weekly monitoring of every child, and a 12-month or 2-month batch
            built around one goal: the entrance result.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="tel:+919538001300"
              className="rounded-full bg-[#c8a24a] px-6 py-3 text-base font-bold text-[#3a1018] transition hover:bg-[#dcb968]"
            >
              Call +91 95380 01300
            </a>
            <Link
              href="/courses"
              className="rounded-full border border-white/40 px-6 py-3 text-base font-semibold text-white transition hover:border-[#c8a24a] hover:text-[#f6ecd6]"
            >
              See courses and batches
            </Link>
          </div>

          <p className="mt-6 text-sm text-[#f0dcc0]">
            Laxmeshwar Garden, Bharati Nagar, Dharwad · Sainik School (AISSEE) · Navodaya (JNVST) ·
            Morarji Desai · Muddenahalli
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="relative"
        >
          <div className="relative mx-auto max-w-sm">
            <div className="float-slow overflow-hidden rounded-3xl border-4 border-[#c8a24a]/70 shadow-2xl">
              <img
                src="/assets/webp/img35.webp"
                alt="A class in progress at Excellent Coaching Classes, Dharwad"
                width="642"
                height="648"
                fetchPriority="high"
                decoding="async"
                className="h-72 w-full object-cover sm:h-80"
              />
            </div>
          </div>
          <div className="mx-auto mt-6 w-fit rounded-full bg-white px-5 py-2 text-sm font-bold text-[#941932] shadow-lg">
            Class 4 and Class 5 · boys and girls
          </div>
        </motion.div>
      </div>
    </section>
  );
}


