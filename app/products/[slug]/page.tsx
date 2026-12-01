import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../catalogue";

export function generateStaticParams() { return products.map(({ slug }) => ({ slug })); }

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  return product ? { title: product.name, description: `${product.name}. ${product.material}; ${product.capacity}; ${product.closure}. Demonstration listing, not available to order.`, alternates: { canonical: `/products/${product.slug}/` }, openGraph: { type: "website", title: product.name, description: `${product.material} · ${product.capacity} · ${product.closure}. Demonstration listing.` } } : {};
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const product = products.find((item) => item.slug === slug);
  if (!product) notFound();
  const structuredData = { "@context": "https://schema.org", "@type": "Product", name: product.name, category: product.category, material: product.material, description: `${product.name}. Demonstration listing only; no verified offer or availability.` };
  return <><header className="topbar"><Link className="wordmark" href="/">FORM &amp; FILL <span>NAIROBI · DEMO</span></Link><nav><Link href="/#catalogue">Catalogue</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></header><main className="product-page"><p className="crumb"><Link href="/#catalogue">Catalogue</Link> / {product.category}</p><div className="product-layout"><div className="product-art"><div className="large-pack"><i/></div><span>PACKAGING CATALOGUE · DEMO</span></div><article><p className="eyebrow">{product.category.toUpperCase()}</p><h1>{product.name}</h1><p className="product-intro">A sample product listing structured around the details shoppers use to compare packaging.</p><div className="facts"><div><span>Material</span><b>{product.material}</b></div><div><span>Size</span><b>{product.capacity}</b></div><div><span>Closure</span><b>{product.closure}</b></div><div><span>Location</span><b>Nairobi catalogue demo</b></div></div><div className="notice product-notice"><strong>Prototype listing</strong><span>{product.note} This page is not an offer for sale.</span></div><Link className="back-link" href="/#catalogue">← Back to all products</Link></article></div></main><footer><Link className="wordmark" href="/">FORM &amp; FILL <span>NAIROBI · DEMO</span></Link><span>Product discovery demonstration · Nairobi, Kenya</span></footer><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }} /></>;
}
