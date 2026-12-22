// Home page: the ShipYard catalog, a grid of every product card.
import ProductCard from "./components/ProductCard";
import { products } from "./data/products";
export const metadata = {
  title: "ShipYard: Gear for builders, runners, and explorers",
  description:
    "Browse sneakers, audio, wearables, and gadgets in the ShipYard catalog.",
};
export default function HomePage() {
  return (
    <main
      style={{ maxWidth: "1200px", margin: "0 auto", padding: "3rem 1.5rem" }}
    >
      <header style={{ marginBottom: "2.5rem" }}>
        <h1
          style={{
            fontSize: "2.25rem",
            fontWeight: 700,
            marginBottom: "0.5rem",
          }}
        >
          ShipYard Catalog
        </h1>
        <p style={{ color: "#4b5563", fontSize: "1.05rem" }}>
          Durable essentials built for the dock, the commute, and everything
          between.
        </p>
      </header>

      <section
        aria-label="Product catalog"
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
          gap: "1.5rem",
        }}
      >
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} preload={i < 4} />
        ))}
      </section>
    </main>
  );
}
