import Link from "next/link";

export default function PageHero({ eyebrow, title, intro }) {
  return (
    <section className="relative overflow-hidden bg-[#941932] text-white">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 text-[#c8a24a]/35"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="100" cy="100" r="78" />
        <circle cx="100" cy="100" r="56" strokeDasharray="6 10" />
        <path d="M20 160c30-24 60-24 90 0s60 24 90 0" strokeLinecap="round" />
      </svg>
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-16 -left-16 h-56 w-56 text-[#c8a24a]/25"
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      >
        <circle cx="100" cy="100" r="70" strokeDasharray="4 12" />
        <circle cx="100" cy="100" r="44" />
      </svg>

      <div className="relative mx-auto max-w-4xl px-6 pb-14 pt-12 lg:px-8">
        {eyebrow ? (
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#f0d9a3]">
            {eyebrow}
          </p>
        ) : null}
        <h1 className="mt-4 max-w-3xl text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
          {title}
        </h1>
        <svg
          aria-hidden="true"
          className="mt-5 h-3 w-40 text-[#c8a24a]"
          viewBox="0 0 160 12"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinecap="round"
        >
          <path className="doodle-line" d="M2 8c26-8 52 4 78-2s52-2 78 2" />
        </svg>
        {intro ? (
          <p className="mt-5 max-w-2xl text-[17px] leading-relaxed text-white/85">{intro}</p>
        ) : null}

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <a
            href="tel:+919538001300"
            className="inline-flex items-center gap-2 rounded-full bg-[#c8a24a] px-6 py-3 text-sm font-bold text-[#3d0a13] transition hover:bg-[#f0d9a3]"
          >
            Call +91 95380 01300
          </a>
          <Link
            href="/courses"
            className="inline-flex items-center gap-2 rounded-full border border-white/40 px-6 py-3 text-sm font-semibold text-white transition hover:border-[#c8a24a] hover:text-[#f0d9a3]"
          >
            See courses and batches
          </Link>
        </div>
      </div>
    </section>
  );
}
