const reels = [
  {
    src: "/assets/ig/ig1.jpg",
    caption: "Touch the colour, we say",
    href: "https://www.instagram.com/reel/De1ZvYXDbxq/",
    alt: "Two students at a desk during a colour game, from an Instagram reel by Excellent Coaching Classes, Dharwad",
  },
  {
    src: "/assets/ig/ig2.jpg",
    caption: "What if this vacation is the first step",
    href: "https://www.instagram.com/reel/DgzrfJeHsWJ/",
    alt: "A student at her desk in a classroom, from an Instagram reel by Excellent Coaching Classes, Dharwad",
  },
  {
    src: "/assets/ig/ig3.jpg",
    caption: "Friends, enemies, same classroom",
    href: "https://www.instagram.com/reel/DgPhgIOhlHl/",
    alt: "Students at their desks during a class activity, from an Instagram reel by Excellent Coaching Classes, Dharwad",
  },
  {
    src: "/assets/ig/ig4.jpg",
    caption: "The mood before a parent-teacher meeting",
    href: "https://www.instagram.com/reel/Df9f7gTBF_O/",
    alt: "Students in a classroom before a parent-teacher meeting, from an Instagram reel by Excellent Coaching Classes, Dharwad",
  },
  {
    src: "/assets/ig/ig5.jpg",
    caption: "Opening the books, ten minutes in",
    href: "https://www.instagram.com/reel/DhFmO6epWiC/",
    alt: "Students opening their books at the start of a class, from an Instagram reel by Excellent Coaching Classes, Dharwad",
  },
  {
    src: "/assets/ig/ig6.jpg",
    caption: "Do not sit at the same time",
    href: "https://www.instagram.com/reel/DfZ3B2lFPMG/",
    alt: "Students standing in a circle for a classroom game, from an Instagram reel by Excellent Coaching Classes, Dharwad",
  },
];

const IG_URL = "https://www.instagram.com/excellent_coaching_dharwad/";

function IgGlyph({ className }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="none" stroke="currentColor" strokeWidth="1.8">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export default function InstagramStrip() {
  return (
    <section className="bg-[#941932] py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-[#f2d9a0]">
              <IgGlyph className="h-4 w-4" />
              From our Instagram
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Classroom reels from Dharwad
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#f7e8ef]">
              Short clips filmed in the classes and posted through the year, captions and all.
            </p>
          </div>
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex items-center gap-2 rounded-full bg-[#c8a24a] px-5 py-3 text-sm font-bold text-[#3d1220] transition hover:bg-[#d9b567]"
          >
            <IgGlyph className="h-4 w-4" />
            Follow @excellent_coaching_dharwad
          </a>
        </div>

        <div className="mt-8 -mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-2 sm:mx-0 sm:grid sm:grid-cols-3 sm:overflow-visible sm:px-0 lg:grid-cols-6">
          {reels.map((reel) => (
            <a
              key={reel.src}
              href={reel.href}
              target="_blank"
              rel="noopener"
              className="lift group relative block w-[150px] shrink-0 snap-start overflow-hidden rounded-2xl border-2 border-[#c8a24a]/50 bg-black sm:w-auto"
            >
              <img
                src={reel.src}
                alt={reel.alt}
                loading="lazy"
                className="aspect-[9/16] w-full object-cover"
              />
              <span className="absolute right-2 top-2 rounded-full bg-black/45 p-1.5 text-white">
                <IgGlyph className="h-3.5 w-3.5" />
              </span>
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent px-2.5 pb-2.5 pt-8">
                <span className="block text-[11px] font-semibold leading-snug text-white">
                  {reel.caption}
                </span>
              </span>
            </a>
          ))}
        </div>

        <a
          href={IG_URL}
          target="_blank"
          rel="noopener"
          className="mt-6 inline-block text-sm font-bold text-[#f2d9a0] underline decoration-[#c8a24a] decoration-2 underline-offset-4 hover:text-white"
        >
          See all the reels on Instagram
        </a>
      </div>
    </section>
  );
}
