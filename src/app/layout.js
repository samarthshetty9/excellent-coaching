import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const SITE_URL = "https://excellentcoachingclassesdwd.in";

const SITE_NAME = "Excellent Coaching Classes, Dharwad";

const SITE_DESCRIPTION =
  "Coaching classes in Dharwad for Sainik School (AISSEE), Navodaya Vidyalaya (JNVST), Morarji Desai and Muddenahalli entrance exams, for Class 4 and Class 5 students. Regular 12-month and vacation batches with weekly tests, at Laxmeshwar Garden, Bharati Nagar, Dharwad.";

export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Sainik School & Navodaya Coaching Classes in Dharwad",
    template: "%s | Excellent Coaching Classes, Dharwad",
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "coaching classes in Dharwad",
    "Sainik School coaching Dharwad",
    "Navodaya coaching classes Dharwad",
    "JNVST coaching Dharwad",
    "AISSEE coaching Dharwad",
    "Morarji Desai residential school entrance coaching Dharwad",
    "Muddenahalli entrance coaching",
    "entrance exam coaching for class 4 and class 5 Dharwad",
    "Excellent Coaching Classes Dharwad",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "education",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/assets/favicon.svg",
    apple: "/assets/favicon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: SITE_URL,
    siteName: SITE_NAME,
    title: "Sainik School & Navodaya Coaching Classes in Dharwad",
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/assets/img50.png",
        alt: "Excellent Coaching Classes, Dharwad",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sainik School & Navodaya Coaching Classes in Dharwad",
    description: SITE_DESCRIPTION,
    images: ["/assets/img50.png"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

const organisationSchema = {
  "@context": "https://schema.org",
  "@type": ["EducationalOrganization", "LocalBusiness"],
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  alternateName: "Excellent Coaching Classes Dharwad",
  url: SITE_URL,
  logo: `${SITE_URL}/assets/img29.png`,
  image: `${SITE_URL}/assets/img50.png`,
  description: SITE_DESCRIPTION,
  telephone: "+91-9538001300",
  email: "excellentdwd@gmail.com",
  foundingDate: "1996",
  founder: {
    "@type": "Person",
    name: "Basavaraj Koulagi",
  },
  address: {
    "@type": "PostalAddress",
    streetAddress: "Laxmeshwar Garden, Bharati Nagar",
    addressLocality: "Dharwad",
    addressRegion: "Karnataka",
    addressCountry: "IN",
  },
  areaServed: [
    { "@type": "City", name: "Dharwad" },
    { "@type": "City", name: "Hubballi" },
  ],
  knowsAbout: [
    "Sainik School entrance examination (AISSEE)",
    "Jawahar Navodaya Vidyalaya Selection Test (JNVST)",
    "Morarji Desai residential school entrance examination",
    "Muddenahalli residential school entrance examination",
  ],
  contactPoint: [
    {
      "@type": "ContactPoint",
      telephone: "+91-9538001300",
      contactType: "admissions",
      areaServed: "IN",
      availableLanguage: ["English", "Kannada"],
    },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organisationSchema) }}
        />
        {children}
      </body>
    </html>
  );
}

