import React from "react";
import Link from "next/link";
import Schema from "./Schema";

interface BreadcrumbItem {
  name: string;
  url: string;
}

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
}

export default function Breadcrumbs({ items }: BreadcrumbsProps) {
  const baseUrl = "https://theemblm.com";

  // Build the BreadcrumbList JSON-LD schema
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url ? `${baseUrl}${item.url}` : baseUrl,
    })),
  };

  return (
    <>
      {/* Inject Breadcrumb Schema */}
      <Schema jsonLd={breadcrumbSchema} />

      {/* Accessible Breadcrumbs Navigation */}
      <nav aria-label="Breadcrumb" className="max-w-7xl mx-auto px-6 py-4">
        <ol className="flex flex-wrap items-center space-x-2 text-sm text-[#B0A8A2] font-light">
          {items.map((item, index) => {
            const isLast = index === items.length - 1;

            return (
              <li key={index} className="flex items-center">
                {index > 0 && <span className="mx-2 select-none" aria-hidden="true">/</span>}
                
                {isLast ? (
                  <span className="text-[#C62828] font-medium" aria-current="page">
                    {item.name}
                  </span>
                ) : (
                  <Link
                    href={item.url}
                    className="hover:text-[#C62828] transition-colors duration-200"
                  >
                    {item.name}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
