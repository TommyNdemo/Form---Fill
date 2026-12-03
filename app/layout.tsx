import type { Metadata } from "next";
import { getSiteOrigin } from "./site-url";
import "./styles.css";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteOrigin()),
  title: { default: "Form & Fill | Nairobi Packaging Catalogue Demo", template: "%s | Form & Fill Nairobi Demo" },
  description: "A public demonstration catalogue exploring structured product discovery for packaging supplies in Nairobi.",
  robots: { index: true, follow: true },
  verification: { google: "KxuIiEIJk99yGQd0L2_O3AK7c3O_i2SklyKwm0YTXAk" },
  openGraph: { type: "website", locale: "en_KE", siteName: "Form & Fill Nairobi Demo", title: "Form & Fill | Nairobi Packaging Catalogue Demo", description: "A fictional packaging catalogue prototype for product discovery." },
};

export default function DiscoverLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en-KE"><body><div className="demo-site">{children}</div></body></html>;
}
