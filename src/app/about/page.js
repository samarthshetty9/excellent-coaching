import Navbar from "@/components/common/Navbar";
import AboutSection from "@/components/about/AboutSection";
import Milestones from "@/components/about/Milestones";
import TogetherSection from "@/components/about/TogetherSection";
import MissionVision from "@/components/about/MissionVision";
import ChairmanSection from "@/components/about/ChairmanSection";
import InstagramStrip from "@/components/home/InstagramStrip";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PageHero from "@/components/common/PageHero";

export const metadata = {
  title: 'About the Institute',
  description: 'Coaching for Sainik School, Navodaya and residential school entrance exams in Dharwad since 1996, with the milestones, mission and the team behind Excellent Coaching Classes, Bharati Nagar.',
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: '/about',
    siteName: "Excellent Coaching Classes, Dharwad",
    title: 'About the Institute',
    description: 'Coaching for Sainik School, Navodaya and residential school entrance exams in Dharwad since 1996, with the milestones, mission and the team behind Excellent Coaching Classes, Bharati Nagar.',
    images: [
      {
        url: "/assets/img50.png",
        alt: "Excellent Coaching Classes, Dharwad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'About the Institute',
    description: 'Coaching for Sainik School, Navodaya and residential school entrance exams in Dharwad since 1996, with the milestones, mission and the team behind Excellent Coaching Classes, Bharati Nagar.',
    images: ["/assets/img50.png"],
  },
};


export default function About() {
    return (
        <main className="min-h-screen">
            <Navbar />
            <PageHero
                eyebrow="Dharwad · since 1996"
                title="About the institute"
            />
            <AboutSection />
            <Milestones />
            <TogetherSection />
            <MissionVision />
            <ChairmanSection />
            <InstagramStrip />
            <Footer />
            <WhatsAppButton />
        </main>
    );
}


