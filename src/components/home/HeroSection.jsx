import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Star } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="container-lume pt-6">
      {/* grid: মোবাইলে ১ কলাম, বড় স্ক্রিনে পাশাপাশি ২ কলাম */}
      <div className="grid gap-5 lg:grid-cols-2">
        {/* ==================== START: Hero Text Section ==================== */}
        <div className="flex flex-col justify-between rounded-[28px] bg-white p-8 md:p-12">
          <div>
            <span className="rounded-full bg-cream px-3 py-1.5 text-xs">
              <b className="mr-2 rounded-full bg-brand px-2 py-0.5">NEW</b>{" "}
              Spring / Summer &rsquo;26 Collection
            </span>
            <h1 className="mt-8 font-display text-5xl leading-[0.95] sm:text-6xl md:text-7xl">
              Quiet luxury,
              <br />
              <em>everyday</em> wear.
            </h1>
            <p className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
              Thoughtfully made essentials in natural fabrics — designed to
              last, priced to live in. Free returns for 30 days.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shop"
                className="flex items-center gap-3 rounded-full bg-ink py-2 pl-6 pr-2 text-sm text-white"
              >
                Shop the collection
                <span className="grid h-8 w-8 place-items-center rounded-full bg-brand text-ink">
                  <ArrowUpRight size={16} />
                </span>
              </Link>
              <Link
                href="/shop"
                className="rounded-full border border-line px-6 py-3 text-sm"
              >
                Explore lookbook
              </Link>
            </div>
          </div>
          <div className="mt-14 flex items-center gap-3 text-xs text-muted">
            <span className="flex -space-x-2">
              {["S", "H", "M"].map((letter) => (
                <span
                  key={letter}
                  className="grid h-8 w-8 place-items-center rounded-full border-2 border-white bg-cream font-semibold text-ink"
                >
                  {letter}
                </span>
              ))}
            </span>
            <span>
              <span className="flex items-center gap-1 font-semibold text-ink">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={12} className="fill-ink" />
                ))}{" "}
                4.9/5
              </span>
              Loved by 20,000+ customers
            </span>
          </div>
        </div>
        {/* ==================== END: Hero Text Section ==================== */}

        {/* ==================== START: Hero Image Section ==================== */}
        <div className="relative min-h-[520px] overflow-hidden rounded-[28px]">
          <Image
            src="/images/banners/hero-model.jpg"
            alt="Linen collection"
            fill
            priority
            sizes="50vw"
            className="object-cover"
          />
          <span className="absolute right-5 top-5 rounded-2xl bg-brand px-4 py-3 text-center">
            <b className="font-display text-3xl font-normal">-30%</b>
            <span className="block text-[10px]">on linen essentials</span>
          </span>
          <div className="absolute bottom-5 left-5 flex items-center gap-3 rounded-2xl bg-white/90 p-2 pr-4 backdrop-blur">
            <span className="relative h-12 w-12 overflow-hidden rounded-xl">
              <Image
                src="/images/products/mara-leather-tote.png"
                alt="Mara Leather Tote"
                fill
                sizes="48px"
                className="object-cover"
              />
            </span>
            <span className="text-xs">
              <span className="block tracking-widest text-muted">FEATURED</span>
              <b className="text-sm">Mara Leather Tote</b>
              <span className="block">$189.00</span>
            </span>
          </div>
        </div>
        {/* ==================== END: Hero Image Section ==================== */}
      </div>

      {/* ==================== START: Trust Strip Section ==================== */}
      <div className="mt-5 flex flex-wrap justify-center gap-x-8 gap-y-2 rounded-full bg-brand px-6 py-3.5 text-[13px] font-medium">
        <span>Free shipping over $75</span>
        <span>✦</span>
        <span>30-day easy returns</span>
        <span>✦</span>
        <span>Carbon-neutral delivery</span>
        <span>✦</span>
        <span>Ethically made</span>
        <span>✦</span>
        <span>Pay in 4 interest-free</span>
      </div>
      {/* ==================== END: Trust Strip Section ==================== */}
    </section>
  );
}
