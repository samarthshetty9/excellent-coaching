import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PageHero from "@/components/common/PageHero";

export const metadata = {
  title: 'Best Coaching Classes in Dharwad for Sainik School and Navodaya',
  description: 'Looking for the best coaching classes in Dharwad for Sainik School or Navodaya entrance? Excellent Coaching Classes, Bharati Nagar, has prepared Class 4 and Class 5 students since 1996. Call +91 9538001300.',
  alternates: {
    canonical: "/best-coaching-classes-in-dharwad",
  },
  openGraph: {
    type: "article",
    locale: "en_IN",
    url: "/best-coaching-classes-in-dharwad",
    siteName: "Excellent Coaching Classes, Dharwad",
    title: 'Best Coaching Classes in Dharwad for Sainik School and Navodaya',
    description: 'Looking for the best coaching classes in Dharwad for Sainik School or Navodaya entrance? Excellent Coaching Classes, Bharati Nagar, has prepared Class 4 and Class 5 students since 1996. Call +91 9538001300.',
    images: [
      {
        url: "/assets/img50.png",
        alt: "Excellent Coaching Classes, Dharwad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Best Coaching Classes in Dharwad for Sainik School and Navodaya',
    description: 'Looking for the best coaching classes in Dharwad for Sainik School or Navodaya entrance? Excellent Coaching Classes, Bharati Nagar, has prepared Class 4 and Class 5 students since 1996. Call +91 9538001300.',
    images: ["/assets/img50.png"],
  },
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "Which are the best coaching classes in Dharwad for Sainik School and Navodaya?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Excellent Coaching Classes at Laxmeshwar Garden, Bharati Nagar, Dharwad has prepared Class 4 and Class 5 students for Sainik School, Navodaya, Morarji Desai and Muddenahalli entrance examinations since 1996. Comparing two or three local classes on exam focus, testing frequency and distance from home is the practical way to choose."
      }
    },
    {
      "@type": "Question",
      "name": "When should preparation for Sainik School or Navodaya start?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "In Class 4 and Class 5. Both examinations are taken after Class 5, so the entrance syllabus is built on those two years."
      }
    },
    {
      "@type": "Question",
      "name": "Does Excellent Coaching Classes run a vacation batch in Dharwad?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "Yes. There is a 2-month vacation batch alongside the 12-month regular batch, with the same entrance syllabus, weekly examinations and progress monitoring."
      }
    },
    {
      "@type": "Question",
      "name": "How do I contact Excellent Coaching Classes, Dharwad?",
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
  "name": "Best coaching classes in Dharwad for Sainik School and Navodaya entrance",
  "serviceType": "Entrance examination coaching",
  "description": "Looking for the best coaching classes in Dharwad for Sainik School or Navodaya entrance? Excellent Coaching Classes, Bharati Nagar, has prepared Class 4 and Class 5 students since 1996. Call +91 9538001300.",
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
  "url": "https://excellentcoachingclassesdwd.in/best-coaching-classes-in-dharwad"
};

