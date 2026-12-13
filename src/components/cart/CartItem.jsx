"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart, Minus, Plus, Trash2 } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartItem({ item }) {
  const { updateQuantity, removeItem, saveForLater } = useCart();

  return (
    <article className="flex gap-4 rounded-[24px] bg-white p-4 sm:gap-6 sm:p-5">
      {/* ==================== START: Item Image Section ==================== */}
      <Link
        href={`/product/${item.id}`}
        className="relative h-32 w-24 shrink-0 overflow-hidden rounded-2xl sm:h-36 sm:w-32"
      >
        <Image
          src={item.image}
          alt={item.name}
          fill
          sizes="128px"
          className="object-cover"
        />
      </Link>
      {/* ==================== END: Item Image Section ==================== */}

      <div className="flex flex-1 flex-col">
        {/* ==================== START: Item Info Section ==================== */}
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="font-semibold sm:text-lg">{item.name}</h3>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              Color: {item.color} · Size: {item.size}
            </p>
            {item.badge?.startsWith("-") && (
              <span className="mt-2 inline-block rounded-full bg-sale px-3 py-1 text-[11px] font-medium text-white">
                Sale {item.badge}
              </span>
            )}
          </div>
          <p className="font-semibold sm:text-lg">
            ${(item.price * item.quantity).toFixed(2)}
          </p>
        </div>
        {/* ==================== END: Item Info Section ==================== */}

        {/* ==================== START: Item Actions Section ==================== */}
        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-4">
          <div className="flex items-center gap-1 rounded-full border border-line p-1">
            <button
              aria-label="Decrease"
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
              className="grid h-8 w-8 place-items-center rounded-full bg-cream"
            >
              <Minus size={14} />
            </button>
            <span className="w-7 text-center text-sm font-medium">
              {item.quantity}
            </span>
            <button
              aria-label="Increase"
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
              className="grid h-8 w-8 place-items-center rounded-full bg-cream"
            >
              <Plus size={14} />
            </button>
          </div>
          <div className="flex gap-4 text-xs text-muted">
            <button
              onClick={() => saveForLater(item.key)}
              className="flex items-center gap-1.5 hover:text-ink"
            >
              <Heart size={14} /> Save for later
            </button>
            <button
              onClick={() => removeItem(item.key)}
              className="flex items-center gap-1.5 hover:text-sale"
            >
              <Trash2 size={14} /> Remove
            </button>
          </div>
        </div>
        {/* ==================== END: Item Actions Section ==================== */}
      </div>
    </article>
  );
}
