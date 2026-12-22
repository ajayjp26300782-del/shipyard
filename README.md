# ShipYard

A product catalog built with Next.js (App Router) and TypeScript. It has a responsive product grid and a statically generated detail page for every product. It is exported as plain static files and hosted on GitHub Pages.

- **Live site:** https://ajayjp26300782-del.github.io/shipyard/
- **Repository:** https://github.com/ajayjp26300782-del/shipyard

| Catalog | Product page |
| --- | --- |
| ![Catalog grid](docs/screenshot-catalog.png) | ![Product detail](docs/screenshot-product.png) |

## Performance

Lighthouse 13.9.1, **Mobile** (412×823 emulation, simulated slow-4G / 4x CPU throttling), Performance category, run against the **live site** on GitHub Pages. Three runs per page:

| Page | Score (3 runs) | FCP | LCP | TBT | CLS | Speed Index |
| --- | --- | --- | --- | --- | --- | --- |
| Catalog (`/shipyard/`) | **100, 100, 100** | 0.9-1.0 s | 1.0 s | 80 ms | 0 | 0.9-1.0 s |
| Product (`/shipyard/products/wave-runner/`) | **100, 100, 98** | 0.9-1.1 s | 1.0-1.2 s | 80-150 ms | 0 | 0.9-1.4 s |

Lighthouse report for the live catalog page (mobile):

![Lighthouse mobile report, live site](docs/lighthouse-mobile-live.png)

What keeps it fast:

- Static export: every page is pre-rendered HTML, with no server work at request time.
- `next/image` with explicit `width`/`height` (no layout shift). The first four catalog images and the product hero image use `preload` because they are the LCP candidates.
- `next/font` self-hosts Inter with `display: swap`.
- No client-side data fetching and no third-party scripts.

To reproduce:

```bash
BASE_PATH=/shipyard npm run build
mkdir -p site && cp -r out site/shipyard   # mirror the Pages URL prefix
npx serve site -l 3000                      # http://localhost:3000/shipyard/
npx lighthouse http://localhost:3000/shipyard/ --only-categories=performance --form-factor=mobile
```

## Where each requirement lives

| Requirement | Implementation |
| --- | --- |
| Product grid + dynamic detail pages | [`app/page.tsx`](app/page.tsx), [`app/products/[id]/page.tsx`](app/products/%5Bid%5D/page.tsx) with `generateStaticParams` |
| `next/image` with dimensions | `width`/`height` on every image: [`ProductCard.tsx`](app/components/ProductCard.tsx) (460×345) and the detail hero (720×540) |
| Main image loaded eagerly | `preload` on the detail hero image (the LCP element) and on the first 4 catalog cards. `preload` is the Next.js 16 replacement for the deprecated `priority` prop, with the same behavior |
| Lazy-loaded component | [`LazyRelatedProducts.tsx`](app/components/LazyRelatedProducts.tsx) loads [`RelatedProducts.tsx`](app/components/RelatedProducts.tsx) with `next/dynamic` (`ssr: false`), so it is a separate chunk fetched after the main content |
| Loading state | [`app/loading.tsx`](app/loading.tsx) |
| Error state | [`app/error.tsx`](app/error.tsx) (error boundary with a retry button) |
| Not-found state | [`app/not-found.tsx`](app/not-found.tsx). Unknown ids such as [/shipyard/products/nope/](https://ajayjp26300782-del.github.io/shipyard/products/nope/) return HTTP 404 and show this page |

Note: on a static export the loading and error states rarely appear, because pages are pre-rendered. They are in place for client-side navigation and runtime failures.

## Run locally

```bash
npm install
npm run dev      # http://localhost:3000
```

## Deployment

`next.config.ts` sets `output: "export"`, `trailingSlash: true` and `images.unoptimized`, so `npm run build` writes a static site to `out/`. The `basePath` is `/shipyard` when built by GitHub Actions (or when `BASE_PATH` is set) and empty otherwise.

`.github/workflows/deploy.yml` builds the site and publishes `out/` to GitHub Pages on every push to `main`. In the repository settings, **Pages → Source** must be set to **GitHub Actions**.

## Project structure

```
app/
  page.tsx                  catalog grid
  products/[id]/page.tsx    product detail (generateStaticParams, one page per product)
  components/ProductCard.tsx
  data/products.ts          typed product data + helpers
public/products/            product images
```
