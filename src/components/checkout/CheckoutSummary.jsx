"use client";

import Image from "next/image";
import Link from "next/link";
import { ShieldCheck, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CheckoutSummary() {
  const { items, subtotal, discount, tax, shipping, gift, total, promoCode } =
    useCart();

  return (
    <aside className="h-fit rounded-[28px] bg-[#E9E3D8] p-6 lg:sticky lg:top-32">
      {/* ==================== START: Summary Header Section ==================== */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Your order</h2>
        <Link href="/cart" className="text-xs underline">
          Edit bag
        </Link>
      </div>
      {/* ==================== END: Summary Header Section ==================== */}

      {/* ==================== START: Order Items Section ==================== */}
      <div className="mt-6 space-y-5">
        {items.map((item) => (
          <div key={item.key} className="flex items-center gap-4">
            <div className="relative h-16 w-14 shrink-0">
              <Image
                src={item.image}
                alt={item.name}
                fill
                sizes="56px"
                className="rounded-2xl object-cover"
              />
              <span className="absolute -right-2 -top-2 grid h-5 min-w-5 place-items-center rounded-full bg-ink px-1 text-[10px] text-white">
                {item.quantity}
              </span>
            </div>
            <div className="flex-1">
              <h3 className="text-sm font-semibold">{item.name}</h3>
              <p className="mt-1 text-xs text-muted">
                {item.color} · {item.size}
              </p>
            </div>
            <p className="text-sm font-medium">
              ${(item.price * item.quantity).toFixed(2)}
            </p>
          </div>
        ))}
      </div>
      {/* ==================== END: Order Items Section ==================== */}

      {/* ==================== START: Price Rows Section ==================== */}
      <div className="mt-7 border-t border-line pt-6">
        {promoCode && (
          <p className="mb-6 flex items-center gap-2 rounded-2xl bg-white px-4 py-3.5 text-sm font-medium">
            <Tag size={16} /> {promoCode} applied — 15% off
          </p>
        )}
        <div className="space-y-4 text-sm">
          <p className="flex justify-between">
            <span className="text-muted">Subtotal</span>
            <span>${subtotal.toFixed(2)}</span>
          </p>
          <p className="flex justify-between">
            <span className="text-muted">Shipping</span>
            <span
              className={shipping === 0 ? "font-medium text-green-700" : ""}
            >
              {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
            </span>
          </p>
          <p className="flex justify-between">
            <span className="text-muted">Estimated tax</span>
            <span>${tax.toFixed(2)}</span>
          </p>
          {gift > 0 && (
            <p className="flex justify-between">
              <span className="text-muted">Gift wrapping</span>
              <span>${gift.toFixed(2)}</span>
            </p>
          )}
          {discount > 0 && (
            <p className="flex justify-between">
              <span className="text-muted">Discount</span>
              <span className="text-green-700">-${discount.toFixed(2)}</span>
            </p>
          )}
        </div>
      </div>
      {/* ==================== END: Price Rows Section ==================== */}

      {/* ==================== START: Total Section ==================== */}
      <div className="mt-7 flex items-end justify-between border-t border-line pt-6">
        <p>
          <b className="block">Total</b>
          <span className="text-xs text-muted">USD · incl. taxes</span>
        </p>
        <p className="font-display text-5xl leading-none">
          ${total.toFixed(2)}
        </p>
      </div>
      <div className="mt-6 flex gap-3 rounded-[20px] bg-brand p-5">
        <ShieldCheck size={20} className="shrink-0" />
        <p className="text-sm">
          <b className="block">lumé promise</b>
          Free returns within 30 days &amp; 2-year warranty
        </p>
      </div>
      {/* ==================== END: Total Section ==================== */}
    </aside>
  );
}
