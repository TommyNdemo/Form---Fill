import type { MetadataRoute } from "next";
import { products } from "./catalogue";

export const dynamic = "force-static";

const categories = [...new Set(products.map(({ category }) => category))];
const slugify = (value: string) => value.toLowerCase().replaceAll(" ", "-");
export default function sitemap(): MetadataRoute.Sitemap {
  const base = (process.env.NEXT_PUBLIC_SITE_URL || "https://merchant-demo.pages.dev").replace(/\/$/, "");
  return [
    ...["", "/about", "/contact"].map((path) => ({ url: `${base}${path}`, changeFrequency: "monthly" as const, priority: path ? 0.5 : 1 })),
    ...categories.map((category) => ({ url: `${base}/categories/${slugify(category)}`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map(({ slug }) => ({ url: `${base}/products/${slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
