"use client";

import { useState } from "react";
import SectionHeader from "@/components/common/SectionHeader";
import ProductCard from "@/components/common/ProductCard";
import { products } from "@/data/products";

const filters = ["All", "Footwear", "Bags", "Audio", "Watches"];

export default function BestSellersSection() {
  // -------------------- START: Filter Logic --------------------
  const [active, setActive] = useState("All");
  const visible = active === "All" ? products : products.filter((p) => p.category === active);
  // -------------------- END: Filter Logic --------------------

  return (
    <section className="container-lume pt-24">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <SectionHeader eyebrow="Curated for you" title="Best sellers" accent="this week" />
        {/* ==================== START: Filter Pills Section ==================== */}
        <div className="mb-10 flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button key={filter} onClick={() => setActive(filter)}
              className={`rounded-full px-5 py-2.5 text-sm ${active === filter ? "bg-ink text-white" : "bg-white"}`}>
              {filter}
            </button>
          ))}
        </div>
        {/* ==================== END: Filter Pills Section ==================== */}
      </div>

      {/* ==================== START: Product Grid Section ==================== */}
      <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">
        {visible.map((product) => <ProductCard key={product.id} product={product} />)}
      </div>
      {/* ==================== END: Product Grid Section ==================== */}
    </section>
  );
}