export default function Page() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHero
        eyebrow="Coaching classes · Dharwad"
        title="Best coaching classes in Dharwad for Sainik School and Navodaya entrance"
        intro="If you are searching for coaching classes in Dharwad for a child in Class 4 or Class 5 who is aiming at Sainik School or Navodaya Vidyalaya, Excellent Coaching Classes at Laxmeshwar Garden, Bharati Nagar, Dharwad has been preparing students for exactly those entrance examinations since 1996."
      />
      <article className="mx-auto max-w-4xl px-6 py-12 lg:px-8">

          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">What to check before choosing a coaching class in Dharwad</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Which exams the batch is actually for. Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli are separate entrance examinations with their own papers, so a batch that only offers general tuition is a different thing from entrance coaching.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Whether the class starts at the right level. These entrance exams are taken after Class 5, so preparation starts in Class 4 and Class 5, not in the last months of Class 5.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">How often the child is tested and how progress is reported back to you. Weekly examinations and a weekly review of each child is the pattern this institute uses.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Whether there is a vacation batch, for families who want the preparation to start in the summer holidays rather than across a full year.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Where the class is. Bharati Nagar is in the centre of Dharwad, which matters for a daily class across a school year.</li>
          </ul>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">What Excellent Coaching Classes offers in Dharwad</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Entrance coaching for Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli residential school entrance examinations, for Class 4 and Class 5 students, boys and girls.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Two batch formats: a 12-month regular batch and a 2-month vacation batch, both covering the entrance syllabus with weekly examinations, monthly tests and weekly monitoring of each student's improvement.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">A city-centre campus in Dharwad with separate residential and non-residential facilities, and a faculty that the institute describes as experienced and long-serving.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">The institute states that it is the only institution in Karnataka to send the highest number of students to Sainik School every year, over the last 20 years.</li>
          </ul>
          <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Where it is and how to join</h2>
          <ul className="mt-6 list-none space-y-3 pl-0">
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Address: Laxmeshwar Garden, Bharati Nagar, Dharwad, Karnataka.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Phone and WhatsApp: +91 9538001300, +91 9538677021, +91 7892608805. Email: excellentdwd@gmail.com.</li>
              <li className="rounded-2xl border border-[#f0e6d2] bg-white px-5 py-4 text-[17px] leading-relaxed text-gray-800 transition hover:-translate-y-0.5 hover:border-[#c8a24a]">Fees and batch timings are not published on this website; the institute shares them on call. The best next step is to call and ask which batch suits your child's current class.</li>
          </ul>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Questions parents ask</h2>
        <div className="mt-6 space-y-6">
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">Which are the best coaching classes in Dharwad for Sainik School and Navodaya?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Excellent Coaching Classes at Laxmeshwar Garden, Bharati Nagar, Dharwad has prepared Class 4 and Class 5 students for Sainik School, Navodaya, Morarji Desai and Muddenahalli entrance examinations since 1996. Comparing two or three local classes on exam focus, testing frequency and distance from home is the practical way to choose.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">When should preparation for Sainik School or Navodaya start?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">In Class 4 and Class 5. Both examinations are taken after Class 5, so the entrance syllabus is built on those two years.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">Does Excellent Coaching Classes run a vacation batch in Dharwad?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Yes. There is a 2-month vacation batch alongside the 12-month regular batch, with the same entrance syllabus, weekly examinations and progress monitoring.</p>
            </div>
            <div className="border-l-4 border-[#941932]/30 pl-5">
              <h3 className="text-lg font-bold text-black">How do I contact Excellent Coaching Classes, Dharwad?</h3>
              <p className="mt-2 text-gray-800 leading-relaxed">Call or WhatsApp +91 9538001300, or send an enquiry from the contact page. Fees and batch timings are shared on call.</p>
            </div>
        </div>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">AISSEE and JNVST, side by side</h2>
        <p className="mt-4 text-[17px] leading-relaxed text-gray-800">
          The two examinations parents in Dharwad ask about most are the Sainik School entrance
          (AISSEE) and the Navodaya selection test (JNVST). They are different papers, set by
          different bodies, and a batch that prepares for one is not automatically preparing for
          the other. The figures below are taken from the official AISSEE bulletin and the
          Navodaya Vidyalaya Samiti&apos;s enrolment policy, and both sources are linked under the table.
        </p>
        <div className="mt-6 overflow-x-auto rounded-2xl border border-[#f0e6d2]">
          <table className="w-full min-w-[38rem] border-collapse text-left text-[15px]">
            <thead>
              <tr className="bg-[#fbf7f0] text-[#941932]">
                <th className="px-5 py-3 font-bold">&nbsp;</th>
                <th className="px-5 py-3 font-bold">AISSEE (Sainik School)</th>
                <th className="px-5 py-3 font-bold">JNVST (Navodaya)</th>
              </tr>
            </thead>
            <tbody className="text-gray-800">
              <tr className="border-t border-[#f0e6d2]">
                <td className="px-5 py-3 font-semibold">Conducted by</td>
                <td className="px-5 py-3">National Testing Agency, for the Sainik Schools Society</td>
                <td className="px-5 py-3">CBSE, for the Navodaya Vidyalaya Samiti</td>
              </tr>
              <tr className="border-t border-[#f0e6d2]">
                <td className="px-5 py-3 font-semibold">Paper</td>
                <td className="px-5 py-3">125 questions, 300 marks, 150 minutes</td>
                <td className="px-5 py-3">80 questions, 100 marks, 2 hours</td>
              </tr>
              <tr className="border-t border-[#f0e6d2]">
                <td className="px-5 py-3 font-semibold">Sections</td>
                <td className="px-5 py-3">Language 25 questions, Mathematics 50, Intelligence 25, General Knowledge 25</td>
                <td className="px-5 py-3">Mental Ability 40 questions (50 marks), Arithmetic 20, Language 20</td>
              </tr>
              <tr className="border-t border-[#f0e6d2]">
                <td className="px-5 py-3 font-semibold">Negative marking</td>
                <td className="px-5 py-3">None</td>
                <td className="px-5 py-3">Not stated in the enrolment policy</td>
              </tr>
              <tr className="border-t border-[#f0e6d2]">
                <td className="px-5 py-3 font-semibold">What it takes to qualify</td>
                <td className="px-5 py-3">25% in each section and 40% in aggregate, except SC and ST candidates</td>
                <td className="px-5 py-3">Selection is by merit against the seats in the district, with at least 75% of seats filled from rural areas</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm leading-relaxed text-gray-600">
          Sources:{" "}
          <a
            href="https://cdnbbsr.s3waas.gov.in/s388a839f2f6f1427879fc33ee4acf4f66/uploads/2026/11/202611031403322790.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#941932] underline"
          >
            AISSEE-2027 Information Bulletin
          </a>{" "}
          and{" "}
          <a
            href="https://navodaya.gov.in/nvs/en/Admission-JNVST/Enrolment-Policy/"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#941932] underline"
          >
            NVS enrolment policy
          </a>
          . Paper patterns and eligibility rules change between sessions, so check the current
          year&apos;s bulletin before you rely on any of this.
        </p>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Related pages</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-800">
              <li>
                <Link href="/sainik-school-coaching-in-dharwad" className="font-semibold text-[#941932] underline">Sainik School coaching in Dharwad</Link>
              </li>
              <li>
                <Link href="/navodaya-coaching-in-dharwad" className="font-semibold text-[#941932] underline">Navodaya coaching in Dharwad</Link>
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


