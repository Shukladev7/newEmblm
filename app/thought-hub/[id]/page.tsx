import React from "react";
import type { Metadata } from "next";
import { doc, getDoc, collection, getDocs, query, orderBy } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { User, Clock, Calendar, ArrowLeft, ArrowRight, BookOpen, HelpCircle } from "lucide-react";
import OtherPostsGrid from "@/components/OtherPostsGrid";
import { type Blog } from "@/components/BlogGrid";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/SEO/Breadcrumbs";
import Schema from "@/components/SEO/Schema";
import ShareButtons from "@/components/ShareButtons";
import Link from "next/link";
import Image from "next/image";

// Enable ISR
export const revalidate = 60;

interface PageProps {
  params: Promise<{ id: string }>;
}

const estimateReadTime = (text: string) => {
  if (!text) return "1 min read";
  const words = text.replace(/<[^>]*>/g, "").split(/\s+/).filter(Boolean).length;
  const mins = Math.max(1, Math.round(words / 200));
  return `${mins} min read`;
};

// Rich E-E-A-T Author Profiles
const AUTHORS_INFO: Record<string, { role: string; bio: string; avatarUrl: string }> = {
  "Shravya VJ": {
    role: "Founder & Brand Strategist",
    bio: "Shravya is the lead architect of brand identities and brand positioning at The Emblm. She combines sacred geometry and strategic foresight to build enduring market equity for global clients.",
    avatarUrl: "https://images.pexels.com/photos/1181686/pexels-photo-1181686.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  "Om Mehta": {
    role: "Business Generalist & Operations Director",
    bio: "Om coordinates operational management, client partnerships, and cross-functional executions, ensuring flawless delivery of complex brand campaigns.",
    avatarUrl: "https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=150"
  },
  "Milap Mehta": {
    role: "Chief Advisor",
    bio: "Milap anchors the team with senior advisory counsel, corporate governance, and strategic executive oversight for enterprise engagements.",
    avatarUrl: "https://images.pexels.com/photos/3785077/pexels-photo-3785077.jpeg?auto=compress&cs=tinysrgb&w=150"
  }
};

const getAuthorInfo = (authorName: string) => {
  const name = authorName || "The Emblm Team";
  return AUTHORS_INFO[name] || {
    role: "Editorial Contributor",
    bio: "The Emblm editorial team publishes cutting-edge perspectives on branding, design philosophy, corporate identity systems, and digital strategy.",
    avatarUrl: "https://images.pexels.com/photos/768474/pexels-photo-768474.jpeg?auto=compress&cs=tinysrgb&w=150"
  };
};

// Generate dynamic metadata for SEO
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  try {
    const ref = doc(db, "blogs", id);
    const snap = await getDoc(ref);
    if (!snap.exists()) {
      return {
        title: "Blog Post Not Found",
      };
    }
    const blog = snap.data();
    const cleanExcerpt =
      blog.excerpt ||
      blog.content?.replace(/<[^>]*>/g, "").slice(0, 160).trim() + "...";

    return {
      title: blog.title,
      description: cleanExcerpt,
      openGraph: {
        title: blog.title,
        description: cleanExcerpt,
        type: "article",
        url: `https://theemblm.com/thought-hub/${id}`,
        publishedTime: blog.createdAt?.toDate
          ? blog.createdAt.toDate().toISOString()
          : new Date().toISOString(),
        authors: [blog.author || "The Emblm"],
        images: [
          {
            url:
              blog.imageUrl ||
              "https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg",
            alt: blog.title,
          },
        ],
      },
      twitter: {
        card: "summary_large_image",
        title: blog.title,
        description: cleanExcerpt,
        images: [
          blog.imageUrl ||
            "https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg",
        ],
      },
    };
  } catch (error) {
    console.error("Error generating metadata:", error);
    return {
      title: "Blog Post",
    };
  }
}

// Fetch single blog
async function getBlog(id: string): Promise<Blog | null> {
  try {
    const ref = doc(db, "blogs", id);
    const snap = await getDoc(ref);
    if (snap.exists()) {
      const data = snap.data();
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
      const blogData = {
        id: snap.id,
        title: data.title || "",
        content: data.content || "",
        category: data.category || "",
        imageUrl: data.imageUrl || null,
        createdAt: serializedCreatedAt,
        author: data.author || null,
        readTime: data.readTime || null,
      } as Blog;

      if (!blogData.readTime) {
        blogData.readTime = estimateReadTime(blogData.content);
      }
      return blogData;
    }
    return null;
  } catch (err) {
    console.error("Error fetching blog post:", err);
    return null;
  }
}

