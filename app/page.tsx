"use client";

import { useState } from "react";
import ProductCard from "./components/ProductCard";
import { products } from "./data/product";

const CATEGORIES = ["All", "Sneakers", "Audio", "Wearables", "Gadgets"] as const;

export default function HomePage() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const visibleProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.category === selectedCategory);

  return (
    <main className="container">
      <header className="hero">
        <h1 className="hero-title">ShipYard</h1>
        <p className="hero-sub">Gear for people who build, run, and explore.</p>
      </header>

      <section>
        <div className="section-head">
          <h2 className="section-title">All products</h2>
          <span className="section-count">{visibleProducts.length} items</span>
        </div>

        <div className="filters" role="group" aria-label="Filter by category">
          {CATEGORIES.map((category) => {
            const isActive = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                className={isActive ? "filter-btn active" : "filter-btn"}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </button>
            );
          })}
        </div>

        <div className="grid">
          {visibleProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
    </main>
  );
}
