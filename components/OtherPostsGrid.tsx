"use client";

import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";
import { type Blog } from "@/components/BlogGrid";

interface OtherPostsGridProps {
  posts: Blog[];
}

const formatDate = (createdAt: any) => {
  try {
    if (!createdAt) return "";
    let dateObj: Date;
    if (createdAt && typeof createdAt.toDate === "function") {
      dateObj = createdAt.toDate();
    } else if (createdAt && typeof createdAt.seconds === "number") {
      dateObj = new Date(createdAt.seconds * 1000);
    } else {
      dateObj = new Date(createdAt);
    }
    return dateObj.toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      timeZone: "UTC",
    });
  } catch (e) {
    return "";
  }
};

const OtherPostsGrid: React.FC<OtherPostsGridProps> = ({ posts }) => {
  if (posts.length === 0) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4">
      <AnimatePresence>
        {posts.map((post, index) => (
          <motion.div
            key={post.id}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.45, delay: index * 0.06 }}
            className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-300 group cursor-pointer flex flex-col w-full"
          >
            <div className="h-36 w-full overflow-hidden flex-shrink-0">
              <div
                className="w-full h-full bg-cover bg-center transform transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: `url(${
                    post.imageUrl ||
                    "https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg"
                  })`,
                }}
              />
            </div>

            <div className="p-3 flex flex-col gap-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-[#C62828] text-xs font-medium">{post.category}</span>
                <div className="flex items-center text-[#B0A8A2] text-xs">
                  <Calendar className="h-3 w-3 mr-1" />
                  {formatDate(post.createdAt)}
                </div>
              </div>

              <h4 className="text-base font-medium text-[#1C1C1C] leading-snug mb-1 group-hover:text-[#C62828] transition-colors duration-200">
                {post.title}
              </h4>
              <p className="text-[#B0A8A2] text-sm line-clamp-3 mb-2">
                {post.content ? post.content.replace(/<[^>]*>/g, "").slice(0, 100) : ""}...
              </p>

              <div className="mt-auto">
                <Link href={`/thought-hub/${post.id}`}>
                  <div className="flex items-center text-[#C62828] group-hover:text-[#1C1C1C] text-sm font-medium transition-colors duration-300">
                    Read More <ArrowRight className="h-4 w-4 ml-1" />
                  </div>
                </Link>
              </div>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
};

export default OtherPostsGrid;
