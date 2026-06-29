import React from "react";

interface SchemaProps {
  jsonLd: Record<string, any> | Record<string, any>[];
}

export default function Schema({ jsonLd }: SchemaProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
