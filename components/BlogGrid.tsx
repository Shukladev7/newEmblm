"use client";

import React from "react";
import { motion } from "framer-motion";
import { Calendar, ArrowRight } from "lucide-react";
import Link from "next/link";

export interface Blog {
  id: string;
  title: string;
  content: string;
  category: string;
  imageUrl?: string;
  createdAt: any;
  author?: string;
  readTime?: string | number;
}

interface BlogGridProps {
  posts: Blog[];
}

const formatDate = (createdAt: any) => {
  try {
    if (!createdAt) return "";
    let dateObj: Date;
    // If it's a Firestore Timestamp, it might have toDate()
    if (createdAt && typeof createdAt.toDate === "function") {
      dateObj = createdAt.toDate();
    } else if (createdAt && typeof createdAt.seconds === "number") {
      // If it's a serialized Firestore Timestamp { seconds: number, nanoseconds: number }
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

const BlogGrid: React.FC<BlogGridProps> = ({ posts }) => {
  if (posts.length === 0) {
    return <p className="text-center text-gray-500">No blogs available yet.</p>;
  }

  return (
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {posts.map((post, index) => (
        <motion.article
          key={post.id}
          initial={false}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: index * 0.05 }}
          className="h-full flex flex-col bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group cursor-pointer"
        >
          {/* Image */}
          <div className="aspect-[4/3] w-full overflow-hidden bg-gray-100 relative">
            <img
              src={
                post.imageUrl ||
                "https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg"
              }
              alt={post.title || "blog image"}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              loading="lazy"
            />
          </div>

          {/* Content */}
          <div className="p-8 flex flex-col flex-1">
            <div className="flex items-center justify-between mb-4">
              <span className="text-[#C62828] text-sm font-medium">{post.category}</span>
              <div className="flex items-center text-[#B0A8A2] text-sm">
                <Calendar className="h-4 w-4 mr-2" />
                {formatDate(post.createdAt)}
              </div>
            </div>

            <Link href={`/thought-hub/${post.id}`} className="mt-auto">
              <h2 className="text-2xl font-light text-[#1C1C1C] mb-4 group-hover:text-[#C62828] transition-colors duration-300">
                {post.title}
              </h2>
            </Link>

            <p
              className="text-[#B0A8A2] mb-6 leading-relaxed line-clamp-3"
              dangerouslySetInnerHTML={{
                __html: (post.content || "").replace(/<[^>]*>/g, "").slice(0, 220) + "...",
              }}
            />

            <Link href={`/thought-hub/${post.id}`} className="mt-auto">
              <div className="flex items-center justify-between">
                <span className="text-[#B0A8A2] text-sm">
                  {post.readTime || "5 min read"}
                </span>

                <div className="flex items-center text-[#C62828] group-hover:text-[#1C1C1C] transition-colors duration-300">
                  <span className="text-sm font-medium mr-2">Read More</span>
                  <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </Link>
          </div>
        </motion.article>
      ))}
    </div>
  );
};

export default BlogGrid;
