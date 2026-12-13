"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, Star, Plus } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductCard({ product }) {
  // -------------------- START: Wishlist State --------------------
  const [liked, setLiked] = useState(false);
  const { addToCart } = useCart();
  // -------------------- END: Wishlist State --------------------

  return (
    <article>
      {/* ==================== START: Product Image Section ==================== */}
      <div className="group relative aspect-[4/5] overflow-hidden rounded-[24px] bg-white">
        <Link href={`/product/${product.id}`} className="absolute inset-0">
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, (max-width: 1280px) 33vw, 25vw"
            className="object-cover transition duration-500 group-hover:scale-105"
          />
        </Link>
        {product.badge && (
          <span
            className={`absolute left-3 top-3 rounded-full px-3 py-1 text-[11px] font-medium ${product.badge.startsWith("-") ? "bg-sale text-white" : "bg-brand text-ink"}`}
          >
            {product.badge}
          </span>
        )}
        <button
          aria-label="Add to wishlist"
          onClick={() => setLiked(!liked)}
          className="absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white"
        >
          <Heart size={17} className={liked ? "fill-sale text-sale" : ""} />
        </button>
        <button
          onClick={() =>
            addToCart(product, {
              color: product.colorNames[0],
              size: product.sizes.includes("M") ? "M" : product.sizes[0],
            })
          }
          className="absolute bottom-3 left-3 flex items-center gap-1 rounded-full bg-ink px-4 py-2 text-xs text-white transition lg:opacity-0 lg:group-hover:opacity-100"
        >
          <Plus size={14} /> Quick add
        </button>
      </div>
      {/* ==================== END: Product Image Section ==================== */}

      {/* ==================== START: Product Info Section ==================== */}
      <div className="mt-4 flex items-start justify-between gap-2">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-[15px] font-semibold hover:underline">
            {product.name}
          </h3>
        </Link>
        <p className="font-semibold">${product.price}</p>
      </div>
      <div className="mt-1 flex items-center justify-between text-xs text-muted">
        <span>{product.category}</span>
        <span className="flex items-center gap-1 text-ink">
          <Star size={12} className="fill-ink" /> {product.rating} (
          {product.reviews})
        </span>
      </div>
      <div className="mt-2 flex gap-1.5">
        {product.colors.map((color) => (
          <span
            key={color}
            style={{ background: color }}
            className="h-3.5 w-3.5 rounded-full border border-line"
          />
        ))}
      </div>
      {/* ==================== END: Product Info Section ==================== */}
    </article>
  );
}
