import Navbar from "@/components/common/Navbar";
import CoursesSection from "@/components/courses/CoursesSection";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PageHero from "@/components/common/PageHero";

export const metadata = {
  title: 'Sainik School & Navodaya Courses (Class 4 and 5)',
  description: 'Regular 12-month and vacation 2-month batches for Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli entrance exams in Dharwad, with weekly examinations and progress monitoring.',
  alternates: {
    canonical: '/courses',
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: '/courses',
    siteName: "Excellent Coaching Classes, Dharwad",
    title: 'Sainik School & Navodaya Courses (Class 4 and 5)',
    description: 'Regular 12-month and vacation 2-month batches for Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli entrance exams in Dharwad, with weekly examinations and progress monitoring.',
    images: [
      {
        url: "/assets/img50.png",
        alt: "Excellent Coaching Classes, Dharwad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Sainik School & Navodaya Courses (Class 4 and 5)',
    description: 'Regular 12-month and vacation 2-month batches for Sainik School (AISSEE), Navodaya (JNVST), Morarji Desai and Muddenahalli entrance exams in Dharwad, with weekly examinations and progress monitoring.',
    images: ["/assets/img50.png"],
  },
};


export default function Courses() {
    return (
        <main className="min-h-screen">
            <Navbar />
            <PageHero
                eyebrow="Sainik School · Navodaya"
                title="Courses and batches"
            />
            <CoursesSection />
            <Footer />
            <WhatsAppButton />
        </main>
    );
}

