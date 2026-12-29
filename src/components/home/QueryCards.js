import Link from 'next/link';

const cards = [
  {
    href: '/best-coaching-classes-in-dharwad',
    title: 'Best coaching classes in Dharwad',
    body: 'How to compare coaching classes in Dharwad, and what this one actually offers.',
  },
  {
    href: '/sainik-school-coaching-in-dharwad',
    title: 'Sainik School coaching in Dharwad',
    body: 'AISSEE preparation for Class 4 and Class 5, in regular and vacation batches.',
  },
  {
    href: '/navodaya-coaching-in-dharwad',
    title: 'Navodaya coaching in Dharwad',
    body: 'JNVST preparation, with weekly examinations and weekly progress monitoring.',
  },
  {
    href: '/class-4-and-5-entrance-coaching-dharwad',
    title: 'Class 4 and Class 5 entrance coaching',
    body: 'One batch for all four entrance examinations these two classes lead to.',
  },
];

export default function QueryCards() {
  return (
    <section className="bg-white py-16">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <h2 className="max-w-2xl text-3xl font-bold tracking-tight text-[#0d1b2a] sm:text-4xl">
          Start where your question starts
        </h2>
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
          {cards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="lift group rounded-2xl border border-gray-200 bg-white p-6"
            >
              <h3 className="text-lg font-bold text-[#941932]">{card.title}</h3>
              <p className="mt-2 text-gray-700 leading-relaxed">{card.body}</p>
              <span className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#0d1b2a] group-hover:text-[#941932]">
                Read more
                <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                  →
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
