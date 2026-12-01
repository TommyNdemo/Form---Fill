import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://merchant-demo.pages.dev").replace(/\/$/, "");
const robots = `User-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
const publicDir = resolve(process.cwd(), "public");
await mkdir(publicDir, { recursive: true });
await writeFile(resolve(publicDir, "robots.txt"), robots, "utf8");
