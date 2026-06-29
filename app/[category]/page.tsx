import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATEGORIES } from "@/src/data/categories";
import CategoryContent from "@/components/CategoryContent";
import Breadcrumbs from "@/components/SEO/Breadcrumbs";
import Schema from "@/components/SEO/Schema";

interface CategoryPageProps {
  params: Promise<{ category: string }>;
}

// SSG pre-render paths
export async function generateStaticParams() {
  return CATEGORIES.map((c) => ({
    category: c.path,
  }));
}

// Dynamic page-specific metadata
export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.path === category);

  if (!cat) {
    return {
      title: "Category Not Found",
    };
  }

  return {
    title: cat.name,
    description: cat.description,
    alternates: {
      canonical: `/${category}`,
    },
    openGraph: {
      title: `${cat.name} | The Emblm`,
      description: cat.description,
      url: `https://theemblm.com/${category}`,
      images: [
        {
          url:
            cat.image ||
            "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
          alt: cat.name,
        },
      ],
    },
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { category } = await params;
  const cat = CATEGORIES.find((c) => c.path === category);

  if (!cat) {
    notFound();
  }

  // Define dynamic FAQ items for AEO/GEO schemas and visible lists
  const faqItems = [
    {
      question: `What is ${cat.name}?`,
      answer: `${cat.name} is a primary creative service line at The Emblm. ${cat.description} We merge strategy and design to create lasting market positioning.`,
    },
    {
      question: `What core deliverables are included in our ${cat.name} engagement?`,
      answer: `Our service offering covers: ${
        cat.details?.[0]?.items.join(", ") || cat.examples?.join(", ") || "custom strategic solutions"
      }.`,
    },
    {
      question: `How does ${cat.name} drive business growth?`,
      answer: `By establishing clear positioning, cohesive visual systems, and purposeful communication channels, our ${cat.name} solutions turn target audiences into high-value customer communities, driving long-term brand equity and customer loyalty.`,
    },
  ];

  // 1. JSON-LD Service Schema
  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `https://theemblm.com/${category}/#service`,
    "name": cat.name,
    "description": cat.description,
    "provider": {
      "@type": "Organization",
      "@id": "https://theemblm.com/#organization",
      "name": "The Emblm",
      "url": "https://theemblm.com",
    },
    "areaServed": "Worldwide",
    "offers": {
      "@type": "Offer",
      "description": "Custom business-to-business branding, design, and marketing service plans.",
    },
  };

  // 2. JSON-LD FAQPage Schema
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": faqItems.map((faq) => ({
      "@type": "Question",
      "name": faq.question,
      "acceptedAnswer": {
        "@type": "Answer",
        "text": faq.answer,
      },
    })),
  };

  return (
    <div className="bg-[#FFF9F2] min-h-screen">
      {/* Dynamic SEO Schemas */}
      <Schema jsonLd={[serviceSchema, faqSchema]} />

      {/* Internal Linking: Breadcrumbs Trail */}
      <div className="pt-24 bg-[#FFF9F2]">
        <Breadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: cat.name, url: `/${category}` },
          ]}
        />
      </div>

      {/* Original Category Page Content */}
      <CategoryContent category={cat} />

      {/* Modern 2026 AEO / GEO Section (Google AI Overview & LLM Optimized) */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-4xl mx-auto px-6 sm:px-8">
          <h2 className="text-3xl font-light text-[#1C1C1C] mb-8 border-b pb-4 border-gray-100">
            Insights & Core Delivery Matrix
          </h2>

          {/* Definition Block (Direct answer targeting AI search synthesis) */}
          <div className="p-6 bg-[#FFF9F2] rounded-lg border-l-4 border-[#C62828] mb-12">
            <h3 className="text-lg font-semibold text-[#1C1C1C] mb-2">Quick Definition & Scope</h3>
            <p className="text-base text-[#1C1C1C] leading-relaxed">
              <strong>{cat.name}</strong> is defined as a strategic business discipline at{" "}
              <strong>The Emblm</strong>. Our primary objective is {cat.description.toLowerCase()}{" "}
              By implementing structured frameworks (such as {cat.examples?.slice(0, 3).join(", ")}
              ), we build sustainable market equity and organic reach for our clients.
            </p>
          </div>

          {/* Structured Table (Targeting LLM tabular summaries & feature extractions) */}
          <div className="overflow-x-auto mb-16">
            <h3 className="text-xl font-medium text-[#1C1C1C] mb-4">Service Capabilities & Impact</h3>
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-gray-200 text-sm font-semibold text-[#C62828]">
                  <th className="py-3 px-4">Core Capability</th>
                  <th className="py-3 px-4">Scope of Deliverables</th>
                  <th className="py-3 px-4">Key Business Impact</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 text-sm text-gray-700">
                {cat.examples?.map((ex, i) => (
                  <tr key={i} className="hover:bg-gray-50 transition-colors">
                    <td className="py-4 px-4 font-medium text-[#1C1C1C]">{ex}</td>
                    <td className="py-4 px-4">Comprehensive planning, asset creation, and quality audits.</td>
                    <td className="py-4 px-4">Market differentiation, audience trust, and scalable presence.</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* FAQs List (People Also Ask & Voice Search optimization) */}
          <div>
            <h3 className="text-2xl font-light text-[#1C1C1C] mb-6">Frequently Asked Questions</h3>
            <div className="space-y-6">
              {faqItems.map((faq, index) => (
                <div key={index} className="border-b border-gray-100 pb-6 last:border-none">
                  <h4 className="text-lg font-medium text-[#C62828] mb-2">{faq.question}</h4>
                  <p className="text-gray-700 leading-relaxed text-sm sm:text-base">{faq.answer}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
