"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";

interface WorkItem {
  id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  bg: string;
  isVideo: boolean;
  video?: string;
}

const worksOriginal: WorkItem[] = [
  {
    id: "1",
    title: "Corporate Rebranding",
    category: "Brand Identity",
    description:
      "Comprehensive corporate rebranding initiative featuring a refreshed logo system, typography, color guidelines, and brand assets to unify global communications.",
    image: "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757508835/nifty_kxek41.png",
    bg: "bg-[#1C1C1C]",
    isVideo: false,
  },
  {
    id: "2",
    title: "Digital Campaign",
    category: "Marketing & Advertising",
    description:
      "Cross-channel digital marketing campaign leveraging social media, paid ads, and influencer partnerships to boost engagement and brand visibility.",
    image:
      "https://images.pexels.com/photos/3183150/pexels-photo-3183150.jpeg?auto=compress&cs=tinysrgb&w=800",
    video: "https://res.cloudinary.com/ducp6qhg5/video/upload/v1757441189/IMG_4069_1_pqcav3.mov",
    bg: "bg-[#FFF9F2]",
    isVideo: true,
  },
  {
    id: "3",
    title: "E-commerce Platform",
    category: "Web & Digital Solutions",
    description:
      "Custom-built e-commerce solution with conversion-optimized UX/UI, seamless checkout flow, and scalable CMS for content and product management.",
    image:
      "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757489067/Screenshot_2025-09-10_at_12.45.10_rnpg6a.png",
    bg: "bg-[#1C1C1C]",
    isVideo: true,
  },
  {
    id: "4",
    title: "Market & Sales Strategy",
    category: "Strategy & Consulting",
    description:
      "End-to-end market research and sales strategy design with tailored content pillars, campaign frameworks, and community-driven growth models.",
    image:
      "https://images.pexels.com/photos/3183153/pexels-photo-3183153.jpeg?auto=compress&cs=tinysrgb&w=800",
    video: "https://res.cloudinary.com/ducp6qhg5/video/upload/v1757441189/IMG_4069_1_pqcav3.mov",
    bg: "bg-[#FFF9F2]",
    isVideo: true,
  },
  {
    id: "5",
    title: "Motion Graphics Reel",
    category: "Creative & Multimedia",
    description:
      "AI-enhanced motion design and video storytelling showcasing animations, brand visuals, and high-impact social media reels.",
    image:
      "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757490691/Gemini_Generated_Image_n30e7fn30e7fn30e_d2520n.png",
    video: "https://res.cloudinary.com/ducp6qhg5/video/upload/v1757429711/IMG_3500_wocdat.mp4",
    bg: "bg-[#1C1C1C]",
    isVideo: true,
  },
  {
    id: "6",
    title: "Press & Interviews",
    category: "Media & Communications",
    description:
      "Strategic press engagement, media training, and production of interviews and highlight reels for brand reputation management.",
    image:
      "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757509352/Screenshot_2025-09-10_at_18.29.04_kbai5s.png",
    bg: "bg-[#1C1C1C]",
    isVideo: false,
  },
  {
    id: "7",
    title: "Events",
    category: "Experiential Marketing",
    description:
      "End-to-end event planning and execution, from live coverage to multimedia content creation, enhancing brand presence at key gatherings.",
    image:
      "https://res.cloudinary.com/ducp6qhg5/image/upload/v1757430293/_DSC8154_2_qriagw.jpg",
    video: "https://res.cloudinary.com/ducp6qhg5/video/upload/v1757429711/IMG_3500_wocdat.mp4",
    bg: "bg-[#1C1C1C]",
    isVideo: false,
  },
];

const useInViewOnce = (
  rootMargin = "0px",
  threshold = 0.25
): [React.RefObject<HTMLDivElement | null>, boolean] => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        });
      },
      { root: null, rootMargin, threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [inView, rootMargin, threshold]);
  return [ref, inView];
};

