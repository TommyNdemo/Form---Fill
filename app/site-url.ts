export function getSiteOrigin() {
  const configured = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configured) return configured.replace(/\/$/, "");

  const vercelProductionHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProductionHost) return `https://${vercelProductionHost.replace(/^https?:\/\//, "").replace(/\/$/, "")}`;

  return "https://form-fill-beta.vercel.app";
}
