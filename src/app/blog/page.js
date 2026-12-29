import Link from "next/link";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PageHero from "@/components/common/PageHero";
import { posts } from "@/lib/posts";

export const metadata = {
  title: "Blog: entrance exams and coaching in Dharwad",
  description:
    "Plain explanations for parents in Dharwad about Sainik School, Navodaya and residential school entrance examinations, what the coaching covers, and what to check before joining a class.",
  alternates: {
    canonical: "/blog",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/blog",
    siteName: "Excellent Coaching Classes, Dharwad",
    title: "Blog: entrance exams and coaching in Dharwad",
    description:
      "Plain explanations for parents in Dharwad about Sainik School, Navodaya and residential school entrance examinations.",
    images: [{ url: "/assets/img50.png", alt: "Excellent Coaching Classes, Dharwad" }],
  },
};

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function BlogIndex() {
  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHero
        eyebrow="Notes for parents"
        title="Entrance exams and coaching in Dharwad: notes for parents"
        intro="Short, practical pieces about Sainik School, Navodaya and residential school entrance examinations, written for parents in Dharwad who are deciding where to start. Where a fact comes from an official source, the source is linked in the post."
      />
      <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">

        <div className="mt-10 space-y-8">
          {posts.map((post) => (
            <article key={post.slug} className="lift rounded-2xl border border-[#f0e6d2] bg-white p-6">
              <p className="text-sm font-semibold uppercase tracking-wide text-gray-500">
                {formatDate(post.date)}
              </p>
              <h2 className="mt-1 text-xl font-bold text-black sm:text-2xl">
                <Link href={post.url} className="hover:text-[#941932]">
                  {post.title}
                </Link>
              </h2>
              <p className="mt-2 text-gray-800 leading-relaxed">{post.description}</p>
              <Link
                href={post.url}
                className="mt-2 inline-block font-semibold text-[#941932] underline"
              >
                Read the post
              </Link>
            </article>
          ))}
        </div>

        <div className="mt-14 rounded-3xl border border-[#f0e6d2] bg-[#fbf7f0] p-8">
          <h2 className="text-xl font-bold text-black">Looking for a coaching class?</h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Excellent Coaching Classes teaches Class 4 and Class 5 students for Sainik School,
            Navodaya, Morarji Desai and Muddenahalli entrance examinations at Laxmeshwar Garden,
            Bharati Nagar, Dharwad. Call or WhatsApp +91 9538001300. See the{" "}
            <Link href="/courses" className="font-semibold text-[#941932] underline">
              courses and batches
            </Link>
            .
          </p>
        </div>
      </div>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}

