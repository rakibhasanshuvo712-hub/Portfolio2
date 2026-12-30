import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ScrollProgress, { BackToTop } from "@/components/Chrome";
import { profile } from "@/data/portfolio";
import { SITE_NAME, SITE_URL } from "@/lib/site";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

const description =
  "Portfolio of Rakib Hasan Shuvo — CSE student from Bangladesh, Co-Founder & CTO at MavroNex Solutions, building MavroFlow, WebDoctor, CareSync, Sahayata, WedPlan, BookNook, banglacli and modern web, AI & mobile apps.";

export const viewport: Viewport = {
  themeColor: "#06040f",
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Rakib Hasan Shuvo — Full-Stack Developer & CTO at MavroNex Solutions",
    template: "%s | Rakib Hasan Shuvo",
  },
  description,
  keywords: [
    "Rakib Hasan Shuvo",
    "Full-Stack Developer Bangladesh",
    "Next.js Developer",
    "TypeScript Developer",
    "React Developer",
    "MavroNex Solutions",
    "MavroFlow",
    "WebDoctor",
    "SiteSastho",
    "CareSync",
    "banglacli",
    "Sahayata",
    "WedPlan",
    "BookNook",
    "CSE Student Portfolio",
    "Savar Dhaka Developer",
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: "technology",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Rakib Hasan Shuvo — Full-Stack Developer Portfolio",
    description,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "/profile.jpg",
        width: 800,
        height: 800,
        alt: "Rakib Hasan Shuvo — Full-Stack Developer",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Rakib Hasan Shuvo — Full-Stack Developer Portfolio",
    description,
    images: ["/profile.jpg"],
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

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": `${SITE_URL}/#person`,
      name: profile.name,
      url: SITE_URL,
      image: `${SITE_URL}/profile.jpg`,
      email: `mailto:${profile.email}`,
      jobTitle: "Full-Stack Developer & Co-Founder / CTO",
      worksFor: {
        "@type": "Organization",
        name: "MavroNex Solutions",
        url: "https://mavronex-solutions.vercel.app",
      },
      address: {
        "@type": "PostalAddress",
        addressLocality: "Savar, Dhaka",
        addressCountry: "BD",
      },
      sameAs: [profile.github, profile.linkedin, profile.instagram],
      knowsAbout: [
        "Next.js",
        "React",
        "TypeScript",
        "Node.js",
        "Express.js",
        "Fastify",
        "MongoDB",
        "PostgreSQL",
        "Tailwind CSS",
        "AI Agents",
        "Kotlin",
      ],
    },
    {
      "@type": "WebSite",
      "@id": `${SITE_URL}/#website`,
      name: `${profile.name} — Portfolio`,
      url: SITE_URL,
      description,
      author: { "@id": `${SITE_URL}/#person` },
      inLanguage: "en",
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} grain min-h-screen font-sans text-slate-100 antialiased`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {/* ambient aurora background */}
        <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
          <div className="bg-grid absolute inset-0" />
          <div className="animate-aurora absolute -top-40 left-[8%] h-[34rem] w-[34rem] rounded-full bg-violet-600/25 blur-[130px]" />
          <div
            className="animate-aurora absolute top-[10%] right-[4%] h-[28rem] w-[28rem] rounded-full bg-cyan-500/20 blur-[130px]"
            style={{ animationDelay: "-4s" }}
          />
          <div
            className="animate-aurora absolute bottom-[-10%] left-[30%] h-[30rem] w-[36rem] rounded-full bg-fuchsia-600/18 blur-[140px]"
            style={{ animationDelay: "-8s" }}
          />
        </div>
        <ScrollProgress />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
