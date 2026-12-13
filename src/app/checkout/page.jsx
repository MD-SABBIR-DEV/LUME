"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Lock } from "lucide-react";
import CheckoutForm from "@/components/checkout/CheckoutForm";
import CheckoutSummary from "@/components/checkout/CheckoutSummary";
import { useCart } from "@/context/CartContext";

export default function CheckoutPage() {
  const { items } = useCart();
  const [order, setOrder] = useState(null);

  // -------------------- START: Success Logic --------------------
  if (order) {
    return (
      <div className="container-lume pt-16">
        <div className="mx-auto max-w-2xl rounded-[28px] bg-white p-10 text-center sm:p-14">
          <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-brand">
            <Check size={30} />
          </span>
          <h1 className="mt-7 font-display text-5xl leading-none">
            Thank you, <em>{order.name}</em>
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted">
            Your demo order <b className="text-ink">{order.number}</b> is
            confirmed. We would send the receipt to {order.email}.
          </p>
          <p className="mt-6 font-display text-4xl">
            ${order.total.toFixed(2)}
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white"
          >
            Continue shopping
          </Link>
        </div>
      </div>
    );
  }
  // -------------------- END: Success Logic --------------------

  // -------------------- START: Empty Bag Logic --------------------
  if (items.length === 0) {
    return (
      <div className="container-lume pt-16">
        <div className="rounded-[28px] bg-white p-14 text-center">
          <h1 className="font-display text-4xl">
            Your bag is <em>empty</em>
          </h1>
          <Link
            href="/shop"
            className="mt-6 inline-block rounded-full bg-ink px-7 py-3.5 text-sm font-medium text-white"
          >
            Start shopping
          </Link>
        </div>
      </div>
    );
  }
  // -------------------- END: Empty Bag Logic --------------------

  return (
    <div className="container-lume pt-8">
      {/* ==================== START: Checkout Steps Section ==================== */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-line pb-6">
        <div className="flex flex-wrap items-center gap-3 text-xs">
          {["Bag", "Information", "Shipping"].map((step) => (
            <span key={step} className="flex items-center gap-2">
              <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-brand">
                <Check size={13} />
              </span>
              {step}
            </span>
          ))}
          <span className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-brand">
              4
            </span>{" "}
            Payment
          </span>
          <span className="flex items-center gap-2 text-muted">
            <span className="grid h-6 w-6 place-items-center rounded-full border border-line">
              5
            </span>{" "}
            Review
          </span>
        </div>
        <p className="flex items-center gap-2 text-sm">
          <Lock size={15} /> Secure checkout
        </p>
      </div>
      {/* ==================== END: Checkout Steps Section ==================== */}

      <h1 className="mt-10 font-display text-5xl leading-none md:text-6xl">
        Almost there — <em>let’s get it to you.</em>
      </h1>

      {/* ==================== START: Express Payment Section ==================== */}
      <div className="mt-8 grid max-w-3xl grid-cols-3 gap-3 text-sm font-medium">
        <span className="rounded-2xl bg-ink py-4 text-center text-white">
          Apple Pay
        </span>
        <span className="rounded-2xl bg-white py-4 text-center">G Pay</span>
        <span className="rounded-2xl bg-brand py-4 text-center">PayPal</span>
      </div>
      <p className="mt-5 max-w-3xl text-center text-xs text-muted">
        or pay with card
      </p>
      {/* ==================== END: Express Payment Section ==================== */}

      {/* ==================== START: Checkout Layout Section ==================== */}
      <div className="mt-8 grid items-start gap-6 lg:grid-cols-[1fr_420px]">
        <CheckoutForm onComplete={setOrder} />
        <CheckoutSummary />
      </div>
      {/* ==================== END: Checkout Layout Section ==================== */}
    </div>
  );
}
