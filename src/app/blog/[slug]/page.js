import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/common/Navbar";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PageHero from "@/components/common/PageHero";
import { posts, getPost } from "@/lib/posts";

export function generateStaticParams() {
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    openGraph: {
      type: "article",
      locale: "en_IN",
      url: `/blog/${post.slug}`,
      siteName: "Excellent Coaching Classes, Dharwad",
      title: post.title,
      description: post.description,
      images: [{ url: "/assets/img50.png", alt: "Excellent Coaching Classes, Dharwad" }],
    },
    twitter: {
      card: "summary_large_image",
      title: post.title,
      description: post.description,
      images: ["/assets/img50.png"],
    },
  };
}

const SITE_URL = "https://excellentcoachingclassesdwd.in";

function formatDate(value) {
  return new Date(value).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function Block({ block }) {
  const [type, content] = block;
  if (type === "h2") {
    return <h2 className="mt-10 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">{content}</h2>;
  }
  if (type === "ul") {
    return (
      <ul className="mt-4 list-disc space-y-2 pl-6 text-lg leading-relaxed text-gray-800">
        {content.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    );
  }
  return <p className="mt-4 text-lg leading-relaxed text-gray-800">{content}</p>;
}

export default async function BlogPost({ params }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    dateModified: post.date,
    inLanguage: "en-IN",
    mainEntityOfPage: `${SITE_URL}${post.url}`,
    image: `${SITE_URL}/assets/img50.png`,
    author: { "@type": "Organization", name: "Excellent Coaching Classes, Dharwad", url: SITE_URL },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };

  const others = posts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <main className="min-h-screen bg-white">
      <Navbar />
      <PageHero eyebrow={formatDate(post.date)} title={post.title} intro={post.description} />
      <article className="mx-auto max-w-3xl px-6 py-12 lg:px-8">

        {post.blocks.map((block, index) => (
          <Block key={`${post.slug}-${index}`} block={block} />
        ))}

        {post.sources && post.sources.length > 0 ? (
          <>
            <h2 className="mt-10 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">Sources</h2>
            <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-800">
              {post.sources.map((source) => (
                <li key={source[1]}>
                  <a
                    href={source[1]}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#941932] underline"
                  >
                    {source[0]}
                  </a>
                </li>
              ))}
            </ul>
          </>
        ) : null}

        <div className="mt-14 rounded-3xl border border-[#f0e6d2] bg-[#fbf7f0] p-8">
          <h2 className="text-xl font-bold text-[#941932]">Visit or call</h2>
          <p className="mt-3 text-gray-800 leading-relaxed">
            Excellent Coaching Classes, Laxmeshwar Garden, Bharati Nagar, Dharwad, Karnataka.
            Phone and WhatsApp: +91 9538001300, +91 9538677021, +91 7892608805. Email:
            excellentdwd@gmail.com. See the{" "}
            <Link href="/courses" className="font-semibold text-[#941932] underline">
              courses and batches
            </Link>{" "}
            or the{" "}
            <Link href="/contact" className="font-semibold text-[#941932] underline">
              contact page
            </Link>
            .
          </p>
        </div>

        <h2 className="mt-14 text-2xl font-bold tracking-tight text-[#941932] sm:text-3xl">More posts</h2>
        <ul className="mt-4 list-disc space-y-2 pl-6 text-lg text-gray-800">
          {others.map((other) => (
            <li key={other.slug}>
              <Link href={other.url} className="font-semibold text-[#941932] underline">
                {other.title}
              </Link>
            </li>
          ))}
          <li>
            <Link href="/blog" className="font-semibold text-[#941932] underline">
              All posts
            </Link>
          </li>
        </ul>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
        />
      </article>
      <Footer />
      <WhatsAppButton />
    </main>
  );
}

