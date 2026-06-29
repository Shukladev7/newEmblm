"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { Calendar, ArrowRight, Search, Tag, SlidersHorizontal, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";

export interface Blog {
  id: string;
  title: string;
  content: string;
  category: string;
  imageUrl?: string;
  createdAt: any;
  author?: string;
  readTime?: string | number;
  tags?: string[];
}

interface BlogHubClientProps {
  initialPosts: Blog[];
}

const POSTS_PER_PAGE = 6;

const formatDate = (createdAt: any) => {
  try {
    if (!createdAt) return "";
    if (createdAt && typeof createdAt.seconds === "number") {
      return new Date(createdAt.seconds * 1000).toLocaleDateString("en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
        timeZone: "UTC",
      });
    }
    return new Date(createdAt).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
  } catch (e) {
    return "";
  }
};

export default function BlogHubClient({ initialPosts }: BlogHubClientProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedTag, setSelectedTag] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  // 1. Extract all unique categories dynamically
  const categories = useMemo(() => {
    const cats = new Set<string>();
    initialPosts.forEach((post) => {
      if (post.category) cats.add(post.category);
    });
    return ["All", ...Array.from(cats)];
  }, [initialPosts]);

  // 2. Extract all unique tags dynamically
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    initialPosts.forEach((post) => {
      if (Array.isArray(post.tags)) {
        post.tags.forEach((t) => tags.add(t));
      }
    });
    return ["All", ...Array.from(tags)];
  }, [initialPosts]);

  // 3. Filter posts based on search query, active category, and active tag
  const filteredPosts = useMemo(() => {
    return initialPosts.filter((post) => {
      const matchesSearch =
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (post.author && post.author.toLowerCase().includes(searchQuery.toLowerCase()));

      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;

      const matchesTag =
        selectedTag === "All" || (Array.isArray(post.tags) && post.tags.includes(selectedTag));

      return matchesSearch && matchesCategory && matchesTag;
    });
  }, [initialPosts, searchQuery, selectedCategory, selectedTag]);

  // 4. Pagination math
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  
  // Reset page when filters change
  React.useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, selectedCategory, selectedTag]);

  const paginatedPosts = useMemo(() => {
    const startIndex = (currentPage - 1) * POSTS_PER_PAGE;
    return filteredPosts.slice(startIndex, startIndex + POSTS_PER_PAGE);
  }, [filteredPosts, currentPage]);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 400, behavior: "smooth" });
  };

  return (
    <div className="space-y-12">
      {/* Search & Filter Controls */}
      <div className="bg-white p-6 sm:p-8 rounded-xl border border-gray-150/60 shadow-sm space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">
          {/* Search bar */}
          <div className="relative md:col-span-8">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search articles by title, content, or author..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-3 bg-[#FFF9F2]/40 border border-gray-250/60 rounded-lg text-sm text-[#1C1C1C] placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#C62828] focus:bg-white transition-all"
              aria-label="Search articles"
            />
          </div>
          {/* Active filters label */}
          <div className="md:col-span-4 flex items-center justify-end gap-2 text-xs font-semibold text-[#B0A8A2] uppercase tracking-wider">
            <SlidersHorizontal className="h-4 w-4 text-[#C62828]" />
            <span>
              Showing {filteredPosts.length} of {initialPosts.length} posts
            </span>
          </div>
        </div>

        {/* Categories Tab Bar */}
        <div className="space-y-2">
          <span className="text-xs font-semibold text-[#1C1C1C] uppercase tracking-wider block">
            Filter by Discipline
          </span>
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => {
              const isActive = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setSelectedTag("All"); // Reset tag filter when switching categories
                  }}
                  className={`px-4 py-2 rounded-full text-xs font-medium transition-all border duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] ${
                    isActive
                      ? "bg-[#C62828] border-[#C62828] text-white shadow-sm"
                      : "bg-[#FFF9F2]/50 border-gray-200/60 text-gray-600 hover:border-[#C62828]/40 hover:text-[#C62828]"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Tags cloud index */}
        {allTags.length > 1 && (
          <div className="space-y-2 pt-2 border-t border-gray-100">
            <span className="text-xs font-semibold text-[#1C1C1C] uppercase tracking-wider block flex items-center gap-1.5">
              <Tag className="h-3.5 w-3.5 text-[#C62828]" /> Popular Tags
            </span>
            <div className="flex flex-wrap gap-1.5">
              {allTags.map((tag) => {
                const isActive = selectedTag === tag;
                return (
                  <button
                    key={tag}
                    onClick={() => setSelectedTag(tag)}
                    className={`px-3 py-1 rounded text-xs transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] ${
                      isActive
                        ? "bg-[#C62828]/15 text-[#C62828] font-semibold border border-transparent"
                        : "bg-gray-50 text-gray-500 hover:bg-gray-100 border border-gray-150/40"
                    }`}
                  >
                    {tag === "All" ? "All Tags" : `#${tag}`}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Grid of paginated posts */}
      <div className="relative min-h-[300px]">
        {paginatedPosts.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-xl border border-gray-150/60 shadow-sm">
            <p className="text-[#B0A8A2] text-lg font-light mb-2">No articles match your search.</p>
            <button
              onClick={() => {
                setSearchQuery("");
                setSelectedCategory("All");
                setSelectedTag("All");
              }}
              className="text-xs font-semibold uppercase tracking-wider text-[#C62828] hover:underline"
            >
              Clear all filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {paginatedPosts.map((post, index) => (
                <motion.article
                  key={post.id}
                  layout
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.35, delay: index * 0.03 }}
                  className="h-full flex flex-col bg-white rounded-lg overflow-hidden border border-gray-150/50 shadow-sm hover:shadow-lg hover:-translate-y-0.5 transition-all duration-300 group"
                >
                  {/* Image */}
                  <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 relative">
                    <Image
                      src={
                        post.imageUrl ||
                        "https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg"
                      }
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-sm text-[#C62828] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded shadow-sm">
                      {post.category}
                    </span>
                  </div>

                  {/* Content */}
                  <div className="p-8 flex flex-col flex-1 justify-between">
                    <div className="space-y-4">
                      {/* Date & Read Time */}
                      <div className="flex items-center gap-4 text-xs text-[#B0A8A2]">
                        <span className="flex items-center gap-1">
                          <Calendar className="h-3.5 w-3.5" />
                          {formatDate(post.createdAt)}
                        </span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full" />
                        <span>{post.readTime || "5 min read"}</span>
                      </div>

                      {/* Title */}
                      <Link href={`/thought-hub/${post.id}`}>
                        <h3 className="text-xl sm:text-2xl font-light text-[#1C1C1C] leading-tight hover:text-[#C62828] transition-colors duration-200">
                          {post.title}
                        </h3>
                      </Link>

                      {/* Excerpt */}
                      <p
                        className="text-sm text-[#B0A8A2] leading-relaxed line-clamp-3 font-light"
                        dangerouslySetInnerHTML={{
                          __html: (post.content || "").replace(/<[^>]*>/g, "").slice(0, 160) + "...",
                        }}
                      />
                    </div>

                    {/* Action & Tags footer */}
                    <div className="mt-8 pt-4 border-t border-gray-100 flex flex-col gap-3">
                      {/* Sub-tags in card */}
                      {Array.isArray(post.tags) && post.tags.length > 0 && (
                        <div className="flex flex-wrap gap-1">
                          {post.tags.slice(0, 3).map((t) => (
                            <span key={t} className="text-[10px] text-gray-500 font-light">
                              #{t}
                            </span>
                          ))}
                        </div>
                      )}
                      
                      <Link
                        href={`/thought-hub/${post.id}`}
                        className="inline-flex items-center justify-between text-sm font-medium text-[#C62828] group-hover:text-[#1C1C1C] transition-colors"
                      >
                        <span>Read Full Article</span>
                        <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                      </Link>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>

      {/* Pagination indicators */}
      {totalPages > 1 && (
        <nav className="flex justify-center items-center gap-2 pt-8" aria-label="Pagination Navigation">
          <button
            onClick={() => handlePageChange(currentPage - 1)}
            disabled={currentPage === 1}
            className="p-2.5 rounded-full border border-gray-200 bg-white hover:bg-[#FFF9F2] text-gray-600 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
            aria-label="Previous Page"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>

          <div className="flex items-center gap-1">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => {
              const isActive = currentPage === page;
              return (
                <button
                  key={page}
                  onClick={() => handlePageChange(page)}
                  className={`w-10 h-10 rounded-full text-xs font-medium border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828] ${
                    isActive
                      ? "bg-[#C62828] border-[#C62828] text-white shadow-sm"
                      : "bg-white border-gray-200 text-gray-600 hover:bg-[#FFF9F2] hover:border-[#C62828]/40"
                  }`}
                  aria-label={`Go to page ${page}`}
                  aria-current={isActive ? "page" : undefined}
                >
                  {page}
                </button>
              );
            })}
          </div>

          <button
            onClick={() => handlePageChange(currentPage + 1)}
            disabled={currentPage === totalPages}
            className="p-2.5 rounded-full border border-gray-200 bg-white hover:bg-[#FFF9F2] text-gray-600 disabled:opacity-40 disabled:hover:bg-white disabled:cursor-not-allowed transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C62828]"
            aria-label="Next Page"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </nav>
      )}
    </div>
  );
}
