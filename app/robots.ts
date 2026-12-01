import type { MetadataRoute } from "next";
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "OAI-SearchBot", allow: "/" },
      { userAgent: "GPTBot", disallow: "/" },
      { userAgent: "Googlebot", allow: "/" },
      { userAgent: "*", allow: "/" },
    ],
    sitemap: `${(process.env.NEXT_PUBLIC_SITE_URL || "https://merchant-demo.pages.dev").replace(/\/$/, "")}/sitemap.xml`,
  };
}
