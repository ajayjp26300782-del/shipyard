// Client wrapper that lazy-loads RelatedProducts as its own JS chunk (next/dynamic).
"use client";

import dynamic from "next/dynamic";

// Code-split: the related-products chunk is fetched in the browser after the
// main content, so it never competes with the hero image for LCP.
const RelatedProducts = dynamic(() => import("./RelatedProducts"), {
  ssr: false,
  loading: () => <p className="status">Loading related products…</p>,
});

export default function LazyRelatedProducts(props: {
  productId: string;
  category: string;
}) {
  return <RelatedProducts {...props} />;
}
