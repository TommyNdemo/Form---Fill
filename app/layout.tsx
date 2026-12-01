import type { Metadata } from "next";
import "./styles.css";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://merchant-demo.pages.dev"),
  title: { default: "Form & Fill | Nairobi Packaging Catalogue Demo", template: "%s | Form & Fill Nairobi Demo" },
  description: "A public demonstration catalogue exploring structured product discovery for packaging supplies in Nairobi.",
  robots: { index: true, follow: true },
  openGraph: { type: "website", locale: "en_KE", siteName: "Form & Fill Nairobi Demo", title: "Form & Fill | Nairobi Packaging Catalogue Demo", description: "A fictional packaging catalogue prototype for product discovery." },
};

export default function DiscoverLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-KE"><body><div className="demo-site">{children}</div></body></html>;
}
