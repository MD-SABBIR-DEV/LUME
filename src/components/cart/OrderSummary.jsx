"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Lock, Tag } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function OrderSummary() {
  // -------------------- START: Summary State --------------------
  const { count, subtotal, discount, tax, shipping, gift, total, promoCode, applyPromo } = useCart();
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  // -------------------- END: Summary State --------------------

  // -------------------- START: Promo Submit Logic --------------------
  const handlePromo = () => {
    setError(applyPromo(code) ? "" : "This code is not valid. Try LUME15.");
  };
  // -------------------- END: Promo Submit Logic --------------------

  return (
    <aside className="h-fit rounded-[28px] bg-white p-7 lg:sticky lg:top-32">
      <h2 className="text-xl font-semibold">Order summary</h2>

      {/* ==================== START: Price Rows Section ==================== */}
      <div className="mt-6 space-y-4 text-sm">
        <p className="flex justify-between"><span className="text-muted">Subtotal ({count} items)</span><span>${subtotal.toFixed(2)}</span></p>
        <p className="flex justify-between">
          <span className="text-muted">Shipping</span>
          <span className={shipping === 0 ? "font-medium text-green-700" : ""}>
            {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
          </span>
        </p>
        <p className="flex justify-between"><span className="text-muted">Estimated tax</span><span>${tax.toFixed(2)}</span></p>
        {gift > 0 && (
          <p className="flex justify-between"><span className="text-muted">Gift wrapping</span><span>${gift.toFixed(2)}</span></p>
        )}
        {discount > 0 && (
          <p className="flex justify-between"><span className="text-muted">Discount ({promoCode})</span><span className="text-green-700">-${discount.toFixed(2)}</span></p>
        )}
      </div>
      {/* ==================== END: Price Rows Section ==================== */}

      {/* ==================== START: Promo Code Section ==================== */}
      {promoCode ? (
        <p className="mt-6 flex items-center gap-2 rounded-2xl bg-cream px-4 py-3.5 text-sm font-medium">
          <Tag size={16} /> {promoCode} applied — 15% off
        </p>
      ) : (
        <div className="mt-6">
          <div className="flex gap-2">
            <input
              value={code}
              onChange={(e) => setCode(e.target.value)}
              placeholder="Promo code"
              className="w-full rounded-2xl bg-cream px-4 py-3 text-sm uppercase outline-none"
            />
            <button onClick={handlePromo} className="shrink-0 rounded-2xl border border-ink px-5 text-sm font-medium">
              Apply
            </button>
          </div>
          {error && <p className="mt-2 text-xs text-sale">{error}</p>}
        </div>
      )}
      {/* ==================== END: Promo Code Section ==================== */}

      {/* ==================== START: Total Section ==================== */}
      <div className="mt-7 flex items-end justify-between border-t border-line pt-6">
        <p><b className="block">Total</b><span className="text-xs text-muted">Including VAT</span></p>
        <p className="font-display text-5xl leading-none">${total.toFixed(2)}</p>
      </div>
      {/* ==================== END: Total Section ==================== */}

      {/* ==================== START: Checkout Buttons Section ==================== */}
      <Link href="/checkout" className="mt-6 flex items-center justify-center gap-2 rounded-full bg-ink py-4 text-sm font-medium text-white">
        <Lock size={16} /> Secure checkout
      </Link>
      <div className="mt-3 grid grid-cols-3 gap-2 text-sm font-medium">
        <span className="rounded-full bg-ink py-3 text-center text-white">Apple Pay</span>
        <span className="rounded-full bg-cream py-3 text-center">G Pay</span>
        <span className="rounded-full bg-cream py-3 text-center">PayPal</span>
      </div>
      <p className="mt-4 text-xs text-muted">
        or 4 interest-free payments of ${(total / 4).toFixed(2)}
      </p>
      <p className="mt-5 flex flex-wrap gap-x-4 gap-y-1 text-[11px] text-muted">
        <span className="flex items-center gap-1"><Check size={12} /> SSL secure</span>
        <span className="flex items-center gap-1"><Check size={12} /> 30-day returns</span>
        <span className="flex items-center gap-1"><Check size={12} /> 2-year warranty</span>
      </p>
      {/* ==================== END: Checkout Buttons Section ==================== */}
    </aside>
  );
}