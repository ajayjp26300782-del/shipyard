// Related products for the detail page: other items from the same category.
import ProductCard from "./ProductCard";
import { products } from "../data/products";

// Other products from the same category. Rendered below the fold, so it is
// loaded lazily by LazyRelatedProducts instead of shipping with the page.
export default function RelatedProducts({
  productId,
  category,
}: {
  productId: string;
  category: string;
}) {
  const related = products.filter(
    (p) => p.category === category && p.id !== productId,
  );
  if (related.length === 0) return null;

  return (
    <section className="related" aria-label="Related products">
      <h2 className="related-title">More in {category}</h2>
      <div className="grid">
        {related.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </div>
    </section>
  );
}
