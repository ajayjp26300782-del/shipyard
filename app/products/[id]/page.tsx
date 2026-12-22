// Product detail page: one statically generated page per product id.
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import LazyRelatedProducts from "../../components/LazyRelatedProducts";
import { getProduct, imageSrc, products } from "../../data/products";

// app/products/[id]/page.tsx
import type { Metadata } from "next";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = getProduct(id);
  if (!product) return { title: "Product not found | ShipYard" };

  return {
    title: `${product.name} | ShipYard`,
    description: product.tagline,
  };
}
// Pre-build one static page per product at build time.
export function generateStaticParams() {
  return products.map((product) => ({ id: product.id }));
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProduct(id);

  // If the id in the URL matches no product, show the 404 page.
  if (!product) {
    notFound();
  }

  return (
    <main className="container">
      <Link href="/" className="back-link">
        ← Back to catalog
      </Link>

      <article className="detail">
        <div className="detail-art" style={{ background: product.accent }}>
          <Image
            src={imageSrc(product)}
            alt={product.name}
            width={720}
            height={540}
            preload // load this one eagerly: it is the Largest Contentful Paint
          />
        </div>
        <div className="detail-body">
          <span className="card-category">{product.category}</span>
          <h1 className="detail-name">{product.name}</h1>
          <p className="detail-tagline">{product.tagline}</p>
          <span className="detail-price">${product.price}</span>
          <p className="detail-desc">{product.description}</p>

          <h2 className="detail-specs-title">Specs</h2>
          <ul className="detail-specs">
            {product.specs.map((spec) => (
              <li key={spec}>{spec}</li>
            ))}
          </ul>
        </div>
      </article>

      <LazyRelatedProducts productId={product.id} category={product.category} />
    </main>
  );
}
