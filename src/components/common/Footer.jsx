import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

// -------------------- START: Footer Link Data --------------------
const columns = [
  {
    title: "SHOP",
    links: [
      "New arrivals",
      "Apparel",
      "Accessories",
      "Home & Living",
      "Gift cards",
      "Sale",
    ],
  },
  {
    title: "HELP",
    links: [
      "Order tracking",
      "Shipping & delivery",
      "Returns & exchanges",
      "Size guide",
      "FAQ",
    ],
  },
  {
    title: "COMPANY",
    links: ["About lumé", "Sustainability", "Journal", "Careers", "Contact"],
  },
];
// -------------------- END: Footer Link Data --------------------

// -------------------- START: Social Link Data --------------------
// lucide-react-এর নতুন version-এ brand icon নেই, তাই text label ব্যবহার করছি
const socials = ["IG", "TT", "PIN", "YT"];
// -------------------- END: Social Link Data --------------------

export default function Footer() {
  return (
    <footer className="mt-24 overflow-hidden rounded-t-[32px] bg-ink text-white">
      <div className="container-lume">
        {/* ==================== START: Newsletter Section ==================== */}
        <div className="grid items-center gap-8 border-b border-white/10 py-16 lg:grid-cols-2">
          <div>
            <h2 className="font-display text-5xl leading-[1.05]">
              Join the lumé club,
              <br />
              <em>get 15% off.</em>
            </h2>
            <p className="mt-4 text-sm text-white/60">
              Early access to drops, members-only sales and styling notes. No
              spam, ever.
            </p>
          </div>
          <form className="flex items-center gap-2 rounded-full border border-white/15 bg-white/5 p-1.5">
            <input
              type="email"
              placeholder="Enter your email address"
              className="w-full bg-transparent px-4 text-sm outline-none placeholder:text-white/40"
            />
            <button className="flex shrink-0 items-center gap-2 rounded-full bg-brand py-2.5 pl-5 pr-2 text-sm font-medium text-ink">
              Subscribe
              <span className="grid h-7 w-7 place-items-center rounded-full bg-ink text-brand">
                <ArrowUpRight size={15} />
              </span>
            </button>
          </form>
        </div>
        {/* ==================== END: Newsletter Section ==================== */}

        {/* ==================== START: Footer Links Section ==================== */}
        <div className="grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <p className="font-display text-4xl">lumé.</p>
            <p className="mt-3 max-w-xs text-sm text-white/60">
              Considered essentials for modern living. Designed in Copenhagen,
              made responsibly.
            </p>

            {/* ==================== START: Social Links Section ==================== */}
            <div className="mt-5 flex gap-2">
              {socials.map((label) => (
                <span
                  key={label}
                  className="grid h-9 w-9 place-items-center rounded-full border border-white/20 text-[10px] font-semibold"
                >
                  {label}
                </span>
              ))}
            </div>
            {/* ==================== END: Social Links Section ==================== */}
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <p className="text-[11px] tracking-[0.15em] text-white/40">
                {col.title}
              </p>
              <ul className="mt-4 space-y-3 text-sm">
                {col.links.map((link) => (
                  <li key={link}>
                    <Link href="/shop" className="hover:text-brand">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* ==================== END: Footer Links Section ==================== */}

        {/* ==================== START: Copyright Section ==================== */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 py-6 text-xs text-white/50">
          <p>© 2026 lumé Studio. All rights reserved.</p>
          <p>VISA · Mastercard · Amex · Apple Pay · G Pay · PayPal</p>
        </div>
        {/* ==================== END: Copyright Section ==================== */}
      </div>

      {/* ==================== START: Giant Wordmark Section ==================== */}
      <p className="translate-y-[18%] text-center font-display text-[22vw] leading-[0.75] text-brand">
        lumé.
      </p>
      {/* ==================== END: Giant Wordmark Section ==================== */}
    </footer>
  );
}