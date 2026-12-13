"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, User, Heart, ShoppingBag, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

const navLinks = ["Shop", "New in", "Collections", "Journal", "Sale"];

export default function Navbar() {
  // -------------------- START: Navbar State --------------------
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  // -------------------- END: Navbar State --------------------

  return (
    <header className="sticky top-0 z-50 bg-cream/90 text-ink backdrop-blur">
      {/* ==================== START: Top Announcement Bar ==================== */}
      <div className="bg-ink text-[11px] text-white">
        <div className="container-lume flex h-8 items-center justify-between">
          <span className="hidden sm:block">EN · USD $</span>
          <p>✦ Free shipping on orders over $75 — The Linen Edit is here ✦</p>
          <span className="hidden sm:block">Track order · Help</span>
        </div>
      </div>
      {/* ==================== END: Top Announcement Bar ==================== */}

      {/* ==================== START: Main Navbar ==================== */}
      <div className="container-lume flex h-[72px] items-center justify-between gap-4">
        <Link href="/" className="font-display text-[34px] leading-none">
          lumé.
        </Link>

        <nav className="hidden items-center gap-1 rounded-full bg-white p-1.5 lg:flex">
          {navLinks.map((link, i) => (
            <Link
              key={link}
              href="/shop"
              className={`rounded-full px-5 py-2 text-sm ${i === 0 ? "bg-ink text-white" : ""} ${link === "Sale" ? "text-sale" : ""}`}
            >
              {link}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <label className="hidden items-center gap-2 rounded-full bg-white px-4 py-2.5 md:flex">
            <Search size={16} className="text-muted" />
            <input
              placeholder="Search products..."
              className="w-32 bg-transparent text-sm outline-none"
            />
          </label>
          <button
            aria-label="Account"
            className="hidden h-10 w-10 place-items-center rounded-full bg-white sm:grid"
          >
            <User size={18} />
          </button>
          <button
            aria-label="Wishlist"
            className="hidden h-10 w-10 place-items-center rounded-full bg-white sm:grid"
          >
            <Heart size={18} />
          </button>

          {/* ==================== START: Cart Button Section ==================== */}
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative grid h-10 w-10 place-items-center rounded-full bg-ink text-white"
          >
            <ShoppingBag size={18} />
            {count > 0 && (
              <span className="absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-brand px-1 text-[11px] font-semibold text-ink">
                {count}
              </span>
            )}
          </Link>
          {/* ==================== END: Cart Button Section ==================== */}

          <button
            aria-label="Menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="grid h-10 w-10 place-items-center rounded-full bg-white lg:hidden"
          >
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>
      {/* ==================== END: Main Navbar ==================== */}

      {/* ==================== START: Mobile Menu ==================== */}
      {menuOpen && (
        <nav className="container-lume flex flex-col gap-1 pb-4 lg:hidden">
          {navLinks.map((link) => (
            <Link
              key={link}
              href="/shop"
              className="rounded-2xl bg-white px-5 py-3 text-sm"
            >
              {link}
            </Link>
          ))}
        </nav>
      )}
      {/* ==================== END: Mobile Menu ==================== */}
    </header>
  );
}
