import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { products } from "../../catalogue";

const categories = [...new Set(products.map(({ category }) => category))];
const slugify = (value: string) => value.toLowerCase().replaceAll(" ", "-");
export function generateStaticParams() { return categories.map((category) => ({ category: slugify(category) })); }
export async function generateMetadata({ params }: { params: Promise<{ category: string }> }): Promise<Metadata> {
  const { category: slug } = await params;
  const category = categories.find((item) => slugify(item) === slug);
  return category ? { title: category, description: `Sample ${category.toLowerCase()} listings in the Nairobi packaging catalogue demonstration.`, alternates: { canonical: `/categories/${slug}/` } } : {};
}
export default async function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const { category: slug } = await params;
  const category = categories.find((item) => slugify(item) === slug);
  if (!category) notFound();
  const items = products.filter((product) => product.category === category);
  return <><header className="topbar"><Link className="wordmark" href="/">FORM &amp; FILL <span>NAIROBI · DEMO</span></Link><nav><Link href="/#catalogue">Catalogue</Link><Link href="/about">About</Link><Link href="/contact">Contact</Link></nav></header><main className="product-page category-page"><p className="crumb"><Link href="/#catalogue">Catalogue</Link> / {category}</p><p className="eyebrow">CATEGORY · DEMONSTRATION</p><h1>{category}</h1><p className="intro">Illustrative catalogue entries only. No products are available to order.</p><div className="grid">{items.map((product, i) => <Link className="card" href={`/products/${product.slug}`} key={product.slug}><div className={`pack pack-${i % 5}`}><span>{product.category}</span><div className="mini-pack"><i/></div></div><div className="card-copy"><h3>{product.name}</h3><p>{product.material} · {product.closure}</p><b>View details ↗</b></div></Link>)}</div></main><footer><Link className="wordmark" href="/">FORM &amp; FILL <span>NAIROBI · DEMO</span></Link><span>Product discovery demonstration · Nairobi, Kenya</span></footer></>;
}
