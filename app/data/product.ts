export interface Product{
    id:string;
    name: string;
    price: number;
    tagline: string;
    category: "Sneakers" | "Audio" | "Wearables" | "Gadgets"
    emoji: string;
    accent: string;
    description: string;
    specs: string[];
}
export const products: Product[] = [
  {
    id: "wave-runner",
    name: "Wave Runner",
    price: 129,
    tagline: "Everyday running sneakers built for long miles.",
    category: "Sneakers",
    emoji: "👟",
    accent: "#6c8cff",
    description:
      "A lightweight daily trainer with a springy foam midsole and a breathable knit upper.",
    specs: ["Knit upper", "Foam midsole", "320g per shoe", "Unisex sizing"],
  },
  {
    id: "trail-blazer",
    name: "Trail Blazer",
    price: 149,
    tagline: "Grippy off-road shoes for rough terrain.",
    category: "Sneakers",
    emoji: "🥾",
    accent: "#4f7cff",
    description:
      "Durable trail footwear with deep lugs and reinforced toe protection.",
    specs: ["Deep-lug outsole", "Water-resistant upper", "Rock plate", "Unisex sizing"],
  },
  {
    id: "pulse-buds",
    name: "Pulse Buds",
    price: 89,
    tagline: "Wireless earbuds with deep, clean bass.",
    category: "Audio",
    emoji: "🎧",
    accent: "#a06cff",
    description:
      "Compact earbuds with active noise cancellation and an eight-hour battery.",
    specs: ["Active noise cancel", "8h battery", "USB-C case", "IPX4 sweatproof"],
  },
  {
    id: "echo-speaker",
    name: "Echo Speaker",
    price: 59,
    tagline: "A pocket speaker that fills a room.",
    category: "Audio",
    emoji: "🔊",
    accent: "#8854ff",
    description:
      "Portable wireless speaker delivering clear 360-degree sound on the move.",
    specs: ["360° sound", "12h playtime", "Bluetooth 5.3", "Lanyard loop"],
  },
  {
    id: "time-keeper",
    name: "Time Keeper",
    price: 199,
    tagline: "A smartwatch that tracks everything.",
    category: "Wearables",
    emoji: "⌚",
    accent: "#0ea5e9",
    description:
      "Everyday fitness and activity watch with heart-rate tracking and GPS.",
    specs: ["Heart & sleep tracking", "Built-in GPS", "5 ATM water rating", "7-day battery"],
  },
  {
    id: "focus-band",
    name: "Focus Band",
    price: 69,
    tagline: "A minimalist fitness tracker.",
    category: "Wearables",
    emoji: "📿",
    accent: "#0284c7",
    description:
      "Lightweight band for step counts, workouts, and distraction-free alerts.",
    specs: ["Lightweight strap", "Step & workout sync", "10-day battery", "Swim-friendly"],
  },
  {
    id: "power-brick",
    name: "Power Brick",
    price: 49,
    tagline: "A fast charger for every device.",
    category: "Gadgets",
    emoji: "🔋",
    accent: "#10b981",
    description:
      "Compact high-output charger with foldable prongs for laptops, phones, and buds.",
    specs: ["Fast USB-C PD", "Foldable prongs", "Overheat protection", "Pocket size"],
  },
  {
    id: "clip-cam",
    name: "Clip Cam",
    price: 119,
    tagline: "A tiny action camera for any adventure.",
    category: "Gadgets",
    emoji: "📷",
    accent: "#059669",
    description:
      "Hands-free clip camera for capturing runs, rides, and weekend trips.",
    specs: ["Stabilized video", "Magnetic clip mount", "Weather-sealed shell", "USB-C fast charge"],
  },
];
export function getProduct(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}