interface TileProps {
  work: WorkItem;
  index: number;
  extraClasses?: string;
  onOpenVideo: (work: WorkItem) => void;
}

const Tile: React.FC<TileProps> = ({
  work,
  index,
  extraClasses = "",
  onOpenVideo,
}) => {
  const onDark = work.bg.includes("#1C1C1C");
  const [ref, inView] = useInViewOnce("0px", 0.28);

  const handleTileClick = useCallback(() => {
    if (work.isVideo && work.video) {
      onOpenVideo(work);
    }
  }, [work, onOpenVideo]);

  return (
    <div
      ref={ref}
      className={`group relative aspect-square overflow-hidden cursor-pointer ${work.bg} ${extraClasses}`}
      style={{
        opacity: inView ? 1 : 0,
        transform: inView ? "translateY(0)" : "translateY(18px)",
        transition: `opacity 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) ${(index % 6) * 0.03}s, transform 0.45s cubic-bezier(0.2, 0.8, 0.2, 1) ${(index % 6) * 0.03}s`,
      }}
      onClick={handleTileClick}
      aria-labelledby={`tile-${work.id}-title`}
    >
      {/* LCP Optimized next/image Layer */}
      <div className="absolute inset-0 z-10">
        <Image
          src={work.image}
          alt={`${work.title} - ${work.category}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          priority={index === 0}
          placeholder="blur"
          blurDataURL="data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=="
          draggable="false"
          className="object-cover pointer-events-none user-select-none"
        />
      </div>

      {/* Overlay Layer */}
      <div
        className={`absolute inset-0 z-20 transition-all duration-300 ${
          onDark ? "bg-black/60" : "bg-[#FFF9F2]/60"
        } group-hover:bg-black/85`}
      />

      {/* Content Layer */}
      <div className="absolute inset-0 p-6 sm:p-8 z-30 flex flex-col justify-between">
        {/* Top Section */}
        <div className="flex items-center justify-between">
          <span
            className={`text-xs font-medium px-3 py-1 rounded-full transition-all duration-200 pointer-events-none ${
              onDark ? "bg-[#FFF9F2] text-[#1C1C1C]" : "bg-[#1C1C1C] text-[#FFF9F2]"
            } group-hover:bg-[#FFF9F2] group-hover:text-[#1C1C1C]`}
          >
            {work.category}
          </span>
          {work.isVideo && work.video && (
            <button
              className={`p-3 rounded-full border-none cursor-pointer opacity-0 scale-90 transition-all duration-200 ${
                onDark ? "bg-[#FFF9F2] text-[#1C1C1C]" : "bg-[#1C1C1C] text-[#FFF9F2]"
              } group-hover:opacity-100 group-hover:scale-100 hover:scale-105`}
              aria-label={`Play ${work.title}`}
            >
              <Play className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Hover Content */}
        <div
          className={`opacity-0 translate-y-[10px] transition-all duration-300 pointer-events-none ${
            onDark ? "text-[#FFF9F2]" : "text-[#1C1C1C]"
          } group-hover:opacity-100 group-hover:translate-y-0 group-hover:text-white`}
        >
          <h3 id={`tile-${work.id}-title`} className="text-2xl lg:text-3xl font-light mb-2">
            {work.title}
          </h3>
          <p className="text-sm opacity-90 line-clamp-4 leading-relaxed">{work.description}</p>
        </div>

        {/* Default Title */}
        <div
          className={`absolute bottom-6 left-6 sm:bottom-8 sm:left-8 opacity-100 transition-all duration-300 pointer-events-none ${
            onDark ? "text-[#FFF9F2]" : "text-[#1C1C1C]"
          } group-hover:opacity-0`}
        >
          <h3 className="text-lg font-light">{work.title}</h3>
        </div>
      </div>
    </div>
  );
};

interface GroupProps {
  big: WorkItem | null;
  smallA: WorkItem | null;
  smallB: WorkItem | null;
  index: number;
  reverse?: boolean;
  onOpenVideo: (work: WorkItem) => void;
}

const Group: React.FC<GroupProps> = ({
  big,
  smallA,
  smallB,
  index,
  reverse = false,
  onOpenVideo,
}) => {
  return (
    <div className="mb-6" key={`group-${index}`}>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
        {reverse ? (
          <>
            <div className="grid grid-cols-1 gap-6 lg:order-1">
              {smallA && <Tile work={smallA} index={index * 3 + 1} onOpenVideo={onOpenVideo} />}
              {smallB && <Tile work={smallB} index={index * 3 + 2} onOpenVideo={onOpenVideo} />}
            </div>
            {big && (
              <Tile work={big} index={index * 3} extraClasses="lg:col-span-2 lg:order-2" onOpenVideo={onOpenVideo} />
            )}
          </>
        ) : (
          <>
            {big && <Tile work={big} index={index * 3} extraClasses="lg:col-span-2" onOpenVideo={onOpenVideo} />}
            <div className="grid grid-cols-1 gap-6">
              {smallA && <Tile work={smallA} index={index * 3 + 1} onOpenVideo={onOpenVideo} />}
              {smallB && <Tile work={smallB} index={index * 3 + 2} onOpenVideo={onOpenVideo} />}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

interface SignatureWorksProps {
  works?: WorkItem[];
}

const SignatureWorks: React.FC<SignatureWorksProps> = ({ works = worksOriginal }) => {
  const [activeVideo, setActiveVideo] = useState<WorkItem | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const openVideo = useCallback((work: WorkItem) => {
    if (!work.isVideo || !work.video) return;
    setActiveVideo(work);
  }, []);

  const closeVideo = useCallback(() => {
    if (videoRef.current) {
      try {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      } catch (e) {}
    }
    setActiveVideo(null);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeVideo();
    };
    if (activeVideo) document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeVideo, closeVideo]);

  useEffect(() => {
    if (activeVideo) {
      const prev = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = prev || "";
      };
    }
  }, [activeVideo]);

  const groups: { big: WorkItem | null; smallA: WorkItem | null; smallB: WorkItem | null }[] = [];
  for (let i = 0; i < works.length; i += 3) {
    groups.push({
      big: works[i] || null,
      smallA: works[i + 1] || null,
      smallB: works[i + 2] || null,
    });
  }

  return (
    <>
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl lg:text-5xl font-light text-[#1C1C1C] mb-4">Signature Works</h2>
            <p className="text-lg text-[#B0A8A2] max-w-3xl mx-auto">
              A selection of projects that showcase our approach to creating brands that command
              attention and drive results.
            </p>
          </div>

          <div>
            {groups.map((g, idx) => (
              <Group
                key={idx}
                big={g.big}
                smallA={g.smallA}
                smallB={g.smallB}
                index={idx}
                reverse={idx % 2 === 1}
                onOpenVideo={openVideo}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Video Modal */}
      {activeVideo && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center p-4 bg-black bg-opacity-60">
          <div onClick={closeVideo} className="absolute inset-0" />
          <div className="relative z-10 max-w-4xl w-full mx-auto bg-[#0b0b0b] shadow-2xl animate-modal-slide">
            <button
              onClick={closeVideo}
              className="absolute right-3 top-3 z-20 p-2 rounded-full bg-black bg-opacity-40 hover:bg-opacity-60 text-white transition-all"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="w-full bg-black flex items-center justify-center max-h-[80vh]">
              <video
                ref={videoRef}
                src={activeVideo.video}
                controls
                autoPlay
                playsInline
                className="w-full h-auto max-h-[80vh] object-contain"
              />
            </div>
            <div className="p-4 bg-[#0b0b0b] text-white">
              <h3 className="text-lg font-medium">{activeVideo.title}</h3>
              <p className="text-sm opacity-80 mt-1">{activeVideo.description}</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default SignatureWorks;
