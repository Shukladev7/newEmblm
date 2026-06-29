import React from "react";
import type { Metadata } from "next";
import SignatureWorks from "@/components/SignatureWorks";

export const metadata: Metadata = {
  title: "Work",
  description:
    "Explore our portfolio of signature works. See how we've helped companies establish corporate identity, run successful digital campaigns, launch e-commerce platforms, and build strategic growth models.",
  alternates: {
    canonical: "/work",
  },
  openGraph: {
    title: "Work | The Emblm",
    description:
      "Explore our portfolio of signature works. See how we've helped companies establish corporate identity, run successful digital campaigns, launch e-commerce platforms, and build strategic growth models.",
    url: "https://theemblm.com/work",
    images: [
      {
        url: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
        width: 1200,
        height: 630,
        alt: "The Emblm Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Work | The Emblm",
    description: "Explore our portfolio of signature works.",
    images: ["https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png"],
  },
};

export default function WorkPage() {
  return (
    <div className="pt-16">
      <SignatureWorks />
    </div>
  );
}
