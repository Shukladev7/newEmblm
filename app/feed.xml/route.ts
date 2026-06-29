import { collection, getDocs, orderBy, query } from "firebase/firestore";
import { db } from "@/lib/firebase";

export const revalidate = 3600; // Cache feed for 1 hour

export async function GET() {
  try {
    const q = query(collection(db, "blogs"), orderBy("createdAt", "desc"));
    const snap = await getDocs(q);
    
    const posts = snap.docs.map((doc) => {
      const data = doc.data();
      const createdAt = data.createdAt?.toDate 
        ? data.createdAt.toDate() 
        : data.createdAt?.seconds 
          ? new Date(data.createdAt.seconds * 1000) 
          : new Date();
      return {
        id: doc.id,
        title: data.title || "",
        content: data.content || "",
        category: data.category || "",
        author: data.author || "The Emblm Team",
        date: createdAt,
      };
    });

    const feedItemsXml = posts
      .map((post) => {
        // Safe XML character escape for content representation
        const cleanContent = post.content
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;")
          .replace(/'/g, "&apos;");
          
        return `
    <item>
      <title><![CDATA[${post.title}]]></title>
      <link>https://theemblm.com/thought-hub/${post.id}</link>
      <guid>https://theemblm.com/thought-hub/${post.id}</guid>
      <pubDate>${post.date.toUTCString()}</pubDate>
      <author>${post.author}</author>
      <category>${post.category || "Branding"}</category>
      <description><![CDATA[${cleanContent.slice(0, 300)}...]]></description>
    </item>`;
      })
      .join("");

    const rssFeedXml = `<?xml version="1.0" encoding="UTF-8" ?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>The Emblm Thought Hub</title>
    <link>https://theemblm.com/thought-hub</link>
    <description>Insights, perspectives, and provocations from the minds shaping tomorrow's brands.</description>
    <language>en-us</language>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
    <atom:link href="https://theemblm.com/feed.xml" rel="self" type="application/rss+xml" />
    ${feedItemsXml}
  </channel>
</rss>`;

    return new Response(rssFeedXml, {
      headers: {
        "Content-Type": "application/xml; charset=utf-8",
        "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=600",
      },
    });
  } catch (error) {
    console.error("Error generating RSS feed:", error);
    return new Response("Error generating RSS feed", { status: 500 });
  }
}
