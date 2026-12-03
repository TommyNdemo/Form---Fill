import type { MetadataRoute } from "next";
import { products } from "./catalogue";
import { getSiteOrigin } from "./site-url";

export const dynamic = "force-static";

const categories = [...new Set(products.map(({ category }) => category))];
const slugify = (value: string) => value.toLowerCase().replaceAll(" ", "-");
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteOrigin();
  return [
    { url: `${base}/`, changeFrequency: "monthly", priority: 1 },
    ...["about", "contact"].map((path) => ({ url: `${base}/${path}/`, changeFrequency: "monthly" as const, priority: 0.5 })),
    ...categories.map((category) => ({ url: `${base}/categories/${slugify(category)}/`, changeFrequency: "weekly" as const, priority: 0.8 })),
    ...products.map(({ slug }) => ({ url: `${base}/products/${slug}/`, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];
}
