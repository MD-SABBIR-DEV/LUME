"use client";

import Link from "next/link";
import { ArrowLeft, Check, Gift } from "lucide-react";
import ProductCard from "@/components/common/ProductCard";
import CartItem from "@/components/cart/CartItem";
import OrderSummary from "@/components/cart/OrderSummary";
import { products } from "@/data/products";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const {
    items,
    savedItems,
    count,
    subtotal,
    giftWrap,
    setGiftWrap,
    moveToCart,
  } = useCart();

  // -------------------- START: Recommendation Logic --------------------
  const recommendations = products
    .filter((product) => !items.some((item) => item.id === product.id))
    .slice(0, 4);
  const freeShippingLeft = Math.max(0, 75 - subtotal);
  // -------------------- END: Recommendation Logic --------------------

  return (
    <div className="container-lume pt-8">
      <Link href="/shop" className="flex items-center gap-2 text-sm">
        <ArrowLeft size={16} /> Continue shopping
      </Link>

      {/* ==================== START: Cart Header Section ==================== */}
      <div className="mt-4 grid items-center gap-5 lg:grid-cols-[1fr_420px]">
        <h1 className="font-display text-5xl leading-none md:text-6xl">
          Your bag ({count})
        </h1>
        {items.length > 0 && (
          <div className="rounded-[24px] bg-white p-5">
            <p className="flex items-center gap-2 text-sm font-medium">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-brand">
                <Check size={14} />
              </span>
              {freeShippingLeft === 0
                ? "You've unlocked free express shipping!"
                : `Add $${freeShippingLeft.toFixed(2)} more for free express shipping`}
            </p>
            <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-line">
              <div
                className="h-full bg-brand transition-all"
                style={{ width: `${Math.min(100, (subtotal / 75) * 100)}%` }}
              />
            </div>
          </div>
        )}
      </div>
      {/* ==================== END: Cart Header Section ==================== */}

      {items.length === 0 ? (
        /* ==================== START: Empty Cart Section ==================== */
        <div className="mt-10 rounded-[28px] bg-white p-14 text-center">
          <p className="font-display text-4xl">
            Your bag is <em>empty</em>
          </p>
          <p className="mt-3 text-sm text-muted">
            Beautiful things are waiting for you in the shop.
          </p>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white"
          >
            Start shopping
          </Link>
        </div>
      ) : (
        /* ==================== END: Empty Cart Section ==================== */
        <div className="mt-10 grid items-start gap-6 lg:grid-cols-[1fr_420px]">
          <div className="space-y-4">
            {/* ==================== START: Cart Items Section ==================== */}
            {items.map((item) => (
              <CartItem key={item.key} item={item} />
            ))}
            {/* ==================== END: Cart Items Section ==================== */}

            {/* ==================== START: Gift Wrap Section ==================== */}
            <button
              onClick={() => setGiftWrap(!giftWrap)}
              className="flex w-full items-center justify-between gap-4 rounded-[24px] border border-dashed border-line p-5 text-left"
            >
              <span className="flex items-center gap-4">
                <Gift size={20} />
                <span>
                  <b className="block text-sm">
                    Add gift wrapping + handwritten note
                  </b>
                  <span className="text-xs text-muted">
                    Recycled paper, linen ribbon · $6.00
                  </span>
                </span>
              </span>
              <span
                className={`flex h-7 w-12 shrink-0 items-center rounded-full p-1 transition ${giftWrap ? "bg-ink" : "bg-line"}`}
              >
                <span
                  className={`h-5 w-5 rounded-full bg-brand transition ${giftWrap ? "translate-x-5" : ""}`}
                />
              </span>
            </button>
            {/* ==================== END: Gift Wrap Section ==================== */}

            {/* ==================== START: Saved Items Section ==================== */}
            {savedItems.length > 0 && (
              <div className="rounded-[24px] bg-white p-5">
                <h2 className="font-semibold">
                  Saved for later ({savedItems.length})
                </h2>
                <div className="mt-4 space-y-3">
                  {savedItems.map((item) => (
                    <p
                      key={item.key}
                      className="flex flex-wrap items-center justify-between gap-3 text-sm"
                    >
                      <span>
                        {item.name}{" "}
                        <span className="text-muted">
                          · {item.color} · {item.size}
                        </span>
                      </span>
                      <button
                        onClick={() => moveToCart(item.key)}
                        className="rounded-full bg-ink px-4 py-2 text-xs text-white"
                      >
                        Move to bag
                      </button>
                    </p>
                  ))}
                </div>
              </div>
            )}
            {/* ==================== END: Saved Items Section ==================== */}
          </div>

          <OrderSummary />
        </div>
      )}

      {/* ==================== START: Complete The Look Section ==================== */}
      <section className="pt-24">
        <h2 className="font-display text-4xl leading-none md:text-5xl">
          Complete <em>the look</em>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {recommendations.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>
      {/* ==================== END: Complete The Look Section ==================== */}
    </div>
  );
}
