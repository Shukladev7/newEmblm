import React from "react";
import type { Metadata } from "next";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import Services from "@/components/Services";
import SignatureWorks from "@/components/SignatureWorks";
import Testimonials from "@/components/Testimonials";
import Team from "@/components/Team";
import FloatingWeDesign from "@/components/FloatingWeDesign";

export const metadata: Metadata = {
  title: "The Emblm | Brand Strategy, Creative Design & Digital Presence",
  description:
    "Every brand has its empty chair. We make sure yours commands attention. We specialize in brand strategy, creative design, digital presence, and multimedia production for brands worldwide.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "The Emblm | Brand Strategy, Creative Design & Digital Presence",
    description:
      "Every brand has its empty chair. We make sure yours commands attention. We specialize in brand strategy, creative design, digital presence, and multimedia production for brands worldwide.",
    url: "https://theemblm.com",
    images: [
      {
        url: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
        width: 1200,
        height: 630,
        alt: "The Emblm Logo",
      },
    ],
  },
};

export default function HomePage() {
  return (
    <div className="pt-16">
      <Hero />
      <AboutSection />
      <Services />
      <SignatureWorks />
      <Testimonials />
      <Team />
      <FloatingWeDesign />
    </div>
  );
}
