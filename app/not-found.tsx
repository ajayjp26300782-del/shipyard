// 404 page, shown for unknown routes and product ids that don't exist.
import Link from "next/link";

export default function NotFound() {
  return (
    <main
      style={{
        maxWidth: "600px",
        margin: "0 auto",
        padding: "5rem 1.5rem",
        textAlign: "center",
      }}
    >
      <p
        style={{
          fontSize: "0.875rem",
          fontWeight: 600,
          color: "#6b7280",
          marginBottom: "0.5rem",
        }}
      >
        404 — Not Found
      </p>
      <h1 style={{ fontSize: "2rem", fontWeight: 700, marginBottom: "1rem" }}>
        We couldn&apos;t find that product
      </h1>
      <p style={{ color: "#4b5563", marginBottom: "2rem", lineHeight: 1.6 }}>
        The item you&apos;re looking for may have moved, or the URL might be
        misspelled.
      </p>
      <Link
        href="/"
        style={{
          display: "inline-block",
          padding: "0.75rem 1.5rem",
          backgroundColor: "#111827",
          color: "#ffffff",
          borderRadius: "0.5rem",
          textDecoration: "none",
          fontWeight: 500,
        }}
      >
        Back to ShipYard Catalog
      </Link>
    </main>
  );
}
