import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import SectionHeader from "@/components/common/SectionHeader";

// -------------------- START: Category Card Component --------------------
function CategoryCard({ image, name, count, className = "" }) {
  return (
    <Link
      href="/shop"
      className={`group relative block overflow-hidden rounded-[24px] ${className}`}
    >
      <Image
        src={image}
        alt={name}
        fill
        sizes="33vw"
        className="object-cover transition duration-500 group-hover:scale-105"
      />
      <span className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-white/90 py-1.5 pl-4 pr-1.5 text-sm backdrop-blur">
        <span>
          <b className="block leading-tight">{name}</b>
          <span className="text-xs text-muted">{count}</span>
        </span>
        <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-brand">
          <ArrowUpRight size={15} />
        </span>
      </span>
    </Link>
  );
}
// -------------------- END: Category Card Component --------------------

export default function CategorySection() {
  return (
    <section className="container-lume pt-24">
      <SectionHeader eyebrow="Browse" title="Shop by" accent="category" />

      {/* ==================== START: Category Grid Section ==================== */}
      <div className="grid gap-5 md:grid-cols-3">
        <CategoryCard
          image="/images/banners/category-apparel.jpg"
          name="Apparel"
          count="340+ products"
          className="min-h-[520px]"
        />

        <div className="flex flex-col gap-5">
          <CategoryCard
            image="/images/banners/category-accessories.jpg"
            name="Accessories"
            count="180+ products"
            className="min-h-[250px] flex-1"
          />
          <div className="grid flex-1 grid-cols-2 gap-5">
            <Link
              href="/shop"
              className="flex min-h-[250px] flex-col justify-between rounded-[24px] bg-brand p-6"
            >
              <span className="text-[11px] tracking-widest">JUST LANDED</span>
              <span className="font-display text-4xl leading-none">
                New
                <br />
                arrivals
              </span>
              <span className="text-sm">120 new styles</span>
            </Link>
            <Link
              href="/shop"
              className="flex min-h-[250px] flex-col justify-between rounded-[24px] bg-ink p-6 text-white"
            >
              <span className="text-[11px] tracking-widest text-white/50">
                THE PERFECT GIFT
              </span>
              <span className="font-display text-4xl leading-none">
                Gift
                <br />
                cards
              </span>
              <span className="text-sm">From $25</span>
            </Link>
          </div>
        </div>

        <CategoryCard
          image="/images/banners/category-home.jpg"
          name="Home & Living"
          count="95+ products"
          className="min-h-[520px]"
        />
      </div>
      {/* ==================== END: Category Grid Section ==================== */}
    </section>
  );
}
