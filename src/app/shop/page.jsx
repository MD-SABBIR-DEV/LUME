"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, LayoutGrid, List, X } from "lucide-react";
import ProductCard from "@/components/common/ProductCard";
import FilterSidebar from "@/components/shop/FilterSidebar";
import { products } from "@/data/products";

// -------------------- START: Default Filter State --------------------
const defaultFilters = {
  categories: [],
  sizes: [],
  colors: [],
  maxPrice: 300,
  inStockOnly: false,
};
const categoryPills = [
  "All",
  "Apparel",
  "Bags",
  "Footwear",
  "Accessories",
  "Audio",
  "Watches",
  "Home & Living",
];
// -------------------- END: Default Filter State --------------------

export default function ShopPage() {
  // -------------------- START: Page State --------------------
  const [filters, setFilters] = useState(defaultFilters);
  const [sort, setSort] = useState("featured");
  const [view, setView] = useState("grid");
  // -------------------- END: Page State --------------------

  // -------------------- START: Filter + Sort Logic --------------------
  // useMemo: filter না বদলালে অযথা আবার হিসাব করবে না
  const visibleProducts = useMemo(() => {
    let result = products.filter((product) => {
      if (
        filters.categories.length &&
        !filters.categories.includes(product.category)
      )
        return false;
      if (
        filters.sizes.length &&
        !filters.sizes.some((size) => product.sizes.includes(size))
      )
        return false;
      if (
        filters.colors.length &&
        !filters.colors.some((color) => product.colorNames.includes(color))
      )
        return false;
      if (product.price > filters.maxPrice) return false;
      if (filters.inStockOnly && !product.inStock) return false;
      return true;
    });

    if (sort === "price-low")
      result = [...result].sort((a, b) => a.price - b.price);
    if (sort === "price-high")
      result = [...result].sort((a, b) => b.price - a.price);
    if (sort === "rating")
      result = [...result].sort((a, b) => b.rating - a.rating);
    return result;
  }, [filters, sort]);
  // -------------------- END: Filter + Sort Logic --------------------

  // -------------------- START: Active Chip Logic --------------------
  const activeChips = [
    ...filters.categories.map((value) => ({ key: "categories", value })),
    ...filters.sizes.map((value) => ({
      key: "sizes",
      value: `Size ${value}`,
      raw: value,
    })),
    ...filters.colors.map((value) => ({ key: "colors", value })),
  ];
  const removeChip = (chip) =>
    setFilters((prev) => ({
      ...prev,
      [chip.key]: prev[chip.key].filter(
        (item) => item !== (chip.raw || chip.value),
      ),
    }));
  const clearAll = () => setFilters(defaultFilters);
  // -------------------- END: Active Chip Logic --------------------

  return (
    <div className="container-lume pb-4 pt-8">
      {/* ==================== START: Breadcrumb Section ==================== */}
      <p className="text-xs text-muted">
        <Link href="/">Home</Link> &nbsp;/&nbsp; Shop &nbsp;/&nbsp; Women
      </p>
      {/* ==================== END: Breadcrumb Section ==================== */}

      {/* ==================== START: Page Header Section ==================== */}
      <div className="mt-4 flex flex-wrap items-end justify-between gap-5">
        <div>
         <h1 className="font-display text-5xl leading-none md:text-6xl">
            Women&rsquo;s <em>collection</em>
          </h1>
          <p className="mt-3 text-sm text-muted">
            {visibleProducts.length} products · Natural fabrics, made to last
          </p>
        </div>
        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 rounded-full bg-white px-5 py-3 text-sm">
            <span className="text-muted">Sort by:</span>
            <select
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="bg-transparent font-medium outline-none"
            >
              <option value="featured">Featured</option>
              <option value="price-low">Price: Low to High</option>
              <option value="price-high">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </label>
          <div className="flex rounded-full bg-white p-1.5">
            <button
              onClick={() => setView("grid")}
              className={`grid h-9 w-9 place-items-center rounded-full ${view === "grid" ? "bg-ink text-white" : ""}`}
            >
              <LayoutGrid size={16} />
            </button>
            <button
              onClick={() => setView("list")}
              className={`grid h-9 w-9 place-items-center rounded-full ${view === "list" ? "bg-ink text-white" : ""}`}
            >
              <List size={16} />
            </button>
          </div>
        </div>
      </div>
      {/* ==================== END: Page Header Section ==================== */}

      {/* ==================== START: Category Pills Section ==================== */}
      <div className="mt-8 flex flex-wrap gap-2">
        {categoryPills.map((pill) => {
          const active =
            pill === "All"
              ? filters.categories.length === 0
              : filters.categories.includes(pill);
          return (
            <button
              key={pill}
              onClick={() =>
                setFilters((prev) => ({
                  ...prev,
                  categories: pill === "All" ? [] : [pill],
                }))
              }
              className={`rounded-full px-5 py-2.5 text-sm ${active ? "bg-ink text-white" : "bg-white"}`}
            >
              {pill}
            </button>
          );
        })}
      </div>
      {/* ==================== END: Category Pills Section ==================== */}

      {/* sidebar বামে, product grid ডানে — মোবাইলে একটার নিচে আরেকটা */}
      <div className="mt-10 grid gap-10 lg:grid-cols-[260px_1fr]">
        {/* ==================== START: Responsive Filter Section ==================== */}
{/* মোবাইলে filter বন্ধ অবস্থায় থাকবে, tap করলে খুলবে */}
<details className="rounded-[24px] bg-white p-5 lg:hidden">
  <summary className="cursor-pointer font-semibold">Filters</summary>
  <div className="mt-5">
    <FilterSidebar filters={filters} setFilters={setFilters} clearAll={clearAll} />
  </div>
</details>

{/* বড় স্ক্রিনে sidebar সবসময় দেখা যাবে */}
<div className="hidden lg:block">
  <FilterSidebar filters={filters} setFilters={setFilters} clearAll={clearAll} />
</div>
{/* ==================== END: Responsive Filter Section ==================== */}

        <div>
          {/* ==================== START: Active Filters Section ==================== */}
          {activeChips.length > 0 && (
            <div className="mb-6 flex flex-wrap items-center gap-2 text-sm">
              <span className="text-muted">Active:</span>
              {activeChips.map((chip) => (
                <button
                  key={`${chip.key}-${chip.value}`}
                  onClick={() => removeChip(chip)}
                  className="flex items-center gap-2 rounded-full bg-white px-4 py-2"
                >
                  {chip.value} <X size={14} />
                </button>
              ))}
            </div>
          )}
          {/* ==================== END: Active Filters Section ==================== */}

          {/* ==================== START: Product Grid Section ==================== */}
          {visibleProducts.length === 0 ? (
            <div className="rounded-[24px] bg-white p-14 text-center">
              <p className="font-display text-4xl">
                Nothing matches those filters
              </p>
              <button
                onClick={clearAll}
                className="mt-5 rounded-full bg-ink px-6 py-3 text-sm text-white"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div
              className={`grid gap-5 ${view === "grid" ? "grid-cols-2 xl:grid-cols-3" : "grid-cols-1 sm:grid-cols-2"}`}
            >
              {visibleProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}

              {/* ==================== START: Style Guide Card Section ==================== */}
              <Link
                href="/shop"
                className="group relative block min-h-[380px] overflow-hidden rounded-[24px]"
              >
                <Image
                  src="/images/banners/category-apparel.jpg"
                  alt="The Linen Edit"
                  fill
                  sizes="33vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <span className="absolute left-4 right-4 top-4 rounded-2xl bg-white/90 p-5 backdrop-blur">
                  <span className="text-[10px] tracking-[0.2em] text-muted">
                    STYLE GUIDE
                  </span>
                  <span className="mt-1 block font-display text-3xl leading-tight">
                    The Linen Edit: <em>5 ways to wear it</em>
                  </span>
                </span>
                <span className="absolute bottom-4 left-4 flex items-center gap-3 rounded-full bg-brand py-2 pl-5 pr-2 text-sm font-medium">
                  Read the story
                  <span className="grid h-8 w-8 place-items-center rounded-full bg-ink text-brand">
                    <ArrowUpRight size={15} />
                  </span>
                </span>
              </Link>
              {/* ==================== END: Style Guide Card Section ==================== */}
            </div>
          )}
          {/* ==================== END: Product Grid Section ==================== */}

          {/* ==================== START: Showing Count Section ==================== */}
          <div className="mt-12 text-center">
            <p className="text-xs text-muted">
              Showing {visibleProducts.length} of {products.length} products
            </p>
            <div className="mx-auto mt-3 h-1 w-56 overflow-hidden rounded-full bg-line">
              <div
                className="h-full bg-ink transition-all"
                style={{
                  width: `${(visibleProducts.length / products.length) * 100}%`,
                }}
              />
            </div>
          </div>
          {/* ==================== END: Showing Count Section ==================== */}
        </div>
      </div>
    </div>
  );
}
