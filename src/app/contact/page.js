import Navbar from "@/components/common/Navbar";
import ContactForm from "@/components/contact/ContactForm";
import ContactInfo from "@/components/contact/ContactInfo";
import Footer from "@/components/common/Footer";
import WhatsAppButton from "@/components/common/WhatsAppButton";
import PageHero from "@/components/common/PageHero";

export const metadata = {
  title: 'Contact Us',
  description: 'Excellent Coaching Classes, Laxmeshwar Garden, Bharati Nagar, Dharwad. Call or WhatsApp +91 9538001300, +91 9538677021 or +91 7892608805, or send an enquiry from this page.',
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: '/contact',
    siteName: "Excellent Coaching Classes, Dharwad",
    title: 'Contact Us',
    description: 'Excellent Coaching Classes, Laxmeshwar Garden, Bharati Nagar, Dharwad. Call or WhatsApp +91 9538001300, +91 9538677021 or +91 7892608805, or send an enquiry from this page.',
    images: [
      {
        url: "/assets/img50.png",
        alt: "Excellent Coaching Classes, Dharwad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: 'Contact Us',
    description: 'Excellent Coaching Classes, Laxmeshwar Garden, Bharati Nagar, Dharwad. Call or WhatsApp +91 9538001300, +91 9538677021 or +91 7892608805, or send an enquiry from this page.',
    images: ["/assets/img50.png"],
  },
};


export default function Contact() {
    return (
        <main className="min-h-screen">
            <Navbar />
            <PageHero
                eyebrow="Bharati Nagar · Dharwad"
                title="Contact us"
            />
            <ContactInfo />
            <ContactForm />
            <Footer />
            <WhatsAppButton />
        </main>
    );
}

