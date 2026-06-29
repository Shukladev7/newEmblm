"use client";

import React, { useState } from "react";
import { Twitter, Linkedin, Link2, Check, MessageCircle } from "lucide-react";

interface ShareButtonsProps {
  url: string;
  title: string;
}

export default function ShareButtons({ url, title }: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Failed to copy link:", err);
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <span className="text-sm font-semibold text-[#1C1C1C] uppercase tracking-wider">Share Article</span>
      <div className="flex flex-wrap gap-2">
        {/* Twitter / X */}
        <a
          href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 bg-[#FFF9F2] hover:bg-[#C62828] hover:text-white text-gray-700 rounded-full border border-gray-200/50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
          aria-label="Share on Twitter"
        >
          <Twitter className="h-4 w-4" />
        </a>

        {/* LinkedIn */}
        <a
          href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 bg-[#FFF9F2] hover:bg-[#C62828] hover:text-white text-gray-700 rounded-full border border-gray-200/50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
          aria-label="Share on LinkedIn"
        >
          <Linkedin className="h-4 w-4" />
        </a>

        {/* WhatsApp */}
        <a
          href={`https://api.whatsapp.com/send?text=${encodedTitle}%20${encodedUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="p-2.5 bg-[#FFF9F2] hover:bg-[#C62828] hover:text-white text-gray-700 rounded-full border border-gray-200/50 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
          aria-label="Share on WhatsApp"
        >
          <MessageCircle className="h-4 w-4" />
        </a>

        {/* Copy Link */}
        <button
          onClick={handleCopy}
          className="p-2.5 bg-[#FFF9F2] hover:bg-[#C62828] hover:text-white text-gray-700 rounded-full border border-gray-200/50 transition-colors duration-200 relative focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
          aria-label="Copy article link"
        >
          {copied ? (
            <Check className="h-4 w-4 text-green-600 hover:text-white" />
          ) : (
            <Link2 className="h-4 w-4" />
          )}
          {copied && (
            <span className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-[#1C1C1C] text-white text-xs px-2 py-1 rounded shadow-md whitespace-nowrap">
              Copied!
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
