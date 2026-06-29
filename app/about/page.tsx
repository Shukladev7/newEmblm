import React from "react";
import type { Metadata } from "next";
import AboutHeader from "@/components/AboutHeader";
import AboutSection from "@/components/AboutSection";

export const metadata: Metadata = {
  title: "About",
  description:
    "Every brand has its empty chair. We make sure yours commands attention. Learn about our philosophy, core values, and approach to branding, strategy, and creative design.",
  alternates: {
    canonical: "/about",
  },
  openGraph: {
    title: "About | The Emblm",
    description:
      "Every brand has its empty chair. We make sure yours commands attention. Learn about our philosophy, core values, and approach to branding, strategy, and creative design.",
    url: "https://theemblm.com/about",
    images: [
      {
        url: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
        width: 1200,
        height: 630,
        alt: "About The Emblm",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "About | The Emblm",
    description: "Every brand has its empty chair. We make sure yours commands attention.",
    images: ["https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png"],
  },
};

export default function AboutPage() {
  return (
    <div className="pt-16">
      <AboutHeader />
      <AboutSection />
    </div>
  );
}
