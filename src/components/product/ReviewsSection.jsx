import { Star } from "lucide-react";

// -------------------- START: Review Data --------------------
const reviews = [
  {
    title: "Worth every penny",
    text: "The leather is gorgeous and it only gets better. Fits my laptop, a water bottle and all my everyday clutter. I get compliments constantly.",
    name: "Sofia M.",
    meta: "Verified buyer · Caramel, Standard",
  },
  {
    title: "My new everyday bag",
    text: "Beautifully made and surprisingly light. Delivery was fast and the packaging felt really premium. Already eyeing a second colour!",
    name: "Hannah K.",
    meta: "Verified buyer · Black, Mini",
  },
];
const ratingBars = [
  { stars: 5, percent: 82 },
  { stars: 4, percent: 12 },
  { stars: 3, percent: 4 },
  { stars: 2, percent: 1 },
  { stars: 1, percent: 1 },
];
// -------------------- END: Review Data --------------------

export default function ReviewsSection({ product }) {
  return (
    <section className="pt-24">
      {/* ==================== START: Reviews Header Section ==================== */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h2 className="font-display text-4xl leading-none md:text-5xl">
          What customers <em>say</em>
        </h2>
        <button className="rounded-full border border-line bg-white px-5 py-2.5 text-sm">
          Write a review
        </button>
      </div>
      {/* ==================== END: Reviews Header Section ==================== */}

      <div className="mt-10 grid gap-5 lg:grid-cols-3">
        {/* ==================== START: Rating Summary Section ==================== */}
        <div className="rounded-[24px] bg-white p-7">
          <p className="font-display text-7xl leading-none">{product.rating}</p>
          <p className="mt-3 flex">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={16} className="fill-ink" />
            ))}
          </p>
          <p className="mt-2 text-xs text-muted">
            Based on {product.reviews} verified reviews
          </p>
          <div className="mt-5 space-y-2">
            {ratingBars.map((bar) => (
              <p key={bar.stars} className="flex items-center gap-2 text-xs">
                <span className="w-6">{bar.stars} ★</span>
                <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-line">
                  <span
                    className="block h-full bg-ink"
                    style={{ width: `${bar.percent}%` }}
                  />
                </span>
                <span className="w-8 text-right text-muted">
                  {bar.percent}%
                </span>
              </p>
            ))}
          </div>
        </div>
        {/* ==================== END: Rating Summary Section ==================== */}

        {/* ==================== START: Review Cards Section ==================== */}
        {reviews.map((review) => (
          <article key={review.name} className="rounded-[24px] bg-white p-7">
            <p className="flex items-center justify-between">
              <span className="flex">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} className="fill-ink" />
                ))}
              </span>
              <span className="text-xs text-muted">2 weeks ago</span>
            </p>
            <h3 className="mt-4 font-semibold">&ldquo;{review.title}&rdquo;</h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              {review.text}
            </p>
            <p className="mt-6 flex items-center gap-3 text-sm">
              <span className="grid h-9 w-9 place-items-center rounded-full bg-cream font-semibold">
                {review.name[0]}
              </span>
              <span>
                <b className="block">{review.name}</b>
                <span className="text-xs text-muted">{review.meta}</span>
              </span>
            </p>
          </article>
        ))}
        {/* ==================== END: Review Cards Section ==================== */}
      </div>
    </section>
  );
}
