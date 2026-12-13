"use client";

import { useState } from "react";
import Image from "next/image";
import {
  Check,
  Heart,
  Minus,
  Plus,
  RotateCcw,
  Share2,
  ShoppingBag,
  Star,
  Truck,
  ZoomIn,
} from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function ProductDetail({ product, detail }) {
  // -------------------- START: Selection State --------------------
  const [activeImage, setActiveImage] = useState(0);
  const [color, setColor] = useState(detail.colorOptions[0]);
  const [size, setSize] = useState(
    detail.sizeOptions[1] || detail.sizeOptions[0],
  );
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();
  // -------------------- END: Selection State --------------------

  // -------------------- START: Add To Bag Logic --------------------
  const handleAdd = () => {
    addToCart(product, { color: color.name, size: size.name, quantity });
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };
  // -------------------- END: Add To Bag Logic --------------------

  return (
    <>
      <div className="grid gap-10 lg:grid-cols-2">
        {/* ==================== START: Gallery Section ==================== */}
        <div className="flex gap-4">
          <div className="order-2 flex gap-3 lg:order-1 lg:flex-col">
            {detail.gallery.map((image, index) => (
              <button
                key={image}
                onClick={() => setActiveImage(index)}
                className={`relative h-20 w-16 shrink-0 overflow-hidden rounded-2xl lg:h-24 lg:w-20 ${activeImage === index ? "ring-2 ring-ink" : ""}`}
              >
                <Image
                  src={image}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
          <div className="relative order-1 aspect-[4/5] flex-1 overflow-hidden rounded-[28px] bg-white lg:order-2">
            <Image
              src={detail.gallery[activeImage]}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-sale px-3 py-1.5 text-xs font-medium text-white">
                {product.badge} Sale
              </span>
            )}
            <span className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full bg-white">
              <ZoomIn size={17} />
            </span>
          </div>
        </div>
        {/* ==================== END: Gallery Section ==================== */}

        {/* ==================== START: Product Info Section ==================== */}
        <div>
          <p className="flex items-center gap-2 text-sm">
            <span className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={14} className="fill-ink" />
              ))}
            </span>
            <span className="underline">
              {product.rating} · {product.reviews} reviews
            </span>
          </p>

          <div className="mt-3 flex items-start justify-between gap-4">
            <h1 className="font-display text-5xl leading-none md:text-6xl">
              {product.name}
            </h1>
            <div className="flex gap-2">
              <button
                aria-label="Share"
                className="grid h-10 w-10 place-items-center rounded-full bg-white"
              >
                <Share2 size={16} />
              </button>
              <button
                aria-label="Wishlist"
                className="grid h-10 w-10 place-items-center rounded-full bg-white"
              >
                <Heart size={16} />
              </button>
            </div>
          </div>

          <p className="mt-4 flex flex-wrap items-center gap-3">
            <span className="text-2xl font-semibold">${product.price}.00</span>
            {detail.oldPrice && (
              <>
                <span className="text-muted line-through">
                  ${detail.oldPrice}.00
                </span>
                <span className="rounded-full bg-brand px-3 py-1 text-xs font-medium">
                  You save ${detail.oldPrice - product.price}
                </span>
              </>
            )}
          </p>

          <p className="mt-4 leading-relaxed text-muted">
            {detail.description}
          </p>

          {/* ==================== START: Color Selector Section ==================== */}
          <p className="mt-8 text-sm">
            Color: <b>{color.name}</b>
          </p>
          <div className="mt-3 flex gap-3">
            {detail.colorOptions.map((option) => (
              <button
                key={option.name}
                title={option.name}
                onClick={() => setColor(option)}
                style={{ background: option.hex }}
                className={`h-10 w-10 rounded-full border border-line ${color.name === option.name ? "ring-2 ring-ink ring-offset-2 ring-offset-cream" : ""}`}
              />
            ))}
          </div>
          {/* ==================== END: Color Selector Section ==================== */}

          {/* ==================== START: Size Selector Section ==================== */}
          <p className="mt-7 text-sm">
            Size: <b>{size.name}</b>
          </p>
          <div className="mt-3 grid grid-cols-3 gap-3">
            {detail.sizeOptions.map((option) => (
              <button
                key={option.name}
                onClick={() => setSize(option)}
                className={`rounded-2xl px-3 py-3 text-sm ${size.name === option.name ? "bg-ink text-white" : "bg-white"}`}
              >
                <b className="block">{option.name}</b>
                <span className="text-xs opacity-60">{option.note}</span>
              </button>
            ))}
          </div>
          {/* ==================== END: Size Selector Section ==================== */}

          {/* ==================== START: Quantity + Add To Bag Section ==================== */}
          <div className="mt-7 flex gap-3">
            <div className="flex items-center gap-1 rounded-full bg-white p-1.5">
              <button
                aria-label="Decrease"
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="grid h-9 w-9 place-items-center rounded-full bg-cream"
              >
                <Minus size={15} />
              </button>
              <span className="w-8 text-center text-sm font-medium">
                {quantity}
              </span>
              <button
                aria-label="Increase"
                onClick={() => setQuantity(quantity + 1)}
                className="grid h-9 w-9 place-items-center rounded-full bg-cream"
              >
                <Plus size={15} />
              </button>
            </div>
            <button
              onClick={handleAdd}
              className={`flex flex-1 items-center justify-center gap-2 rounded-full text-sm font-medium text-white transition ${added ? "bg-green-700" : "bg-ink"}`}
            >
              {added ? <Check size={17} /> : <ShoppingBag size={17} />}
              {added
                ? "Added to bag"
                : `Add to bag — $${product.price * quantity}.00`}
            </button>
          </div>
          <button className="mt-3 w-full rounded-full bg-brand py-4 text-sm font-medium">
            Buy now with Apple Pay
          </button>
          {/* ==================== END: Quantity + Add To Bag Section ==================== */}

          <p className="mt-4 flex items-center gap-2 text-xs text-muted">
            <span className="h-2 w-2 rounded-full bg-green-600" />
            In stock — only 6 left in {color.name}. Order in the next 4h 12m for
            delivery Friday.
          </p>

          {/* ==================== START: Delivery Info Section ==================== */}
          <div className="mt-5 divide-y divide-line rounded-[24px] bg-white">
            <p className="flex items-center gap-4 p-5 text-sm">
              <Truck size={19} />
              <span>
                <b className="block">Free delivery by Fri, Dec 11</b>
                <span className="text-muted">
                  On orders over $75 · Express available
                </span>
              </span>
            </p>
            <p className="flex items-center gap-4 p-5 text-sm">
              <RotateCcw size={19} />
              <span>
                <b className="block">Free 30-day returns</b>
                <span className="text-muted">Easy drop-off or home pickup</span>
              </span>
            </p>
          </div>
          {/* ==================== END: Delivery Info Section ==================== */}

          {/* ==================== START: Accordion Section ==================== */}
          <div className="mt-6 divide-y divide-line border-y border-line">
            <details open className="py-4">
              <summary className="cursor-pointer text-sm font-semibold">
                Details &amp; materials
              </summary>
              <ul className="mt-3 space-y-2 text-sm text-muted">
                {detail.details.map((item) => (
                  <li key={item} className="flex gap-2">
                    <Check size={15} className="mt-0.5 shrink-0 text-ink" />{" "}
                    {item}
                  </li>
                ))}
              </ul>
            </details>
            <details className="py-4">
              <summary className="cursor-pointer text-sm font-semibold">
                Shipping &amp; returns
              </summary>
              <p className="mt-3 text-sm text-muted">
                Free express shipping over $75. 30-day free returns, no
                questions asked.
              </p>
            </details>
            <details className="py-4">
              <summary className="cursor-pointer text-sm font-semibold">
                Care guide
              </summary>
              <p className="mt-3 text-sm text-muted">
                Wipe with a soft dry cloth. Store in the dust bag away from
                direct sunlight.
              </p>
            </details>
          </div>
          {/* ==================== END: Accordion Section ==================== */}
        </div>
        {/* ==================== END: Product Info Section ==================== */}
      </div>

      {/* ==================== START: Feature Banner Section ==================== */}
      <section className="pt-24">
        <p className="text-[11px] uppercase tracking-[0.2em] text-muted">
          Designed for real life
        </p>
        <h2 className="mt-2 font-display text-4xl leading-none md:text-5xl">
          Made to be carried <em>everywhere</em>
        </h2>
        <div className="mt-10 grid gap-5 lg:grid-cols-5">
          <div className="relative min-h-[420px] overflow-hidden rounded-[24px] lg:col-span-2">
            <Image
              src="/images/products/mara-tote-model.png"
              alt="Carrying the tote"
              fill
              sizes="40vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col gap-5 lg:col-span-3">
            <div className="relative min-h-[220px] flex-1 overflow-hidden rounded-[24px]">
              <Image
                src="/images/products/mara-tote-leather.png"
                alt="Leather close-up"
                fill
                sizes="60vw"
                className="object-cover"
              />
            </div>
            <div className="grid grid-cols-3 gap-5">
              <div className="flex min-h-[180px] flex-col justify-between rounded-[24px] bg-brand p-5">
                <span className="font-display text-4xl md:text-5xl">1.2kg</span>
                <span className="text-sm font-medium">
                  Featherlight full-grain leather
                </span>
              </div>
              <div className="flex min-h-[180px] flex-col justify-between rounded-[24px] bg-ink p-5 text-white">
                <span className="font-display text-4xl md:text-5xl">
                  16&quot;
                </span>
                <span className="text-sm font-medium">
                  Fits your laptop &amp; more
                </span>
              </div>
              <div className="flex min-h-[180px] flex-col justify-between rounded-[24px] bg-white p-5">
                <span className="font-display text-4xl md:text-5xl">∞</span>
                <span className="text-sm font-medium">
                  Lifetime repair warranty
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* ==================== END: Feature Banner Section ==================== */}
    </>
  );
}
