"use client";

import { Check, ChevronDown, SlidersHorizontal } from "lucide-react";

// -------------------- START: Filter Option Data --------------------
const categories = [
  "Apparel",
  "Bags",
  "Footwear",
  "Accessories",
  "Home & Living",
  "Audio",
  "Watches",
];
const sizes = ["XS", "S", "M", "L", "XL"];
const colorOptions = [
  { name: "White", hex: "#ffffff" },
  { name: "Black", hex: "#121210" },
  { name: "Clay", hex: "#c9b896" },
  { name: "Brown", hex: "#8a5a3b" },
  { name: "Sage", hex: "#9db08f" },
  { name: "Blue", hex: "#a9c3dd" },
];
// -------------------- END: Filter Option Data --------------------

export default function FilterSidebar({ filters, setFilters, clearAll }) {
  // -------------------- START: Toggle Helper Logic --------------------
  // array-তে থাকলে বাদ দাও, না থাকলে যোগ করো — checkbox filter-এর মূল কৌশল
  const toggle = (key, value) => {
    setFilters((prev) => ({
      ...prev,
      [key]: prev[key].includes(value)
        ? prev[key].filter((item) => item !== value)
        : [...prev[key], value],
    }));
  };
  // -------------------- END: Toggle Helper Logic --------------------

  return (
    <aside className="space-y-8">
      {/* ==================== START: Filter Header Section ==================== */}
      <div className="flex items-center justify-between border-b border-line pb-4">
        <p className="flex items-center gap-2 font-semibold">
          <SlidersHorizontal size={17} /> Filters
        </p>
        <button onClick={clearAll} className="text-xs text-muted underline">
          Clear all
        </button>
      </div>
      {/* ==================== END: Filter Header Section ==================== */}

      {/* ==================== START: Category Filter Section ==================== */}
      <div className="border-b border-line pb-6">
        <p className="mb-4 flex items-center justify-between text-sm font-medium">
          Category <ChevronDown size={16} />
        </p>
        <ul className="space-y-3 text-sm">
          {categories.map((category) => {
            const checked = filters.categories.includes(category);
            return (
              <li key={category}>
                <button
                  onClick={() => toggle("categories", category)}
                  className="flex items-center gap-3"
                >
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-md border ${checked ? "border-ink bg-ink text-brand" : "border-line bg-white"}`}
                  >
                    {checked && <Check size={13} />}
                  </span>
                  {category}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
      {/* ==================== END: Category Filter Section ==================== */}

      {/* ==================== START: Price Filter Section ==================== */}
      <div className="border-b border-line pb-6">
        <p className="mb-4 flex items-center justify-between text-sm font-medium">
          Price <ChevronDown size={16} />
        </p>
        <input
          type="range"
          min="0"
          max="300"
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters((prev) => ({
              ...prev,
              maxPrice: Number(e.target.value),
            }))
          }
          className="w-full accent-[#121210]"
        />
        <div className="mt-3 flex gap-3">
          <span className="w-full rounded-xl bg-white px-4 py-2.5 text-sm">
            $0
          </span>
          <span className="w-full rounded-xl bg-white px-4 py-2.5 text-sm">
            ${filters.maxPrice}
          </span>
        </div>
      </div>
      {/* ==================== END: Price Filter Section ==================== */}

      {/* ==================== START: Size Filter Section ==================== */}
      <div className="border-b border-line pb-6">
        <p className="mb-4 flex items-center justify-between text-sm font-medium">
          Size <ChevronDown size={16} />
        </p>
        <div className="flex flex-wrap gap-2">
          {sizes.map((size) => (
            <button
              key={size}
              onClick={() => toggle("sizes", size)}
              className={`h-10 w-11 rounded-xl text-sm ${filters.sizes.includes(size) ? "bg-ink text-white" : "bg-white"}`}
            >
              {size}
            </button>
          ))}
        </div>
      </div>
      {/* ==================== END: Size Filter Section ==================== */}

      {/* ==================== START: Color Filter Section ==================== */}
      <div className="border-b border-line pb-6">
        <p className="mb-4 flex items-center justify-between text-sm font-medium">
          Color <ChevronDown size={16} />
        </p>
        <div className="flex flex-wrap gap-2.5">
          {colorOptions.map((color) => (
            <button
              key={color.name}
              title={color.name}
              onClick={() => toggle("colors", color.name)}
              style={{ background: color.hex }}
              className={`h-8 w-8 rounded-full border ${filters.colors.includes(color.name) ? "ring-2 ring-ink ring-offset-2 ring-offset-cream" : "border-line"}`}
            />
          ))}
        </div>
      </div>
      {/* ==================== END: Color Filter Section ==================== */}

      {/* ==================== START: Stock Toggle Section ==================== */}
      <button
        onClick={() =>
          setFilters((prev) => ({ ...prev, inStockOnly: !prev.inStockOnly }))
        }
        className="flex w-full items-center justify-between text-sm font-medium"
      >
        In stock only
        <span
          className={`flex h-7 w-12 items-center rounded-full p-1 transition ${filters.inStockOnly ? "bg-ink" : "bg-line"}`}
        >
          <span
            className={`h-5 w-5 rounded-full bg-brand transition ${filters.inStockOnly ? "translate-x-5" : ""}`}
          />
        </span>
      </button>
      {/* ==================== END: Stock Toggle Section ==================== */}
    </aside>
  );
}