// Fetch adjacent posts for chronologically structured navigation
async function getAdjacentPosts(currentId: string): Promise<{ prev: Blog | null; next: Blog | null }> {
  try {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "asc"));
    const snap = await getDocs(q);
    const posts = snap.docs.map((docSnap) => {
      const data = docSnap.data();
      return {
        id: docSnap.id,
        title: data.title || "",
        category: data.category || "",
      } as Blog;
    });
    
    const index = posts.findIndex((p) => p.id === currentId);
    if (index === -1) return { prev: null, next: null };
    
    return {
      prev: index > 0 ? posts[index - 1] : null,
      next: index < posts.length - 1 ? posts[index + 1] : null,
    };
  } catch (err) {
    console.error("Error fetching adjacent posts:", err);
    return { prev: null, next: null };
  }
}

// Fetch related posts
async function getOtherPosts(currentId: string): Promise<Blog[]> {
  try {
    const querySnapshot = await getDocs(collection(db, "blogs"));
    const posts = querySnapshot.docs
      .map((docSnap) => {
        const data = docSnap.data();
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
        return {
          id: docSnap.id,
          title: data.title || "",
          content: data.content || "",
          category: data.category || "",
          imageUrl: data.imageUrl || null,
          createdAt: serializedCreatedAt,
          author: data.author || null,
          readTime: data.readTime || null,
        } as Blog;
      })
      .filter((b) => b.id !== currentId);

    // Shuffle and pick top 3
    posts.sort(() => Math.random() - 0.5);
    return posts.slice(0, 3);
  } catch (err) {
    console.error("Error fetching other posts:", err);
    return [];
  }
}

