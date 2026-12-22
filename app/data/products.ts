// Product data for the whole shop, the Product type, and the getProduct / imageSrc helpers.

// The shape of one product. Everything in the app is typed against this.
export interface Product {
  id: string;
  name: string;
  tagline: string;
  price: number;
  category: "Sneakers" | "Audio" | "Wearables" | "Gadgets";
  emoji: string;
  accent: string; // card art background color
  description: string;
  specs: string[];
  image: string; // e.g. "/products/wave-runner.jpg"
}

export const products: Product[] = [
  {
    id: "wave-runner",
    image: "/products/wave-runner.jpg",
    name: "Wave Runner",
    tagline: "Everyday running sneakers built for long miles.",
    price: 129,
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    image: "/products/pulse-buds.jpg",
    name: "Pulse Buds",
    tagline: "Wireless earbuds with deep, clean bass.",
    price: 89,
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: [
      "Active noise cancel",
      "8h battery",
      "USB-C case",
      "IPX4 sweatproof",
    ],
  },
  {
    id: "tempo-chronos",
    image: "/products/tempo-chronos.jpg",
    name: "Tempo Chronos",
    tagline: "Slim fitness watch with all-week telemetry.",
    price: 179,
    category: "Wearables",
    emoji: "⌚",
    accent: "#22b8cf",
    description:
      "Tracks heart rate, sleep stages, and GPS routes on a crisp always-on AMOLED dial.",
    specs: [
      "7-day battery",
      "5ATM water resist",
      "Dual-band GPS",
      "Sapphire glass",
    ],
  },
  {
    id: "dock-hub-pro",
    image: "/products/dock-hub-pro.jpg",
    name: "Dock Hub Pro",
    tagline: "One-cable desk expansion for laptops and tablets.",
    price: 99,
    category: "Gadgets",
    emoji: "🔌",
    accent: "#f59f00",
    description:
      "Machined aluminum dock delivering 100W pass-through charging, dual 4K display output, and gigabit Ethernet.",
    specs: ["100W PD", "Dual 4K@60Hz", "2.5GbE port", "SD/microSD slots"],
  },
  {
    id: "trail-glide",
    image: "/products/trail-glide.jpg",
    name: "Trail Glide",
    tagline: "Grippy off-road runners for wet switchbacks.",
    price: 145,
    category: "Sneakers",
    emoji: "🥾",
    accent: "#40c057",
    description:
      "Deep multi-directional lugs and a rock-plate forefoot keep footing steady on gravel, roots, and mud.",
    specs: ["4mm lugs", "Rock plate", "Ripstop mesh", "Gusseted tongue"],
  },
  {
    id: "studio-cans",
    image: "/products/studio-cans.jpg",
    name: "Studio Cans",
    tagline: "Closed-back over-ears tuned for flat clarity.",
    price: 219,
    category: "Audio",
    emoji: "🎙️",
    accent: "#e64980",
    description:
      "Memory-foam cushions and low-latency wireless plus USB-C lossless audio for editing and late-night listening.",
    specs: ["40mm drivers", "35h battery", "USB-C lossless", "Foldable hinge"],
  },
  {
    id: "aura-ring",
    image: "/products/aura-ring.jpg",
    name: "Aura Ring",
    tagline: "Titanium recovery band you barely feel.",
    price: 249,
    category: "Wearables",
    emoji: "💍",
    accent: "#845ef7",
    description:
      "Continuous temperature, readiness, and HRV sensing packed into a scratch-resistant ring with no screen distractions.",
    specs: ["Grade-5 titanium", "6-day battery", "HRV & SpO2", "Wireless puck"],
  },
  {
    id: "pocket-beam",
    image: "/products/pocket-beam.jpg",
    name: "Pocket Beam",
    tagline: "Palm-sized laser projector for instant movie nights.",
    price: 269,
    category: "Gadgets",
    emoji: "📽️",
    accent: "#fa5252",
    description:
      "Auto-focuses up to a 120-inch image with built-in stereo speakers and AirPlay/USB-C input.",
    specs: [
      "1080p support",
      "Auto keystone",
      "Built-in battery",
      "HDMI & USB-C",
    ],
  },
];

// Helper: look up one product by its id. Returns undefined if not found.
export function getProduct(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

// next/image does not add basePath to unoptimized (static export) images,
// so prefix it ourselves. Empty in dev, "/shipyard" on GitHub Pages.
export function imageSrc(product: Product): string {
  return `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${product.image}`;
}
