import { MetadataRoute } from "next";
import { collection, getDocs } from "firebase/firestore";
import { db } from "@/lib/firebase";
import { CATEGORIES } from "@/src/data/categories";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = "https://theemblm.com";

  // 1. Core static routes with customized SEO crawl weights
  const coreRoutes = [
    { path: "", priority: 1.0, changeFreq: "daily" as const },
    { path: "/about", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/work", priority: 0.8, changeFreq: "weekly" as const },
    { path: "/contact", priority: 0.8, changeFreq: "monthly" as const },
    { path: "/thought-hub", priority: 0.8, changeFreq: "daily" as const },
  ];

  const staticRoutes = coreRoutes.map((route) => ({
    url: `${baseUrl}${route.path}`,
    lastModified: new Date(),
    changeFrequency: route.changeFreq,
    priority: route.priority,
  }));

  // 2. Business services and industry vertical routes
  const categoryRoutes = CATEGORIES.map((c) => ({
    url: `${baseUrl}/${c.path}`,
    lastModified: new Date(),
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  // 3. Dynamic blog article routes fetched directly from Firestore on compile/generation
  let blogRoutes: MetadataRoute.Sitemap = [];
  try {
    const snap = await getDocs(collection(db, "blogs"));
    blogRoutes = snap.docs.map((docSnap) => {
      const data = docSnap.data();
      // Ensure serialized or standard dates are correctly parsed
      let lastModified = new Date();
      if (data.updatedAt) {
        lastModified = typeof data.updatedAt.toDate === "function" 
          ? data.updatedAt.toDate() 
          : new Date(data.updatedAt.seconds ? data.updatedAt.seconds * 1000 : data.updatedAt);
      } else if (data.createdAt) {
        lastModified = typeof data.createdAt.toDate === "function" 
          ? data.createdAt.toDate() 
          : new Date(data.createdAt.seconds ? data.createdAt.seconds * 1000 : data.createdAt);
      }
      
      return {
        url: `${baseUrl}/thought-hub/${docSnap.id}`,
        lastModified,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      };
    });
  } catch (e) {
    console.error("Error generating sitemap blog routes:", e);
  }

  return [...staticRoutes, ...categoryRoutes, ...blogRoutes];
}
