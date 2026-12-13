import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";

// -------------------- START: Feature Data --------------------
const features = [
  {
    icon: Truck,
    title: "Free & fast shipping",
    text: "Complimentary delivery on orders over $75, 2–4 business days.",
  },
  {
    icon: RotateCcw,
    title: "30-day easy returns",
    text: "Changed your mind? Send it back free — no questions asked.",
  },
  {
    icon: ShieldCheck,
    title: "Secure checkout",
    text: "Apple Pay, Google Pay, cards & pay-in-4 — fully encrypted.",
  },
  {
    icon: Headphones,
    title: "Real human support",
    text: "Chat with our stylists 7 days a week, 8am–10pm.",
  },
];
// -------------------- END: Feature Data --------------------

export default function FeaturesSection() {
  return (
    <section className="container-lume pt-8">
      {/* ==================== START: Features Grid Section ==================== */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {features.map(({ icon: Icon, title, text }) => (
          <div key={title} className="rounded-[24px] bg-white p-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand">
              <Icon size={20} />
            </span>
            <h3 className="mt-5 text-[15px] font-semibold">{title}</h3>
            <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
              {text}
            </p>
          </div>
        ))}
      </div>
      {/* ==================== END: Features Grid Section ==================== */}
    </section>
  );
}
