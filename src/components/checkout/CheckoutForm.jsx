"use client";

import { useState } from "react";
import { CreditCard, Lock, Truck, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";

// -------------------- START: Reusable Input --------------------
// একই input বারবার না লিখে একটা ছোট component বানানো হলো
function Field({ label, ...props }) {
  return (
    <label className="block">
      <span className="mb-2 block text-xs text-muted">{label}</span>
      <input
        {...props}
        className="w-full rounded-2xl bg-cream px-4 py-3.5 text-sm outline-none focus:ring-2 focus:ring-ink"
      />
    </label>
  );
}
// -------------------- END: Reusable Input --------------------

export default function CheckoutForm({ onComplete }) {
  // -------------------- START: Checkout State --------------------
  const { shipping, total, clearCart } = useCart();
  const [delivery, setDelivery] = useState("express");
  const [payment, setPayment] = useState("card");
  // -------------------- END: Checkout State --------------------

  // -------------------- START: Place Order Logic --------------------
  const handleSubmit = (event) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    onComplete({
      name: data.get("firstName"),
      email: data.get("email"),
      total,
      number: `LUME-${Date.now().toString().slice(-6)}`,
    });
    clearCart();
  };
  // -------------------- END: Place Order Logic --------------------

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* ==================== START: Contact Section ==================== */}
      <section className="rounded-[28px] bg-white p-6 sm:p-7">
        <h2 className="flex items-center gap-3 text-xl font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs text-white">
            1
          </span>{" "}
          Contact
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          <Field
            label="Email"
            name="email"
            type="email"
            required
            placeholder="you@email.com"
          />
          <Field
            label="Phone"
            name="phone"
            type="tel"
            required
            placeholder="+880 1XXX-XXXXXX"
          />
        </div>
      </section>
      {/* ==================== END: Contact Section ==================== */}

      {/* ==================== START: Delivery Address Section ==================== */}
      <section className="rounded-[28px] bg-white p-6 sm:p-7">
        <h2 className="flex items-center gap-3 text-xl font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs text-white">
            2
          </span>{" "}
          Delivery address
        </h2>
        <div className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-2 block text-xs text-muted">
              Country / region
            </span>
            <select
              name="country"
              className="w-full rounded-2xl bg-cream px-4 py-3.5 text-sm outline-none"
            >
              <option>Bangladesh</option>
              <option>United States</option>
              <option>United Kingdom</option>
            </select>
          </label>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="First name" name="firstName" required />
            <Field label="Last name" name="lastName" required />
          </div>
          <Field label="Address" name="address" required />
          <Field label="Apartment, suite (optional)" name="apartment" />
          <div className="grid gap-4 sm:grid-cols-3">
            <Field label="City" name="city" required />
            <Field label="State / Division" name="state" required />
            <Field label="ZIP code" name="zip" required />
          </div>
        </div>
      </section>
      {/* ==================== END: Delivery Address Section ==================== */}

      {/* ==================== START: Shipping Method Section ==================== */}
      <section className="rounded-[28px] bg-white p-6 sm:p-7">
        <h2 className="flex items-center gap-3 text-xl font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs text-white">
            3
          </span>{" "}
          Shipping method
        </h2>
        <div className="mt-6 space-y-3">
          {[
            {
              id: "express",
              icon: Zap,
              title: "Express delivery",
              note: "Arrives in 2 days · tracked",
            },
            {
              id: "standard",
              icon: Truck,
              title: "Standard delivery",
              note: "3–5 business days · carbon neutral",
            },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setDelivery(option.id)}
              className={`flex w-full items-center gap-4 rounded-[20px] border p-5 text-left ${delivery === option.id ? "border-ink bg-cream" : "border-line"}`}
            >
              <span
                className={`h-5 w-5 shrink-0 rounded-full border ${delivery === option.id ? "border-[6px] border-ink" : "border-line"}`}
              />
              <option.icon size={19} />
              <span className="flex-1">
                <b className="block text-sm">{option.title}</b>
                <span className="text-xs text-muted">{option.note}</span>
              </span>
              <span className="text-sm">
                {shipping === 0 ? "Free" : `$${shipping.toFixed(2)}`}
              </span>
            </button>
          ))}
        </div>
      </section>
      {/* ==================== END: Shipping Method Section ==================== */}

      {/* ==================== START: Payment Section ==================== */}
      <section className="rounded-[28px] bg-white p-6 sm:p-7">
        <h2 className="flex items-center gap-3 text-xl font-semibold">
          <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-xs text-white">
            4
          </span>{" "}
          Payment
        </h2>
        <div className="mt-6 grid grid-cols-3 gap-2">
          {[
            { id: "card", label: "Card" },
            { id: "klarna", label: "Klarna · Pay in 4" },
            { id: "paypal", label: "PayPal" },
          ].map((option) => (
            <button
              key={option.id}
              type="button"
              onClick={() => setPayment(option.id)}
              className={`flex items-center justify-center gap-2 rounded-2xl px-3 py-3.5 text-xs font-medium sm:text-sm ${payment === option.id ? "bg-ink text-white" : "bg-cream"}`}
            >
              {option.id === "card" && <CreditCard size={16} />} {option.label}
            </button>
          ))}
        </div>

        {payment === "card" ? (
          <div className="mt-6 space-y-4">
            <Field
              label="Card number"
              name="cardNumber"
              required
              inputMode="numeric"
              placeholder="4242 4242 4242 4242"
            />
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                label="Expiry date"
                name="expiry"
                required
                placeholder="08 / 29"
              />
              <Field
                label="Security code (CVC)"
                name="cvc"
                required
                type="password"
                placeholder="123"
              />
            </div>
            <Field label="Name on card" name="cardName" required />
          </div>
        ) : (
          <p className="mt-6 rounded-2xl bg-cream p-5 text-sm text-muted">
            Demo checkout — no real payment will be taken.
          </p>
        )}

        <label className="mt-6 flex items-center gap-3 text-sm">
          <input
            type="checkbox"
            defaultChecked
            className="h-5 w-5 accent-black"
          />
          Billing address same as delivery
        </label>
      </section>
      {/* ==================== END: Payment Section ==================== */}

      {/* ==================== START: Pay Button Section ==================== */}
      <button className="flex w-full items-center justify-center gap-2 rounded-full bg-ink py-5 text-sm font-medium text-white">
        <Lock size={16} className="text-brand" /> Pay ${total.toFixed(2)}
      </button>
      <p className="text-center text-xs leading-relaxed text-muted">
        Demo order only. By placing your order you agree to our Terms of Service
        and Privacy Policy.
      </p>
      {/* ==================== END: Pay Button Section ==================== */}
    </form>
  );
}
