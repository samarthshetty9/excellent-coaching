import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import HeroNew from "@/components/home/HeroNew";
import StatsStrip from "@/components/home/StatsStrip";
import QueryCards from "@/components/home/QueryCards";
import PhotoStrip from "@/components/home/PhotoStrip";
import InstagramStrip from "@/components/home/InstagramStrip";
import Features from "@/components/home/Features";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Testimonials from "@/components/home/Testimonials";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import HomePopup from "@/components/home/HomePopup";

export const metadata = {
  title: "Sainik School & Navodaya Coaching Classes in Dharwad",
  description:
    "Excellent Coaching Classes, Dharwad prepares Class 4 and Class 5 students for Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli entrance exams. Regular and vacation batches, weekly tests. Call +91 9538001300.",
  alternates: {
    canonical: "/",
  },
};

const faqs = [
  {
    question:
      "Which entrance exams does Excellent Coaching Classes, Dharwad prepare students for?",
    answer:
      "Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli residential school entrance examinations, along with the foundation those exams are built on.",
  },
  {
    question: "Which classes or grades are taught at Excellent Coaching Classes, Dharwad?",
    answer:
      "Class 4 and Class 5, for boys and girls. Both are entrance years for Sainik School and Navodaya Vidyalaya, so the coaching starts at that level.",
  },
  {
    question: "Is there a vacation batch as well as a regular batch?",
    answer:
      "Yes. There is a 12-month regular batch and a 2-month vacation batch. Both cover the same entrance exam syllabus, with weekly examinations and weekly monitoring of each student's improvement.",
  },
  {
    question: "Where is Excellent Coaching Classes in Dharwad?",
    answer:
      "At Laxmeshwar Garden, Bharati Nagar, Dharwad, Karnataka.",
  },
  {
    question: "How do I contact the coaching classes or join a batch?",
    answer:
      "Call or WhatsApp +91 9538001300, or send an enquiry through the contact page. You can also walk in to the Bharati Nagar centre in Dharwad.",
  },
];

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((item) => ({
    "@type": "Question",
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.answer,
    },
  })),
};

export default function Home() {
  return (
    <main className="min-h-screen">
      <HomePopup />
      <Navbar />
      <HeroNew />
      <StatsStrip />
      <QueryCards />
      <PhotoStrip />
      <InstagramStrip />

      <section className="bg-[#FBF7F0] py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <p className="text-sm font-bold uppercase tracking-wider text-[#941932]">
            Sainik School and Navodaya coaching in Dharwad
          </p>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#0D1B2A] sm:text-4xl leading-tight">
            What the coaching covers
          </h2>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-700">
            Excellent Coaching Classes prepares Class 4 and Class 5 students in Dharwad for the
            entrance examinations to Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji
            Desai and Muddenahalli residential schools. Classes run at Laxmeshwar Garden, Bharati
            Nagar, Dharwad.
          </p>

          <dl className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="lift rounded-xl border border-gray-200 bg-white p-6">
              <dt className="text-base font-bold text-[#941932]">Which exams</dt>
              <dd className="mt-2 text-gray-800 leading-relaxed">
                Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli
                residential school entrance examinations.
              </dd>
            </div>
            <div className="lift rounded-xl border border-gray-200 bg-white p-6">
              <dt className="text-base font-bold text-[#941932]">Which classes</dt>
              <dd className="mt-2 text-gray-800 leading-relaxed">
                Class 4 and Class 5, for boys and girls.
              </dd>
            </div>
            <div className="lift rounded-xl border border-gray-200 bg-white p-6">
              <dt className="text-base font-bold text-[#941932]">Batch formats</dt>
              <dd className="mt-2 text-gray-800 leading-relaxed">
                A 12-month regular batch across the school year, and a 2-month vacation batch in
                the holidays.
              </dd>
            </div>
            <div className="lift rounded-xl border border-gray-200 bg-white p-6">
              <dt className="text-base font-bold text-[#941932]">How progress is tracked</dt>
              <dd className="mt-2 text-gray-800 leading-relaxed">
                Weekly examinations and monthly tests, with weekly monitoring of each student&apos;s
                improvement.
              </dd>
            </div>
          </dl>

          <p className="mt-8 text-gray-800">
            Call or WhatsApp <span className="font-semibold">+91 9538001300</span>, or see the{" "}
            <Link href="/courses" className="font-semibold text-[#941932] underline">
              courses and batch details
            </Link>{" "}
            and the{" "}
            <Link href="/contact" className="font-semibold text-[#941932] underline">
              contact page
            </Link>
            .
          </p>
        </div>
      </section>

      <Features />
      <WhyChooseUs />
      <Testimonials />

      <section className="bg-white py-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
            Questions parents ask before joining
          </h2>
          <div className="mt-8 space-y-6">
            {faqs.map((item) => (
              <div key={item.question} className="border-l-4 border-[#941932]/30 pl-5">
                <h3 className="text-lg font-bold text-black">{item.question}</h3>
                <p className="mt-2 text-gray-800 leading-relaxed">{item.answer}</p>
              </div>
            ))}
          </div>
          <p className="mt-10 text-gray-800">
            Popular pages:{" "}
            <Link href="/best-coaching-classes-in-dharwad" className="font-semibold text-[#941932] underline">
              best coaching classes in Dharwad
            </Link>
            ,{" "}
            <Link href="/sainik-school-coaching-in-dharwad" className="font-semibold text-[#941932] underline">
              Sainik School coaching
            </Link>
            ,{" "}
            <Link href="/navodaya-coaching-in-dharwad" className="font-semibold text-[#941932] underline">
              Navodaya coaching
            </Link>{" "}
            and{" "}
            <Link href="/class-4-and-5-entrance-coaching-dharwad" className="font-semibold text-[#941932] underline">
              Class 4 and Class 5 entrance coaching
            </Link>
            .
          </p>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <Footer />
      <WhatsAppButton />
    </main>
  );
}


