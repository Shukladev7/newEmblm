import React from "react";
import type { Metadata } from "next";
import ContactContent from "@/components/ContactContent";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with The Emblm. Let's discuss your brand strategy, logo design, digital campaigns, website design, or strategic consulting needs. Contact us via email, WhatsApp, or our online form.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact | The Emblm",
    description:
      "Get in touch with The Emblm. Let's discuss your brand strategy, logo design, digital campaigns, website design, or strategic consulting needs. Contact us via email, WhatsApp, or our online form.",
    url: "https://theemblm.com/contact",
    images: [
      {
        url: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
        width: 1200,
        height: 630,
        alt: "Contact The Emblm",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact | The Emblm",
    description: "Get in touch with The Emblm. Let's discuss your brand needs.",
    images: ["https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png"],
  },
};

export default function ContactPage() {
  return <ContactContent />;
}
