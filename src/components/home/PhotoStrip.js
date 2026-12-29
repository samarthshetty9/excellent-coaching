import Link from "next/link";

const photos = [
  {
    src: "/assets/webp/gal8.webp",
    alt: "Students in a classroom at Excellent Coaching Classes, Dharwad",
  },
  {
    src: "/assets/webp/gal5.webp",
    alt: "Students at their desks during a class in Dharwad",
  },
  {
    src: "/assets/webp/img35.webp",
    alt: "A teacher at the board during a class at Excellent Coaching Classes",
  },
];

export default function PhotoStrip() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#941932]">
              Photos from the classes
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0D1B2A] sm:text-4xl">
              Inside the classroom in Dharwad
            </h2>
          </div>
          <Link
            href="/gallery"
            className="text-sm font-bold text-[#941932] underline decoration-[#c8a24a] decoration-2 underline-offset-4 hover:text-[#6d1226]"
          >
            See the full gallery
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="lift overflow-hidden rounded-2xl border-2 border-[#f0e6d2] bg-white"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                width="900"
                height="600"
                loading="lazy"
                decoding="async"
                className="h-56 w-full object-cover sm:h-64"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

