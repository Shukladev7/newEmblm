import React from "react";
import type { Metadata } from "next";
import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";
import BlogHubClient, { type Blog } from "@/components/BlogHubClient";
import Breadcrumbs from "@/components/SEO/Breadcrumbs";

export const metadata: Metadata = {
  title: "Thought Hub | The Emblm Insights",
  description:
    "Insights, perspectives, and provocations from the minds shaping tomorrow's brands. Read our latest articles on branding, design, digital marketing, and industry trends.",
  alternates: {
    canonical: "/thought-hub",
  },
  openGraph: {
    title: "Thought Hub | The Emblm Insights",
    description: "Insights, perspectives, and provocations from the minds shaping tomorrow's brands.",
    url: "https://theemblm.com/thought-hub",
    type: "website",
    images: [
      {
        url: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
        alt: "The Emblm Thought Hub",
      },
    ],
  },
};

// Enable Incremental Static Regeneration (ISR)
export const revalidate = 60;

async function getBlogs(): Promise<Blog[]> {
  try {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    return snap.docs.map((doc) => {
      const data = doc.data();
      // Serialize Firestore Timestamp to plain JSON serializable numbers
      let serializedCreatedAt = null;
      if (data.createdAt) {
        if (typeof data.createdAt.toMillis === "function") {
          serializedCreatedAt = { seconds: Math.floor(data.createdAt.toMillis() / 1000) };
        } else if (data.createdAt.seconds) {
          serializedCreatedAt = { seconds: data.createdAt.seconds };
        } else {
          serializedCreatedAt = { seconds: Math.floor(new Date(data.createdAt).getTime() / 1000) };
        }
      }
      
      // Dynamic tag extraction & fallback tag creation
      const rawTags = data.tags;
      let tags: string[] = [];
      if (Array.isArray(rawTags) && rawTags.length > 0) {
        tags = rawTags.map(t => String(t).trim());
      } else {
        // Build high-quality fallback tags based on category
        const cat = data.category || "Insights";
        tags = [cat, "Branding", "Strategy", "Design", "Marketing"].slice(0, 3);
      }

      return {
        id: doc.id,
        title: data.title || "",
        content: data.content || "",
        category: data.category || "",
        imageUrl: data.imageUrl || null,
        createdAt: serializedCreatedAt,
        author: data.author || null,
        readTime: data.readTime || null,
        tags: tags,
      } as Blog;
    });
  } catch (error) {
    console.error("Error fetching blogs on server:", error);
    return [];
  }
}

export default async function ThoughtHubPage() {
  const posts = await getBlogs();

  return (
    <div className="bg-[#FFF9F2] min-h-screen">
      {/* Hero Section */}
      <section className="pt-32 pb-24 bg-[#1C1C1C] relative overflow-hidden">
        {/* Subtle decorative grid background */}
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[linear-gradient(to_right,#FFF9F2_1px,transparent_1px),linear-gradient(to_bottom,#FFF9F2_1px,transparent_1px)] bg-[size:4rem_4rem]" />
        <div className="max-w-4xl mx-auto px-6 sm:px-8 text-center relative z-10">
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-[#FFF9F2] mb-6 tracking-tight">
            Thought Hub
          </h1>
          <p className="text-lg sm:text-xl text-[#B0A8A2] font-light max-w-2xl mx-auto leading-relaxed">
            Insights, perspectives, and provocations from the minds shaping tomorrow&apos;s brands.
          </p>
        </div>
      </section>

      {/* Breadcrumbs link trail */}
      <div className="bg-[#FFF9F2] border-b border-gray-150/40">
        <Breadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: "Thought Hub", url: "/thought-hub" },
          ]}
        />
      </div>

      {/* Main Content Area */}
      <section className="py-16 bg-[#FFF9F2]">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <BlogHubClient initialPosts={posts} />
        </div>
      </section>
    </div>
  );
}
