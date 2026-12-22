# ShipYard

A product catalog built with Next.js (App Router) and TypeScript: a responsive product grid and a statically generated detail page for every product, exported as static files and hosted on GitHub Pages.

- **Live site:** https://ajayjp26300782-del.github.io/shipyard/
- **Repository (public):** https://github.com/ajayjp26300782-del/shipyard

| Catalog | Product page | Not-found page |
| --- | --- | --- |
| ![Catalog grid](docs/screenshot-catalog.png) | ![Product detail](docs/screenshot-product.png) | ![404 page](docs/screenshot-404.png) |

## Lighthouse performance (Mobile)

Lighthouse 13.9.1, **Mobile** form factor (412x823 emulated device, simulated Slow 4G and 4x CPU slowdown), Performance category. Measured on the production static export served under `/shipyard/`, three runs per page. Re-run it against the live URL with:

```bash
npx lighthouse https://ajayjp26300782-del.github.io/shipyard/ --only-categories=performance --form-factor=mobile
```

| Page | Scores (3 runs) | FCP | LCP | TBT | CLS | Speed Index |
| --- | --- | --- | --- | --- | --- | --- |
| Catalog | 99, 100, 100 | 0.9 s | 1.2 s | 80-100 ms | 0 | 0.9 s |
| Product | 100, 100, 100 | 0.8 s | 0.9 s | 80-90 ms | 0 | 0.8 s |

**Catalog page**

![Lighthouse mobile report, catalog page: Performance 100](docs/lighthouse-mobile-home.png)

**Product page**

![Lighthouse mobile report, product page: Performance 100](docs/lighthouse-mobile-detail.png)

## Optimizations, with the code

**`next/image` with explicit dimensions** (no layout shift). Catalog card, `app/components/ProductCard.tsx`, where the first four cards `preload` because they are the LCP candidates:

```tsx
<Image
          src={imageSrc(product)}
          alt={product.name}
          width={460}
          height={345}
          className="card-img"
          preload={preload}
          sizes="(max-width: 560px) 100vw, 230px"
        />
```

**Main image preloaded.** Detail-page hero, `app/products/[id]/page.tsx`. `preload` is the Next.js 16 replacement for the deprecated `priority` prop and behaves the same way:

```tsx
<Image
            src={imageSrc(product)}
            alt={product.name}
            width={720}
            height={540}
            preload // load this one eagerly: it is the Largest Contentful Paint
          />
```

**Font optimization.** `app/layout.tsx` uses `next/font`, which self-hosts Inter at build time (no request to Google Fonts) with `display: swap`:

```tsx
// Root layout: loads global CSS and the Inter font, and wraps every page.
import "./globals.css";
import { Inter } from "next/font/google";
const inter = Inter({ subsets: ["latin"], display: "swap" });
```

**Lazy-loaded component.** `app/components/LazyRelatedProducts.tsx` loads `RelatedProducts` as a separate JS chunk after the main content:

```tsx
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
```

## Loading, error and not-found states

**`app/error.tsx`**, an error boundary (client component) with a retry button that calls `reset`:

```tsx
// Error boundary: shown if a page throws at runtime, with a Try again button.
"use client"; // error boundaries must be Client Components

export default function Error({ reset }: { reset: () => void }) {
  return (
    <div className="status">
      <p>Something went wrong loading this page.</p>
      <button onClick={() => reset()}>Try again</button>
    </div>
  );
}
```

**`app/loading.tsx`**:

```tsx
// Loading state shown while a page is being fetched during navigation.
export default function Loading() {
  return <p className="status">Loading ShipYard…</p>;
}
```

**`app/not-found.tsx`** renders the 404 page shown above for unknown routes. `notFound()` is called from the product page when an id doesn't exist. On a static export, loading and error states rarely appear because pages are pre-rendered; they cover client-side navigation and runtime failures.

## Static export for GitHub Pages

`next.config.ts`:

```ts
const nextConfig: NextConfig = {
  output: "export", // `next build` writes a static site to out/
  basePath,
  env: { NEXT_PUBLIC_BASE_PATH: basePath }, // for imageSrc() in app/data/products.ts
  trailingSlash: true, // /products/wave-runner/index.html, which Pages serves
  images: { unoptimized: true }, // no image server on static hosting
};
```

`.github/workflows/deploy.yml` builds the site and publishes `out/` on every push to `main`. In the repository settings, **Pages > Source** must be **GitHub Actions**.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Project structure

```
app/
  layout.tsx                    root layout, font, global CSS
  page.tsx                      catalog grid
  products/[id]/page.tsx        product detail (generateStaticParams)
  components/ProductCard.tsx
  components/LazyRelatedProducts.tsx, RelatedProducts.tsx
  data/products.ts              typed product data + helpers
  loading.tsx, error.tsx, not-found.tsx
public/products/                product images
docs/                           screenshots used in this README
```
