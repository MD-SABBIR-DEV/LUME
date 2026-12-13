"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function SaleSection() {
  // -------------------- START: Countdown Logic --------------------
  const [time, setTime] = useState({ days: 2, hours: 14, mins: 36, secs: 9 });

  useEffect(() => {
    const target =
      Date.now() + (2 * 24 * 3600 + 14 * 3600 + 36 * 60 + 9) * 1000;
    const timer = setInterval(() => {
      const diff = Math.max(0, target - Date.now());
      setTime({
        days: Math.floor(diff / 86400000),
        hours: Math.floor(diff / 3600000) % 24,
        mins: Math.floor(diff / 60000) % 60,
        secs: Math.floor(diff / 1000) % 60,
      });
    }, 1000);
    return () => clearInterval(timer); // component সরলে timer বন্ধ
  }, []);
  // -------------------- END: Countdown Logic --------------------

  return (
    <section className="container-lume pt-24">
      <div className="grid overflow-hidden rounded-[28px] bg-ink text-white lg:grid-cols-2">
        {/* ==================== START: Sale Text Section ==================== */}
        <div className="p-8 md:p-14">
          <p className="text-[11px] tracking-[0.2em] text-brand">
            ● LIMITED TIME OFFER
          </p>
          <h2 className="mt-5 font-display text-6xl leading-[0.95]">
            Summer Sale —<br />
            <em>up to 40% off</em>
          </h2>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/60">
            Our biggest markdowns of the season on accessories, bags and linen
            essentials. While stocks last.
          </p>
          <div className="mt-8 flex gap-3">
            {Object.entries(time).map(([label, value]) => (
              <span
                key={label}
                className="w-[72px] rounded-2xl border border-white/15 bg-white/5 py-3 text-center"
              >
                <b className="block font-display text-3xl font-normal">
                  {String(value).padStart(2, "0")}
                </b>
                <span className="text-[11px] capitalize text-white/50">
                  {label}
                </span>
              </span>
            ))}
          </div>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-3 rounded-full bg-brand py-2 pl-6 pr-2 text-sm font-medium text-ink"
          >
            Shop the sale
            <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-brand">
              <ArrowUpRight size={16} />
            </span>
          </Link>
        </div>
        {/* ==================== END: Sale Text Section ==================== */}

        {/* ==================== START: Sale Image Section ==================== */}
        <div className="relative min-h-[420px]">
          <Image
            src="/images/banners/sale-sunglasses.jpg"
            alt="Summer sale"
            fill
            sizes="50vw"
            className="object-cover"
          />
        </div>
        {/* ==================== END: Sale Image Section ==================== */}
      </div>
    </section>
  );
}
