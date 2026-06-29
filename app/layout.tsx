import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "@/styles/globals.css";
import CustomCursor from "@/components/layout/cursor";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import RotatingLogoLoader from "@/components/layout/RotatingLogoLoader";
import Schema from "@/components/SEO/Schema";
import Analytics from "@/components/Analytics";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#C62828",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  metadataBase: new URL("https://theemblm.com"),
  title: {
    default: "The Emblm | Brand Strategy, Creative Design & Digital Presence",
    template: "%s | The Emblm",
  },
  description:
    "Every brand has its empty chair. We make sure yours commands attention. We specialize in brand strategy, creative design, digital presence, and multimedia production for brands worldwide.",
  keywords: [
    "Brand Strategy",
    "Brand Identity",
    "Creative Design",
    "Digital Presence",
    "Social Media",
    "Marketing",
    "Multimedia Production",
    "Ahmedabad Branding Agency",
    "Logo Design",
    "UI/UX Design",
  ],
  authors: [{ name: "The Emblm", url: "https://theemblm.com" }],
  creator: "The Emblm",
  publisher: "The Emblm",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: process.env.NEXT_PUBLIC_GSC_VERIFICATION || "",
  },
  icons: {
    icon: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491800/logo1_ujxwev.png",
    shortcut: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491800/logo1_ujxwev.png",
    apple: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491800/logo1_ujxwev.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://theemblm.com",
    title: "The Emblm | Brand Strategy, Creative Design & Digital Presence",
    description:
      "Every brand has its empty chair. We make sure yours commands attention. We specialize in brand strategy, creative design, digital presence, and multimedia production for brands worldwide.",
    siteName: "The Emblm",
    images: [
      {
        url: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
        width: 1200,
        height: 630,
        alt: "The Emblm Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "The Emblm | Brand Strategy, Creative Design & Digital Presence",
    description:
      "Every brand has its empty chair. We make sure yours commands attention.",
    images: ["https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // Enterprise Organization Schema Markup
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": "https://theemblm.com/#organization",
    "name": "The Emblm",
    "url": "https://theemblm.com",
    "logo": "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
    "image": "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
    "description":
      "Every brand has its empty chair. We make sure yours commands attention. We specialize in brand strategy, creative design, digital presence, and multimedia production.",
    "address": {
      "@type": "PostalAddress",
      "streetAddress":
        "414, Fourth Floor, Vraj Valencia, Opp C K Patel Farm, Near Astha Homes Sola",
      "addressLocality": "Ahmedabad",
      "addressRegion": "Gujarat",
      "postalCode": "380060",
      "addressCountry": "IN",
    },
    "contactPoint": {
      "@type": "ContactPoint",
      "telephone": "+919380824977",
      "contactType": "customer support",
      "email": "theemblm@gmail.com",
    },
    "sameAs": [
      "https://www.instagram.com/theemblm/",
      "https://www.linkedin.com/company/the-emblm/",
    ],
  };

  // WebSite SearchAction Schema Markup
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": "https://theemblm.com/#website",
    "name": "The Emblm",
    "url": "https://theemblm.com",
    "potentialAction": {
      "@type": "SearchAction",
      "target": "https://theemblm.com/thought-hub?q={search_term_string}",
      "query-input": "required name=search_term_string",
    },
  };

  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white antialiased text-[#1C1C1C]">
        {/* Inject Global JSON-LD Schemas */}
        <Schema jsonLd={[organizationSchema, websiteSchema]} />

        {/* Inject Third-Party Analytics */}
        <Analytics />

        <RotatingLogoLoader>
          <div className="min-h-screen bg-white flex flex-col relative">
            <CustomCursor />
            <Navbar />
            <main className="flex-grow">{children}</main>
            <Footer />
          </div>
        </RotatingLogoLoader>
      </body>
    </html>
  );
}
