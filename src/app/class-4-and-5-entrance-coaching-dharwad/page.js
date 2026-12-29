import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PageHero from "@/components/common/PageHero";

export const metadata = {
  title: 'Class 4 and Class 5 Entrance Coaching in Dharwad',
  description: 'Entrance coaching in Dharwad for Class 4 and Class 5 students: Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli. Regular and vacation batches at Excellent Coaching Classes. Call +91 9538001300.',
  alternates: {
    canonical: "/class-4-and-5-entrance-coaching-dharwad",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "/class-4-and-5-entrance-coaching-dharwad",
    siteName: "Excellent Coaching Classes, Dharwad",
    title: 'Class 4 and Class 5 Entrance Coaching in Dharwad',
    description: 'Entrance coaching in Dharwad for Class 4 and Class 5 students: Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli. Regular and vacation batches at Excellent Coaching Classes. Call +91 9538001300.',
    images: [
      {
        url: "/assets/img50.png",
        alt: "Excellent Coaching Classes, Dharwad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Class 4 and Class 5 Entrance Coaching in Dharwad',
    description: 'Entrance coaching in Dharwad for Class 4 and Class 5 students: Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli. Regular and vacation batches at Excellent Coaching Classes. Call +91 9538001300.',
    images: ["/assets/img50.png"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which entrance exams does the Class 4 and Class 5 coaching prepare for?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli residential school entrance examinations."
      }
    },
    {
      "@type": "Question",
      "name": "Is coaching available for both Class 4 and Class 5 in Dharwad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Excellent Coaching Classes teaches both classes, for boys and girls, at Laxmeshwar Garden, Bharati Nagar, Dharwad."
      }
    },
    {
      "@type": "Question",
      "name": "Is there a vacation batch for Class 4 and Class 5?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. A 2-month vacation batch runs alongside the 12-month regular batch, with the same entrance syllabus, weekly examinations and progress monitoring."
      }
    },
    {
      "@type": "Question",
      "name": "How do I get the fees and batch timings?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Call or WhatsApp +91 9538001300. Fees and batch timings are shared on call rather than published on the website."
      }
    }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Class 4 and Class 5 entrance coaching in Dharwad",
  "serviceType": "Entrance examination coaching",
  "description": "Entrance coaching in Dharwad for Class 4 and Class 5 students: Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli. Regular and vacation batches at Excellent Coaching Classes. Call +91 9538001300.",
  "provider": {
    "@id": "https://excellentcoachingclassesdwd.in/#organization"
  },
  "areaServed": [
    {
      "@type": "City",
      "name": "Dharwad"
    },
    {
      "@type": "City",
      "name": "Hubballi"
    }
  ],
  "audience": {
    "@type": "EducationalAudience",
    "educationalRole": "student"
  },
  "url": "https://excellentcoachingclassesdwd.in/class-4-and-5-entrance-coaching-dharwad"
};

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHero
        eyebrow="Class 4 & 5 · Entrance exams"
        title="Class 4 and Class 5 entrance coaching in Dharwad"
        intro="Excellent Coaching Classes, Dharwad coaches Class 4 and Class 5 students for the entrance examinations that decide admission to Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli residential schools. Batches run at Laxmeshwar Garden, Bharati Nagar, Dharwad, with weekly examinations and weekly monitoring of each student's improvement."
      />
      <article className="mx-auto max-w-4xl px-6 py-12 lg:px-8">

          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Why Class 4 and Class 5</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">All four of these entrance examinations are taken after Class 5, so the two years before it are the preparation years. The coaching starts at Class 4 for families who want a full run at it, and at Class 5 for families who are starting later.</li>
          </ul>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">What the coaching covers</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Full-fledged classes for the entrance syllabus of all four examinations, with detailed subject material for each paper.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Weekly examinations to check progress and monthly tests to check retention, with continuous monitoring of each student's improvement.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">A basic foundation course in the vacation batch, for children who join in the holidays.</li>
          </ul>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Batch formats</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">12-month regular batch: runs across the school year, with weekly testing throughout.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">2-month vacation batch: covers the same entrance syllabus in the summer holidays.</li>
          </ul>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">How to join</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Call or WhatsApp +91 9538001300, +91 9538677021 or +91 7892608805, or send an enquiry from the contact page.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">The centre is at Laxmeshwar Garden, Bharati Nagar, Dharwad. Fees and batch timings are shared on call.</li>
          </ul>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Questions parents ask</h2>
        <div className="mt-6 space-y-6">
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">Which entrance exams does the Class 4 and Class 5 coaching prepare for?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli residential school entrance examinations.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">Is coaching available for both Class 4 and Class 5 in Dharwad?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Yes. Excellent Coaching Classes teaches both classes, for boys and girls, at Laxmeshwar Garden, Bharati Nagar, Dharwad.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">Is there a vacation batch for Class 4 and Class 5?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Yes. A 2-month vacation batch runs alongside the 12-month regular batch, with the same entrance syllabus, weekly examinations and progress monitoring.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">How do I get the fees and batch timings?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Call or WhatsApp +91 9538001300. Fees and batch timings are shared on call rather than published on the website.</p>
            </div>
        </div>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Related pages</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-800">
              <li>
                <Link href="/best-coaching-classes-in-dharwad" className="font-semibold text-[#941932] underline">Best coaching classes in Dharwad</Link>
              </li>
              <li>
                <Link href="/sainik-school-coaching-in-dharwad" className="font-semibold text-[#941932] underline">Sainik School coaching in Dharwad</Link>
              </li>
              <li>
                <Link href="/navodaya-coaching-in-dharwad" className="font-semibold text-[#941932] underline">Navodaya coaching in Dharwad</Link>
              </li>
              <li>
                <Link href="/courses" className="font-semibold text-[#941932] underline">Courses and batches</Link>
              </li>
              <li>
                <Link href="/contact" className="font-semibold text-[#941932] underline">Contact and directions</Link>
              </li>
        </ul>

        <div className="mt-14 rounded-3xl border border-[#f0e6d2] bg-[#fbf7f0] p-8">
          <h2 className="text-xl font-bold text-[#941932]">Visit or call</h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Excellent Coaching Classes, Laxmeshwar Garden, Bharati Nagar, Dharwad, Karnataka.
            Phone and WhatsApp: +91 9538001300, +91 9538677021, +91 7892608805.
            Email: excellentdwd@gmail.com.
          </p>
        </div>
      </article>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}

