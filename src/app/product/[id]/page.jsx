import Link from "next/link";
import { notFound } from "next/navigation";
import ProductCard from "@/components/common/ProductCard";
import ProductDetail from "@/components/product/ProductDetail";
import ReviewsSection from "@/components/product/ReviewsSection";
import { products } from "@/data/products";
import { productDetails } from "@/data/productDetails";

export default async function ProductPage({ params }) {
  // -------------------- START: Find Product Logic --------------------
  const { id } = await params;
  const product = products.find((item) => item.id === Number(id));
  if (!product) notFound();

  const detail = productDetails[product.id] || {
    oldPrice: null,
    description: `Thoughtfully made ${product.category.toLowerCase()} essential in natural materials — designed to last, priced to live in. Free returns for 30 days.`,
    gallery: [product.image],
    colorOptions: product.colorNames.map((name, index) => ({
      name,
      hex: product.colors[index],
    })),
    sizeOptions: product.sizes.map((name) => ({ name, note: "" })),
    details: ["Natural materials", "Ethically made", "2-year warranty"],
  };

  const related = products.filter((item) => item.id !== product.id).slice(0, 4);
  // -------------------- END: Find Product Logic --------------------

  return (
    <div className="container-lume pt-8">
      {/* ==================== START: Breadcrumb Section ==================== */}
      <p className="mb-8 text-xs text-muted">
        <Link href="/">Home</Link> &nbsp;/&nbsp; <Link href="/shop">Shop</Link>{" "}
        &nbsp;/&nbsp; {product.category} &nbsp;/&nbsp;{" "}
        <span className="text-ink">{product.name}</span>
      </p>
      {/* ==================== END: Breadcrumb Section ==================== */}

      <ProductDetail product={product} detail={detail} />
      <ReviewsSection product={product} />

      {/* ==================== START: Related Products Section ==================== */}
      <section className="pt-24">
        <h2 className="font-display text-4xl leading-none md:text-5xl">
          You may <em>also like</em>
        </h2>
        <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>
      {/* ==================== END: Related Products Section ==================== */}
    </div>
  );
}
