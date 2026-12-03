import Link from "next/link";
import { products } from "./catalogue";

export const metadata = { alternates: { canonical: "/" } };

export default function DiscoverHome() {
  return <>
    <header className="topbar"><Link className="wordmark" href="/">FORM &amp; FILL <span>NAIROBI · DEMO</span></Link><nav><a href="#catalogue">Catalogue</a><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></header>
    <main>
      <section className="hero"><div className="hero-copy"><p className="eyebrow">NAIROBI · PACKAGING CATALOGUE DEMONSTRATION</p><h1>Good packaging starts with the right details.</h1><p className="intro">Explore a sample catalogue of bottles, jars, closures and pouches for small product makers. Find items by material, size and closure.</p><a className="button" href="#catalogue">Explore the catalogue <span>↓</span></a></div><div className="hero-art" aria-label="Illustration of packaging containers"><div className="sun"/><div className="bottle bottle-one"><i/><b/></div><div className="bottle bottle-two"><i/><b/></div><div className="jar"><i/><b/></div><div className="art-label">PACK<br/>WITH<br/>PURPOSE</div></div></section>
      <section className="notice"><strong>Demonstration catalogue</strong><span>This is a prototype, not a real shop. Products, specifications, prices and availability are illustrative and have not been verified. No orders can be placed.</span></section>
      <section id="catalogue" className="catalogue"><div className="section-head"><div><p className="eyebrow">THE COLLECTION</p><h2>Packaging, by the detail.</h2></div><p>Browse {products.length} sample listings. Each page shows the product attributes a shopper might search for.</p></div><div className="category-links">{Array.from(new Set(products.map((p) => p.category))).map((category) => <Link key={category} href={`/categories/${encodeURIComponent(category.toLowerCase().replaceAll(" ", "-"))}`}>{category} →</Link>)}</div><div className="grid">{products.map((product, i) => <Link className="card" href={`/products/${product.slug}`} key={product.slug}><div className={`pack pack-${i % 5}`}><span>{product.category}</span><div className="mini-pack"><i/></div></div><div className="card-copy"><h3>{product.name}</h3><p>{product.material} <span>·</span> {product.closure}</p><b>View details <span>↗</span></b></div></Link>)}</div></section>
      <section id="about" className="about"><p className="eyebrow">ABOUT THIS PROTOTYPE</p><h2>Useful information should be easy to find.</h2><p>This public demo is built to show product details in readable page content. It does not represent a trading business, verified supplier or available inventory. No brand, contact details or stock claims are being invented.</p></section>
    </main><footer><Link className="wordmark" href="/">FORM &amp; FILL <span>NAIROBI · DEMO</span></Link><span>Product discovery demonstration · Nairobi, Kenya</span></footer>
  </>;
}