export default async function BlogPage({ params }: PageProps) {
  const { id } = await params;
  const blog = await getBlog(id);

  if (!blog) {
    notFound();
  }

  const [otherPosts, adjacent] = await Promise.all([
    getOtherPosts(id),
    getAdjacentPosts(id),
  ]);

  const formattedDate = blog.createdAt
    ? new Date(blog.createdAt.seconds * 1000).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })
    : "";

  const authorName = blog.author || "The Emblm Team";
  const authorInfo = getAuthorInfo(authorName);
  const cleanExcerpt = blog.content.replace(/<[^>]*>/g, "").slice(0, 160).trim() + "...";
  const articleUrl = `https://theemblm.com/thought-hub/${blog.id}`;

  // Dynamic Table of Contents (TOC) Extraction & ID Injection
  let headingIndex = 0;
  const headings: { text: string; id: string }[] = [];
  const contentWithIds = blog.content.replace(/<h2([^>]*)>(.*?)<\/h2>/gi, (match, attrs, text) => {
    const cleanText = text.replace(/<[^>]*>/g, "").trim();
    const slugId = `heading-${headingIndex++}-${cleanText
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "")}`;
    headings.push({ text: cleanText, id: slugId });
    if (attrs.includes("id=")) {
      return match;
    }
    return `<h2 id="${slugId}"${attrs}>${text}</h2>`;
  });

  // Dynamic Q&A for Voice Search / Google AI Overviews
  const faqItems = [
    {
      question: `What are the key insights in "${blog.title}"?`,
      answer: `This article discusses key aspects of ${blog.category || "branding strategy"}. It explores: "${cleanExcerpt}" and details how businesses can implement these ideas practically.`
    },
    {
      question: `Who wrote this article and what is their background?`,
      answer: `This piece was authored by ${authorName}, who serves as ${authorInfo.role} at The Emblm, a premier brand identity and creative consultancy. ${authorInfo.bio}`
    }
  ];

  // 1. JSON-LD BlogPosting Schema
  const blogPostingSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    "headline": blog.title,
    "description": cleanExcerpt,
    "image": blog.imageUrl || "https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg",
    "author": {
      "@type": "Person",
      "name": authorName,
      "jobTitle": authorInfo.role,
      "description": authorInfo.bio,
      "image": authorInfo.avatarUrl,
      "worksFor": {
        "@type": "Organization",
        "name": "The Emblm",
        "url": "https://theemblm.com"
      }
    },
    "publisher": {
      "@type": "Organization",
      "name": "The Emblm",
      "logo": {
        "@type": "ImageObject",
        "url": "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757491810/logo_fsayur.png",
      },
    },
    "datePublished": blog.createdAt
      ? new Date(blog.createdAt.seconds * 1000).toISOString()
      : new Date().toISOString(),
    "dateModified": blog.createdAt
      ? new Date(blog.createdAt.seconds * 1000).toISOString()
      : new Date().toISOString(),
  };

  // 2. JSON-LD FAQPage Schema for Voice Search & rich snippet dominance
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
      {/* Inject Structured Data */}
      <Schema jsonLd={[blogPostingSchema, faqSchema]} />

      {/* Internal Linking: Breadcrumbs Trail */}
      <div className="pt-24 bg-[#FFF9F2]">
        <Breadcrumbs
          items={[
            { name: "Home", url: "/" },
            { name: "Thought Hub", url: "/thought-hub" },
            { name: blog.title, url: `/thought-hub/${blog.id}` },
          ]}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pb-24">
        {/* Title & Category Header */}
        <div className="max-w-4xl mb-12">
          <Link
            href="/thought-hub"
            className="inline-flex items-center text-sm font-medium text-[#C62828] hover:underline mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" /> Back to Thought Hub
          </Link>
          <div className="flex items-center gap-3 mb-4">
            <span className="bg-[#C62828]/10 text-[#C62828] text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded">
              {blog.category || "Insight"}
            </span>
            <div className="flex items-center gap-1.5 text-sm text-gray-500">
              <Clock className="w-4 h-4" />
              <span>{blog.readTime}</span>
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-[#1C1C1C] leading-tight tracking-tight">
            {blog.title}
          </h1>
        </div>

        {/* Dynamic Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT: E-E-A-T Author Card, TOC, and Share buttons (Sticky on desktop) */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-24">
            
            {/* Author Entity Card */}
            <div className="bg-white p-6 rounded-lg border border-gray-150/60 shadow-sm flex items-start gap-4">
              <Image
                src={authorInfo.avatarUrl}
                alt={authorName}
                width={64}
                height={64}
                className="w-16 h-16 rounded-full object-cover border border-gray-200"
              />
              <div>
                <h3 className="text-lg font-semibold text-[#1C1C1C] leading-tight">{authorName}</h3>
                <p className="text-xs font-medium text-[#C62828] mb-2">{authorInfo.role}</p>
                <p className="text-xs text-[#B0A8A2] leading-relaxed">{authorInfo.bio}</p>
              </div>
            </div>

            {/* Table of Contents (Desktop only, hidden on mobile in favor of in-line TOC) */}
            {headings.length > 0 && (
              <div className="hidden lg:block bg-white p-6 rounded-lg border border-gray-150/60 shadow-sm">
                <div className="flex items-center gap-2 mb-4 border-b pb-3 border-gray-100">
                  <BookOpen className="w-4 h-4 text-[#C62828]" />
                  <h4 className="text-sm font-semibold text-[#1C1C1C] uppercase tracking-wider">
                    Table of Contents
                  </h4>
                </div>
                <nav className="space-y-2.5">
                  {headings.map((heading) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      className="block text-sm text-[#B0A8A2] hover:text-[#C62828] transition-colors leading-snug font-light border-l-2 border-transparent hover:border-[#C62828] pl-3"
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Share Controls */}
            <div className="bg-white p-6 rounded-lg border border-gray-150/60 shadow-sm">
              <ShareButtons url={articleUrl} title={blog.title} />
            </div>

          </aside>

          {/* RIGHT: Article Body, Mobile TOC, Q&A block, and Next/Previous navigation */}
          <main className="lg:col-span-8 space-y-12">
            
            {/* Featured Image */}
            <div className="aspect-[21/9] w-full overflow-hidden rounded-lg bg-gray-100 relative shadow-md">
              <Image
                src={blog.imageUrl || "https://images.pexels.com/photos/3184294/pexels-photo-3184294.jpeg"}
                alt={blog.title}
                fill
                priority
                className="object-cover"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 66vw, 800px"
              />
            </div>

            {/* Mobile Table of Contents (Rendered in-line below the hero image on smaller viewports) */}
            {headings.length > 0 && (
              <div className="lg:hidden bg-white p-5 rounded-lg border border-gray-150/60 shadow-sm">
                <div className="flex items-center gap-2 mb-3 border-b pb-2 border-gray-100">
                  <BookOpen className="w-4 h-4 text-[#C62828]" />
                  <h4 className="text-xs font-semibold text-[#1C1C1C] uppercase tracking-wider">
                    Table of Contents
                  </h4>
                </div>
                <nav className="grid sm:grid-cols-2 gap-2">
                  {headings.map((heading) => (
                    <a
                      key={heading.id}
                      href={`#${heading.id}`}
                      className="text-xs text-[#B0A8A2] hover:text-[#C62828] transition-colors leading-snug font-light pl-2 border-l border-gray-200"
                    >
                      {heading.text}
                    </a>
                  ))}
                </nav>
              </div>
            )}

            {/* Article Content */}
            <article
              className="prose prose-lg max-w-none text-[#1C1C1C] leading-relaxed font-light
                prose-headings:text-[#1C1C1C] prose-headings:font-light prose-headings:tracking-tight
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:border-b prose-h2:pb-2 prose-h2:border-gray-150
                prose-p:mb-6 prose-p:text-base sm:prose-p:text-lg prose-p:leading-relaxed
                prose-strong:font-semibold prose-strong:text-[#C62828]
                prose-a:text-[#C62828] prose-a:underline hover:prose-a:text-[#1C1C1C]
                prose-blockquote:border-l-4 prose-blockquote:border-[#C62828] prose-blockquote:bg-white prose-blockquote:p-4 prose-blockquote:italic prose-blockquote:rounded-r-md"
              dangerouslySetInnerHTML={{ __html: contentWithIds }}
            />

            {/* AEO / Voice Search Q&A Section (High relevance signals for search spiders) */}
            <section className="bg-white p-6 rounded-lg border border-gray-150/60 shadow-sm space-y-6">
              <div className="flex items-center gap-2 border-b pb-3 border-gray-100">
                <HelpCircle className="w-5 h-5 text-[#C62828]" />
                <h3 className="text-lg font-semibold text-[#1C1C1C]">
                  Quick Insights & FAQs
                </h3>
              </div>
              <div className="space-y-6">
                {faqItems.map((faq, i) => (
                  <div key={i} className="space-y-2">
                    <h4 className="text-base font-medium text-[#C62828]">{faq.question}</h4>
                    <p className="text-sm text-gray-700 leading-relaxed font-light">{faq.answer}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* Chronological Next / Previous Link Chains */}
            {(adjacent.prev || adjacent.next) && (
              <nav className="border-t border-b border-gray-200/60 py-6 flex flex-col sm:flex-row justify-between gap-6 items-center">
                {adjacent.prev ? (
                  <Link
                    href={`/thought-hub/${adjacent.prev.id}`}
                    className="group flex flex-col items-center sm:items-start text-center sm:text-left max-w-[45%]"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B0A8A2] mb-1 inline-flex items-center gap-1">
                      <ArrowLeft className="w-3.5 h-3.5 transform group-hover:-translate-x-1 transition-transform" /> Previous Post
                    </span>
                    <span className="text-sm text-[#1C1C1C] group-hover:text-[#C62828] transition-colors font-light line-clamp-1">
                      {adjacent.prev.title}
                    </span>
                  </Link>
                ) : (
                  <div className="w-1/2 hidden sm:block" />
                )}

                {adjacent.next ? (
                  <Link
                    href={`/thought-hub/${adjacent.next.id}`}
                    className="group flex flex-col items-center sm:items-end text-center sm:text-right max-w-[45%]"
                  >
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#B0A8A2] mb-1 inline-flex items-center gap-1">
                      Next Post <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                    </span>
                    <span className="text-sm text-[#1C1C1C] group-hover:text-[#C62828] transition-colors font-light line-clamp-1">
                      {adjacent.next.title}
                    </span>
                  </Link>
                ) : (
                  <div className="w-1/2 hidden sm:block" />
                )}
              </nav>
            )}

            {/* Related Posts */}
            <section className="pt-8 border-t border-gray-100">
              <h3 className="text-2xl font-light text-[#1C1C1C] mb-6">More from Thought Hub</h3>
              <OtherPostsGrid posts={otherPosts} />
            </section>

          </main>
        </div>
      </div>
    </div>
  );
}
