import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PageHero from "@/components/common/PageHero";

export const metadata = {
  title: 'Navodaya Coaching in Dharwad (JNVST) for Class 4 and 5',
  description: 'Navodaya Vidyalaya entrance (JNVST) coaching in Dharwad for Class 4 and Class 5 students at Excellent Coaching Classes, Bharati Nagar. Weekly tests, regular and vacation batches. Call +91 9538001300.',
  alternates: {
    canonical: "/navodaya-coaching-in-dharwad",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "/navodaya-coaching-in-dharwad",
    siteName: "Excellent Coaching Classes, Dharwad",
    title: 'Navodaya Coaching in Dharwad (JNVST) for Class 4 and 5',
    description: 'Navodaya Vidyalaya entrance (JNVST) coaching in Dharwad for Class 4 and Class 5 students at Excellent Coaching Classes, Bharati Nagar. Weekly tests, regular and vacation batches. Call +91 9538001300.',
    images: [
      {
        url: "/assets/img50.png",
        alt: "Excellent Coaching Classes, Dharwad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Navodaya Coaching in Dharwad (JNVST) for Class 4 and 5',
    description: 'Navodaya Vidyalaya entrance (JNVST) coaching in Dharwad for Class 4 and Class 5 students at Excellent Coaching Classes, Bharati Nagar. Weekly tests, regular and vacation batches. Call +91 9538001300.',
    images: ["/assets/img50.png"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Is there Navodaya coaching in Dharwad for Class 4 and Class 5?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. Excellent Coaching Classes at Laxmeshwar Garden, Bharati Nagar, Dharwad prepares Class 4 and Class 5 students for the Navodaya Vidyalaya Selection Test (JNVST), with weekly examinations and progress monitoring."
      }
    },
    {
      "@type": "Question",
      "name": "When should Navodaya preparation start?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In Class 4 and Class 5, because the JNVST is taken after Class 5."
      }
    },
    {
      "@type": "Question",
      "name": "Does the Navodaya batch also cover Sainik School?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. The same batch prepares students for Sainik School (AISSEE), Morarji Desai and Muddenahalli entrance examinations alongside Navodaya."
      }
    },
    {
      "@type": "Question",
      "name": "How do I contact the coaching classes?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Call or WhatsApp +91 9538001300, or send an enquiry from the contact page. Fees and batch timings are shared on call."
      }
    }
  ]
};

const serviceSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  "name": "Navodaya coaching in Dharwad (JNVST)",
  "serviceType": "Entrance examination coaching",
  "description": "Navodaya Vidyalaya entrance (JNVST) coaching in Dharwad for Class 4 and Class 5 students at Excellent Coaching Classes, Bharati Nagar. Weekly tests, regular and vacation batches. Call +91 9538001300.",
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
  "url": "https://excellentcoachingclassesdwd.in/navodaya-coaching-in-dharwad"
};

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHero
        eyebrow="JNVST · Navodaya Vidyalaya"
        title="Navodaya coaching in Dharwad (JNVST)"
        intro="Excellent Coaching Classes, Dharwad prepares Class 4 and Class 5 students for the Jawahar Navodaya Vidyalaya Selection Test (JNVST). Classes run at Laxmeshwar Garden, Bharati Nagar, Dharwad, in a 12-month regular batch and a 2-month vacation batch, with weekly examinations and weekly monitoring of each student's improvement."
      />
      <article className="mx-auto max-w-4xl px-6 py-12 lg:px-8">

          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Which class your child should be in</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Navodaya admission is through the JNVST, taken after Class 5. Preparation therefore starts in Class 4 and Class 5, and the institute teaches those two classes.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Boys and girls are both taught here for the entrance examinations.</li>
          </ul>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">What the Navodaya batch covers</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Full-fledged classes for the Navodaya Vidyalaya entrance syllabus, with detailed subject material for the papers the selection test sets.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Weekly examinations and monthly tests, with continuous monitoring of each student's improvement so that weak areas are worked on before the test.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">The same batch also prepares students for Sainik School (AISSEE), Morarji Desai and Muddenahalli entrance examinations.</li>
          </ul>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Regular batch or vacation batch</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">The 12-month regular batch runs across the school year with weekly testing throughout.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">The 2-month vacation batch covers the same entrance syllabus in the summer holidays.</li>
          </ul>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">How to join</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Call or WhatsApp +91 9538001300, +91 9538677021 or +91 7892608805, or send an enquiry from the contact page.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">The centre is at Laxmeshwar Garden, Bharati Nagar, Dharwad. Fees and batch timings are shared on call.</li>
          </ul>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Questions parents ask</h2>
        <div className="mt-6 space-y-6">
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">Is there Navodaya coaching in Dharwad for Class 4 and Class 5?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Yes. Excellent Coaching Classes at Laxmeshwar Garden, Bharati Nagar, Dharwad prepares Class 4 and Class 5 students for the Navodaya Vidyalaya Selection Test (JNVST), with weekly examinations and progress monitoring.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">When should Navodaya preparation start?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">In Class 4 and Class 5, because the JNVST is taken after Class 5.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">Does the Navodaya batch also cover Sainik School?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Yes. The same batch prepares students for Sainik School (AISSEE), Morarji Desai and Muddenahalli entrance examinations alongside Navodaya.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">How do I contact the coaching classes?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Call or WhatsApp +91 9538001300, or send an enquiry from the contact page. Fees and batch timings are shared on call.</p>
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
                <Link href="/class-4-and-5-entrance-coaching-dharwad" className="font-semibold text-[#941932] underline">Class 4 and Class 5 entrance coaching</Link>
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

