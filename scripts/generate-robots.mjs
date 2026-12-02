import { mkdir, writeFile } from "node:fs/promises";
import { resolve } from "node:path";

const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
const siteUrl = (configured || (vercelProductionHost ? `https://${vercelProductionHost.replace(/^https?:\/\//, "")}` : "https://form-fill-beta.vercel.app")).replace(/\/$/, "");
const robots = `User-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: Googlebot\nAllow: /\n\nUser-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
const publicDir = resolve(process.cwd(), "public");
await mkdir(publicDir, { recursive: true });
await writeFile(resolve(publicDir, "robots.txt"), robots, "utf8");
